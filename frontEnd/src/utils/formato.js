export const formatearPrecio = (precio, operacion) => {
  const numero = new Intl.NumberFormat("es-ES").format(precio);
  return operacion === "alquiler" ? `${numero} €/mes` : `${numero} €`;
};
