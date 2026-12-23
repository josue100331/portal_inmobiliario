import { useEffect, useState } from "react";
import { api } from "../../services/api";
import "./Filtros.scss";

function Filtros({ filtros, setFiltros }) {
  const [barrios, setBarrios] = useState([]);

  useEffect(() => {
    if (!filtros.ciudad) return;

    api(`/barrios?ciudad=${filtros.ciudad}`)
      .then(setBarrios)
      .catch(() => setBarrios([]));
  }, [filtros.ciudad]);

  const barriosDeLaCiudad = filtros.ciudad ? barrios : [];

  const cambiar = (e) => {
    const { name, value } = e.target;

    if (name === "ciudad") {
      setFiltros({ ...filtros, ciudad: value, barrio: "" });
    } else {
      setFiltros({ ...filtros, [name]: value });
    }
  };

  return (
    <form className="filtros" onSubmit={(e) => e.preventDefault()}>
      <select name="operacion" value={filtros.operacion} onChange={cambiar}>
        <option value="">Operación</option>
        <option value="venta">Comprar</option>
        <option value="alquiler">Alquilar</option>
      </select>

      <select name="ciudad" value={filtros.ciudad} onChange={cambiar}>
        <option value="">Todas las ciudades</option>
        <option value="Madrid">Madrid</option>
        <option value="Barcelona">Barcelona</option>
      </select>

      <select name="barrio" value={filtros.barrio} onChange={cambiar} disabled={!filtros.ciudad}>
        <option value="">{filtros.ciudad ? "Todos los barrios" : "Elige ciudad"}</option>
        {barriosDeLaCiudad.map((barrio) => (
          <option key={barrio._id} value={barrio._id}>
            {barrio.nombre}
          </option>
        ))}
      </select>

      <select name="tipo" value={filtros.tipo} onChange={cambiar}>
        <option value="">Cualquier tipo</option>
        <option value="Piso">Piso</option>
        <option value="Ático">Ático</option>
        <option value="Estudio">Estudio</option>
        <option value="Dúplex">Dúplex</option>
        <option value="Bajo">Bajo</option>
      </select>

      <input
        type="number"
        name="precioMin"
        placeholder="Precio mín."
        min="0"
        value={filtros.precioMin}
        onChange={cambiar}
      />

      <input
        type="number"
        name="precioMax"
        placeholder="Precio máx."
        min="0"
        value={filtros.precioMax}
        onChange={cambiar}
      />
    </form>
  );
}

export default Filtros;
