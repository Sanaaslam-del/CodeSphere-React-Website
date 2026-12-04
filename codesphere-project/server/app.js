import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { createContactRouter } from './routes/contactRoutes.js'
import { createNewsletterRouter } from './routes/newsletterRoutes.js'
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js'

export function createApp({ config, contactController, newsletterController, isStorageAvailable }) {
  const app = express()
  app.disable('x-powered-by')
  if (config.nodeEnv === 'production') app.set('trust proxy', 1)

  app.use(helmet())
  app.use(cors({
    origin(origin, callback) {
      if (!origin || config.corsOrigins.includes(origin)) return callback(null, true)
      return callback(new Error('Origin is not allowed by CORS'))
    },
  }))
  app.use(express.json({ limit: '10kb' }))

  app.get('/api/health', (req, res) => {
    const available = isStorageAvailable()
    return res.status(available ? 200 : 503).json({
      success: available,
      message: available ? 'API is healthy.' : 'API storage is unavailable.',
      data: { storage: available ? config.storageMode : 'unavailable' },
    })
  })

  app.use('/api/contact', createContactRouter(contactController))
  app.use('/api/newsletter', createNewsletterRouter(newsletterController))
  app.use('/api', notFoundHandler)
  app.use(errorHandler)
  return app
}
