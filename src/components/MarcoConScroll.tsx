"use client";

import { useEffect, useRef, type ReactNode } from "react";

/* Recuadro que empieza inclinado hacia atrás y se endereza al bajar. Al subir se vuelve a inclinar. */
export function MarcoConScroll({ children }: { children: ReactNode }) {
  const lugar = useRef<HTMLDivElement>(null);
  const marco = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Quien pidió menos movimiento lo ve siempre derecho.
    const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

    function mover() {
      if (!lugar.current || !marco.current) return;
      // Se mide el lugar que ocupa (sin inclinar): 0 = todavía abajo, 1 = ya derecho.
      const arriba = lugar.current.getBoundingClientRect().top;
      const avance = sinMovimiento.matches ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.9 - arriba) / (innerHeight * 0.7)));
      const falta = 1 - avance;
      // En pantallas angostas se inclina menos, para que se pueda leer.
      const grados = innerWidth < 1024 ? 14 : 26;
      marco.current.style.transform = falta === 0 ? "" : `translateY(${40 * falta}px) rotateX(${grados * falta}deg) scale(${1 - 0.14 * falta})`;
    }

    mover();
    window.addEventListener("scroll", mover, { passive: true });
    window.addEventListener("resize", mover);
    sinMovimiento.addEventListener("change", mover);
    return () => {
      window.removeEventListener("scroll", mover);
      window.removeEventListener("resize", mover);
      sinMovimiento.removeEventListener("change", mover);
    };
  }, []);

  return (
    <div ref={lugar} data-barco="marco" className="[perspective:1250px]">
      <div ref={marco} className="rounded-[26px] border-6 border-teal-claro bg-blanco px-3 py-4 shadow-2xl sm:px-6 sm:pb-8">
        {children}
      </div>
    </div>
  );
}
