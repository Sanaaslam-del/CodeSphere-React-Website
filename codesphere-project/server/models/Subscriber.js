import mongoose from 'mongoose'

const subscriberSchema = new mongoose.Schema({
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254, unique: true },
  consent: { type: Boolean, required: true, validate: value => value === true },
  consentAt: { type: Date, required: true },
}, { timestamps: true })

export default mongoose.model('Subscriber', subscriberSchema)
