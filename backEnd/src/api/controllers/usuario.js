const bcrypt = require("bcrypt");
const Usuario = require("../models/usuario");
const { generarToken } = require("../../utils/jwt");


const registro = async (req, res) => {
  try {
    const { nombre, email, password, telefono } = req.body;

   
    if (!nombre || !email || !password) {
      return res.status(400).json({ message: "Nombre, email y contraseña son obligatorios" });
    }

    
    const usuarioExistente = await Usuario.findOne({ email });
    if (usuarioExistente) {
      return res.status(400).json({ message: "Ya existe un usuario con ese email" });
    }

    const passwordEncriptada = await bcrypt.hash(password, 10);

    const nuevoUsuario = await Usuario.create({
      nombre,
      email,
      telefono,
      password: passwordEncriptada,
    });


    const usuarioSinPassword = nuevoUsuario.toObject();
    delete usuarioSinPassword.password;

    return res.status(201).json(usuarioSinPassword);
  } catch (error) {
    return res.status(400).json({ message: "Error en el registro", error: error.message });
  }
};


const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const usuario = await Usuario.findOne({ email });
    if (!usuario) {
      return res.status(400).json({ message: "Email o contraseña incorrectos" });
    }

    const passwordCorrecta = await bcrypt.compare(password, usuario.password);
    if (!passwordCorrecta) {
      return res.status(400).json({ message: "Email o contraseña incorrectos" });
    }


    const token = generarToken(usuario._id);

    const usuarioSinPassword = usuario.toObject();
    delete usuarioSinPassword.password;

    return res.status(200).json({ token, usuario: usuarioSinPassword });
  } catch (error) {
    return res.status(400).json({ message: "Error en el login", error: error.message });
  }
};

module.exports = { registro, login };