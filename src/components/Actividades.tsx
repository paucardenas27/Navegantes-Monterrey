import Image from "next/image";
import {
  BookOpen, Bookmark, CalendarDays, Megaphone, Church, Clock, Globe, Handshake, MapPin,
  Snowflake, Sun, Users, Utensils, type LucideIcon,
} from "lucide-react";
import { estudioDeJuan, horarios, type Dato } from "../../config/horarios";
import { fotosDeEvangelizacion, fotosDeJuan, videos } from "../../config/fotos";
import { visibilidad } from "../../config/visibilidad";
import { leerDato, type Idioma, type Textos } from "@/lib/idiomas";
import { verPendientes } from "@/lib/paginas";
import { Icono } from "./Bloques";
import { Carrusel } from "./Carrusel";
import { Pendiente } from "./Pendiente";
import { Videos } from "./Videos";

export type Actividad = keyof typeof visibilidad.actividades;

const iconos: Record<Actividad, LucideIcon> = {
  dominical: Church, enLinea: Globe, unoAUno: Handshake, juan: BookOpen, evangelismo: Megaphone, parejas: Users,
  veranoSTP: Sun, inviernoWTP: Snowflake, memorizacion: Bookmark, campamento: Users,
  navidad: CalendarDays, deportes: Users, convivencia: Utensils,
};

export const actividadesVisibles = (Object.keys(iconos) as Actividad[]).filter(
  (a) => visibilidad.actividades[a].visible,
);

const campos = [
  ["fecha", CalendarDays],
  ["dia", CalendarDays],
  ["hora", Clock],
  ["lugar", MapPin],
] as const;

/* Un renglón "Día: ..." o "Día: Pendiente". */
function Renglon({ t, idioma, etiqueta, dato, icono: I }: { t: Textos; idioma: Idioma; etiqueta: string; dato: Dato | undefined; icono: LucideIcon }) {
  const valor = leerDato(dato, idioma);
  if (!valor && !verPendientes) return null;
  return (
    <li className="flex flex-wrap items-center gap-2 text-etiqueta">
      <I aria-hidden size={18} className="text-teal" />
      <span className="font-semibold">{etiqueta}:</span>
      {valor ?? <Pendiente t={t} dato={etiqueta.toLowerCase()} />}
    </li>
  );
}

function CampusDeJuan({ t, idioma }: { t: Textos; idioma: Idioma }) {
  return (
    <ul className="mt-5 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
      {estudioDeJuan.map((fila) => (
        <li key={fila.campus} className="border-t border-linea py-4">
          <div className="relative mb-3 aspect-4/3 overflow-hidden rounded-xl bg-teal-claro">
            {fotosDeJuan[fila.campus]?.visible && (
              <Image src={fotosDeJuan[fila.campus].archivo} alt={`${t.actividades.lista.juan.nombre}: ${fila.campus}`} fill sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 90vw" className="object-contain" />
            )}
          </div>
          <p className="text-etiqueta font-semibold">{fila.campus}</p>
          <ul className="mt-2 space-y-2">
            <Renglon t={t} idioma={idioma} etiqueta={t.comun.dia} dato={fila.dia} icono={CalendarDays} />
            <Renglon t={t} idioma={idioma} etiqueta={t.comun.hora} dato={fila.hora} icono={Clock} />
          </ul>
        </li>
      ))}
    </ul>
  );
}

export function TarjetaActividad({ id, t, idioma }: { id: Actividad; t: Textos; idioma: Idioma }) {
  const textos = t.actividades.lista[id];
  // Summer, Winter y memorización pueden llevar videos.
  const conVideos = id === "veranoSTP" || id === "inviernoWTP" || id === "memorizacion" ? videos[id] : null;
  const evangelizacion = fotosDeEvangelizacion.filter((f) => f.visible).map((f) => f.archivo);

  return (
    <article id={id} className="tarjeta min-w-0">
      <Icono icono={iconos[id]} />
      <h2 className="text-subtitulo!">{textos.nombre}</h2>
      <p className="mt-2 max-w-2xl">{textos.texto}</p>
      {id === "juan" ? (
        <CampusDeJuan t={t} idioma={idioma} />
      ) : (
        <ul className="mt-5 space-y-2">
          {campos
            .filter(([campo]) => campo in horarios[id])
            .map(([campo, icono]) => (
              <Renglon key={campo} t={t} idioma={idioma} etiqueta={t.comun[campo]} dato={horarios[id][campo]} icono={icono} />
            ))}
        </ul>
      )}
      {id === "evangelismo" && evangelizacion.length > 0 && (
        <div className="mt-6">
          <Carrusel fotos={evangelizacion} alt={`${textos.nombre}. ${t.comun.foto}`} anterior={t.comun.fotoAnterior} siguiente={t.comun.fotoSiguiente} />
        </div>
      )}
      {conVideos && (
        <div className="mt-6">
          {conVideos.length > 0 ? (
            <Videos enlaces={conVideos} titulo={`${t.comun.video}: ${textos.nombre}`} />
          ) : (
            <Pendiente t={t} dato={t.actividades.videos} />
          )}
        </div>
      )}
    </article>
  );
}
