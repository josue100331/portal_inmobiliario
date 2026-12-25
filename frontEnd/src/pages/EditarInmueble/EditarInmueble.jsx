import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import { api } from "../../services/api";
import { useAuth } from "../../hooks/useAuth";
import FormularioInmueble from "../../components/FormularioInmueble/FormularioInmueble";

function EditarInmueble() {
  const { id } = useParams();
  const { usuario, token } = useAuth();
  const navigate = useNavigate();
  const [inmueble, setInmueble] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api(`/inmuebles/${id}`)
      .then(setInmueble)
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <p>{error}</p>;
  if (!inmueble) return <p>Cargando inmueble...</p>;

  const esDueno = inmueble.propietario?._id === usuario._id || usuario.rol === "admin";

  if (!esDueno) {
    return (
      <section>
        <h1>No puedes editar este anuncio</h1>
        <Link to="/mi-panel" className="boton boton--primario">
          Ir a mi panel
        </Link>
      </section>
    );
  }

  const guardar = async (datos) => {
    await api(`/inmuebles/${id}`, {
      method: "PUT",
      body: datos,
      token,
      isFormData: true,
    });

    await Swal.fire({
      icon: "success",
      title: "Cambios guardados",
      confirmButtonColor: "#3a7a06",
    });

    navigate(`/inmuebles/${id}`);
  };

  const valoresIniciales = {
    titulo: inmueble.titulo,
    tipo: inmueble.tipo,
    operacion: inmueble.operacion,
    precio: inmueble.precio,
    metros: inmueble.metros,
    habitaciones: inmueble.habitaciones ?? "",
    banos: inmueble.banos ?? "",
    planta: inmueble.planta ?? "",
    ascensor: inmueble.ascensor,
    direccion: inmueble.direccion,
    ciudad: inmueble.ciudad,
    barrio: inmueble.barrio?._id || "",
    descripcion: inmueble.descripcion || "",
  };

  return (
    <section className="pagina-formulario">
      <h1>Editar anuncio</h1>
      <p className="pagina-formulario__subtitulo">
        Si no subes una foto nueva, se mantiene la actual.
      </p>
      <FormularioInmueble
        valoresIniciales={valoresIniciales}
        imagenActual={inmueble.imagen}
        textoBoton="Guardar cambios"
        onEnviar={guardar}
      />
    </section>
  );
}

export default EditarInmueble;
