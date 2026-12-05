import type { DatosProducto, ErroresProducto, Producto } from '../interfaces';
import { ErrorApi, peticion } from './api';

// Endpoints de /api/productos (catálogo de la tienda).

const aCuerpo = (datos: DatosProducto) => ({
  nombre: datos.nombre.trim(),
  descripcion: datos.descripcion.trim(),
  categoria: datos.categoria.trim(),
  marca: datos.marca.trim(),
  etiqueta: datos.etiqueta.trim(),
  imagen: datos.imagen.trim(),
});

// GET (público): todo el catálogo.
export const listarProductos = () => peticion<Producto[]>('/api/productos');

// GET (público): un producto por id.
export const obtenerProducto = (id: number) => peticion<Producto>(`/api/productos/${id}`);

// POST (ADMIN): agrega un producto.
export const crearProducto = (datos: DatosProducto, token: string) =>
  peticion<Producto>('/api/productos', { metodo: 'POST', cuerpo: aCuerpo(datos), token });

// PUT (ADMIN): reemplaza los datos de un producto.
export const actualizarProducto = (id: number, datos: DatosProducto, token: string) =>
  peticion<Producto>(`/api/productos/${id}`, { metodo: 'PUT', cuerpo: aCuerpo(datos), token });

// DELETE (ADMIN): quita un producto del catálogo.
export const eliminarProducto = (id: number, token: string) =>
  peticion<void>(`/api/productos/${id}`, { metodo: 'DELETE', token });

// Los nombres de los campos son los mismos en la API y en el formulario.
export const erroresDeProducto = (error: ErrorApi): ErroresProducto => error.errores;

// Formulario vacío (nuevo producto) o con los datos de uno existente (editar).
export const aDatosProducto = (producto?: Producto): DatosProducto => ({
  nombre: producto?.nombre ?? '',
  descripcion: producto?.descripcion ?? '',
  categoria: producto?.categoria ?? '',
  marca: producto?.marca ?? '',
  etiqueta: producto?.etiqueta ?? '',
  imagen: producto?.imagen ?? '',
});
