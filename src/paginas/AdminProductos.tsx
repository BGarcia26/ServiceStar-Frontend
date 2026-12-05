import { useCallback, useEffect, useState } from 'react';
import type { DatosProducto, Producto } from '../interfaces';
import { useSesion } from '../contexto/useSesion';
import { ErrorApi } from '../servicios/api';
import {
  actualizarProducto, crearProducto, eliminarProducto, erroresDeProducto, listarProductos,
} from '../servicios/productos';
import GrillaProductos from '../componentes/organismos/GrillaProductos';
import ModalProducto from '../componentes/organismos/ModalProducto';
import ModalConfirmacion from '../componentes/moleculas/ModalConfirmacion';
import Boton from '../componentes/atomos/Boton';

// undefined = modal cerrado, null = producto nuevo, Producto = editar ese producto
type Formulario = Producto | null | undefined;

// Página del rol ADMIN: CRUD del catálogo de la tienda.
function AdminProductos() {
  const { sesion } = useSesion();
  const token = sesion?.token ?? '';

  const [productos, setProductos] = useState<Producto[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [aviso, setAviso] = useState('');
  const [formulario, setFormulario] = useState<Formulario>(undefined);
  const [eliminando, setEliminando] = useState<Producto | null>(null);
  const [procesando, setProcesando] = useState(false);

  // READ: GET /api/productos
  const pedirLista = useCallback(() => {
    listarProductos()
      .then(setProductos)
      .catch((e: Error) => setError(e.message))
      .finally(() => setCargando(false));
  }, []);

  useEffect(() => {
    pedirLista();
  }, [pedirLista]);

  // CREATE (POST) o UPDATE (PUT). Devuelve errores por campo si el backend los rechaza.
  const guardar = async (datos: DatosProducto) => {
    const editando = formulario;
    try {
      if (editando) {
        const actualizado = await actualizarProducto(editando.id, datos, token);
        setProductos((lista) => lista.map((p) => (p.id === actualizado.id ? actualizado : p)));
        setAviso(`Se guardaron los cambios de "${actualizado.nombre}".`);
      } else {
        const creado = await crearProducto(datos, token);
        setProductos((lista) => [...lista, creado]);
        setAviso(`Se agregó "${creado.nombre}" al catálogo.`);
      }
      setFormulario(undefined);
      return null;
    } catch (e) {
      if (e instanceof ErrorApi && e.status === 400) return erroresDeProducto(e);
      setError((e as Error).message);
      setFormulario(undefined);
      return null;
    }
  };

  // DELETE: DELETE /api/productos/{id}
  const confirmarEliminacion = async () => {
    if (!eliminando) return;
    setProcesando(true);
    try {
      await eliminarProducto(eliminando.id, token);
      setProductos((lista) => lista.filter((p) => p.id !== eliminando.id));
      setAviso(`Se eliminó "${eliminando.nombre}" del catálogo.`);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setProcesando(false);
      setEliminando(null);
    }
  };

  // Sugerencias para el formulario: categorías y marcas que ya existen
  const categorias = [...new Set(productos.map((p) => p.categoria))];
  const marcas = [...new Set(productos.map((p) => p.marca))];

  return (
    <main className="container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h1 className="h3 text-white mb-1">Catálogo de la tienda</h1>
          <p className="text-secondary mb-0">{productos.length} productos publicados</p>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <Boton texto="Ver requerimientos" to="/admin" variante="secundario" pequeno />
          <Boton texto="+ Nuevo producto" pequeno onClick={() => setFormulario(null)} />
        </div>
      </div>

      {aviso && (
        <div className="alert alert-success alert-dismissible" role="status">
          {aviso}
          <button type="button" className="btn-close" aria-label="Cerrar" onClick={() => setAviso('')}></button>
        </div>
      )}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      {cargando ? (
        <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
      ) : productos.length === 0 ? (
        <p className="text-secondary text-center py-5 mb-0">El catálogo está vacío.</p>
      ) : (
        <GrillaProductos
          productos={productos}
          acciones={(p) => (
            <>
              <Boton pequeno variante="secundario" texto="Editar" onClick={() => setFormulario(p)} />
              <Boton pequeno variante="peligro" texto="Eliminar" onClick={() => setEliminando(p)} />
            </>
          )}
        />
      )}

      {formulario !== undefined && (
        <ModalProducto producto={formulario} categorias={categorias} marcas={marcas}
          onGuardar={guardar} onCerrar={() => setFormulario(undefined)} />
      )}
      {eliminando && (
        <ModalConfirmacion
          titulo="Eliminar producto"
          mensaje={`¿Seguro que quieres eliminar "${eliminando.nombre}" del catálogo? Esta acción no se puede deshacer.`}
          textoConfirmar="Eliminar"
          procesando={procesando}
          onConfirmar={confirmarEliminacion}
          onCancelar={() => setEliminando(null)}
        />
      )}
    </main>
  );
}

export default AdminProductos;
