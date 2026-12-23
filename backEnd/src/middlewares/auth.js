const Usuario = require("../api/models/usuario");
const { verificarToken } = require("../utils/jwt");

const isAuth = async (req, res, next) => {
  try {
   
    const authorization = req.headers.authorization;

    if (!authorization) {
      return res.status(401).json({ message: "Tienes que iniciar sesión" });
    }

  
    const token = authorization.replace("Bearer ", "");

    
    const { id } = verificarToken(token);

    const usuario = await Usuario.findById(id).select("-password");

    if (!usuario) {
      return res.status(401).json({ message: "Usuario no encontrado" });
    }

    req.usuario = usuario;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Token no válido o caducado" });
  }
};

const isAdmin = (req, res, next) => {
  if (req.usuario.rol !== "admin") {
    return res.status(403).json({ message: "Solo un administrador puede hacer esto" });
  }
  next();
};

module.exports = { isAuth, isAdmin };