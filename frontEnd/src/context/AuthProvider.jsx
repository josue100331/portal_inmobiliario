import { useState } from "react";
import { api } from "../services/api";
import { AuthContext } from "./authContext";

function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    const guardado = localStorage.getItem("usuario");
    return guardado ? JSON.parse(guardado) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("token"));

  const login = async (email, password) => {
    const datos = await api("/usuarios/login", {
      method: "POST",
      body: { email, password },
    });

    setUsuario(datos.usuario);
    setToken(datos.token);
    localStorage.setItem("usuario", JSON.stringify(datos.usuario));
    localStorage.setItem("token", datos.token);
  };

  const registro = async (datosRegistro) => {
    await api("/usuarios/registro", { method: "POST", body: datosRegistro });
    await login(datosRegistro.email, datosRegistro.password);
  };

  const logout = () => {
    setUsuario(null);
    setToken(null);
    localStorage.removeItem("usuario");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ usuario, token, login, registro, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
