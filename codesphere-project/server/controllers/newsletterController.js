export function createNewsletterController({ Subscriber }) {
  return async function subscribe(req, res, next) {
    const { email, consent } = req.validatedBody

    try {
      const existing = await Subscriber.findOne({ email }).lean()
      if (existing) {
        return res.status(200).json({
          success: true,
          message: 'This email is already subscribed to the CodeSphere newsletter.',
        })
      }

      await Subscriber.create({ email, consent, consentAt: new Date() })
      return res.status(201).json({
        success: true,
        message: 'Your email and consent have been recorded. Newsletter emails are not currently sent.',
      })
    } catch (error) {
      if (error.code === 11000) {
        return res.status(200).json({
          success: true,
          message: 'This email is already subscribed to the CodeSphere newsletter.',
        })
      }
      return next(error)
    }
  }
}
