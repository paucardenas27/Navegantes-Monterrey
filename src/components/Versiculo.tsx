import type { Textos } from "@/lib/idiomas";

export function Versiculo({ t }: { t: Textos }) {
  return (
    <section className="bg-crema py-24 sm:py-32">
      <figure className="revelar contenedor flex flex-col items-center text-center">
        <h2 className="mb-6 text-subtitulo!">{t.inicio.versiculo.titulo}</h2>
        <blockquote className="versiculo max-w-4xl">{t.inicio.versiculo.texto}</blockquote>
        <figcaption className="mt-5 text-fuente font-semibold text-teal-oscuro">{t.inicio.versiculo.cita}</figcaption>
      </figure>
    </section>
  );
}
