import type { ChangeEvent } from 'react';

interface CampoFormularioProps {
  id: string;
  etiqueta: string;
  valor: string;
  onChange: (evento: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  nombre?: string; // atributo name; si no viene, se usa el id
  tipo?: 'text' | 'email' | 'tel' | 'password' | 'url' | 'textarea';
  placeholder?: string;
  autoComplete?: string;
  sugerencias?: string[]; // opciones que el navegador sugiere al escribir (<datalist>)
  ayuda?: string;         // texto de ayuda bajo el campo
  error?: string;
}

// Label + input (o textarea) + sugerencias + mensaje de error de Bootstrap
function CampoFormulario({
  id, etiqueta, valor, onChange, nombre = id, tipo = 'text', placeholder, autoComplete, sugerencias, ayuda, error,
}: CampoFormularioProps) {
  const clases = `form-control ${error ? 'is-invalid' : ''}`;
  const idSugerencias = sugerencias ? `${id}-sugerencias` : undefined;
  const idAyuda = ayuda ? `${id}-ayuda` : undefined;

  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label">{etiqueta}</label>
      {tipo === 'textarea' ? (
        <textarea id={id} name={nombre} rows={4} className={clases} value={valor} onChange={onChange}
          placeholder={placeholder} aria-describedby={idAyuda} />
      ) : (
        <input id={id} name={nombre} type={tipo} className={clases} value={valor} onChange={onChange}
          placeholder={placeholder} autoComplete={autoComplete} list={idSugerencias} aria-describedby={idAyuda} />
      )}
      {sugerencias && (
        <datalist id={idSugerencias}>
          {sugerencias.map((opcion) => <option key={opcion} value={opcion} />)}
        </datalist>
      )}
      {ayuda && !error && <div id={idAyuda} className="form-text">{ayuda}</div>}
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
}

export default CampoFormulario;
