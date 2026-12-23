const mongoose = require("mongoose")



const contactoSchema = new mongoose.Schema({

    inmueble: {type: mongoose.Types.ObjectId, ref: "inmuebles", required: true},
    interesado: {type: mongoose.Types.ObjectId, ref: "usuarios", required: true},
    mensaje: {type: String, required: true},
    fecha: {type: Date, default: Date.now}
}
,{
    timestamps: true
})

const Contacto = mongoose.model("contactos", contactoSchema, "contactos");

module.exports = Contacto;

