// One-off helper: upload a local screenshot to Cloudinary and print its URL.
// Usage: node scripts/upload-preview.mjs <path-to-image> <public-id>
import 'dotenv/config'
import { v2 as cloudinary } from 'cloudinary'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
})

const [file, publicId] = process.argv.slice(2)

if (!file || !publicId) {
  console.error('Usage: node scripts/upload-preview.mjs <image-path> <public-id>')
  process.exit(1)
}

try {
  const result = await cloudinary.uploader.upload(file, {
    folder: 'portfolio/previews',
    public_id: publicId,
    overwrite: true,
    resource_type: 'image',
  })
  console.log(result.secure_url)
} catch (error) {
  console.error('[cloudinary] Upload failed:', error.message)
  process.exit(1)
}
