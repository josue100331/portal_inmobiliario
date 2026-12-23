import { useEffect, useState } from "react";
import { api } from "../../services/api";
import { TIPOS, CIUDADES } from "../../utils/opciones";
import "./FormularioInmueble.scss";

const VALORES_VACIOS = {
  titulo: "",
  tipo: "Piso",
  operacion: "venta",
  precio: "",
  metros: "",
  habitaciones: "",
  banos: "",
  planta: "",
  ascensor: false,
  direccion: "",
  ciudad: "Madrid",
  barrio: "",
  descripcion: "",
};

function FormularioInmueble({ valoresIniciales, imagenActual, textoBoton, onEnviar }) {
  const [form, setForm] = useState({ ...VALORES_VACIOS, ...valoresIniciales });
  const [barrios, setBarrios] = useState([]);
  const [imagen, setImagen] = useState(null);
  const [vistaPrevia, setVistaPrevia] = useState(imagenActual || "");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api(`/barrios?ciudad=${form.ciudad}`)
      .then(setBarrios)
      .catch(() => setBarrios([]));
  }, [form.ciudad]);

  const cambiar = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "ciudad") {
      setForm({ ...form, ciudad: value, barrio: "" });
    } else {
      setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    }
  };

  const cambiarImagen = (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;

    setImagen(archivo);
    setVistaPrevia(URL.createObjectURL(archivo));
  };

  const enviar = async (e) => {
    e.preventDefault();

    if (!form.barrio) {
      setError("Elige el barrio del inmueble");
      return;
    }

    const barrioElegido = barrios.find((barrio) => barrio._id === form.barrio);
    const datos = new FormData();

    Object.entries(form).forEach(([clave, valor]) => {
      if (valor !== "") datos.append(clave, valor);
    });

    if (barrioElegido) {
      datos.append("latitud", barrioElegido.latitud);
      datos.append("longitud", barrioElegido.longitud);
    }

    if (imagen) datos.append("imagen", imagen);

    setError("");
    setEnviando(true);

    try {
      await onEnviar(datos);
    } catch (err) {
      setError(err.message);
      setEnviando(false);
    }
  };

  return (
    <form className="form-inmueble" onSubmit={enviar}>
      {error && <p className="formulario__error">{error}</p>}

      <fieldset>
        <legend>Lo básico</legend>

        <div className="formulario__campo">
          <label htmlFor="titulo">Título del anuncio</label>
          <input
            id="titulo"
            name="titulo"
            placeholder="Ej: Piso luminoso con terraza"
            value={form.titulo}
            onChange={cambiar}
            required
          />
        </div>

        <div className="form-inmueble__fila">
          <div className="formulario__campo">
            <label htmlFor="operacion">Operación</label>
            <select id="operacion" name="operacion" value={form.operacion} onChange={cambiar}>
              <option value="venta">Venta</option>
              <option value="alquiler">Alquiler</option>
            </select>
          </div>

          <div className="formulario__campo">
            <label htmlFor="tipo">Tipo</label>
            <select id="tipo" name="tipo" value={form.tipo} onChange={cambiar}>
              {TIPOS.map((tipo) => (
                <option key={tipo} value={tipo}>
                  {tipo}
                </option>
              ))}
            </select>
          </div>

          <div className="formulario__campo">
            <label htmlFor="precio">
              Precio {form.operacion === "alquiler" ? "(€/mes)" : "(€)"}
            </label>
            <input
              id="precio"
              name="precio"
              type="number"
              min="0"
              value={form.precio}
              onChange={cambiar}
              required
            />
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend>Características</legend>

        <div className="form-inmueble__fila">
          <div className="formulario__campo">
            <label htmlFor="metros">Metros (m²)</label>
            <input
              id="metros"
              name="metros"
              type="number"
              min="1"
              value={form.metros}
              onChange={cambiar}
              required
            />
          </div>

          <div className="formulario__campo">
            <label htmlFor="habitaciones">Habitaciones</label>
            <input
              id="habitaciones"
              name="habitaciones"
              type="number"
              min="0"
              value={form.habitaciones}
              onChange={cambiar}
            />
          </div>

          <div className="formulario__campo">
            <label htmlFor="banos">Baños</label>
            <input
              id="banos"
              name="banos"
              type="number"
              min="0"
              value={form.banos}
              onChange={cambiar}
            />
          </div>

          <div className="formulario__campo">
            <label htmlFor="planta">Planta</label>
            <input
              id="planta"
              name="planta"
              type="number"
              min="0"
              value={form.planta}
              onChange={cambiar}
            />
          </div>
        </div>

        <label className="form-inmueble__check">
          <input type="checkbox" name="ascensor" checked={form.ascensor} onChange={cambiar} />
          Tiene ascensor
        </label>
      </fieldset>

      <fieldset>
        <legend>Ubicación</legend>

        <div className="form-inmueble__fila">
          <div className="formulario__campo">
            <label htmlFor="ciudad">Ciudad</label>
            <select id="ciudad" name="ciudad" value={form.ciudad} onChange={cambiar}>
              {CIUDADES.map((ciudad) => (
                <option key={ciudad} value={ciudad}>
                  {ciudad}
                </option>
              ))}
            </select>
          </div>

          <div className="formulario__campo">
            <label htmlFor="barrio">Barrio</label>
            <select id="barrio" name="barrio" value={form.barrio} onChange={cambiar} required>
              <option value="">Elige un barrio</option>
              {barrios.map((barrio) => (
                <option key={barrio._id} value={barrio._id}>
                  {barrio.nombre}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="formulario__campo">
          <label htmlFor="direccion">Dirección</label>
          <input
            id="direccion"
            name="direccion"
            placeholder="Ej: Calle Goya 10"
            value={form.direccion}
            onChange={cambiar}
            required
          />
        </div>
      </fieldset>

      <fieldset>
        <legend>Descripción y foto</legend>

        <div className="formulario__campo">
          <label htmlFor="descripcion">Descripción</label>
          <textarea
            id="descripcion"
            name="descripcion"
            rows="5"
            placeholder="Cuenta lo mejor de tu inmueble: luz, reforma, zona, transporte..."
            value={form.descripcion}
            onChange={cambiar}
          />
        </div>

        <div className="formulario__campo">
          <label htmlFor="imagen">Foto principal</label>
          <input
            id="imagen"
            type="file"
            accept="image/jpeg, image/png, image/webp"
            onChange={cambiarImagen}
          />
        </div>

        {vistaPrevia && (
          <img className="form-inmueble__vista-previa" src={vistaPrevia} alt="Vista previa" />
        )}
      </fieldset>

      <button className="boton boton--primario" disabled={enviando}>
        {enviando ? "Guardando..." : textoBoton}
      </button>
    </form>
  );
}

export default FormularioInmueble;
