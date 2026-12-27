import type { Metadata } from "next";
import { fotosDeComunidad, videos } from "../../../../config/fotos";
import { visibilidad } from "../../../../config/visibilidad";
import { actividadesVisibles, TarjetaActividad } from "@/components/Actividades";
import { LlamadoInstagram, Seccion, TituloPagina } from "@/components/Bloques";
import { Carrusel } from "@/components/Carrusel";
import { Pendiente } from "@/components/Pendiente";
import { Videos } from "@/components/Videos";
import { prepararPagina, verPendientes } from "@/lib/paginas";

const ver = visibilidad.secciones.actividades;
const comunidad = fotosDeComunidad.filter((f) => f.visible).map((f) => f.archivo);

export async function generateMetadata({ params }: PageProps<"/[locale]/actividades">): Promise<Metadata> {
  const { t } = await prepararPagina(params, "actividades");
  return { title: t.nav.actividades };
}

export default async function Actividades({ params }: PageProps<"/[locale]/actividades">) {
  const { idioma, t } = await prepararPagina(params, "actividades");

  return (
    <>
      <TituloPagina titulo={t.actividades.titulo} intro={t.actividades.intro} />
      {ver.lista.visible && (
        <Seccion>
          <div className="grid grid-cols-1 gap-6">
            {actividadesVisibles.map((a) => (
              <TarjetaActividad key={a} id={a} t={t} idioma={idioma} />
            ))}
          </div>
        </Seccion>
      )}
      {ver.comunidad.visible && (comunidad.length > 0 || videos.comunidad.length > 0 || verPendientes) && (
        <Seccion id="comunidad" titulo={t.actividades.comunidad.titulo} className="bg-teal-claro">
          <p className="mb-6 max-w-2xl">{t.actividades.comunidad.texto}</p>
          <div className="space-y-6">
            <Carrusel fotos={comunidad} alt={`${t.actividades.comunidad.titulo}. ${t.comun.foto}`} anterior={t.comun.fotoAnterior} siguiente={t.comun.fotoSiguiente} />
            <Videos enlaces={videos.comunidad} titulo={`${t.comun.video}: ${t.actividades.comunidad.titulo}`} />
            {comunidad.length === 0 && videos.comunidad.length === 0 && <Pendiente t={t} dato={t.actividades.comunidad.pendiente} />}
          </div>
        </Seccion>
      )}
      {ver.instagram.visible && <LlamadoInstagram t={t} {...t.preguntas.instagram} />}
    </>
  );
}
