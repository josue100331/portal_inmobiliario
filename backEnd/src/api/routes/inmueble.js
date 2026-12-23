const upload = require("../../middlewares/file");
const { isAuth } = require("../../middlewares/auth");
const {
  getInmuebles,
  getInmuebleById,
  getMisInmuebles,
  createInmueble,
  updateInmueble,
  deleteInmueble,
} = require("../controllers/inmueble");

const inmueblesRouter = require("express").Router();

inmueblesRouter.get("/", getInmuebles);

inmueblesRouter.get("/mios", isAuth, getMisInmuebles);

inmueblesRouter.get("/:id", getInmuebleById);

inmueblesRouter.post("/", isAuth, upload.single("imagen"), createInmueble);
inmueblesRouter.put("/:id", isAuth, upload.single("imagen"), updateInmueble);
inmueblesRouter.delete("/:id", isAuth, deleteInmueble);

module.exports = inmueblesRouter;
