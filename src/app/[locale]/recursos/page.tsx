import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Bookmark, Download, HandHeart, Sprout, Waypoints } from "lucide-react";
import { archivos } from "../../../../config/recursos";
import { visibilidad } from "../../../../config/visibilidad";
import { Icono, Seccion, TituloPagina } from "@/components/Bloques";
import { Pendiente } from "@/components/Pendiente";
import { enlace, prepararPagina, verPagina, verPendientes } from "@/lib/paginas";

const lista = [
  ["puente", Waypoints],
  ["estudios", BookOpen],
  ["rueda", Sprout],
  ["mano", HandHeart],
  ["memorizacion", Bookmark],
] as const;

export async function generateMetadata({ params }: PageProps<"/[locale]/recursos">): Promise<Metadata> {
  const { t } = await prepararPagina(params, "recursos");
  return { title: t.nav.recursos };
}

export default async function Recursos({ params }: PageProps<"/[locale]/recursos">) {
  const { idioma, t } = await prepararPagina(params, "recursos");
  const r = t.recursos;
  const hayAnimacion = verPagina("inicio") && visibilidad.secciones.inicio.puente.visible;

  const visibles = lista.filter(
    ([id]) => visibilidad.recursos[id].visible && (archivos[id].length > 0 || verPendientes || (id === "puente" && hayAnimacion)),
  );

  return (
    <>
      <TituloPagina titulo={r.titulo} intro={r.intro} />
      <Seccion>
        <ul className="border-b border-linea">
          {visibles.map(([id, icono]) => (
            <li key={id} id={id} className="grid gap-4 border-t border-linea py-8 lg:grid-cols-2 lg:gap-12">
              <div>
                <Icono icono={icono} />
                <h2 className="text-subtitulo!">{r[id].nombre}</h2>
                <p className="mt-2 max-w-md">{r[id].texto}</p>
              </div>
              <div className="flex flex-col items-start gap-3 lg:justify-center">
                {id === "puente" && hayAnimacion && (
                  <Link href={`${enlace(idioma, "inicio")}#puente`} className="boton-principal">
                    {r.verAnimacion}
                  </Link>
                )}
                {archivos[id].map((a) => (
                  <a key={a.archivo} href={a.archivo} download className="boton-secundario">
                    <Download aria-hidden size={20} />
                    {r.descargar}: {a.nombre}
                  </a>
                ))}
                {archivos[id].length === 0 && <Pendiente t={t} dato={r.pendiente} />}
              </div>
            </li>
          ))}
        </ul>
      </Seccion>
    </>
  );
}
