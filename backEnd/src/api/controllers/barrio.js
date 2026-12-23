const Barrio = require("../models/barrio");

const getBarrios = async (req, res) => {
  try {
    const { ciudad } = req.query;
    const filtro = ciudad ? { ciudad } : {};

    const barrios = await Barrio.find(filtro).sort({ nombre: 1 });

    return res.status(200).json(barrios);
  } catch (error) {
    return res.status(400).json({ message: "Error al obtener los barrios", error: error.message });
  }
};

module.exports = { getBarrios };