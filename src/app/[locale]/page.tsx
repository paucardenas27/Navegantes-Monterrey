import Link from "next/link";
import { redirect } from "next/navigation";
import { BookOpen, GraduationCap, HandHeart, Sprout } from "lucide-react";
import { estudioDeJuan } from "../../../config/horarios";
import { sitio } from "../../../config/sitio";
import { visibilidad } from "../../../config/visibilidad";
import { actividadesVisibles, type Actividad } from "@/components/Actividades";
import { Barco } from "@/components/Barco";
import { AgendaInicio } from "@/components/AgendaInicio";
import { Amanecer } from "@/components/Amanecer";
import { Espacio, Icono, Seccion } from "@/components/Bloques";
import { BotonInstagram } from "@/components/BotonInstagram";
import { Olas } from "@/components/Olas";
import { Pendiente } from "@/components/Pendiente";
import { Puerto } from "@/components/Puerto";
import { Pestanas } from "@/components/Pestanas";
import { Invitacion, Portada } from "@/components/Portada";
import { PuenteDeLaVida } from "@/components/PuenteDeLaVida";
import { Versiculo } from "@/components/Versiculo";
import { enlaceEmbebido } from "@/lib/video";
import { enlace, paginasVisibles, prepararPagina, verPagina, verPendientes } from "@/lib/paginas";

const ver = visibilidad.secciones.inicio;
const proximas: Actividad[] = ["dominical", "memorizacion", "juan"];

const pestanas = [
  ["estudioBiblico", BookOpen],
  ["palabraOracion", HandHeart],
  ["discipulado", Sprout],
] as const;

const ministerios = ["estudioBiblico", "universidades", "trabajo", "ejercito", "misiones", "recursos"] as const;

export default async function Inicio({ params }: PageProps<"/[locale]">) {
  const { idioma, t } = await prepararPagina(params, "inicio");
  if (!verPagina("inicio") && paginasVisibles[0]) redirect(enlace(idioma, paginasVisibles[0]));

  const video = sitio.video ? enlaceEmbebido(sitio.video) : null;
  const pestanasVisibles = pestanas.filter(([id]) => visibilidad.pestanas[id].visible);
  const ministeriosVisibles = ministerios.filter((id) => visibilidad.secciones.ministerios[id].visible);
  const proximasVisibles = proximas.filter((a) => actividadesVisibles.includes(a));

  const verPestanas = ver.pestanas.visible && pestanasVisibles.length > 0;
  const verVideo = ver.video.visible && Boolean(video || verPendientes);

  const verJuan = verPagina("actividades") && actividadesVisibles.includes("juan");

  return (
    <div className="inicio relative">
      {ver.barco.visible && ver.amanecer.visible && <Barco />}
      {/* Logo grande, hasta arriba: sobre el cielo y el mar, o solo */}
      {ver.amanecer.visible && <Amanecer conLogo={ver.logoGrande.visible} />}
      {!ver.amanecer.visible && ver.logoGrande.visible && (
        <div className="flex animate-aparecer justify-center px-5 pt-12 pb-6 sm:pt-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo/logo-principal.svg" alt={sitio.nombre} width={894} height={187} className="h-auto w-[65vw] max-w-md" />
        </div>
      )}
      {/* El mar sigue hasta aquí, con sus olas detrás del texto y del recuadro */}
      <div data-mar className="relative bg-teal">
        {ver.olas.visible && <Olas alto={2000} de={0.85} a={1.5} semilla={21} />}
        <div className="relative">
          {ver.portada.visible && <Invitacion idioma={idioma} t={t} />}
          {ver.puente.visible && <PuenteDeLaVida t={t.inicio.puente} escribenos={t.comun.escribenos} />}
        </div>
      </div>
      {ver.portada.visible && (
        <Portada idioma={idioma} t={t}>
          {ver.estudiantes.visible && verJuan && (
            <div className="bg-teal-claro py-16 sm:py-24">
              <div className="contenedor flex flex-col items-center text-center">
                <h2>{t.inicio.estudiantes.titulo}</h2>
                <ul className="mt-10 grid w-full max-w-4xl grid-cols-2 gap-3 font-semibold sm:gap-4 lg:grid-cols-4">
                  {estudioDeJuan.map((f) => (
                    <li key={f.campus}>
                      <Link
                        href={`${enlace(idioma, "actividades")}#juan`}
                        className="sombra-suave flex h-full flex-col items-center justify-center gap-3 rounded-2xl bg-blanco px-3 py-6 text-teal-oscuro transition hover:-translate-y-1 active:scale-[0.97]"
                      >
                        <GraduationCap aria-hidden size={28} className="text-teal" />
                        {f.campus}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={`${enlace(idioma, "actividades")}#juan`} className="boton-principal mt-10">
                  {t.inicio.estudiantes.boton}
                </Link>
              </div>
            </div>
          )}
        </Portada>
      )}
      {ver.versiculo.visible && <Versiculo t={t} />}

      {/* Pestañas y video: lado a lado en computadora */}
      {(verPestanas || verVideo) && (
        <section className="seccion">
          <div className={`contenedor grid gap-14 ${verPestanas && verVideo ? "lg:grid-cols-2 lg:gap-12" : ""}`}>
            {verPestanas && (
              <div>
                <h2 className="mb-8">{t.inicio.pestanas.titulo}</h2>
                <Pestanas
                  pestanas={pestanasVisibles.map(([id, icono]) => ({
                    id,
                    nombre: t.inicio.pestanas[id].nombre,
                    contenido: (
                      <div className="max-w-2xl">
                        <Icono icono={icono} />
                        <p>{t.inicio.pestanas[id].texto}</p>
                      </div>
                    ),
                  }))}
                />
              </div>
            )}
            {verVideo && (
              <div className="w-full max-w-3xl">
                <h2 className="mb-8">{t.inicio.video.titulo}</h2>
                {video ? (
                  <iframe src={video} title={t.inicio.video.tituloReproductor} loading="lazy" allowFullScreen className="aspect-video w-full rounded-2xl" />
                ) : sitio.video ? (
                  <Pendiente t={t} dato="revisar el enlace del video" />
                ) : (
                  <Espacio t={t} dato={t.inicio.video.pendiente} />
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {ver.ministerios.visible && verPagina("ministerios") && ministeriosVisibles.length > 0 && (
        <Seccion titulo={t.inicio.ministerios.titulo} className="bg-teal-claro">
          <ul className="grid gap-x-12 sm:grid-cols-2">
            {ministeriosVisibles.map((id) => (
              <li key={id} className="border-t-2 border-teal">
                <Link href={`${enlace(idioma, "ministerios")}#${id}`} className="group flex min-h-20 items-center justify-between gap-4 py-4">
                  <h3 className="underline-offset-4 group-hover:underline">{t.ministerios[id].nombre}</h3>
                  {/* La vela (archivo oficial) marca la opción elegida. En pantallas táctiles se ve siempre. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logo/vela-dorada.svg" alt="" className="size-9 shrink-0 object-contain transition duration-300 [@media(hover:hover)]:-translate-x-3 [@media(hover:hover)]:opacity-0 group-hover:translate-x-0! group-hover:opacity-100! group-focus-visible:translate-x-0! group-focus-visible:opacity-100!" />
                </Link>
              </li>
            ))}
          </ul>
        </Seccion>
      )}

      {ver.proximas.visible && proximasVisibles.length > 0 && (
        <Seccion titulo={t.inicio.proximas.titulo}>
          <AgendaInicio actividades={proximasVisibles} t={t} idioma={idioma} />
          {verPagina("actividades") && (
            <Link href={enlace(idioma, "actividades")} className="boton-secundario mt-8">
              {t.inicio.proximas.boton}
            </Link>
          )}
        </Seccion>
      )}

      {ver.instagram.visible && (
        <Seccion className="bg-teal-claro py-20! sm:py-28!">
          <div className="flex flex-col items-start gap-5 md:flex-row md:items-center md:gap-8">
            <h2 className="md:max-w-md">{t.inicio.instagram.titulo}</h2>
            <Puerto />
            <BotonInstagram texto={t.inicio.instagram.boton} className="boton-principal min-h-16 shrink-0 px-8!" />
          </div>
        </Seccion>
      )}
    </div>
  );
}
