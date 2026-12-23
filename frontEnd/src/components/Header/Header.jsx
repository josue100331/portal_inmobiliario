import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import "./Header.scss";

function Header() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  const cerrarSesion = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="header">
      <div className="header__contenedor">
        <Link to="/" className="header__logo">
          Entre<span>Particulares</span>
        </Link>

        <nav className="header__nav">
          <NavLink to="/" end>
            Inmuebles
          </NavLink>

          {usuario ? (
            <>
              <NavLink to="/mi-panel">Mi panel</NavLink>
              <span className="header__saludo">Hola, {usuario.nombre.split(" ")[0]}</span>
              <button className="header__salir" onClick={cerrarSesion}>
                Salir
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">Entrar</NavLink>
              <NavLink to="/registro">Registrarse</NavLink>
            </>
          )}

          <Link to="/publicar" className="boton boton--primario">
            Publicar gratis
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
