import mongoose from 'mongoose'
import 'dotenv/config'

const uri = process.env.MONGO_URI

export async function connectDB() {
  if (!uri) {
    console.warn('[db] MONGO_URI is empty — messages will be kept in memory only.')
    return false
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 })
    console.log('[db] MongoDB Atlas connected')
    return true
  } catch (error) {
    console.warn(`[db] Could not connect to MongoDB Atlas (${error.message}). Using in-memory fallback.`)
    return false
  }
}

export function isDbConnected() {
  return mongoose.connection.readyState === 1
}
