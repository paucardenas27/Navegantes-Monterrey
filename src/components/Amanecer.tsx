import { sitio } from "../../config/sitio";
import { visibilidad } from "../../config/visibilidad";
import { Olas } from "./Olas";

/* Cielo, mar y cruz detrás del logo en Inicio. Es un dibujo propio hecho con los colores del sitio. */
export function Amanecer({ conLogo }: { conLogo: boolean }) {
  return (
    <div data-barco="cielo" className="cielo relative -mt-17 flex h-[30rem] justify-center overflow-hidden sm:h-[36rem]">
      {conLogo && (
        // Centrado entre la barra del menú y el horizonte.
        <div className="absolute inset-x-0 top-15 bottom-[26%] z-10 flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo/logo-sobre-teal-profundo.svg" alt={sitio.nombre} width={894} height={187} className="h-auto w-[65vw] max-w-md animate-aparecer" />
        </div>
      )}
      <div aria-hidden className="sol absolute inset-x-0 bottom-0 h-3/5" />
      {/* El mar, con sus olas */}
      <div aria-hidden data-mar className="mar absolute inset-x-0 bottom-0 h-[26%]">
        {visibilidad.secciones.inicio.olas.visible && <Olas alto={156} de={0.25} a={0.8} semilla={7} />}
      </div>
      <svg aria-hidden viewBox="0 0 80 130" className="absolute right-[12%] bottom-[13%] h-36 fill-teal-medio sm:right-[18%] sm:h-52">
        <path d="M36 0h8v34h30v8H44v80h-8V42H6v-8h30z" />
        <ellipse cx="40" cy="123" rx="24" ry="5" />
      </svg>
    </div>
  );
}
