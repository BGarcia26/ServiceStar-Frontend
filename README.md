# Service Star – Frontend

Sitio de Service Star en **React 19 + Vite + TypeScript + Bootstrap 5 + React Router**, organizado con **Atomic Design**.
Consume la API REST del backend: **https://github.com/BGarcia26/ServiceStar-Backend**

## Requisitos

- Node.js 20 o superior
- El backend encendido en http://localhost:8082 (ver su README)

## Cómo ejecutarlo

```powershell
npm install
npm run dev
```

Abrir http://localhost:5173. La URL de la API se puede cambiar con `VITE_API_URL` (ver `.env.example`).

| Comando | Para qué sirve |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Revisa los tipos y genera la versión de producción en `dist/` |
| `npm run lint` | Revisa el código con oxlint |

## Páginas

| Ruta | Acceso | Contenido |
|---|---|---|
| `/` | Público | Inicio y formulario de contacto (guarda el requerimiento en la API) |
| `/servicios`, `/equipos` | Público | Servicios TIC (con video embebido) y licenciamiento |
| `/tienda`, `/tienda/:id` | Público | Catálogo leído desde `GET /api/productos`, con filtro por categoría |
| `/login`, `/registro` | Público | Inicio de sesión y creación de cuenta CLIENTE |
| `/mis-requerimientos` | CLIENTE, ADMIN | Estado de los requerimientos del usuario |
| `/admin` | ADMIN | Requerimientos: marcar atendido, editar y eliminar |
| `/admin/productos` | ADMIN | Catálogo: crear, editar y eliminar productos |

## Estructura (`src/`)

```
componentes/atomos/      Boton, NavItem, Etiqueta
componentes/moleculas/   TarjetaProducto, TarjetaInfo, CampoFormulario, TarjetaRequerimiento, ModalConfirmacion
componentes/organismos/  BarraNavegacion, Hero, GrillaProductos, SeccionTarjetas, FormularioContacto,
                         ListaRequerimientos, ModalEditarRequerimiento, ModalProducto, PiePagina
paginas/                 Inicio, Servicios, Equipos, Tienda, DetalleProducto, Login, Registro,
                         MisRequerimientos, PanelAdmin, AdminProductos
servicios/               api.ts (fetch + token + errores), requerimientos.ts, productos.ts, autenticacion.ts
contexto/                ProveedorSesion, SesionContexto, useSesion → estado global de la sesión
rutas/                   RutaProtegida → exige sesión y rol
interfaces/ data/ utils/ tipos, textos fijos del sitio y validaciones
```

## Sesión

- Al iniciar sesión, el token JWT y los datos del usuario se guardan en `localStorage`, por lo que la sesión
  **se mantiene al recargar la página**. Al recargar se confirma con `GET /api/auth/perfil`.
- Un minuto antes de que el token expire, se pide uno nuevo con `POST /api/auth/renovar`.
  Si la renovación falla, la sesión se cierra al expirar el token o cuando la API responde `401`.
- `RutaProtegida` impide abrir páginas sin sesión o sin el rol necesario. La protección real está en el backend.

## Formularios

Todos los formularios validan en JavaScript antes de enviar (`utils/validaciones.ts`) y además muestran los
errores por campo que devuelve la API. Usan `label` asociado a cada campo, `autocomplete`, `placeholder`,
sugerencias con `<datalist>` y mensajes de error de Bootstrap.
