import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import validator from "validator";
import { useAuth } from "../../hooks/useAuth";

function Registro() {
  const { registro } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    password: "",
    confirmar: "",
  });
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const cambiar = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validar = () => {
    if (form.nombre.trim().length < 2) return "Escribe tu nombre";
    if (!validator.isEmail(form.email)) return "El email no es válido";
    if (form.telefono && !validator.isMobilePhone(form.telefono, "es-ES")) {
      return "El teléfono no es válido";
    }
    if (!validator.isLength(form.password, { min: 6 })) {
      return "La contraseña debe tener al menos 6 caracteres";
    }
    if (form.password !== form.confirmar) return "Las contraseñas no coinciden";
    return "";
  };

  const enviar = async (e) => {
    e.preventDefault();

    const mensajeError = validar();
    if (mensajeError) {
      setError(mensajeError);
      return;
    }

    setError("");
    setCargando(true);

    try {
      await registro({
        nombre: form.nombre,
        email: form.email,
        telefono: form.telefono,
        password: form.password,
      });
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <h1>Crear cuenta</h1>
      <p className="formulario__subtitulo">Publica tu inmueble gratis y sin comisiones.</p>

      {error && <p className="formulario__error">{error}</p>}

      <div className="formulario__campo">
        <label htmlFor="nombre">Nombre</label>
        <input id="nombre" name="nombre" value={form.nombre} onChange={cambiar} />
      </div>

      <div className="formulario__campo">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={form.email} onChange={cambiar} />
      </div>

      <div className="formulario__campo">
        <label htmlFor="telefono">Teléfono (opcional)</label>
        <input id="telefono" name="telefono" type="tel" value={form.telefono} onChange={cambiar} />
      </div>

      <div className="formulario__campo">
        <label htmlFor="password">Contraseña</label>
        <input id="password" name="password" type="password" value={form.password} onChange={cambiar} />
      </div>

      <div className="formulario__campo">
        <label htmlFor="confirmar">Repite la contraseña</label>
        <input id="confirmar" name="confirmar" type="password" value={form.confirmar} onChange={cambiar} />
      </div>

      <button className="boton boton--primario" disabled={cargando}>
        {cargando ? "Creando cuenta..." : "Crear cuenta"}
      </button>

      <p className="formulario__pie">
        ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
      </p>
    </form>
  );
}

export default Registro;
