const Contacto = require("../models/contacto");
const Inmueble = require("../models/inmueble");
require("../models/usuario");

const createContacto = async (req, res) => {
  try {
    const { inmueble, mensaje } = req.body;

    if (!inmueble || !mensaje) {
      return res.status(400).json({ message: "Faltan el inmueble o el mensaje" });
    }

  
    const inmuebleEncontrado = await Inmueble.findById(inmueble);
    if (!inmuebleEncontrado) {
      return res.status(404).json({ message: "Inmueble no encontrado" });
    }

    if (inmuebleEncontrado.propietario.toString() === req.usuario._id.toString()) {
      return res.status(400).json({ message: "No puedes contactar con tu propio anuncio" });
    }

   
    const nuevoContacto = await Contacto.create({
      inmueble,
      mensaje,
      interesado: req.usuario._id,
    });

    return res.status(201).json(nuevoContacto);
  } catch (error) {
    return res.status(400).json({ message: "Error al enviar el mensaje", error: error.message });
  }
};

const getContactosRecibidos = async (req, res) => {
  try {
  
    const misInmuebles = await Inmueble.find({ propietario: req.usuario._id });
    const idsMisInmuebles = misInmuebles.map((inm) => inm._id);

    const contactos = await Contacto.find({ inmueble: { $in: idsMisInmuebles } })
      .populate("inmueble", "titulo precio ciudad imagen")
      .populate("interesado", "nombre email telefono")
      .sort({ fecha: -1 });

    return res.status(200).json(contactos);
  } catch (error) {
    return res.status(400).json({ message: "Error al obtener los mensajes", error: error.message });
  }
};

module.exports = { createContacto, getContactosRecibidos };