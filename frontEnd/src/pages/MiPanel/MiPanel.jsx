import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { api } from "../../services/api";
import { useAuth } from "../../hooks/useAuth";
import { formatearPrecio } from "../../utils/formato";
import sinFoto from "../../assets/sin-foto.svg";
import "./MiPanel.scss";

const formatearFecha = (fecha) =>
  new Date(fecha).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });

function MiPanel() {
  const { usuario, token } = useAuth();
  const [pestana, setPestana] = useState("anuncios");
  const [inmuebles, setInmuebles] = useState([]);
  const [mensajes, setMensajes] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    Promise.all([
      api("/inmuebles/mios", { token }),
      api("/contactos/recibidos", { token }),
    ])
      .then(([misInmuebles, misMensajes]) => {
        setInmuebles(misInmuebles);
        setMensajes(misMensajes);
      })
      .catch(() => {})
      .finally(() => setCargando(false));
  }, [token]);

  const borrar = async (inmueble) => {
    const respuesta = await Swal.fire({
      icon: "warning",
      title: "¿Eliminar este anuncio?",
      text: `"${inmueble.titulo}" dejará de estar visible. Esta acción no se puede deshacer.`,
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#dc2626",
    });

    if (!respuesta.isConfirmed) return;

    try {
      await api(`/inmuebles/${inmueble._id}`, { method: "DELETE", token });
      setInmuebles(inmuebles.filter((item) => item._id !== inmueble._id));
      Swal.fire({
        icon: "success",
        title: "Anuncio eliminado",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (err) {
      Swal.fire({ icon: "error", title: "No se ha podido eliminar", text: err.message });
    }
  };

  if (cargando) return <p>Cargando tu panel...</p>;

  return (
    <section className="panel">
      <div className="panel__cabecera">
        <div>
          <h1>Hola, {usuario.nombre.split(" ")[0]}</h1>
          <p>Gestiona tus anuncios y responde a los interesados.</p>
        </div>
        <Link to="/publicar" className="boton boton--primario">
          + Publicar inmueble
        </Link>
      </div>

      <div className="panel__pestanas">
        <button
          className={pestana === "anuncios" ? "activo" : ""}
          onClick={() => setPestana("anuncios")}
        >
          Mis anuncios ({inmuebles.length})
        </button>
        <button
          className={pestana === "mensajes" ? "activo" : ""}
          onClick={() => setPestana("mensajes")}
        >
          Mensajes recibidos ({mensajes.length})
        </button>
      </div>

      {pestana === "anuncios" && (
        <div className="panel__lista">
          {inmuebles.length === 0 && (
            <div className="panel__vacio">
              <p>Todavía no has publicado ningún inmueble.</p>
              <Link to="/publicar" className="boton boton--primario">
                Publicar mi primer anuncio
              </Link>
            </div>
          )}

          {inmuebles.map((inmueble) => (
            <div className="panel__anuncio" key={inmueble._id}>
              <img
                src={inmueble.imagen || sinFoto}
                alt={inmueble.titulo}
                onError={(e) => (e.currentTarget.src = sinFoto)}
              />
              <div className="panel__anuncio-info">
                <strong>{formatearPrecio(inmueble.precio, inmueble.operacion)}</strong>
                <span>{inmueble.titulo}</span>
                <small>
                  {inmueble.barrio?.nombre}, {inmueble.ciudad} · Publicado el{" "}
                  {formatearFecha(inmueble.createdAt)}
                </small>
              </div>
              <div className="panel__anuncio-acciones">
                <Link to={`/inmuebles/${inmueble._id}`} className="boton boton--secundario">
                  Ver
                </Link>
                <Link to={`/editar/${inmueble._id}`} className="boton boton--secundario">
                  Editar
                </Link>
                <button className="boton boton--peligro" onClick={() => borrar(inmueble)}>
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {pestana === "mensajes" && (
        <div className="panel__lista">
          {mensajes.length === 0 && (
            <div className="panel__vacio">
              <p>Aún no has recibido mensajes. Cuando alguien se interese por tus anuncios, lo verás aquí.</p>
            </div>
          )}

          {mensajes.map((contacto) => (
            <div className="panel__mensaje" key={contacto._id}>
              <div className="panel__mensaje-cabecera">
                <strong>{contacto.interesado?.nombre || "Usuario"}</strong>
                <small>{formatearFecha(contacto.fecha)}</small>
              </div>
              <p className="panel__mensaje-sobre">
                Sobre:{" "}
                <Link to={`/inmuebles/${contacto.inmueble?._id}`}>{contacto.inmueble?.titulo}</Link>
              </p>
              <p className="panel__mensaje-texto">{contacto.mensaje}</p>
              <div className="panel__mensaje-contacto">
                {contacto.interesado?.email && (
                  <a href={`mailto:${contacto.interesado.email}`}>✉️ {contacto.interesado.email}</a>
                )}
                {contacto.interesado?.telefono && (
                  <a href={`tel:${contacto.interesado.telefono}`}>📞 {contacto.interesado.telefono}</a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default MiPanel;
