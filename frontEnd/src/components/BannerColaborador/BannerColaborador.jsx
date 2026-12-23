import { colaboradores } from "../../data/colaboradores";
import "./BannerColaborador.scss";

const elegirColaborador = (semilla) => colaboradores[semilla % colaboradores.length];

function BannerColaborador({ posicion = 0, horizontal = false }) {
  const colaborador = elegirColaborador(posicion);

  return (
    <aside className={`banner ${horizontal ? "banner--horizontal" : ""}`}>
      <span className="banner__etiqueta">Colaborador · {colaborador.categoria}</span>
      <div className="banner__cuerpo">
        <span className="banner__icono">{colaborador.icono}</span>
        <div>
          <strong>{colaborador.titulo}</strong>
          <p>{colaborador.texto}</p>
        </div>
      </div>
      <a href="mailto:colaboradores@entreparticulares.com" className="banner__anunciate">
        ¿Tienes un negocio? Anúnciate aquí
      </a>
    </aside>
  );
}

export default BannerColaborador;
