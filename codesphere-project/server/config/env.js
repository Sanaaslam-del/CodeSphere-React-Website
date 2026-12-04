import 'dotenv/config'

function required(name) {
  const value = process.env[name]?.trim()
  if (!value) throw new Error(`Missing required environment variable: ${name}`)
  return value
}

function parseBoolean(name, fallback) {
  const value = process.env[name]
  if (value === undefined || value === '') return fallback
  if (value === 'true') return true
  if (value === 'false') return false
  throw new Error(`${name} must be "true" or "false"`)
}

export function loadConfig() {
  const nodeEnv = process.env.NODE_ENV || 'development'
  const storageMode = process.env.STORAGE_MODE || (nodeEnv === 'development' ? 'local' : 'mongodb')
  if (!['local', 'mongodb'].includes(storageMode)) throw new Error('STORAGE_MODE must be "local" or "mongodb"')

  const mongoUri = storageMode === 'mongodb' ? required('MONGODB_URI') : process.env.MONGODB_URI?.trim()
  const enableEmailNotifications = parseBoolean('ENABLE_EMAIL_NOTIFICATIONS', storageMode !== 'local')
  let smtp = null
  let adminEmail = null
  if (enableEmailNotifications) {
    const smtpHost = required('SMTP_HOST')
    const smtpUser = required('SMTP_USER')
    const smtpPass = required('SMTP_PASS')
    adminEmail = required('ADMIN_EMAIL')
    const smtpFrom = process.env.SMTP_FROM?.trim() || smtpUser
    const smtpPort = Number(process.env.SMTP_PORT || 587)
    if (!Number.isInteger(smtpPort) || smtpPort < 1 || smtpPort > 65535) throw new Error('SMTP_PORT must be a valid TCP port')
    smtp = {
      host: smtpHost,
      port: smtpPort,
      secure: parseBoolean('SMTP_SECURE', smtpPort === 465),
      user: smtpUser,
      pass: smtpPass,
      from: smtpFrom,
    }
  }

  const port = Number(process.env.PORT || 5000)
  const corsOrigins = (process.env.FRONTEND_ORIGINS || (nodeEnv === 'development' ? 'http://localhost:5173,http://127.0.0.1:5173' : ''))
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean)

  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be a valid TCP port')
  if (!corsOrigins.length) throw new Error('FRONTEND_ORIGINS must contain at least one allowed origin')

  return {
    nodeEnv,
    storageMode,
    localDataDir: process.env.LOCAL_DATA_DIR?.trim() || undefined,
    enableEmailNotifications,
    port,
    mongoUri,
    corsOrigins,
    smtp,
    adminEmail,
  }
}
