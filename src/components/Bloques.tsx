import { Image as IconoImagen, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import type { Textos } from "@/lib/idiomas";
import { BotonInstagram } from "./BotonInstagram";
import { Pendiente } from "./Pendiente";
import { Puerto } from "./Puerto";

/* Título de las páginas interiores. */
export function TituloPagina({ titulo, intro }: { titulo: string; intro: string }) {
  return (
    <div className="contenedor animate-aparecer pt-14 pb-4">
      <h1 className="text-titulo!">{titulo}</h1>
      <p className="mt-4 max-w-2xl">{intro}</p>
    </div>
  );
}

export function Seccion({ id, titulo, children, className = "" }: { id?: string; titulo?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`seccion ${className}`}>
      <div className="contenedor">
        {titulo && <h2 className="mb-8">{titulo}</h2>}
        {children}
      </div>
    </section>
  );
}

export function Icono({ icono: I }: { icono: LucideIcon }) {
  return <I aria-hidden size={36} strokeWidth={1.75} className="mb-4 text-teal" />;
}

/* Lugar reservado para una foto o video que todavía no tenemos. */
export function Espacio({ t, dato, className = "aspect-video" }: { t: Textos; dato: string; className?: string }) {
  return (
    <div className={`flex w-full flex-col items-center justify-center gap-4 rounded-2xl bg-teal-claro p-6 text-center ${className}`}>
      <IconoImagen aria-hidden size={36} className="text-teal" />
      <Pendiente t={t} dato={dato} />
    </div>
  );
}

export function LlamadoInstagram({ t, titulo, texto }: { t: Textos; titulo: string; texto: string }) {
  return (
    <Seccion className="bg-teal-claro">
      <h2>{titulo}</h2>
      <p className="mt-4 mb-8 max-w-2xl">{texto}</p>
      <div className="flex flex-col items-start gap-5 md:flex-row md:items-center md:gap-8">
        <Puerto />
        <BotonInstagram texto={t.comun.escribenos} />
      </div>
    </Seccion>
  );
}
