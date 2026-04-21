import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';

dotenv.config();

const isConfigured = process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET;

if (isConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
  });
}

export const uploadToCloudinary = async (base64Image) => {
  if (!base64Image) return null;
  
  if (!isConfigured) {
    console.warn('Cloudinary is not configured. Falling back to Base64 storage.');
    return base64Image;
  }
  
  try {
    const result = await cloudinary.uploader.upload(base64Image, {
      folder: 'falcon_breakdowns',
      resource_type: 'auto'
    });
    return result.secure_url;
  } catch (error) {
    console.error('Cloudinary Upload Error:', error);
    throw new Error(`Cloudinary Error: ${error.message}`);
  }
};
