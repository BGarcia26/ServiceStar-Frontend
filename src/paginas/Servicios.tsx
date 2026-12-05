import Hero from '../componentes/organismos/Hero';
import SeccionTarjetas from '../componentes/organismos/SeccionTarjetas';
import { serviciosTic } from '../data/servicios';

function Servicios() {
  return (
    <>
      <Hero
        compacto
        titulo="Soluciones TIC Empresariales"
        texto="Nos encargaremos de todo, para que tú puedas cumplir los principales objetivos del área."
        imagen="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1920"
      />
      <main className="container py-5">
        <SeccionTarjetas items={serviciosTic} />

        {/* Video embebido de YouTube. La clase ratio de Bootstrap lo mantiene en 16:9 en cualquier pantalla. */}
        <section className="mt-5" aria-labelledby="titulo-video">
          <h2 id="titulo-video" className="text-center text-white mb-2">¿Por qué invertir en ciberseguridad?</h2>
          <p className="text-center text-secondary mb-4">Un breve video sobre lo que significa proteger la información de una empresa.</p>
          <div className="ratio ratio-16x9 mx-auto rounded overflow-hidden video-servicios">
            <iframe
              src="https://www.youtube-nocookie.com/embed/mUPR8W05Ic0"
              title="Ciberseguridad en empresas: ¿qué significa realmente?"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </section>
      </main>
    </>
  );
}

export default Servicios;
