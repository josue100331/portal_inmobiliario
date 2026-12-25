# EntreParticulares

**Compra, vende y alquila entre particulares. Sin agencias y sin comisiones.**

Portal inmobiliario Full Stack (Node.js + React) donde los propietarios publican sus inmuebles gratis y los interesados contactan directamente con ellos.

- **Web:** https://nuanced-darkgray-snake-21.hostingersite.com
- **API:** https://iconic-powderblue-heron-52.hostingersite.com

### Usuarios de prueba

| Rol | Email | Contraseña |
|---|---|---|
| Usuario | `laura.martin@example.com` | `123456` |
| Administrador | `admin@example.com` | `123456` |

Todos los usuarios de la semilla usan la contraseña `123456`.

---

## El problema

Cuando alguien vende o alquila su vivienda a través de una agencia, paga una comisión que en una venta suele ser de miles de euros, y en un alquiler, a menudo, una mensualidad. Muchos propietarios querrían hacerlo por su cuenta, pero los grandes portales están pensados para profesionales y cobran a los particulares por anunciarse.

**EntreParticulares** es un portal **solo para particulares** y **totalmente gratuito**:

- El propietario publica su inmueble sin pagar nada.
- El interesado habla directamente con el propietario.
- Nadie paga comisión.

### Público objetivo

- **Propietarios particulares** que quieren vender o alquilar sin agencia y ahorrarse la comisión.
- **Compradores e inquilinos** que prefieren tratar directamente con el dueño.

### Modelo de negocio

La plataforma es gratis para los usuarios y se financia con **banners de colaboradores**: servicios que necesita quien compra, vende o alquila (hipotecas, mudanzas, reformas, notaría y gestoría). Son anunciantes cuyo público coincide exactamente con el de la web.

---

## Funcionalidades

**Sin registrarse**
- Listado de inmuebles con **filtros**: operación (venta o alquiler), ciudad, barrio, tipo y rango de precio.
- **Mapa interactivo** con todos los inmuebles y su precio en cada chincheta.
- Ficha de cada inmueble con fotos, características, descripción y ubicación en el mapa.

**Con cuenta de usuario**
- Registro e inicio de sesión.
- **Publicar** un inmueble con foto, que se sube a Cloudinary.
- **Editar** y **eliminar** sus propios anuncios.
- **Contactar** con otros propietarios desde la ficha del inmueble.
- **Mi panel**: sus anuncios y los mensajes recibidos de los interesados.

**Administrador**
- Puede editar o eliminar cualquier anuncio, para moderar el contenido.

---

## Decisiones de UX/UI y su porqué

- **Ver sin registrarse, registrarse para actuar.** Cualquiera puede buscar pisos sin crear una cuenta, para no poner barreras a quien solo está mirando. Para publicar o contactar sí hace falta cuenta.
- **El teléfono del propietario solo es visible con sesión iniciada.** Protege a los particulares de bots y spam.
- **Mensaje de contacto ya redactado.** El formulario aparece con un mensaje de ejemplo que menciona el inmueble, para que contactar cueste un solo clic.
- **Lista y mapa.** Al buscar vivienda, la ubicación es tan importante como el precio, así que se puede cambiar entre la vista de lista y la de mapa.
- **Barrios dependientes de la ciudad.** Al elegir ciudad, el filtro de barrios solo muestra los de esa ciudad, para evitar búsquedas sin resultados.
- **Confirmación antes de borrar.** Eliminar un anuncio no se puede deshacer, así que se pide confirmación.
- **Fotos uniformes.** Todas las fotos se recortan automáticamente a formato horizontal al subirlas, para que el listado se vea ordenado aunque los usuarios suban fotos verticales del móvil.
- **Accesibilidad del color.** El verde lima de la marca se usa solo como fondo con texto oscuro, y para los textos en verde se usa un tono más oscuro, que cumple el contraste mínimo recomendado (WCAG AA).
- **Diseño responsive**, adaptado a móvil.

---

## Tecnologías

### Backend
- **Node.js** y **Express**
- **MongoDB Atlas** con **Mongoose**
- **bcrypt**: encriptación de contraseñas
- **jsonwebtoken**: autenticación con JWT
- **Cloudinary**, **multer** y **multer-storage-cloudinary**: subida de imágenes
- **cors** y **dotenv**

### Frontend
- **React** con **Vite**
- **React Router**: rutas y rutas protegidas
- **Context API** (`useContext`): sesión del usuario compartida en toda la app
- **SCSS**: variables, anidamiento y metodología BEM
- **react-leaflet** y **Leaflet**: mapas con OpenStreetMap *(librería no vista en el curso)*
- **SweetAlert2**: avisos y confirmaciones
- **Validator.js**: validación del formulario de registro

### Despliegue
- **Hostinger** (web apps de Node.js conectadas a GitHub, con despliegue automático en cada push)

---

## Base de datos

### Colecciones y relaciones

```
Usuario ─────┐
             │ propietario
Barrio ──────┼──► Inmueble ◄──── inmueble ──┐
    barrio   │                              │
             └──────── interesado ──► Contacto
```

| Colección | Campos principales | Relaciones |
|---|---|---|
| **Usuario** | nombre, email (único), password (encriptada), teléfono, imagen, rol (`user` / `admin`) | — |
| **Barrio** | nombre, distrito, ciudad, latitud, longitud | — |
| **Inmueble** | título, tipo, operación, precio, metros, habitaciones, baños, planta, ascensor, dirección, ciudad, descripción, imagen, coordenadas | `barrio` → Barrio, `propietario` → Usuario |
| **Contacto** | mensaje, fecha | `inmueble` → Inmueble, `interesado` → Usuario |

### Semilla

Los datos de ejemplo se crearon en un Excel con cuatro hojas, exportadas a CSV (`backEnd/data`):

- 25 barrios de Madrid y Barcelona, con coordenadas reales
- 20 usuarios
- 100 inmuebles
- 50 contactos

La semilla (`backEnd/src/utils/seeds/seed.js`) lee los CSV con el módulo **`fs`**, crea primero los barrios y los usuarios, y guarda en un diccionario el `_id` que Mongo asigna a cada uno. Así puede relacionar después los inmuebles y los contactos, que en el CSV solo tienen códigos como `B01` o `U05`. Las contraseñas se guardan encriptadas con bcrypt.

---

## API

URL base: `/api/v1`

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| GET | `/inmuebles` | Público | Lista de inmuebles. Filtros: `ciudad`, `operacion`, `tipo`, `barrio`, `precioMin`, `precioMax` |
| GET | `/inmuebles/:id` | Público | Detalle de un inmueble con su barrio y su propietario |
| GET | `/inmuebles/mios` | Con sesión | Inmuebles del usuario logueado |
| POST | `/inmuebles` | Con sesión | Publicar un inmueble (`multipart/form-data` con campo `imagen`) |
| PUT | `/inmuebles/:id` | Dueño o admin | Editar un inmueble |
| DELETE | `/inmuebles/:id` | Dueño o admin | Eliminar un inmueble |
| GET | `/barrios` | Público | Lista de barrios (filtro opcional: `ciudad`) |
| POST | `/usuarios/registro` | Público | Crear cuenta (siempre con rol `user`) |
| POST | `/usuarios/login` | Público | Iniciar sesión. Devuelve el token JWT |
| POST | `/contactos` | Con sesión | Enviar un mensaje al propietario de un inmueble |
| GET | `/contactos/recibidos` | Con sesión | Mensajes recibidos sobre los inmuebles del usuario |

Las rutas protegidas necesitan la cabecera `Authorization: Bearer <token>`.

**Seguridad:**
- El propietario de un inmueble y el interesado de un contacto se toman siempre del token, nunca del body, para que nadie pueda actuar en nombre de otro.
- `401`: no hay sesión o el token no es válido. `403`: hay sesión, pero no hay permiso (por ejemplo, editar un anuncio ajeno).
- Un usuario no puede contactar con su propio anuncio.

---

## Estructura del proyecto

```
portal_inmobiliario/
├── backEnd/
│   ├── data/                  CSV de la semilla y fotos de ejemplo
│   ├── src/
│   │   ├── api/
│   │   │   ├── models/        Esquemas de Mongoose
│   │   │   ├── controllers/   Lógica de cada ruta
│   │   │   └── routes/        Definición de las URLs
│   │   ├── config/            Conexión a MongoDB
│   │   ├── middlewares/       isAuth, isAdmin y subida de archivos
│   │   └── utils/             JWT, lector de CSV y semillas
│   └── index.js
│
└── frontEnd/
    └── src/
        ├── components/        Piezas reutilizables (Header, Mapa, Filtros, tarjetas, formularios…)
        ├── pages/             Una carpeta por pantalla
        ├── context/           Contexto de autenticación
        ├── hooks/             useAuth
        ├── services/          Función única para llamar a la API
        ├── data/              Datos de los banners de colaboradores
        ├── utils/             Formato de precios, opciones de los formularios…
        └── styles/            Variables y estilos globales en SCSS
```

Cada componente tiene su propio archivo `.scss` junto a su `.jsx`.

---

## Instalación en local

### 1. Clonar el repositorio

```bash
git clone https://github.com/josue100331/portal_inmobiliario.git
cd portal_inmobiliario
```

### 2. Backend

```bash
cd backEnd
npm install
```

Variables de entorno (`backEnd/.env`):

```
DB_URL=cadena_de_conexion_de_mongodb_atlas
PORT=3000
JWT_SECRET=clave_secreta_para_firmar_los_tokens
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

```bash
npm run seed    # carga los datos de ejemplo
npm run fotos   # sube las fotos de ejemplo a Cloudinary y las asigna
npm run dev     # arranca el servidor en http://localhost:3000
```

### 3. Frontend

```bash
cd frontEnd
npm install
```

Variables de entorno (`frontEnd/.env`):

```
VITE_API_URL=http://localhost:3000/api/v1
```

```bash
npm run dev     # arranca la web en http://localhost:5173
```

---

## Mejoras futuras

- **Verificación del email** al registrarse, con un correo de confirmación.
- **Ubicación exacta en el mapa** a partir de la dirección (geocodificación). Ahora los inmuebles nuevos se sitúan en el centro de su barrio.
- **Varias fotos por inmueble**, con galería.
- **Más ciudades**: ahora mismo, Madrid y Barcelona.
- **Mensajería dentro de la web**, para responder sin salir del portal.
- **Favoritos** y alertas de nuevos inmuebles según la búsqueda.
- **Programa de referidos**: anuncios destacados para quien traiga nuevos usuarios.
- **Blog con contenido SEO**, migrando el frontend a renderizado en servidor (Next.js) para posicionar mejor en buscadores.
- **Agrupar las chinchetas** del mapa cuando hay muchas juntas.
- **Dominio propio** y logo definitivo.

---

## Autor

**Josué Soria Pérez** · Proyecto final del bootcamp Full Stack
GitHub: [josue100331](https://github.com/josue100331)
