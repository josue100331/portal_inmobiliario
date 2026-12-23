import { Link } from "react-router-dom";
import { formatearPrecio } from "../../utils/formato";
import sinFoto from "../../assets/sin-foto.svg";
import "./TarjetaInmueble.scss";

function TarjetaInmueble({ inmueble }) {
  const { _id, titulo, imagen, precio, operacion, metros, habitaciones, banos, barrio, ciudad } =
    inmueble;

  return (
    <Link to={`/inmuebles/${_id}`} className="tarjeta">
      <div className="tarjeta__imagen">
        <img
          src={imagen || sinFoto}
          alt={titulo}
          loading="lazy"
          onError={(e) => (e.currentTarget.src = sinFoto)}
        />
        <span className={`tarjeta__etiqueta tarjeta__etiqueta--${operacion}`}>
          {operacion === "venta" ? "En venta" : "En alquiler"}
        </span>
      </div>

      <div className="tarjeta__info">
        <p className="tarjeta__precio">{formatearPrecio(precio, operacion)}</p>
        <h3 className="tarjeta__titulo">{titulo}</h3>
        <p className="tarjeta__zona">
          {barrio?.nombre ? `${barrio.nombre} · ` : ""}
          {ciudad}
        </p>
        <ul className="tarjeta__datos">
          <li>{metros} m²</li>
          {habitaciones > 0 && <li>{habitaciones} hab.</li>}
          {banos > 0 && <li>{banos} {banos === 1 ? "baño" : "baños"}</li>}
        </ul>
      </div>
    </Link>
  );
}

export default TarjetaInmueble;
