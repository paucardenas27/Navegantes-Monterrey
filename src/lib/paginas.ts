import { notFound } from "next/navigation";
import { visibilidad } from "../../config/visibilidad";
import { esIdiomaVisible, obtenerTextos, type Idioma } from "./idiomas";

export type Pagina = keyof typeof visibilidad.paginas;

export const rutas: Record<Pagina, string> = {
  inicio: "",
  quienesSomos: "/quienes-somos",
  ministerios: "/ministerios",
  actividades: "/actividades",
  recursos: "/recursos",
  preguntas: "/preguntas-frecuentes",
};

export const paginasVisibles = (Object.keys(rutas) as Pagina[]).filter(
  (p) => visibilidad.paginas[p].visible,
);

export const verPagina = (p: Pagina) => visibilidad.paginas[p].visible;
export const verPendientes = visibilidad.pendientes.visible;
export const enlace = (idioma: Idioma, pagina: Pagina) => `/${idioma}${rutas[pagina]}`;

/* Lo que necesita cada página: valida el idioma y entrega los textos. */
export async function prepararPagina(params: Promise<{ locale: string }>, pagina: Pagina) {
  const { locale } = await params;
  if (!esIdiomaVisible(locale)) notFound();
  if (!verPagina(pagina) && pagina !== "inicio") notFound();
  return { idioma: locale, ...obtenerTextos(locale) };
}
