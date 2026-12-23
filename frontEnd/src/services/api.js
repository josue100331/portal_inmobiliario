const API_URL = import.meta.env.VITE_API_URL;

export const api = async (endpoint, { method = "GET", body, token, isFormData = false } = {}) => {
  const headers = {};

  if (body && !isFormData) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const respuesta = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: isFormData ? body : body ? JSON.stringify(body) : undefined,
  });

  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.message || "Error en la petición");
  }

  return datos;
};
