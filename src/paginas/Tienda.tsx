import { useEffect, useState } from 'react';
import type { Producto } from '../interfaces';
import Hero from '../componentes/organismos/Hero';
import GrillaProductos from '../componentes/organismos/GrillaProductos';
import SeccionTarjetas from '../componentes/organismos/SeccionTarjetas';
import { categoriasHardware } from '../data/servicios';
import { listarProductos } from '../servicios/productos';

const TODAS = 'Todas';

function Tienda() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [categoria, setCategoria] = useState(TODAS);

  // El catálogo se lee de la base de datos: GET /api/productos
  useEffect(() => {
    listarProductos()
      .then(setProductos)
      .catch((e: Error) => setError(e.message))
      .finally(() => setCargando(false));
  }, []);

  // Categorías que existen en el catálogo, sin repetir
  const categorias = [TODAS, ...new Set(productos.map((p) => p.categoria))];
  const visibles = categoria === TODAS ? productos : productos.filter((p) => p.categoria === categoria);

  return (
    <>
      <Hero
        compacto
        titulo="Catálogo de Equipos e Insumos"
        texto="Infraestructura de primer nivel con el respaldo de los principales mayoristas del país."
        imagen="https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=1920"
      />
      <main className="container py-5">
        <section className="mb-5">
          <h2 className="text-center text-white mb-4">🔥 Promos de la Semana</h2>

          {cargando && (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Cargando catálogo...</span>
              </div>
            </div>
          )}
          {error && <div className="alert alert-danger text-center" role="alert">{error}</div>}

          {!cargando && !error && (
            <>
              <div className="d-flex flex-wrap justify-content-center gap-2 mb-4" role="group" aria-label="Filtrar por categoría">
                {categorias.map((c) => (
                  <button key={c} type="button"
                    className={`btn btn-sm ${categoria === c ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => setCategoria(c)}>
                    {c}
                  </button>
                ))}
              </div>
              {visibles.length > 0
                ? <GrillaProductos productos={visibles} />
                : <p className="text-secondary text-center">No hay productos en el catálogo.</p>}
            </>
          )}
        </section>

        <SeccionTarjetas
          titulo="Categorías de Hardware"
          items={categoriasHardware}
          textoBoton="Cotizar"
          rutaBoton="/#contacto"
        />
      </main>
    </>
  );
}

export default Tienda;
