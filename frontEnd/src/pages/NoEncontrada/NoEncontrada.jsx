import { Link } from "react-router-dom";

function NoEncontrada() {
  return (
    <section>
      <h1>Página no encontrada</h1>
      <p>La página que buscas no existe o se ha movido.</p>
      <br />
      <Link to="/" className="boton boton--primario">
        Volver a los inmuebles
      </Link>
    </section>
  );
}

export default NoEncontrada;
