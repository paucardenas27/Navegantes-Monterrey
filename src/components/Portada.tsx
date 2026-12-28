import Link from "next/link";
import type { ReactNode } from "react";
import { fotosDeInicio } from "../../config/fotos";
import { visibilidad } from "../../config/visibilidad";
import type { Idioma, Textos } from "@/lib/idiomas";
import { enlace, verPagina } from "@/lib/paginas";
import { CarruselPortada } from "./CarruselPortada";

/* La pregunta en grande con el botón, sobre el mismo azul del mar. */
export function Invitacion({ idioma, t }: { idioma: Idioma; t: Textos }) {
  const p = t.inicio.portada;

  return (
      <div className="**:focus-visible:outline-blanco">
        <div className="contenedor flex flex-col items-center py-12 text-center sm:py-16">
          <h2 data-barco="pregunta" className="max-w-4xl text-blanco!">{p.titulo}</h2>
          {/* Lleva al formulario de Quiénes somos */}
          {verPagina("quienesSomos") && visibilidad.secciones.quienesSomos.contacto.visible && (
            <Link href={`${enlace(idioma, "quienesSomos")}#contacto`} data-barco="boton" className="boton-dorado boton-encendido mt-10">
              {p.boton}
            </Link>
          )}
        </div>
      </div>
  );
}

/* Lo que se le pase y el carrusel de fotos de orilla a orilla. */
export function Portada({ idioma, t, children }: { idioma: Idioma; t: Textos; children?: ReactNode }) {
  const p = t.inicio.portada;

  return (
    <section>
      {children}
      {visibilidad.secciones.inicio.fotoPortada.visible && (
        <div className="revelar">
          <CarruselPortada fotos={fotosDeInicio.filter((f) => f.visible)} alt={p.fotoAlt} anterior={t.comun.fotoAnterior} siguiente={t.comun.fotoSiguiente} />
        </div>
      )}
    </section>
  );
}
