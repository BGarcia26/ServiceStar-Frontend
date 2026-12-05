import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import type { Producto } from '../interfaces';
import Boton from '../componentes/atomos/Boton';
import Etiqueta from '../componentes/atomos/Etiqueta';
import { obtenerProducto } from '../servicios/productos';

function DetalleProducto() {
  // Se obtiene el id desde la URL: /tienda/:id
  const { id } = useParams();
  const [producto, setProducto] = useState<Producto | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  // GET /api/productos/{id}
  useEffect(() => {
    obtenerProducto(Number(id))
      .then(setProducto)
      .catch((e: Error) => setError(e.message))
      .finally(() => setCargando(false));
  }, [id]);

  if (cargando) {
    return (
      <main className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando producto...</span>
        </div>
      </main>
    );
  }

  if (!producto) {
    return (
      <main className="container py-5 text-center">
        <h2 className="text-white mb-3">Producto no encontrado</h2>
        <p className="text-secondary mb-4">{error}</p>
        <Boton texto="Volver a la tienda" to="/tienda" />
      </main>
    );
  }

  return (
    <main className="container py-5">
      <article className="card tarjeta p-4">
        <div className="row g-4 align-items-center">
          <div className="col-12 col-md-5">
            <img src={producto.imagen} alt={producto.nombre} className="img-fluid rounded img-detalle w-100" />
          </div>
          <div className="col-12 col-md-7">
            {producto.etiqueta && <Etiqueta texto={producto.etiqueta} />}
            <h1 className="h2 text-white mt-3">{producto.nombre}</h1>
            <p className="text-secondary">{producto.descripcion}</p>
            <ul className="list-unstyled">
              <li><strong>Categoría:</strong> {producto.categoria}</li>
              <li><strong>Marca:</strong> {producto.marca}</li>
              <li><strong>Código:</strong> {producto.id}</li>
            </ul>
            <div className="d-flex flex-wrap gap-3 mt-4">
              <Boton texto="Volver a la tienda" to="/tienda" variante="secundario" />
              <Boton texto="Cotizar este equipo" to="/#contacto" />
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}

export default DetalleProducto;
