const cloudinary = require("cloudinary").v2;
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");


cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});


const storage = new CloudinaryStorage({
  cloudinary,
    params: {
    folder: "portal-inmobiliario",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
    transformation: [
      { angle: "exif" },
      { width: 1200, height: 900, crop: "fill", gravity: "auto" },
      { quality: "auto" },
    ],
  },
});


const upload = multer({ storage });

module.exports = upload;