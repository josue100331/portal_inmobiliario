import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { Link } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import { formatearPrecio } from "../../utils/formato";
import "./Mapa.scss";

const CENTRO_ESPANA = [40.2, -3.7];

const precioCorto = (precio, operacion) => {
  if (operacion === "alquiler") return `${precio} €`;
  if (precio >= 1000000) return `${(precio / 1000000).toFixed(1)}M €`;
  return `${Math.round(precio / 1000)}k €`;
};

const crearIcono = (inmueble) =>
  L.divIcon({
    className: "",
    html: `<span class="mapa__pin mapa__pin--${inmueble.operacion}">${precioCorto(
      inmueble.precio,
      inmueble.operacion
    )}</span>`,
    iconSize: null,
  });

function AjustarVista({ inmuebles }) {
  const map = useMap();

  useEffect(() => {
    const puntos = inmuebles.map((inmueble) => [inmueble.latitud, inmueble.longitud]);

    if (puntos.length === 1) {
      map.setView(puntos[0], 15);
    } else if (puntos.length > 1) {
      map.fitBounds(puntos, { padding: [40, 40] });
    }
  }, [inmuebles, map]);

  return null;
}

function Mapa({ inmuebles, altura = "600px" }) {
  const conUbicacion = inmuebles.filter((inmueble) => inmueble.latitud && inmueble.longitud);

  return (
    <div className="mapa" style={{ height: altura }}>
      <MapContainer center={CENTRO_ESPANA} zoom={6} scrollWheelZoom={true}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {conUbicacion.map((inmueble) => (
          <Marker
            key={inmueble._id}
            position={[inmueble.latitud, inmueble.longitud]}
            icon={crearIcono(inmueble)}
          >
            <Popup>
              <div className="mapa__popup">
                <strong>{formatearPrecio(inmueble.precio, inmueble.operacion)}</strong>
                <span>{inmueble.titulo}</span>
                <Link to={`/inmuebles/${inmueble._id}`}>Ver inmueble</Link>
              </div>
            </Popup>
          </Marker>
        ))}

        <AjustarVista inmuebles={conUbicacion} />
      </MapContainer>
    </div>
  );
}

export default Mapa;
