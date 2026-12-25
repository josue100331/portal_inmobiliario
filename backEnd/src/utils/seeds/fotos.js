require("dotenv").config();
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const cloudinary = require("cloudinary").v2;
const Inmueble = require("../../api/models/inmueble");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const carpetaFotos = path.join(__dirname, "../../../data/fotos");
const EXTENSIONES = [".jpg", ".jpeg", ".png", ".webp"];

const subirFotos = async () => {
  const archivos = fs
    .readdirSync(carpetaFotos)
    .filter((archivo) => EXTENSIONES.includes(path.extname(archivo).toLowerCase()));

  if (archivos.length === 0) {
    throw new Error("No hay fotos en backEnd/data/fotos");
  }

  const urls = [];

  for (const archivo of archivos) {
    const resultado = await cloudinary.uploader.upload(path.join(carpetaFotos, archivo), {
      folder: "portal-inmobiliario/ejemplos",
      transformation: [
        { angle: "exif" },
        { width: 1200, height: 900, crop: "fill", gravity: "auto" },
        { quality: "auto" },
      ],
    });
    urls.push(resultado.secure_url);
    console.log(`Subida: ${archivo}`);
  }

  return urls;
};

const asignarFotos = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("Conectado a la BBDD");

    const urls = await subirFotos();

    const inmuebles = await Inmueble.find({ imagen: /picsum\.photos/ });

    for (let i = 0; i < inmuebles.length; i++) {
      inmuebles[i].imagen = urls[i % urls.length];
      await inmuebles[i].save();
    }

    fs.writeFileSync(
      path.join(carpetaFotos, "urls.json"),
      JSON.stringify(urls, null, 2)
    );

    console.log(`✅ ${urls.length} fotos subidas y asignadas a ${inmuebles.length} inmuebles`);
  } catch (error) {
    console.log("❌ Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

asignarFotos();