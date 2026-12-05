import type { ReactNode } from 'react';
import type { Producto } from '../../interfaces';
import TarjetaProducto from '../moleculas/TarjetaProducto';

interface GrillaProductosProps {
  productos: Producto[];
  acciones?: (producto: Producto) => ReactNode; // botones de cada tarjeta (panel admin)
}

// Grilla responsiva: 1 columna en celular, 2 en tablet y 4 en escritorio.
function GrillaProductos({ productos, acciones }: GrillaProductosProps) {
  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
      {productos.map((producto) => (
        <div key={producto.id} className="col">
          <TarjetaProducto producto={producto}>{acciones?.(producto)}</TarjetaProducto>
        </div>
      ))}
    </div>
  );
}

export default GrillaProductos;
