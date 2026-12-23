const mongoose = require("mongoose");

const barrioSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true },
    distrito: { type: String, required: true },
    ciudad: { type: String, required: true },
    latitud: { type: Number, required: true },
    longitud: { type: Number, required: true },
  },
  {
    timestamps: true,
  }
);

const Barrio = mongoose.model("barrios", barrioSchema, "barrios");

module.exports = Barrio;