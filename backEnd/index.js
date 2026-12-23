require("dotenv").config();
const cors = require("cors");
const barriosRouter = require("./src/api/routes/barrio");

const inmueblesRouter = require("./src/api/routes/inmueble");

const usuariosRouter = require("./src/api/routes/usuario");

const contactosRouter = require("./src/api/routes/contacto");


const express = require("express");
const { connectDB } = require("./src/config/db");


const app = express();


app.use(express.json());
app.use(cors());

connectDB();
app.use("/api/v1/inmuebles", inmueblesRouter);
app.use("/api/v1/barrios", barriosRouter);
app.use("/api/v1/usuarios", usuariosRouter);
app.use("/api/v1/contactos", contactosRouter);


app.listen(process.env.PORT, () => {
    console.log("servidor levantado")
})