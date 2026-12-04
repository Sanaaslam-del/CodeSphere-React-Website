import { matchedData, validationResult } from 'express-validator'

export function validateRequest(req, res, next) {
  const result = validationResult(req)
  if (!result.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Please check the submitted information and try again.',
      errors: result.array().map(({ path, msg }) => ({ field: path, message: msg })),
    })
  }

  req.validatedBody = matchedData(req, { locations: ['body'] })
  return next()
}
