const { isAuth } = require("../../middlewares/auth");
const { createContacto, getContactosRecibidos } = require("../controllers/contacto");

const contactosRouter = require("express").Router();

contactosRouter.post("/", isAuth, createContacto);
contactosRouter.get("/recibidos", isAuth, getContactosRecibidos);

module.exports = contactosRouter;