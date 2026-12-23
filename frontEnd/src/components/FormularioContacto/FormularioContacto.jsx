import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import { api } from "../../services/api";
import { useAuth } from "../../hooks/useAuth";
import "./FormularioContacto.scss";

function FormularioContacto({ inmueble, propietario }) {
  const { usuario, token } = useAuth();
  const location = useLocation();
  const [mensaje, setMensaje] = useState(
    `Hola. Me interesa "${inmueble.titulo}". ¿Podríamos concertar una visita?`
  );
  const [enviando, setEnviando] = useState(false);

  const esMiAnuncio = usuario && propietario && usuario._id === propietario._id;

  const enviar = async (e) => {
    e.preventDefault();
    if (!mensaje.trim()) return;

    setEnviando(true);

    try {
      await api("/contactos", {
        method: "POST",
        body: { inmueble: inmueble._id, mensaje },
        token,
      });

      Swal.fire({
        icon: "success",
        title: "Mensaje enviado",
        text: `${propietario?.nombre || "El propietario"} recibirá tu mensaje y podrá contactarte.`,
        confirmButtonColor: "#0f766e",
      });
      setMensaje("");
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "No se ha podido enviar",
        text: err.message,
        confirmButtonColor: "#0f766e",
      });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="contacto">
      <div className="contacto__propietario">
        <div className="contacto__avatar">{propietario?.nombre?.charAt(0) || "?"}</div>
        <div>
          <span>Anunciado por</span>
          <strong>{propietario?.nombre || "Particular"}</strong>
        </div>
      </div>

      <p className="contacto__ahorro">Trato directo con el propietario. Sin comisiones.</p>

      {esMiAnuncio ? (
        <div className="contacto__aviso">
          <p>Este es tu anuncio.</p>
          <Link to="/mi-panel" className="boton boton--secundario">
            Gestionarlo en mi panel
          </Link>
        </div>
      ) : usuario ? (
        <form className="contacto__formulario" onSubmit={enviar}>
          {propietario?.telefono && (
            <a href={`tel:${propietario.telefono}`} className="contacto__telefono">
              📞 {propietario.telefono}
            </a>
          )}
          <label htmlFor="mensaje">Escribe al propietario</label>
          <textarea
            id="mensaje"
            rows="5"
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            required
          />
          <button className="boton boton--primario" disabled={enviando}>
            {enviando ? "Enviando..." : "Enviar mensaje"}
          </button>
        </form>
      ) : (
        <div className="contacto__aviso">
          <p>Inicia sesión para ver el teléfono y escribir al propietario.</p>
          <Link
            to="/login"
            state={{ desde: location.pathname }}
            className="boton boton--primario"
          >
            Iniciar sesión
          </Link>
        </div>
      )}
    </div>
  );
}

export default FormularioContacto;
