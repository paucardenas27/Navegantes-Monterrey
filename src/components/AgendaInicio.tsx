import { CalendarDays, Clock, MapPin } from "lucide-react";
import { estudioDeJuan, horarios } from "../../config/horarios";
import { leerDato, type Idioma, type Textos } from "@/lib/idiomas";
import { verPendientes } from "@/lib/paginas";
import type { Actividad } from "./Actividades";
import { Pendiente } from "./Pendiente";

const campos = [
  ["fecha", CalendarDays],
  ["dia", CalendarDays],
  ["hora", Clock],
  ["lugar", MapPin],
] as const;

/* "día, hora y lugar": junta los datos que faltan en un solo aviso. */
function juntar(palabras: string[], idioma: Idioma) {
  return new Intl.ListFormat(idioma, { type: "conjunction" }).format(palabras);
}

/* Datos conocidos, uno por renglón, y un solo aviso con lo que falta. */
function Datos({ id, t, idioma }: { id: Exclude<Actividad, "juan">; t: Textos; idioma: Idioma }) {
  const filas = campos
    .filter(([campo]) => campo in horarios[id])
    .map(([campo, icono]) => ({ campo, icono, valor: leerDato(horarios[id][campo], idioma) }));
  const faltan = filas.filter((f) => !f.valor).map((f) => t.comun[f.campo].toLowerCase());

  return (
    <div className="space-y-2">
      {filas.map(
        ({ campo, icono: I, valor }) =>
          valor && (
            <p key={campo} className="flex items-center gap-2 text-etiqueta">
              <I aria-hidden size={18} className="shrink-0 text-teal" />
              <span className="font-semibold">{t.comun[campo]}:</span>
              {valor}
            </p>
          ),
      )}
      {faltan.length > 0 && verPendientes && (
        <p>
          <Pendiente t={t} dato={juntar(faltan, idioma)} />
        </p>
      )}
    </div>
  );
}

/* Tabla del estudio de Juan, un renglón por campus (como en la guía de marca). */
function TablaJuan({ t, idioma }: { t: Textos; idioma: Idioma }) {
  const filas = estudioDeJuan.map(({ campus, dia, hora }) => ({
    campus,
    dia: leerDato(dia, idioma),
    hora: leerDato(hora, idioma),
  }));
  // Sin datos y con los pendientes apagados, solo se muestran los campus.
  const conHorario = verPendientes || filas.some((f) => f.dia || f.hora);

  return (
    <table className="w-full text-left text-etiqueta">
      <thead className="bg-teal text-blanco">
        <tr>
          <th scope="col" className="px-3 py-3 font-semibold sm:px-4">{t.comun.campus}</th>
          {conHorario && (
            <th scope="col" className="px-3 py-3 font-semibold sm:px-4">{juntar([t.comun.dia, t.comun.hora.toLowerCase()], idioma)}</th>
          )}
        </tr>
      </thead>
      <tbody>
        {filas.map(({ campus, dia, hora }) => {
          const faltan = [!dia && t.comun.dia, !hora && t.comun.hora].filter((x): x is string => !!x);
          return (
            <tr key={campus} className="border-b border-linea">
              <th scope="row" className="px-3 py-3 font-semibold sm:px-4">{campus}</th>
              {conHorario && (
                <td className="px-3 py-3 sm:px-4">
                  {[dia, hora].filter(Boolean).join(", ")}
                  {faltan.length > 0 && verPendientes && (
                    <span className="block">
                      <Pendiente t={t} dato={juntar(faltan.map((x) => x.toLowerCase()), idioma)} />
                    </span>
                  )}
                </td>
              )}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/* Próximas actividades de Inicio, en forma de agenda. */
export function AgendaInicio({ actividades, t, idioma }: { actividades: Actividad[]; t: Textos; idioma: Idioma }) {
  return (
    <ul className="border-b border-linea">
      {actividades.map((id) => {
        const { nombre, texto } = t.actividades.lista[id];
        return (
          <li key={id} className="grid gap-4 border-t border-linea py-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h3>{nombre}</h3>
              <p className="mt-2 max-w-md">{texto}</p>
            </div>
            {id === "juan" ? <TablaJuan t={t} idioma={idioma} /> : <Datos id={id} t={t} idioma={idioma} />}
          </li>
        );
      })}
    </ul>
  );
}
