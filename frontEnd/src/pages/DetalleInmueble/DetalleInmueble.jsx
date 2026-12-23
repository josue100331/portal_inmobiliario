import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../../services/api";
import { formatearPrecio } from "../../utils/formato";
import Mapa from "../../components/Mapa/Mapa";
import FormularioContacto from "../../components/FormularioContacto/FormularioContacto";
import BannerColaborador from "../../components/BannerColaborador/BannerColaborador";
import sinFoto from "../../assets/sin-foto.svg";
import "./DetalleInmueble.scss";

function DetalleInmueble() {
  const { id } = useParams();
  const [inmueble, setInmueble] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let activo = true;

    api(`/inmuebles/${id}`)
      .then((datos) => {
        if (activo) setInmueble(datos);
      })
      .catch((err) => {
        if (activo) setError(err.message);
      })
      .finally(() => {
        if (activo) setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, [id]);

  if (cargando) return <p className="detalle__mensaje">Cargando inmueble...</p>;

  if (error || !inmueble) {
    return (
      <div className="detalle__mensaje">
        <p>No hemos encontrado este inmueble.</p>
        <Link to="/" className="boton boton--primario">
          Volver a los inmuebles
        </Link>
      </div>
    );
  }

  const {
    titulo,
    imagen,
    precio,
    operacion,
    tipo,
    metros,
    habitaciones,
    banos,
    planta,
    ascensor,
    direccion,
    ciudad,
    descripcion,
    barrio,
    propietario,
  } = inmueble;

  const datos = [
    { etiqueta: "Tipo", valor: tipo },
    { etiqueta: "Superficie", valor: `${metros} m²` },
    { etiqueta: "Habitaciones", valor: habitaciones },
    { etiqueta: "Baños", valor: banos },
    { etiqueta: "Planta", valor: planta === 0 ? "Bajo" : planta },
    { etiqueta: "Ascensor", valor: ascensor ? "Sí" : "No" },
  ].filter((dato) => dato.valor !== undefined && dato.valor !== null);

  return (
    <article className="detalle">
      <Link to="/" className="detalle__volver">
        ← Volver a los inmuebles
      </Link>

      <div className="detalle__imagen">
        <img
          src={imagen || sinFoto}
          alt={titulo}
          onError={(e) => (e.currentTarget.src = sinFoto)}
        />
        <span className={`detalle__etiqueta detalle__etiqueta--${operacion}`}>
          {operacion === "venta" ? "En venta" : "En alquiler"}
        </span>
      </div>

      <div className="detalle__contenido">
        <div className="detalle__principal">
          <p className="detalle__precio">{formatearPrecio(precio, operacion)}</p>
          <h1>{titulo}</h1>
          <p className="detalle__direccion">
            {direccion} · {barrio?.nombre ? `${barrio.nombre}, ` : ""}
            {ciudad}
          </p>

          <ul className="detalle__datos">
            {datos.map((dato) => (
              <li key={dato.etiqueta}>
                <span>{dato.etiqueta}</span>
                <strong>{dato.valor}</strong>
              </li>
            ))}
          </ul>

          {descripcion && (
            <section className="detalle__seccion">
              <h2>Descripción</h2>
              <p>{descripcion}</p>
            </section>
          )}

          <section className="detalle__seccion">
            <h2>Ubicación</h2>
            <Mapa inmuebles={[inmueble]} altura="320px" />
          </section>
        </div>

        <aside className="detalle__lateral">
          <FormularioContacto inmueble={inmueble} propietario={propietario} />
          <BannerColaborador posicion={operacion === "venta" ? 0 : 1} />
        </aside>
      </div>
    </article>
  );
}

export default DetalleInmueble;
