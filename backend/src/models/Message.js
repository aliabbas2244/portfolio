import mongoose from 'mongoose'

const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 200 },
    email: { type: String, required: true, trim: true, maxlength: 200 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    company: { type: String, trim: true, maxlength: 160, default: '' },
    role: { type: String, trim: true, maxlength: 80, default: '' },
    country: { type: String, trim: true, maxlength: 80, default: '' },
    source: { type: String, default: 'portfolio' },
  },
  { timestamps: true },
)

export default mongoose.model('Message', messageSchema)
