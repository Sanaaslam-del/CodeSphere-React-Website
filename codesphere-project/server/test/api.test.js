import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import request from 'supertest'
import { createApp } from '../app.js'
import { createContactController } from '../controllers/contactController.js'
import { createNewsletterController } from '../controllers/newsletterController.js'
import { createLocalStore } from '../utils/localStore.js'

function createTestApp({
  messages = [],
  subscribers = [],
  sendMail = async () => ({}),
  isStorageAvailable = () => true,
} = {}) {
  const ContactMessage = {
    create: async message => {
      messages.push(message)
      return message
    },
  }
  const Subscriber = {
    findOne: emailQuery => ({
      lean: async () => subscribers.find(item => item.email === emailQuery.email) || null,
    }),
    create: async subscriber => {
      if (subscribers.some(item => item.email === subscriber.email)) {
        const duplicate = new Error('Duplicate email')
        duplicate.code = 11000
        throw duplicate
      }
      subscribers.push(subscriber)
      return subscriber
    },
  }

  const app = createApp({
    config: { nodeEnv: 'test', storageMode: 'mongodb', corsOrigins: ['http://localhost:5173'] },
    contactController: createContactController({
      ContactMessage,
      mailer: { from: 'CodeSphere <no-reply@example.com>', sendMail },
      adminEmail: 'admin@example.com',
    }),
    newsletterController: createNewsletterController({ Subscriber }),
    isStorageAvailable,
  })

  return { app, messages, subscribers }
}

test('contact stores a valid message and sends an admin notification', async () => {
  const notifications = []
  const { app, messages } = createTestApp({
    sendMail: async notification => notifications.push(notification),
  })

  const response = await request(app).post('/api/contact').send({
    name: 'Sana Aslam',
    email: 'sana@example.com',
    subject: 'A question',
    message: 'I would like to ask a question.',
  })

  assert.equal(response.status, 201)
  assert.equal(response.body.success, true)
  assert.equal(messages.length, 1)
  assert.equal(notifications.length, 1)
  assert.equal(notifications[0].to, 'admin@example.com')
  assert.equal(notifications[0].replyTo, 'sana@example.com')
})

test('contact rejects invalid input without saving or emailing', async () => {
  const notifications = []
  const { app, messages } = createTestApp({
    sendMail: async notification => notifications.push(notification),
  })

  const response = await request(app).post('/api/contact').send({
    name: 'A',
    email: 'not-an-email',
    subject: '',
    message: 'short',
  })

  assert.equal(response.status, 400)
  assert.equal(response.body.success, false)
  assert.ok(response.body.errors.length >= 3)
  assert.equal(messages.length, 0)
  assert.equal(notifications.length, 0)
})

test('contact rejects honeypot submissions without saving or emailing', async () => {
  const notifications = []
  const { app, messages } = createTestApp({
    sendMail: async notification => notifications.push(notification),
  })

  const response = await request(app).post('/api/contact').send({
    name: 'Spam Bot',
    email: 'bot@example.com',
    subject: 'Unwanted message',
    message: 'This automated submission filled the hidden field.',
    website: 'https://spam.example',
  })

  assert.equal(response.status, 400)
  assert.equal(messages.length, 0)
  assert.equal(notifications.length, 0)
})

test('contact reports a notification failure without claiming email was sent', async () => {
  const { app, messages } = createTestApp({
    sendMail: async () => { throw new Error('SMTP unavailable') },
  })

  const response = await request(app).post('/api/contact').send({
    name: 'Sana Aslam',
    email: 'sana@example.com',
    subject: 'A question',
    message: 'I would like to ask a question.',
  })

  assert.equal(response.status, 502)
  assert.equal(response.body.success, false)
  assert.match(response.body.message, /saved, but the notification could not be sent/)
  assert.equal(messages.length, 1)
})

test('newsletter requires consent, records it, and responds kindly to duplicates', async () => {
  const { app, subscribers } = createTestApp()
  const body = { email: 'reader@example.com', consent: true }

  const first = await request(app).post('/api/newsletter/subscribe').send(body)
  const duplicate = await request(app).post('/api/newsletter/subscribe').send(body)
  const withoutConsent = await request(app).post('/api/newsletter/subscribe').send({
    email: 'another@example.com',
    consent: false,
  })

  assert.equal(first.status, 201)
  assert.match(first.body.message, /Newsletter emails are not currently sent/)
  assert.equal(subscribers.length, 1)
  assert.equal(subscribers[0].consent, true)
  assert.ok(subscribers[0].consentAt instanceof Date)
  assert.equal(duplicate.status, 200)
  assert.match(duplicate.body.message, /already subscribed/)
  assert.equal(withoutConsent.status, 400)
  assert.equal(subscribers.length, 1)
})

test('health reports storage availability and malformed JSON has a safe response', async () => {
  const { app } = createTestApp()
  const health = await request(app).get('/api/health')
  const malformed = await request(app)
    .post('/api/contact')
    .set('Content-Type', 'application/json')
    .send('{"name":')

  assert.equal(health.status, 200)
  assert.deepEqual(health.body.data, { storage: 'mongodb' })
  assert.equal(malformed.status, 400)
  assert.equal(malformed.body.success, false)
})

test('health reports unavailable storage and API routes enforce rate limits', async () => {
  const { app } = createTestApp({ isStorageAvailable: () => false })
  const health = await request(app).get('/api/health')
  const attempts = []
  for (let index = 0; index < 6; index += 1) {
    attempts.push(request(app).post('/api/newsletter/subscribe').send({ email: 'bad-email', consent: true }))
  }
  const responses = await Promise.all(attempts)

  assert.equal(health.status, 503)
  assert.equal(health.body.data.storage, 'unavailable')
  assert.equal(responses[0].status, 400)
  assert.equal(responses[5].status, 429)
})

test('local contact submissions are saved to disk without an email account', async () => {
  const dataDirectory = await mkdtemp(path.join(os.tmpdir(), 'codesphere-local-api-'))

  try {
    const store = createLocalStore(dataDirectory)
    await store.initialize()
    const app = createApp({
      config: { nodeEnv: 'test', storageMode: 'local', corsOrigins: ['http://localhost:5173'] },
      contactController: createContactController({
        ContactMessage: store.ContactMessage,
        mailer: null,
        adminEmail: null,
      }),
      newsletterController: createNewsletterController({ Subscriber: store.Subscriber }),
      isStorageAvailable: () => true,
    })

    const response = await request(app).post('/api/contact').send({
      name: 'Local Test',
      email: 'local@example.com',
      subject: 'Local save check',
      message: 'Confirm this message is saved to local storage.',
    })
    const savedMessages = JSON.parse(await readFile(path.join(dataDirectory, 'contact-messages.json'), 'utf8'))

    assert.equal(response.status, 201)
    assert.match(response.body.message, /saved on this server/)
    assert.equal(savedMessages.length, 1)
    assert.equal(savedMessages[0].email, 'local@example.com')
    assert.ok(savedMessages[0].createdAt)
  } finally {
    await rm(dataDirectory, { recursive: true, force: true })
  }
})
