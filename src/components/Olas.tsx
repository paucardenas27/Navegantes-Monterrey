"use client";

import { useEffect, useMemo, useRef } from "react";

/*
 * Olas como charcos de agua: manchas alargadas, claras y oscuras, dibujadas para este sitio.
 * Al pasar el cursor (o tocar) brilla solamente la ola que está debajo.
 */
const ANCHO = 2400;

// Números "al azar" que siempre salen iguales, para que el dibujo no cambie entre visitas.
function azar(semilla: number) {
  let s = semilla;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/* Una mancha alargada de orilla irregular. */
function mancha(x: number, y: number, ancho: number, alto: number, r: () => number) {
  const n = 9;
  const orilla = (lado: 1 | -1) =>
    Array.from({ length: n - 1 }, (_, i) => {
      const t = (i + 1) / n;
      const grosor = Math.sin(Math.PI * t) ** 0.5 * (0.25 + r() * 0.85);
      return [x + ancho * t + (r() - 0.5) * (ancho / n), y + lado * alto * 0.5 * grosor];
    });
  const puntos = [[x, y], ...orilla(-1), [x + ancho, y], ...orilla(1).reverse()];
  // Curvas suaves que pasan entre punto y punto.
  const medio = (a: number[], b: number[]) => `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`;
  return `M${medio(puntos[puntos.length - 1], puntos[0])}` + puntos.map((p, i) => `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${medio(p, puntos[(i + 1) % puntos.length])}`).join("") + "Z";
}

/* "de" y "a" son el tamaño de las olas arriba y abajo: chicas a lo lejos, grandes de cerca. */
function dibujar(alto: number, de: number, a: number, semilla: number) {
  const r = azar(semilla);
  const olas: { d: string; oscura: boolean; fuerza: string }[] = [];
  let y = 8 * de;
  while (y < alto) {
    const escala = de + (a - de) * Math.min(1, y / Math.min(alto, 700));
    for (let x = -r() * 200; x < ANCHO; ) {
      const ancho = (90 + r() * r() * 620) * escala;
      const grosor = (7 + r() * 17) * escala;
      const centro = y + (r() - 0.5) * 22 * escala;
      if (centro + grosor < alto) olas.push({ d: mancha(x, centro, ancho, grosor, r), oscura: r() < 0.35, fuerza: (0.5 + r() * 0.5).toFixed(2) });
      x += ancho + (-20 + r() * 150) * escala;
    }
    y += (22 + r() * 16) * escala;
  }
  return olas;
}

export function Olas({ alto, de, a, semilla }: { alto: number; de: number; a: number; semilla: number }) {
  const dibujo = useRef<SVGSVGElement>(null);
  const olas = useMemo(() => dibujar(alto, de, a, semilla), [alto, de, a, semilla]);

  useEffect(() => {
    const svg = dibujo.current;
    if (!svg) return;
    function brillar(e: PointerEvent) {
      // Solo dentro del mar. Se revisan tres puntos para que sea fácil "tocar" una ola.
      if (!(e.target instanceof Element && e.target.closest("[data-mar]"))) return;
      for (const dx of [-24, 0, 24]) {
        for (const el of document.elementsFromPoint(e.clientX + dx, e.clientY)) {
          if (!(el instanceof SVGPathElement) || !svg!.contains(el)) continue;
          el.classList.add("brilla");
          window.setTimeout(() => el.classList.remove("brilla"), 500);
        }
      }
    }
    window.addEventListener("pointermove", brillar);
    window.addEventListener("pointerdown", brillar);
    return () => {
      window.removeEventListener("pointermove", brillar);
      window.removeEventListener("pointerdown", brillar);
    };
  }, []);

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <svg ref={dibujo} width={ANCHO} height={alto} className="olas absolute top-0 left-1/2 max-w-none -translate-x-1/2">
        {olas.map((o, i) => (
          <path key={i} d={o.d} className={o.oscura ? "oscura" : "clara"} style={{ opacity: o.fuerza }} />
        ))}
      </svg>
    </div>
  );
}
