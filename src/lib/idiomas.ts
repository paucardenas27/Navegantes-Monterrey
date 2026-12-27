import es from "../../messages/es.json";
import en from "../../messages/en.json";
import ko from "../../messages/ko.json";
import { visibilidad } from "../../config/visibilidad";
import type { Dato } from "../../config/horarios";

export const todosLosIdiomas = ["es", "en", "ko"] as const;
export type Idioma = (typeof todosLosIdiomas)[number];
export type Textos = typeof es;

export const nombresDeIdioma: Record<Idioma, string> = { es: "ES", en: "EN", ko: "한국어" };

export const idiomasVisibles = todosLosIdiomas.filter((i) => visibilidad.idiomas[i].visible);

export function esIdiomaVisible(valor: string): valor is Idioma {
  return (idiomasVisibles as readonly string[]).includes(valor);
}

const archivos: Record<Idioma, unknown> = { es, en, ko };

/* Si un texto está vacío en inglés o coreano, se usa el texto en español. */
function completar(base: unknown, traduccion: unknown, faltantes: { n: number }): unknown {
  if (typeof base === "string") {
    if (typeof traduccion === "string" && traduccion.trim()) return traduccion;
    faltantes.n++;
    return base;
  }
  if (base && typeof base === "object") {
    const t = (traduccion ?? {}) as Record<string, unknown>;
    return Object.fromEntries(
      Object.entries(base).map(([clave, valor]) => [clave, completar(valor, t[clave], faltantes)]),
    );
  }
  return traduccion ?? base;
}

export function obtenerTextos(idioma: Idioma): { t: Textos; traducido: boolean } {
  if (idioma === "es") return { t: es, traducido: true };
  const faltantes = { n: 0 };
  const t = completar(es, archivos[idioma], faltantes) as Textos;
  return { t, traducido: faltantes.n === 0 };
}

/* Convierte un dato de config/horarios.ts al idioma actual. */
export function leerDato(dato: Dato | undefined, idioma: Idioma): string | null {
  if (!dato) return null;
  if (typeof dato === "string") return dato;
  return dato[idioma] || dato.es;
}
