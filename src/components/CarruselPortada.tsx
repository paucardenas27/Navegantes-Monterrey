"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import type { Foto } from "../../config/fotos";

type Props = { fotos: Foto[]; alt: string; anterior: string; siguiente: string };

const flecha =
  "absolute top-1/2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center text-blanco drop-shadow-[0_0_4px_rgb(0_0_0/0.8)] transition hover:scale-125 sm:size-16";

/* Carrusel de orilla a orilla en Inicio: flechas o deslizar con el dedo. No avanza solo. */
export function CarruselPortada({ fotos, alt, anterior, siguiente }: Props) {
  const fila = useRef<HTMLUListElement>(null);

  // Al llegar a la última foto regresa a la primera, y al revés.
  function mover(direccion: 1 | -1) {
    const lista = fila.current;
    if (!lista) return;
    const actual = Math.round(lista.scrollLeft / lista.clientWidth);
    const nueva = (actual + direccion + fotos.length) % fotos.length;
    lista.scrollTo({ left: nueva * lista.clientWidth });
  }

  if (fotos.length === 0) return null;

  return (
    <div className="relative">
      <ul ref={fila} tabIndex={0} className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth -outline-offset-4! [scrollbar-width:none]">
        {fotos.map((foto, i) => (
          // La foto llena todo el espacio; "posicion" decide qué parte se ve para no cortar caras.
          <li key={foto.archivo} className="relative aspect-[2560/1195] w-full shrink-0 snap-center">
            <Image src={foto.archivo} alt={`${alt} ${i + 1}`} fill sizes="100vw" preload={i === 0} className="object-cover" style={{ objectPosition: foto.posicion }} />
          </li>
        ))}
      </ul>
      {fotos.length > 1 && (
        <>
          <button type="button" onClick={() => mover(-1)} aria-label={anterior} className={`${flecha} left-1 sm:left-3`}>
            <ChevronLeft aria-hidden strokeWidth={1.5} className="size-8 sm:size-12" />
          </button>
          <button type="button" onClick={() => mover(1)} aria-label={siguiente} className={`${flecha} right-1 sm:right-3`}>
            <ChevronRight aria-hidden strokeWidth={1.5} className="size-8 sm:size-12" />
          </button>
        </>
      )}
    </div>
  );
}
