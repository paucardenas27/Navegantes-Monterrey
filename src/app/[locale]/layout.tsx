import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { sitio } from "../../../config/sitio";
import { Encabezado } from "@/components/Encabezado";
import { Pendiente } from "@/components/Pendiente";
import { Pie } from "@/components/Pie";
import { clasesDeFuentes } from "@/lib/fuentes";
import { esIdiomaVisible, idiomasVisibles, obtenerTextos } from "@/lib/idiomas";
import { verPendientes } from "@/lib/paginas";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return idiomasVisibles.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!esIdiomaVisible(locale)) return {};
  const { t } = obtenerTextos(locale);
  return {
    title: { default: sitio.nombre, template: `%s | ${sitio.nombre}` },
    description: t.meta.descripcion,
    icons: { icon: "/logo/simbolo-dorado.svg" },
  };
}

export default async function Plantilla({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!esIdiomaVisible(locale)) notFound();
  const { t, traducido } = obtenerTextos(locale);

  return (
    <html lang={traducido ? locale : "es"} className={clasesDeFuentes} data-scroll-behavior="smooth">
      <body>
        <a href="#contenido" className="boton-principal sr-only z-30 focus:not-sr-only focus:fixed! focus:top-2 focus:left-2">
          {t.comun.saltar}
        </a>
        <Encabezado idioma={locale} t={t} />
        {!traducido && verPendientes && (
          <p className="contenedor pt-4">
            <Pendiente t={t} dato={t.comun.traduccion} />
          </p>
        )}
        <main id="contenido">{children}</main>
        <Pie />
      </body>
    </html>
  );
}
