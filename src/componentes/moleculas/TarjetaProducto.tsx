import type { ReactNode } from 'react';
import type { Producto } from '../../interfaces';
import Boton from '../atomos/Boton';
import Etiqueta from '../atomos/Etiqueta';

interface TarjetaProductoProps {
  producto: Producto;
  children?: ReactNode; // botones propios (panel admin); si no vienen, se muestra "Ver detalle"
}

// <article>: cada producto es un contenido independiente dentro de la página.
function TarjetaProducto({ producto, children }: TarjetaProductoProps) {
  return (
    <article className="card tarjeta h-100">
      <img src={producto.imagen} alt={producto.nombre} className="card-img-top img-producto" />
      <div className="card-body d-flex flex-column text-center">
        <h3 className="card-title h6 text-uppercase">{producto.nombre}</h3>
        <p className="small text-secondary mb-2">
          {producto.categoria} · {producto.marca}
        </p>
        {producto.etiqueta && (
          <div className="mb-3">
            <Etiqueta texto={producto.etiqueta} />
          </div>
        )}
        <div className="mt-auto d-flex flex-wrap justify-content-center gap-2">
          {children ?? <Boton texto="Ver detalle" to={`/tienda/${producto.id}`} />}
        </div>
      </div>
    </article>
  );
}

export default TarjetaProducto;
