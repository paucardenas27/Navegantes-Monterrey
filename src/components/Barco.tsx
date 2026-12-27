"use client";

import { useEffect, useRef } from "react";

/*
 * Barco que sale de donde está el sol y "navega" hacia abajo conforme se baja la página.
 * Rodea el texto y termina en la orilla de arriba del recuadro del Puente de la Vida.
 * Los lugares por donde pasa se marcan con data-barco="..." en la página.
 */
export function Barco() {
  const barco = useRef<HTMLDivElement>(null);
  const dibujo = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const nave = barco.current;
    const pagina = nave?.parentElement;
    if (!nave || !pagina) return;
    const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

    function mover() {
      if (!nave || !pagina) return;
      const base = pagina.getBoundingClientRect();
      const ancho = pagina.clientWidth;
      const mitad = nave.offsetWidth / 2;
      // Posición de cada parte, medida desde el inicio de la página.
      const lugar = (nombre: string) => {
        const r = pagina.querySelector(`[data-barco="${nombre}"]`)?.getBoundingClientRect();
        return r && { x: r.left - base.left, y: r.top - base.top, ancho: r.width, alto: r.height };
      };
      const cielo = lugar("cielo");
      if (!cielo) return;

      // El sol está al 28% del ancho, sobre el horizonte.
      const ruta = [{ x: ancho * 0.28, y: cielo.y + cielo.alto * 0.742 - mitad * 0.5 }];
      const pregunta = lugar("pregunta");
      const boton = lugar("boton");
      const marco = lugar("marco");
      if (pregunta) {
        // A un lado de los renglones (no de la caja, que es más ancha que el texto).
        const texto = document.createRange();
        texto.selectNodeContents(pagina.querySelector('[data-barco="pregunta"]')!);
        const izquierda = Math.min(...[...texto.getClientRects()].map((r) => r.left)) - base.left;
        const orilla = Math.max(mitad, izquierda - mitad - 12);
        ruta.push({ x: orilla, y: pregunta.y - mitad }, { x: orilla, y: pregunta.y + pregunta.alto + mitad });
      }
      // Pasa a la izquierda del botón, baja hasta el recuadro y sigue por su orilla.
      const bajada = boton && Math.max(mitad, boton.x - mitad - 12);
      if (boton && bajada !== undefined) ruta.push({ x: bajada, y: boton.y + boton.alto / 2 });
      if (marco) {
        const orillaDelMarco = marco.y - mitad * 0.6;
        if (bajada !== undefined) ruta.push({ x: bajada, y: orillaDelMarco });
        ruta.push({ x: marco.x + marco.ancho * 0.8, y: orillaDelMarco });
      }

      // Cuánto se ha bajado: 0 = arriba del todo, 1 = ya se ve el recuadro.
      const meta = marco ? base.top + window.scrollY + marco.y - window.innerHeight * 0.25 : window.innerHeight;
      const avance = sinMovimiento.matches ? 0 : Math.min(1, Math.max(0, window.scrollY / Math.max(1, meta)));

      // Avanza por la ruta según la distancia de cada tramo.
      const tramos = ruta.slice(1).map((p, i) => Math.hypot(p.x - ruta[i].x, p.y - ruta[i].y));
      let resta = avance * tramos.reduce((a, b) => a + b, 0);
      let i = 0;
      while (i < tramos.length - 1 && resta > tramos[i]) resta -= tramos[i++];
      const a = ruta[i];
      const b = ruta[i + 1] ?? a;
      const parte = tramos[i] ? Math.min(1, resta / tramos[i]) : 0;

      nave.style.transform = `translate(${a.x + (b.x - a.x) * parte - mitad}px, ${a.y + (b.y - a.y) * parte - mitad}px)`;
      nave.style.opacity = "1";
      // La proa mira hacia donde va.
      if (dibujo.current && Math.abs(b.x - a.x) > 4) dibujo.current.style.transform = b.x < a.x && avance > 0 ? "scaleX(-1)" : "";
    }

    mover();
    const medidas = new ResizeObserver(mover); // vuelve a medir si cambia el tamaño de la página
    medidas.observe(pagina);
    window.addEventListener("scroll", mover, { passive: true });
    window.addEventListener("resize", mover);
    sinMovimiento.addEventListener("change", mover);
    return () => {
      medidas.disconnect();
      window.removeEventListener("scroll", mover);
      window.removeEventListener("resize", mover);
      sinMovimiento.removeEventListener("change", mover);
    };
  }, []);

  return (
    <div ref={barco} aria-hidden className="pointer-events-none absolute top-0 left-0 z-10 size-8 opacity-0 transition-transform duration-200 ease-out sm:size-12 lg:size-20">
      <div className="size-full animate-mecer">
        <svg ref={dibujo} viewBox="0 0 80 80" className="size-full overflow-visible drop-shadow-md">
          <path d="M39 6V58" strokeWidth="3" strokeLinecap="round" className="stroke-teal-profundo" />
          <path d="M43 10C62 22 68 38 68 52H43Z" className="fill-blanco" />
          <path d="M35 20C24 30 17 41 15 52H35Z" className="fill-dorado" />
          <path d="M6 57H74C70 68 62 73 52 73H26C17 73 10 68 6 57Z" className="fill-teal-profundo" />
        </svg>
      </div>
    </div>
  );
}
