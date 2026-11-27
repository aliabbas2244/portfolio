import app from '../backend/src/app.js'
import { connectDB } from '../backend/src/config/db.js'

let dbReady = false

/**
 * Vercel serverless entrypoint. The same Express app used locally handles
 * /api/health and /api/contact, with MongoDB connection reused across invokes.
 */
export default async function handler(req, res) {
  if (!dbReady) {
    dbReady = await connectDB()
  }

  return app(req, res)
}
