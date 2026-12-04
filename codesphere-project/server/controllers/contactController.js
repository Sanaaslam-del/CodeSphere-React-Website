export function createContactController({ ContactMessage, mailer, adminEmail }) {
  return async function submitContact(req, res, next) {
    const { name, email, subject, message } = req.validatedBody

    try {
      await ContactMessage.create({ name, email, subject, message })
    } catch (error) {
      return next(error)
    }

    if (!mailer) {
      return res.status(201).json({
        success: true,
        message: 'Your message was saved on this server.',
      })
    }

    try {
      await mailer.sendMail({
        from: mailer.from,
        to: adminEmail,
        replyTo: email,
        subject: 'New CodeSphere contact form message',
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      })
    } catch (error) {
      console.error('Contact notification email could not be sent:', error.message)
      return res.status(502).json({
        success: false,
        message: 'Your message was saved, but the notification could not be sent. Please try again later.',
      })
    }

    return res.status(201).json({
      success: true,
      message: 'Thanks for contacting CodeSphere. Your message has been sent.',
    })
  }
}
