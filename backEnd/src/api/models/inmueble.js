const mongoose = require("mongoose");



const inmuebleSchema = new mongoose.Schema({
            titulo: { type: String, required: true },
        tipo: {
      type: String,
      required: true,
      enum: ["Piso", "Ático", "Estudio", "Dúplex", "Bajo"],
    },
    operacion: { type: String, required: true, enum: ["venta", "alquiler"] },
    precio: { type: Number, required: true },
    metros: { type: Number, required: true },
    habitaciones: { type: Number },
    banos: { type: Number },
    planta: { type: Number },
    ascensor: { type: Boolean, default: false },
    direccion: { type: String, required: true },
    ciudad: { type: String, required: true },
    descripcion: { type: String },
    imagen: { type: String },
    latitud: { type: Number },
    longitud: { type: Number },
    barrio: { type: mongoose.Types.ObjectId, ref: "barrios", required: true },
    propietario: { type: mongoose.Types.ObjectId, ref: "usuarios", required: true },
},
{
    timestamps: true
})

const Inmueble = mongoose.model("inmuebles", inmuebleSchema, "inmuebles");

module.exports= Inmueble;