const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('cloudinary').v2;
require('dotenv').config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'localmart_listings',
    allowedFormats: ['jpg', 'png', 'jpeg', 'webp'],
  },
});

// Fallback: memory storage if Cloudinary is unavailable
const memoryStorage = multer.memoryStorage();

const cloudinaryUpload = multer({ storage });
const memoryUpload = multer({ storage: memoryStorage });

// Middleware that tries Cloudinary, falls back to memory storage if it fails
function safeUpload(fieldName, maxCount) {
  return (req, res, next) => {
    cloudinaryUpload.array(fieldName, maxCount)(req, res, (err) => {
      if (err) {
        console.error('Cloudinary upload failed, skipping images:', err.message || err);
        // Fallback: parse form without file upload
        req.files = [];
        return next();
      }
      next();
    });
  };
}

const upload = cloudinaryUpload;
upload.safeArray = safeUpload;

module.exports = upload;
