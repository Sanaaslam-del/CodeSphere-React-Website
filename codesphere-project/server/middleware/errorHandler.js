export function notFoundHandler(req, res) {
  return res.status(404).json({ success: false, message: 'The requested API endpoint was not found.' })
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error)

  if (error.message === 'Origin is not allowed by CORS') {
    return res.status(403).json({ success: false, message: 'This origin is not allowed.' })
  }

  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, message: 'The request body must be valid JSON.' })
  }

  console.error('Unhandled API error:', error.message)
  return res.status(500).json({ success: false, message: 'An unexpected server error occurred.' })
}
