import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const enviar = async (e) => {
    e.preventDefault();
    setError("");
    setCargando(true);

    try {
      await login(email, password);
      navigate(location.state?.desde || "/");
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <form className="formulario" onSubmit={enviar}>
      <h1>Iniciar sesión</h1>
      <p className="formulario__subtitulo">Entra para publicar tu inmueble o contactar con propietarios.</p>

      {error && <p className="formulario__error">{error}</p>}

      <div className="formulario__campo">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className="formulario__campo">
        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <button className="boton boton--primario" disabled={cargando}>
        {cargando ? "Entrando..." : "Entrar"}
      </button>

      <p className="formulario__demo">
        Usuario de prueba: laura.martin@example.com · Contraseña: 123456
      </p>

      <p className="formulario__pie">
        ¿No tienes cuenta? <Link to="/registro">Regístrate gratis</Link>
      </p>
    </form>
  );
}

export default Login;
