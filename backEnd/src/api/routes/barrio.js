const { getBarrios } = require("../controllers/barrio");

const barriosRouter = require("express").Router();

barriosRouter.get("/", getBarrios);

module.exports = barriosRouter;