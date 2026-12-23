import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { api } from "../../services/api";
import { useAuth } from "../../hooks/useAuth";
import FormularioInmueble from "../../components/FormularioInmueble/FormularioInmueble";

function Publicar() {
  const { token } = useAuth();
  const navigate = useNavigate();

  const publicar = async (datos) => {
    const nuevoInmueble = await api("/inmuebles", {
      method: "POST",
      body: datos,
      token,
      isFormData: true,
    });

    await Swal.fire({
      icon: "success",
      title: "¡Anuncio publicado!",
      text: "Tu inmueble ya es visible para todo el mundo. Sin comisiones.",
      confirmButtonColor: "#0f766e",
    });

    navigate(`/inmuebles/${nuevoInmueble._id}`);
  };

  return (
    <section className="pagina-formulario">
      <h1>Publica tu inmueble gratis</h1>
      <p className="pagina-formulario__subtitulo">
        Rellena los datos y los interesados te escribirán directamente.
      </p>
      <FormularioInmueble textoBoton="Publicar anuncio" onEnviar={publicar} />
    </section>
  );
}

export default Publicar;
