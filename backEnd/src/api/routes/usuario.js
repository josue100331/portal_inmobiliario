const { registro, login } = require("../controllers/usuario");

const usuariosRouter = require("express").Router();

usuariosRouter.post("/registro", registro);
usuariosRouter.post("/login", login);

module.exports = usuariosRouter;