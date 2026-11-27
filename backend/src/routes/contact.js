import { Router } from 'express'
import Message from '../models/Message.js'
import { isDbConnected } from '../config/db.js'

const router = Router()
const memoryMessages = []

const validEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

router.post('/', async (req, res) => {
  const { name, email, message, website, company, role, country } = req.body ?? {}

  // Hidden honeypot field — silently accept bot submissions.
  if (website) {
    return res.status(200).json({ ok: true, message: 'Thanks for reaching out.' })
  }

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ ok: false, message: 'Please fill in every field.' })
  }

  if (!validEmail(email)) {
    return res.status(400).json({ ok: false, message: 'Please enter a valid email address.' })
  }

  const payload = {
    name: name.trim().slice(0, 120),
    email: email.trim().slice(0, 200),
    message: message.trim().slice(0, 2000),
    company: typeof company === 'string' ? company.trim().slice(0, 160) : '',
    role: typeof role === 'string' ? role.trim().slice(0, 80) : '',
    country: typeof country === 'string' ? country.trim().slice(0, 80) : '',
    source: 'portfolio',
  }

  try {
    if (isDbConnected()) {
      await Message.create(payload)
    } else {
      memoryMessages.push({ ...payload, at: new Date().toISOString() })
    }

    return res.status(201).json({ ok: true, message: 'Message received. I will be in touch soon.' })
  } catch (error) {
    console.error('[contact] Could not save message:', error.message)
    memoryMessages.push({ ...payload, at: new Date().toISOString() })
    return res.status(201).json({ ok: true, message: 'Message received. I will be in touch soon.' })
  }
})

export default router
