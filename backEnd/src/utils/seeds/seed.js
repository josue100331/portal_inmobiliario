require("dotenv").config();
const path = require("path");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const { leerCSV } = require("../leerCSV");
const Barrio = require("../../api/models/barrio");
const Usuario = require("../../api/models/usuario");
const Inmueble = require("../../api/models/inmueble");
const Contacto = require("../../api/models/contacto");

const rutaData = (archivo) => path.join(__dirname, "../../../data", archivo);


const PASSWORD_PRUEBA = "123456";

const lanzarSemilla = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("Conectado a la BBDD");

    // 1. Vaciar las colecciones para no duplicar datos si se lanza dos veces
    await Contacto.deleteMany();
    await Inmueble.deleteMany();
    await Usuario.deleteMany();
    await Barrio.deleteMany();
    console.log("Colecciones vaciadas");

    const barriosCSV = leerCSV(rutaData("barrios.csv"));

    const barrios = await Barrio.insertMany(
      barriosCSV.map((b) => ({
        nombre: b.nombre,
        distrito: b.distrito,
        ciudad: b.ciudad,
        latitud: Number(b.latitud),
        longitud: Number(b.longitud),
      }))
    );

   
    const mapaBarrios = {};
    barriosCSV.forEach((b, i) => {
      mapaBarrios[b.idBarrio] = barrios[i]._id;
    });
    console.log(`${barrios.length} barrios creados`);

    const usuariosCSV = leerCSV(rutaData("usuarios.csv"));
    const passwordEncriptada = await bcrypt.hash(PASSWORD_PRUEBA, 10);

    const usuarios = await Usuario.insertMany(
      usuariosCSV.map((u) => ({
        nombre: u.nombre,
        email: u.email,
        telefono: u.telefono,
        password: passwordEncriptada,
        rol: "user",
      }))
    );

    const mapaUsuarios = {};
    usuariosCSV.forEach((u, i) => {
      mapaUsuarios[u.idUsuario] = usuarios[i]._id;
    });

   
    await Usuario.create({
      nombre: "Administrador",
      email: "admin@example.com",
      password: passwordEncriptada,
      rol: "admin",
    });
    console.log(`${usuarios.length} usuarios + 1 admin creados`);

    const inmueblesCSV = leerCSV(rutaData("inmuebles.csv"));

    const inmuebles = await Inmueble.insertMany(
      inmueblesCSV.map((inm) => ({
        titulo: inm.titulo,
        tipo: inm.tipo,
        operacion: inm.operacion,
        precio: Number(inm.precio),
        metros: Number(inm.metros),
        habitaciones: Number(inm.habitaciones),
        banos: Number(inm.banos),
        planta: Number(inm.planta),
        ascensor: inm.ascensor === "true",
        direccion: inm.direccion,
        ciudad: inm.ciudad,
        descripcion: inm.descripcion,
        imagen: inm.imagen,
        latitud: Number(inm.latitud),
        longitud: Number(inm.longitud),
        barrio: mapaBarrios[inm.idBarrio],
        propietario: mapaUsuarios[inm.idPropietario],
      }))
    );

    const mapaInmuebles = {};
    inmueblesCSV.forEach((inm, i) => {
      mapaInmuebles[inm.idInmueble] = inmuebles[i]._id;
    });
    console.log(`${inmuebles.length} inmuebles creados`);


    const contactosCSV = leerCSV(rutaData("contactos.csv"));

    const contactos = await Contacto.insertMany(
      contactosCSV.map((c) => ({
        inmueble: mapaInmuebles[c.idInmueble],
        interesado: mapaUsuarios[c.idInteresado],
        mensaje: c.mensaje,
        fecha: new Date(c.fecha),
      }))
    );
    console.log(`${contactos.length} contactos creados`);

    console.log("✅ Semilla completada");
  } catch (error) {
    console.log("❌ Error en la semilla:", error);
  } finally {
    await mongoose.disconnect();
    console.log("Desconectado de la BBDD");
  }
};

lanzarSemilla();