import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import 'dotenv/config'
import rateLimit from 'express-rate-limit'
import contactRoutes from './routes/contact.js'
import { isDbConnected } from './config/db.js'

const app = express()

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  }),
)

const allowedOrigins = [
  process.env.CLIENT_URL || 'http://localhost:5173',
  /localhost/,
  /127\.0\.0\.1/,
  /\.vercel\.app$/,
]

if (process.env.VERCEL_URL) {
  allowedOrigins.push(`https://${process.env.VERCEL_URL}`)
}

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
)

app.use(express.json({ limit: '24kb' }))

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 8,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { ok: false, message: 'Too many messages sent. Please try again later.' },
})

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, database: isDbConnected() ? 'mongodb-atlas' : 'memory-fallback' })
})

app.use('/api/contact', contactLimiter, contactRoutes)

app.use((_req, res) => {
  res.status(404).json({ ok: false, message: 'Route not found.' })
})

app.use((error, _req, res, _next) => {
  console.error('[server]', error)
  res.status(500).json({ ok: false, message: 'Something went wrong.' })
})

export default app
