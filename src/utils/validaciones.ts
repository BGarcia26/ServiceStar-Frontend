import type {
  DatosContacto, ErroresContacto, DatosLogin, ErroresLogin, DatosRegistro, ErroresRegistro, DatosProducto, ErroresProducto,
} from '../interfaces';

const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const regexTelefono = /^\+?[0-9\s]{8,15}$/;

// Devuelve un objeto con los errores encontrados (vacío si todo es válido)
export function validarContacto(datos: DatosContacto): ErroresContacto {
  const errores: ErroresContacto = {};

  if (datos.nombre.trim().length < 3) {
    errores.nombre = 'Por favor, ingresa un nombre válido (mínimo 3 caracteres).';
  }

  if (!regexCorreo.test(datos.correo.trim())) {
    errores.correo = 'Ingresa un correo válido. Sugerencia: usuario@empresa.cl';
  }

  // El teléfono es opcional: solo se valida si el usuario escribió algo
  if (datos.telefono.trim() !== '' && !regexTelefono.test(datos.telefono.trim())) {
    errores.telefono = 'Formato inválido. Sugerencia: +56 9 1234 5678';
  }

  if (datos.mensaje.trim().length < 10) {
    errores.mensaje = 'Detalla un poco más tu requerimiento (mínimo 10 caracteres).';
  }

  return errores;
}

export function validarLogin(datos: DatosLogin): ErroresLogin {
  const errores: ErroresLogin = {};

  if (!regexCorreo.test(datos.correo.trim())) {
    errores.correo = 'Ingresa un correo válido.';
  }
  if (datos.password === '') {
    errores.password = 'Ingresa tu contraseña.';
  }

  return errores;
}

export function validarRegistro(datos: DatosRegistro): ErroresRegistro {
  const errores: ErroresRegistro = {};

  if (datos.nombre.trim().length < 3) {
    errores.nombre = 'Ingresa tu nombre (mínimo 3 caracteres).';
  }
  if (!regexCorreo.test(datos.correo.trim())) {
    errores.correo = 'Ingresa un correo válido.';
  }
  if (datos.password.length < 8) {
    errores.password = 'La contraseña debe tener al menos 8 caracteres.';
  }
  if (datos.confirmacion !== datos.password) {
    errores.confirmacion = 'Las contraseñas no coinciden.';
  }

  return errores;
}

// Mismas reglas que ProductoRequest en el backend.
export function validarProducto(datos: DatosProducto): ErroresProducto {
  const errores: ErroresProducto = {};

  if (datos.nombre.trim().length < 3) {
    errores.nombre = 'Ingresa el nombre del producto (mínimo 3 caracteres).';
  }
  if (datos.descripcion.trim().length < 10) {
    errores.descripcion = 'Describe el producto (mínimo 10 caracteres).';
  }
  if (datos.categoria.trim() === '') {
    errores.categoria = 'Elige o escribe una categoría.';
  }
  if (datos.marca.trim() === '') {
    errores.marca = 'Elige o escribe una marca.';
  }
  if (datos.etiqueta.trim().length > 60) {
    errores.etiqueta = 'La etiqueta no puede superar los 60 caracteres.';
  }
  if (!/^https?:\/\/\S+$/.test(datos.imagen.trim())) {
    errores.imagen = 'Pega la URL de la imagen. Sugerencia: https://images.unsplash.com/...';
  }

  return errores;
}
