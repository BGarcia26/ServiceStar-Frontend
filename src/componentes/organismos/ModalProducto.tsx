import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import type { DatosProducto, ErroresProducto, Producto } from '../../interfaces';
import { validarProducto } from '../../utils/validaciones';
import { aDatosProducto } from '../../servicios/productos';
import CampoFormulario from '../moleculas/CampoFormulario';
import Boton from '../atomos/Boton';

interface ModalProductoProps {
  producto: Producto | null; // null = producto nuevo (CREATE); con datos = editar (UPDATE)
  categorias: string[];      // sugerencias para el campo categoría
  marcas: string[];          // sugerencias para el campo marca
  // Lo ejecuta la página: llama a la API y devuelve errores por campo si el backend los rechaza.
  onGuardar: (datos: DatosProducto) => Promise<ErroresProducto | null>;
  onCerrar: () => void;
}

// Formulario para crear o editar un producto del catálogo.
function ModalProducto({ producto, categorias, marcas, onGuardar, onCerrar }: ModalProductoProps) {
  const [datos, setDatos] = useState<DatosProducto>(() => aDatosProducto(producto ?? undefined));
  const [errores, setErrores] = useState<ErroresProducto>({});
  const [guardando, setGuardando] = useState(false);

  const manejarCambio = (evento: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = evento.target;
    setDatos({ ...datos, [name]: value });
  };

  const manejarEnvio = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    const nuevosErrores = validarProducto(datos);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    setGuardando(true);
    const erroresApi = await onGuardar(datos);
    setGuardando(false);
    if (erroresApi) setErrores(erroresApi);
  };

  return (
    <>
      <div className="modal d-block" role="dialog" aria-modal="true" aria-labelledby="titulo-producto">
        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
          <form className="modal-content" noValidate onSubmit={manejarEnvio}>
            <div className="modal-header">
              <h2 id="titulo-producto" className="modal-title h5">
                {producto ? `Editar producto #${producto.id}` : 'Nuevo producto'}
              </h2>
              <button type="button" className="btn-close" aria-label="Cerrar" onClick={onCerrar}></button>
            </div>
            <div className="modal-body">
              <CampoFormulario id="producto-nombre" nombre="nombre" etiqueta="Nombre:" valor={datos.nombre}
                onChange={manejarCambio} placeholder='Ej: Dell Monitor 24" FHD' error={errores.nombre} />
              <CampoFormulario id="producto-categoria" nombre="categoria" etiqueta="Categoría:" valor={datos.categoria}
                onChange={manejarCambio} sugerencias={categorias} ayuda="Elige una de la lista o escribe una nueva."
                error={errores.categoria} />
              <CampoFormulario id="producto-marca" nombre="marca" etiqueta="Marca:" valor={datos.marca}
                onChange={manejarCambio} sugerencias={marcas} error={errores.marca} />
              <CampoFormulario id="producto-etiqueta" nombre="etiqueta" etiqueta="Etiqueta (opcional):" valor={datos.etiqueta}
                onChange={manejarCambio} placeholder="Ej: Oferta" sugerencias={['Oferta', 'Nuevo', 'Partner Autorizado']}
                error={errores.etiqueta} />
              <CampoFormulario id="producto-imagen" nombre="imagen" etiqueta="URL de la imagen:" tipo="url" valor={datos.imagen}
                onChange={manejarCambio} placeholder="https://..." error={errores.imagen} />
              <CampoFormulario id="producto-descripcion" nombre="descripcion" etiqueta="Descripción:" tipo="textarea"
                valor={datos.descripcion} onChange={manejarCambio} error={errores.descripcion} />
            </div>
            <div className="modal-footer">
              <Boton texto="Cancelar" variante="secundario" onClick={onCerrar} deshabilitado={guardando} />
              <Boton texto={guardando ? 'Guardando...' : 'Guardar'} type="submit" deshabilitado={guardando} />
            </div>
          </form>
        </div>
      </div>
      <div className="modal-backdrop show"></div>
    </>
  );
}

export default ModalProducto;
