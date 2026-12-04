import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { body } from 'express-validator'
import { validateRequest } from '../middleware/validateRequest.js'

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, message: 'Too many contact submissions. Please try again in 15 minutes.' },
})

export function createContactRouter(controller) {
  const router = Router()
  router.post(
    '/',
    contactLimiter,
    body('website').optional().isString().bail().trim().isEmpty().withMessage('Invalid submission.'),
    body('name').isString().withMessage('Name is required.').bail().trim().isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters.'),
    body('email').isString().withMessage('Email is required.').bail().trim().isEmail().withMessage('Enter a valid email address.').bail().isLength({ max: 254 }).withMessage('Email must be 254 characters or fewer.').normalizeEmail(),
    body('subject').isString().withMessage('Subject is required.').bail().trim().isLength({ min: 3, max: 150 }).withMessage('Subject must be between 3 and 150 characters.'),
    body('message').isString().withMessage('Message is required.').bail().trim().isLength({ min: 10, max: 5000 }).withMessage('Message must be between 10 and 5000 characters.'),
    validateRequest,
    controller,
  )
  return router
}
