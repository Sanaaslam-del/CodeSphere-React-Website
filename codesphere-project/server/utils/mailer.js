import nodemailer from 'nodemailer'

export function createMailer(smtp) {
  const transport = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    auth: {
      user: smtp.user,
      pass: smtp.pass,
    },
  })
  return {
    from: smtp.from,
    sendMail: options => transport.sendMail(options),
  }
}
