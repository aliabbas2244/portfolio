import app from './app.js'
import { connectDB } from './config/db.js'

// Vercel Express entrypoint. The MongoDB connection is established once per
// function instance and reused across invocations.
await connectDB()

export default app
