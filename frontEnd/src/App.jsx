import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import RutaProtegida from "./components/RutaProtegida/RutaProtegida";
import Inicio from "./pages/Inicio/Inicio";
import DetalleInmueble from "./pages/DetalleInmueble/DetalleInmueble";
import Login from "./pages/Login/Login";
import Registro from "./pages/Registro/Registro";
import Publicar from "./pages/Publicar/Publicar";
import MiPanel from "./pages/MiPanel/MiPanel";
import EditarInmueble from "./pages/EditarInmueble/EditarInmueble";
import NoEncontrada from "./pages/NoEncontrada/NoEncontrada";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="inmuebles/:id" element={<DetalleInmueble />} />
        <Route path="login" element={<Login />} />
        <Route path="registro" element={<Registro />} />
        <Route
          path="publicar"
          element={
            <RutaProtegida>
              <Publicar />
            </RutaProtegida>
          }
        />
        <Route
          path="editar/:id"
          element={
            <RutaProtegida>
              <EditarInmueble />
            </RutaProtegida>
          }
        />
        <Route
          path="mi-panel"
          element={
            <RutaProtegida>
              <MiPanel />
            </RutaProtegida>
          }
        />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  );
}

export default App;
