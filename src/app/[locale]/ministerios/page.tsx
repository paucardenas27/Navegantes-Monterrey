import type { Metadata } from "next";
import { BookOpen, Bookmark, Globe, GraduationCap, Sprout, Users } from "lucide-react";
import { estudioDeJuan } from "../../../../config/horarios";
import { visibilidad } from "../../../../config/visibilidad";
import { Espacio, Icono, Seccion, TituloPagina } from "@/components/Bloques";
import { Pendiente } from "@/components/Pendiente";
import { prepararPagina, verPendientes } from "@/lib/paginas";

const ver = visibilidad.secciones.ministerios;

export async function generateMetadata({ params }: PageProps<"/[locale]/ministerios">): Promise<Metadata> {
  const { t } = await prepararPagina(params, "ministerios");
  return { title: t.nav.ministerios };
}

export default async function Ministerios({ params }: PageProps<"/[locale]/ministerios">) {
  const { t } = await prepararPagina(params, "ministerios");
  const m = t.ministerios;

  const lista = [
    { id: "estudioBiblico", icono: BookOpen, ...m.estudioBiblico, pendiente: null },
    { id: "universidades", icono: GraduationCap, ...m.universidades, pendiente: null },
    { id: "trabajo", icono: Users, ...m.trabajo },
    { id: "ejercito", icono: Users, ...m.ejercito },
    { id: "misiones", icono: Globe, ...m.misiones },
  ] as const;

  const r = m.recursos;

  return (
    <>
      <TituloPagina titulo={m.titulo} intro={m.intro} />

      {lista
        .filter(({ id }) => ver[id].visible)
        .map(({ id, icono, nombre, texto, pendiente }, i) => (
          <Seccion key={id} id={id} className={i % 2 ? "bg-teal-claro" : ""}>
            <Icono icono={icono} />
            <h2 className="mb-4">{nombre}</h2>
            <p className="max-w-2xl">{texto}</p>
            {id === "universidades" && (
              <ul className="mt-4 list-disc pl-6 marker:text-teal">
                {estudioDeJuan.map((f) => (
                  <li key={f.campus}>{f.campus}</li>
                ))}
              </ul>
            )}
            {pendiente && (
              <p className="mt-4">
                <Pendiente t={t} dato={pendiente} />
              </p>
            )}
          </Seccion>
        ))}

      {ver.recursos.visible && (
        <Seccion id="recursos" titulo={r.nombre} className="border-t border-linea">
          <p className="mb-8 max-w-2xl">{r.texto}</p>
          <div className="grid gap-4 lg:grid-cols-3">
            {visibilidad.recursos.devocional.visible && (
              <article className="tarjeta">
                <Icono icono={Sprout} />
                <h3>{r.devocional.nombre}</h3>
                <p className="mt-2 mb-4">{r.devocional.texto}</p>
                <Pendiente t={t} dato={r.devocional.pendiente} />
              </article>
            )}
            {visibilidad.recursos.memorizacion.visible && (
              <article className="tarjeta">
                <Icono icono={Bookmark} />
                <h3>{r.memorizacion.nombre}</h3>
                <p className="mt-2 mb-4">{r.memorizacion.texto}</p>
                <Pendiente t={t} dato={r.memorizacion.pendiente} />
              </article>
            )}
            {visibilidad.recursos.rueda.visible && verPendientes && (
              <article className="tarjeta">
                <h3>{r.rueda.nombre}</h3>
                <p className="mt-2 mb-4">{r.rueda.texto}</p>
                <Espacio t={t} dato={r.rueda.pendiente} className="aspect-square" />
              </article>
            )}
          </div>
        </Seccion>
      )}
    </>
  );
}
