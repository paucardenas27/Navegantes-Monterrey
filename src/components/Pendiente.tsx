import { verPendientes } from "@/lib/paginas";
import type { Textos } from "@/lib/idiomas";

/* Aviso en coral. Se apaga en config/visibilidad.ts (pendientes). */
export function Pendiente({ t, dato }: { t: Textos; dato: string }) {
  if (!verPendientes) return null;
  return (
    <span className="inline-block rounded-lg bg-coral px-3 py-1 text-fuente font-semibold text-blanco">
      {t.comun.pendiente}: {dato}
    </span>
  );
}
