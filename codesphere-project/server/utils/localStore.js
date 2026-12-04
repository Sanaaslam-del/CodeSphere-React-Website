import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const defaultDataDirectory = fileURLToPath(new URL('../data/', import.meta.url))
let temporaryFileId = 0

function createCollection(dataDirectory, filename, uniqueField) {
  const filePath = path.join(dataDirectory, filename)
  let writeQueue = Promise.resolve()

  async function readRecords() {
    try {
      const contents = await readFile(filePath, 'utf8')
      const records = JSON.parse(contents)
      if (!Array.isArray(records)) throw new Error(`Local storage file is not an array: ${filePath}`)
      return records
    } catch (error) {
      if (error.code === 'ENOENT') return []
      throw error
    }
  }

  async function writeRecords(records) {
    await mkdir(dataDirectory, { recursive: true })
    const temporaryPath = `${filePath}.${process.pid}.${temporaryFileId += 1}.tmp`
    await writeFile(temporaryPath, `${JSON.stringify(records, null, 2)}\n`, { flag: 'wx' })
    await rename(temporaryPath, filePath)
  }

  function serializeWrite(operation) {
    const result = writeQueue.then(operation)
    writeQueue = result.then(() => undefined, () => undefined)
    return result
  }

  return {
    initialize: readRecords,
    async create(record) {
      return serializeWrite(async () => {
        const records = await readRecords()
        if (uniqueField && records.some(existing => existing[uniqueField] === record[uniqueField])) {
          const error = new Error(`Duplicate local record for ${uniqueField}`)
          error.code = 11000
          throw error
        }

        const timestamp = new Date().toISOString()
        const savedRecord = {
          ...record,
          createdAt: record.createdAt || timestamp,
          updatedAt: record.updatedAt || timestamp,
        }
        await writeRecords([...records, savedRecord])
        return savedRecord
      })
    },
    findOne(query) {
      return {
        lean: async () => (await readRecords()).find(record => record.email === query.email) || null,
      }
    },
  }
}

export function createLocalStore(dataDirectory = defaultDataDirectory) {
  const directory = path.resolve(dataDirectory)
  const ContactMessage = createCollection(directory, 'contact-messages.json')
  const Subscriber = createCollection(directory, 'newsletter-subscribers.json', 'email')

  return {
    ContactMessage,
    Subscriber,
    async initialize() {
      await mkdir(directory, { recursive: true })
      await Promise.all([ContactMessage.initialize(), Subscriber.initialize()])
    },
  }
}
