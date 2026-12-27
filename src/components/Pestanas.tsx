"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";

export function Pestanas({ pestanas }: { pestanas: { id: string; nombre: string; contenido: ReactNode }[] }) {
  const [activa, setActiva] = useState(0);

  function conTeclado(e: KeyboardEvent<HTMLDivElement>) {
    const paso = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!paso) return;
    const nueva = (activa + paso + pestanas.length) % pestanas.length;
    setActiva(nueva);
    document.getElementById(`pestana-${pestanas[nueva].id}`)?.focus();
  }

  return (
    <div>
      <div role="tablist" onKeyDown={conTeclado} className="flex flex-wrap gap-2 border-b border-linea">
        {pestanas.map((p, i) => (
          <button
            key={p.id}
            id={`pestana-${p.id}`}
            role="tab"
            type="button"
            aria-selected={i === activa}
            aria-controls={`panel-${p.id}`}
            tabIndex={i === activa ? 0 : -1}
            onClick={() => setActiva(i)}
            className="min-h-11 border-b-4 border-transparent px-3 py-2 text-etiqueta font-semibold text-teal-oscuro transition aria-selected:border-dorado sm:px-5"
          >
            {p.nombre}
          </button>
        ))}
      </div>
      {pestanas.map((p, i) => (
        <div key={p.id} id={`panel-${p.id}`} role="tabpanel" aria-labelledby={`pestana-${p.id}`} hidden={i !== activa} className="animate-aparecer pt-8">
          {p.contenido}
        </div>
      ))}
    </div>
  );
}
