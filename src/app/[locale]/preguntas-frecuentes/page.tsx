import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import { visibilidad } from "../../../../config/visibilidad";
import { LlamadoInstagram, Seccion, TituloPagina } from "@/components/Bloques";
import { Pendiente } from "@/components/Pendiente";
import { prepararPagina, verPendientes } from "@/lib/paginas";

const ver = visibilidad.secciones.preguntas;

export async function generateMetadata({ params }: PageProps<"/[locale]/preguntas-frecuentes">): Promise<Metadata> {
  const { t } = await prepararPagina(params, "preguntas");
  return { title: t.nav.preguntas };
}

export default async function Preguntas({ params }: PageProps<"/[locale]/preguntas-frecuentes">) {
  const { t } = await prepararPagina(params, "preguntas");
  const p = t.preguntas;

  return (
    <>
      <TituloPagina titulo={p.titulo} intro={p.intro} />
      {ver.lista.visible && (
        <Seccion>
          <div className="max-w-3xl divide-y divide-linea border-y border-linea">
            {Object.entries(p.lista)
              .filter(([id, q]) => visibilidad.preguntas[id as keyof typeof p.lista].visible && (q.respuesta || verPendientes))
              .map(([id, q]) => (
                <details key={id} className="group">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-teal-oscuro">
                    {q.pregunta}
                    <ChevronDown aria-hidden className="shrink-0 transition group-open:rotate-180" />
                  </summary>
                  <div className="pb-5">{q.respuesta ?? <Pendiente t={t} dato={p.pendiente} />}</div>
                </details>
              ))}
          </div>
        </Seccion>
      )}
      {ver.instagram.visible && <LlamadoInstagram t={t} {...p.instagram} />}
    </>
  );
}
