const Inmueble = require("../models/inmueble");
require("../models/barrio");
require("../models/usuario");

const getInmuebles = async (req, res) => {
  try {
    const { ciudad, operacion, tipo, barrio, precioMin, precioMax } = req.query;

    const filtro = {};
    if (ciudad) filtro.ciudad = ciudad;
    if (operacion) filtro.operacion = operacion;
    if (tipo) filtro.tipo = tipo;
    if (barrio) filtro.barrio = barrio;
    if (precioMin || precioMax) {
      filtro.precio = {};
      if (precioMin) filtro.precio.$gte = Number(precioMin);
      if (precioMax) filtro.precio.$lte = Number(precioMax);
    }

    const inmuebles = await Inmueble.find(filtro)
      .populate("barrio", "nombre distrito ciudad")
      .sort({ createdAt: -1 });

    return res.status(200).json(inmuebles);
  } catch (error) {
    return res.status(400).json({ message: "Error al obtener los inmuebles", error: error.message });
  }
};

const getMisInmuebles = async (req, res) => {
  try {
    const inmuebles = await Inmueble.find({ propietario: req.usuario._id })
      .populate("barrio", "nombre distrito ciudad")
      .sort({ createdAt: -1 });

    return res.status(200).json(inmuebles);
  } catch (error) {
    return res.status(400).json({ message: "Error al obtener tus inmuebles", error: error.message });
  }
};

const getInmuebleById = async (req, res) => {
  try {
    const { id } = req.params;

    const inmueble = await Inmueble.findById(id)
      .populate("barrio")
      .populate("propietario", "nombre email telefono imagen");

    if (!inmueble) {
      return res.status(404).json({ message: "Inmueble no encontrado" });
    }

    return res.status(200).json(inmueble);
  } catch (error) {
    return res.status(400).json({ message: "Error al obtener el inmueble", error: error.message });
  }
};


const puedeModificar = (inmueble, usuario) => {
  return inmueble.propietario.toString() === usuario._id.toString() || usuario.rol === "admin";
};

const createInmueble = async (req, res) => {
  try {
    
   const datos = { ...req.body, propietario: req.usuario._id };

    
    if (req.file) {
      datos.imagen = req.file.path;
    }
        const nuevoInmueble = await Inmueble.create(datos);

    return res.status(201).json(nuevoInmueble);
  } catch (error) {
    return res.status(400).json({ message: "Error al crear el inmueble", error: error.message });
  }
};


const updateInmueble = async (req, res) => {
  try {
    const { id } = req.params;
    const inmueble = await Inmueble.findById(id);

    if (!inmueble) {
      return res.status(404).json({ message: "Inmueble no encontrado" });
    }

    if (!puedeModificar(inmueble, req.usuario)) {
      return res.status(403).json({ message: "Solo puedes editar tus propios inmuebles" });
    }

   
    const { propietario, ...cambios } = req.body;
   if (req.file) {
      cambios.imagen = req.file.path;
    }
    Object.assign(inmueble, cambios);
    const inmuebleActualizado = await inmueble.save();

    return res.status(200).json(inmuebleActualizado);
  } catch (error) {
    return res.status(400).json({ message: "Error al editar el inmueble", error: error.message });
  }
};

const deleteInmueble = async (req, res) => {
  try {
    const { id } = req.params;
    const inmueble = await Inmueble.findById(id);

    if (!inmueble) {
      return res.status(404).json({ message: "Inmueble no encontrado" });
    }

    if (!puedeModificar(inmueble, req.usuario)) {
      return res.status(403).json({ message: "Solo puedes borrar tus propios inmuebles" });
    }

    await Inmueble.findByIdAndDelete(id);

    return res.status(200).json({ message: "Inmueble eliminado", inmueble });
  } catch (error) {
    return res.status(400).json({ message: "Error al borrar el inmueble", error: error.message });
  }
};

module.exports = {
  getInmuebles,
  getMisInmuebles,
  getInmuebleById,
  createInmueble,
  updateInmueble,
  deleteInmueble,
};