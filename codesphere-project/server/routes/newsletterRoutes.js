import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { body } from 'express-validator'
import { validateRequest } from '../middleware/validateRequest.js'

const newsletterLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, message: 'Too many subscription attempts. Please try again later.' },
})

export function createNewsletterRouter(controller) {
  const router = Router()
  router.post(
    '/subscribe',
    newsletterLimiter,
    body('email').isString().withMessage('Email is required.').bail().trim().isEmail().withMessage('Enter a valid email address.').bail().isLength({ max: 254 }).withMessage('Email must be 254 characters or fewer.').normalizeEmail(),
    body('consent').custom(value => value === true).withMessage('Consent is required to subscribe.'),
    validateRequest,
    controller,
  )
  return router
}
