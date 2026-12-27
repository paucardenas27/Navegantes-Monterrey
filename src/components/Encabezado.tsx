import { idiomasVisibles, type Idioma, type Textos } from "@/lib/idiomas";
import { enlace, paginasVisibles } from "@/lib/paginas";
import { LogoEncabezado } from "./LogoEncabezado";
import { Menu } from "./Menu";
import { SelectorIdioma } from "./SelectorIdioma";

export function Encabezado({ idioma, t }: { idioma: Idioma; t: Textos }) {
  return (
    <header className="pointer-events-none sticky top-0 z-20 h-17 px-2 py-2 **:focus-visible:outline-blanco">
      {/* Barra pequeña y flotante: logo e idiomas a la izquierda, menú a la derecha */}
      <div className="pointer-events-auto mx-auto flex min-h-13 w-full max-w-3xl flex-wrap items-center gap-x-1 rounded-2xl border border-blanco/15 bg-teal px-2 shadow-lg sm:gap-x-3">
        <LogoEncabezado idioma={idioma} />
        <SelectorIdioma actual={idioma} idiomas={[...idiomasVisibles]} etiqueta={t.comun.idioma} />
        <Menu
          enlaces={paginasVisibles.map((p) => ({ href: enlace(idioma, p), texto: t.nav[p] }))}
          abrir={t.comun.menu}
          cerrar={t.comun.cerrar}
        />
      </div>
    </header>
  );
}
