import { Fragment, useEffect, useState } from "react";
import { api } from "../../services/api";
import Filtros from "../../components/Filtros/Filtros";
import { FILTROS_INICIALES } from "../../utils/filtros";
import TarjetaInmueble from "../../components/TarjetaInmueble/TarjetaInmueble";
import Mapa from "../../components/Mapa/Mapa";
import BannerColaborador from "../../components/BannerColaborador/BannerColaborador";
import "./Inicio.scss";

const crearQuery = (filtros) => {
  const params = new URLSearchParams();

  Object.entries(filtros).forEach(([clave, valor]) => {
    if (valor !== "") params.append(clave, valor);
  });

  const query = params.toString();
  return query ? `?${query}` : "";
};

function Inicio() {
  const [filtros, setFiltros] = useState(FILTROS_INICIALES);
  const [inmuebles, setInmuebles] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [vista, setVista] = useState("lista");

  useEffect(() => {
    let activo = true;

    api(`/inmuebles${crearQuery(filtros)}`)
      .then((datos) => {
        if (activo) setInmuebles(datos);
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
  }, [filtros]);

  const cambiarFiltros = (nuevosFiltros) => {
    setCargando(true);
    setError("");
    setFiltros(nuevosFiltros);
  };

  const hayFiltros = Object.values(filtros).some((valor) => valor !== "");

  return (
    <section className="inicio">
      <div className="inicio__hero">
        <h1>Compra, vende y alquila entre particulares</h1>
        <p>Sin agencias y sin comisiones. Habla directamente con el propietario.</p>
      </div>

      <Filtros filtros={filtros} setFiltros={cambiarFiltros} />

      <div className="inicio__cabecera">
        <p>
          {cargando
            ? "Buscando inmuebles..."
            : `${inmuebles.length} ${inmuebles.length === 1 ? "inmueble" : "inmuebles"}`}
        </p>
        <div className="inicio__acciones">
          {hayFiltros && (
            <button className="inicio__limpiar" onClick={() => cambiarFiltros(FILTROS_INICIALES)}>
              Quitar filtros
            </button>
          )}
          <div className="inicio__vistas">
            <button
              className={vista === "lista" ? "activo" : ""}
              onClick={() => setVista("lista")}
            >
              Lista
            </button>
            <button className={vista === "mapa" ? "activo" : ""} onClick={() => setVista("mapa")}>
              Mapa
            </button>
          </div>
        </div>
      </div>

      {error && <p className="inicio__mensaje inicio__mensaje--error">{error}</p>}

      {!cargando && !error && inmuebles.length === 0 && (
        <p className="inicio__mensaje">No hay inmuebles con estos filtros. Prueba a cambiarlos.</p>
      )}

      {vista === "mapa" ? (
        <Mapa inmuebles={inmuebles} />
      ) : (
        <div className="inicio__grid">
          {inmuebles.map((inmueble, indice) => (
            <Fragment key={inmueble._id}>
              <TarjetaInmueble inmueble={inmueble} />
              {(indice + 1) % 9 === 0 && <BannerColaborador posicion={Math.floor(indice / 9)} horizontal />}
            </Fragment>
          ))}
        </div>
      )}
    </section>
  );
}

export default Inicio;
