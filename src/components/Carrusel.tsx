"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

type Props = { fotos: string[]; alt: string; anterior: string; siguiente: string };

/* Fotos en fila: se pasan con las flechas o deslizando el dedo. No avanza solo. */
export function Carrusel({ fotos, alt, anterior, siguiente }: Props) {
  const fila = useRef<HTMLUListElement>(null);

  function mover(direccion: 1 | -1) {
    const lista = fila.current;
    if (lista) lista.scrollBy({ left: direccion * lista.clientWidth });
  }

  if (fotos.length === 0) return null;
  const flecha = "boton-secundario size-11 px-0! py-0!";

  return (
    <div className="max-w-3xl">
      <ul ref={fila} tabIndex={0} className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth rounded-2xl bg-teal-claro [scrollbar-width:none]">
        {fotos.map((foto, i) => (
          <li key={foto} className="relative aspect-4/3 w-full shrink-0 snap-center">
            <Image src={foto} alt={`${alt} ${i + 1}`} fill sizes="(min-width: 800px) 768px, 100vw" className="object-contain" />
          </li>
        ))}
      </ul>
      {fotos.length > 1 && (
        <div className="mt-3 flex justify-end gap-2">
          <button type="button" onClick={() => mover(-1)} aria-label={anterior} className={flecha}>
            <ChevronLeft aria-hidden />
          </button>
          <button type="button" onClick={() => mover(1)} aria-label={siguiente} className={flecha}>
            <ChevronRight aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}
