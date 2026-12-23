require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { connectDB } = require("./src/config/db");
const inmueblesRouter = require("./src/api/routes/inmueble");
const barriosRouter = require("./src/api/routes/barrio");
const usuariosRouter = require("./src/api/routes/usuario");
const contactosRouter = require("./src/api/routes/contacto");

const app = express();

app.use(express.json());
app.use(cors());

connectDB();

app.use("/api/v1/inmuebles", inmueblesRouter);
app.use("/api/v1/barrios", barriosRouter);
app.use("/api/v1/usuarios", usuariosRouter);
app.use("/api/v1/contactos", contactosRouter);

app.get("/", (req, res) => {
  res.status(200).json({ message: "API de EntreParticulares funcionando" });
});

app.listen(process.env.PORT, () => {
  console.log("servidor levantado");
});