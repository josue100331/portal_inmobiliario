const mongoose = require("mongoose");


const usuarioSchema = new mongoose.Schema({
        nombre: {type: String, required: true},
        email: {type: String, required: true, unique: true},
        password: {type: String, required: true},
        telefono: {type: String},
        imagen: {type: String},
        rol: {type: String, required: true, enum: ["user", "admin"], default : "user"}

},
{
     timestamps: true,
})

const Usuario = mongoose.model("usuarios", usuarioSchema, "usuarios");
module.exports = Usuario;
