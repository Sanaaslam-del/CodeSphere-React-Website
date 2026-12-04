import mongoose from 'mongoose'
import { loadConfig } from './config/env.js'
import { connectDatabase } from './config/database.js'
import ContactMessage from './models/ContactMessage.js'
import Subscriber from './models/Subscriber.js'
import { createContactController } from './controllers/contactController.js'
import { createNewsletterController } from './controllers/newsletterController.js'
import { createApp } from './app.js'
import { createMailer } from './utils/mailer.js'
import { createLocalStore } from './utils/localStore.js'

const config = loadConfig()
let contactMessageModel = ContactMessage
let subscriberModel = Subscriber

try {
  if (config.storageMode === 'local') {
    const localStore = createLocalStore(config.localDataDir)
    await localStore.initialize()
    contactMessageModel = localStore.ContactMessage
    subscriberModel = localStore.Subscriber
  } else {
    await connectDatabase(config.mongoUri)
  }
} catch (error) {
  console.error(`Could not initialize ${config.storageMode} storage:`, error.message)
  process.exit(1)
}

const mailer = config.smtp ? createMailer(config.smtp) : null
const app = createApp({
  config,
  contactController: createContactController({ ContactMessage: contactMessageModel, mailer, adminEmail: config.adminEmail }),
  newsletterController: createNewsletterController({ Subscriber: subscriberModel }),
  isStorageAvailable: () => config.storageMode === 'local' || mongoose.connection.readyState === 1,
})

const server = app.listen(config.port, () => {
  console.log(`CodeSphere API listening on port ${config.port} with ${config.storageMode} storage`)
})

async function shutdown(signal) {
  console.log(`${signal} received; closing API server.`)
  server.close(async error => {
    if (error) {
      console.error('Error while closing the API server:', error.message)
      process.exitCode = 1
    }
    await mongoose.disconnect()
    process.exit()
  })
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))
