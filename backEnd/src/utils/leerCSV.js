const fs = require("fs");

const leerCSV = (ruta) => {
  
  const data = fs.readFileSync(ruta, "utf-8").replace(/^\uFEFF/, "");


  const lista = data.split(/\r?\n/).filter((linea) => linea.trim() !== "");

 
  const cabeceras = lista[0].split(",");
  const filas = lista.slice(1);


  const objetos = [];

  filas.forEach((fila) => {
    const valores = fila.split(",");
    const objeto = {};

    for (let i = 0; i < cabeceras.length; i++) {
      objeto[cabeceras[i]] = valores[i];
    }

    objetos.push(objeto);
  });

  // 5. Devolver el array de objetos
  return objetos;
};

module.exports = { leerCSV };