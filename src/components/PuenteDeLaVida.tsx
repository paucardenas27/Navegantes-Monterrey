"use client";

import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { useState, type ReactNode } from "react";
import type { Textos } from "@/lib/idiomas";
import { BotonInstagram } from "./BotonInstagram";
import { MarcoConScroll } from "./MarcoConScroll";

type TextosPuente = Textos["inicio"]["puente"];
type Paso = { titulo?: string; texto: string; v1?: string; c1?: string; v2?: string; c2?: string; oracion?: string; cierre?: string };

/* El orden de los pasos. Sus textos están en messages/es.json (inicio.puente.pasos). */
const orden = ["amor", "comunion", "pecado", "esfuerzos", "cruz", "creer", "fe", "oracion", "invitacion"] as const;

const AZUL = "var(--color-teal-profundo)";
const BLANCO = "var(--color-blanco)";

/* Algo del dibujo que aparece y desaparece suavemente. */
function Aparece({ si, children }: { si: boolean; children: ReactNode }) {
  return <g className={`transition-opacity duration-700 ${si ? "opacity-100" : "opacity-0"}`}>{children}</g>;
}

function Letrero({ x, y, children, color = AZUL, tam = 27, peso = 600 }: { x: number; y: number; children: string; color?: string; tam?: number; peso?: number }) {
  return (
    <text x={x} y={y} textAnchor="middle" fill={color} fontSize={tam} fontWeight={peso}>
      {children}
    </text>
  );
}

/* Reparte el título en dos renglones para que quepa en el dibujo. */
function enDosRenglones(texto: string) {
  const palabras = texto.split(" ");
  const mitad = Math.floor(palabras.length / 2);
  return [palabras.slice(0, mitad).join(" "), palabras.slice(mitad).join(" ")];
}

/* Persona sencilla; (x, y) es el punto donde pisa. */
function Persona({ x, y = 250, color = BLANCO, visible = true }: { x: number; y?: number; color?: string; visible?: boolean }) {
  return (
    <g style={{ transform: `translate(${x}px, ${y}px)` }} className={`transition-all duration-1000 ${visible ? "opacity-100" : "opacity-0"}`}>
      {[[AZUL, 13], [color, 7]].map(([tono, grosor]) => (
        <path key={tono} d="M0 -58V-30M0 -30L-14 -3M0 -30L14 -3M0 -51L-17 -33M0 -51L17 -33" fill="none" stroke={String(tono)} strokeWidth={Number(grosor)} strokeLinecap="round" />
      ))}
      <circle cy="-73" r="13" fill={color} stroke={AZUL} strokeWidth="3" />
    </g>
  );
}

function Dibujo({ t, paso }: { t: TextosPuente; paso: number }) {
  const d = t.dibujo;
  const juntas = paso === 1;
  const conCruz = paso >= 4;
  const conListaDios = paso >= 5;
  const persona = paso === 3 ? 345 : paso === 5 || paso >= 7 ? 500 : juntas ? 230 : 130;

  return (
    <svg viewBox="0 0 640 480" role="img" aria-label={d.descripcion} className="sombra-suave block w-full rounded-2xl bg-teal-claro">
      <Aparece si={paso === 0}>
        {/* La vela es el archivo oficial, sin redibujar */}
        <image href="/logo/vela-dorada.svg" x="250" y="60" width="140" height="143" />
        {enDosRenglones(t.titulo).map((renglon, i) => (
          <Letrero key={i} x={320} y={280 + i * 60} tam={50} peso={700}>{renglon}</Letrero>
        ))}
      </Aparece>

      <Aparece si={paso > 0}>
        {/* Montaña del ser humano */}
        <g style={{ transform: `translateX(${juntas ? 90 : 0}px)` }} className="transition-transform duration-1000">
          <path d="M-100 250H230L206 480H-100Z" fill="var(--color-teal)" />
          <Letrero x={112} y={295} color={BLANCO} peso={700}>{d.humano}</Letrero>
          <Aparece si={paso >= 2}>
            <Letrero x={105} y={345} color={BLANCO} tam={25}>{d.pecador}</Letrero>
            <Letrero x={105} y={385} color={BLANCO} tam={25}>{d.juicio}</Letrero>
            <Letrero x={105} y={425} color={BLANCO} tam={25}>{d.muerte}</Letrero>
          </Aparece>
        </g>
        {/* Montaña de Dios */}
        <g style={{ transform: `translateX(${juntas ? -90 : 0}px)` }} className="transition-transform duration-1000">
          <path d="M410 250H740V480H434Z" fill="var(--color-teal)" />
          <Letrero x={530} y={295} color={BLANCO} peso={700}>{d.dios}</Letrero>
          <Aparece si={conListaDios}>
            <Letrero x={535} y={345} color={BLANCO} tam={25}>{d.vida}</Letrero>
            <Letrero x={535} y={385} color={BLANCO} tam={25}>{d.sinJuicio}</Letrero>
            <Letrero x={535} y={425} color={BLANCO} tam={25}>{d.deMuerte}</Letrero>
            <Letrero x={535} y={455} color={BLANCO} tam={25}>{d.aVida}</Letrero>
          </Aparece>
        </g>
      </Aparece>

      {/* Cuando están juntas no debe quedar ninguna grieta */}
      <Aparece si={juntas}>
        <path d="M319 250H321L346 480H294Z" fill="var(--color-teal)" />
      </Aparece>

      <Aparece si={paso === 2 || paso === 3}>
        <Letrero x={320} y={445} tam={30} peso={700}>{d.pecado}</Letrero>
      </Aparece>

      {/* Esfuerzos propios: escalones que no alcanzan */}
      <Aparece si={paso === 3}>
        {[d.obras, d.religion, d.moralidad].map((nombre, i) => (
          <g key={nombre}>
            <rect x={226} y={250 + i * 46} width={158 - i * 8} height={36} fill={BLANCO} stroke={AZUL} strokeWidth="2.5" />
            <Letrero x={305 - i * 4} y={276 + i * 46} tam={21}>{nombre}</Letrero>
          </g>
        ))}
      </Aparece>

      <Aparece si={conCruz}>
        <path d="M296 165H344V250H420V294H344V465H296V294H220V250H296Z" fill="var(--color-dorado)" stroke={AZUL} strokeWidth="3" strokeLinejoin="round" />
        <Letrero x={320} y={282} tam={28} peso={700} color="var(--color-tinta)">{d.jesucristo}</Letrero>
      </Aparece>

      <Aparece si={paso === 4}>
        <Letrero x={430} y={50} tam={25}>{d.murio}</Letrero>
        <Letrero x={430} y={88} tam={25}>{d.sepultado}</Letrero>
        <Letrero x={430} y={126} tam={25}>{d.resucito}</Letrero>
      </Aparece>

      <Aparece si={paso === 5}>
        <Letrero x={255} y={232}>{d.oir}</Letrero>
        <Letrero x={385} y={232}>{d.creer}</Letrero>
      </Aparece>

      <Aparece si={paso === 6}>
        <Letrero x={320} y={145}>{d.recibir}</Letrero>
        <Letrero x={130} y={130}>{d.esteLado}</Letrero>
        <Letrero x={510} y={130}>{d.oEsteLado}</Letrero>
      </Aparece>

      <Persona x={persona} visible={paso > 0} color={paso === 6 ? "var(--color-linea)" : BLANCO} />
      <Persona x={510} visible={paso === 6} />
    </svg>
  );
}

export function PuenteDeLaVida({ t, escribenos }: { t: TextosPuente; escribenos: string }) {
  const [paso, setPaso] = useState(0);
  const ultimo = paso === orden.length - 1;

  return (
    <section id="puente" aria-label={t.titulo} className="overflow-x-clip pt-4 pb-16 sm:pb-24">
      <div className="contenedor">
        <MarcoConScroll>
        {/* El título grande cambia en cada paso. Todos ocupan el mismo lugar para que nada brinque. */}
        <div className="mb-6 grid" aria-live="polite">
          {orden.map((id, i) => {
            const { titulo }: Paso = t.pasos[id];
            return (
              titulo && (
                <h2 key={id} className={`col-start-1 row-start-1 self-end ${i === paso ? "animate-aparecer" : "invisible"}`}>
                  {titulo}
                </h2>
              )
            );
          })}
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
          <div>
            <Dibujo t={t} paso={paso} />
            {/* Avance: una raya por paso */}
            <div aria-hidden className="mt-3 flex gap-1">
              {orden.map((id, i) => (
                <span key={id} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i <= paso ? "bg-dorado" : "bg-linea"}`} />
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between gap-2">
              <button type="button" onClick={() => setPaso(paso - 1)} disabled={paso === 0} className="boton-secundario px-3! disabled:opacity-40 sm:px-6!">
                <ArrowLeft aria-hidden size={20} />
                <span className="sr-only sm:not-sr-only">{t.anterior}</span>
              </button>
              <p aria-live="polite" className="text-etiqueta font-semibold text-teal-oscuro">
                {paso + 1} {t.de} {orden.length}
              </p>
              <button type="button" onClick={() => setPaso(ultimo ? 0 : paso + 1)} className="boton-principal px-4! sm:px-6!">
                {ultimo ? <span className="sr-only sm:not-sr-only">{t.reiniciar}</span> : t.siguiente}
                {ultimo ? <RotateCcw aria-hidden size={20} /> : <ArrowRight aria-hidden size={20} />}
              </button>
            </div>
          </div>

          {/* Todos los textos ocupan el mismo lugar, así la página no brinca al cambiar de paso. */}
          <div className="grid" aria-live="polite">
            {orden.map((id, i) => {
              const p: Paso = t.pasos[id];
              return (
                <div key={id} className={`col-start-1 row-start-1 ${i === paso ? "animate-aparecer" : "invisible max-lg:hidden"}`}>
                  <p>{p.texto}</p>
                  {[[p.v1, p.c1], [p.v2, p.c2]].map(
                    ([versiculo, cita]) =>
                      versiculo && (
                        <figure key={cita} className="sombra-suave mt-4 rounded-2xl bg-crema p-5">
                          <blockquote className="versiculo text-[1.625rem]! leading-snug!">{versiculo}</blockquote>
                          <figcaption className="mt-2 text-fuente font-semibold text-teal-oscuro">{cita}</figcaption>
                        </figure>
                      ),
                  )}
                  {p.oracion && <p className="sombra-suave mt-4 rounded-2xl bg-teal-claro p-5">{p.oracion}</p>}
                  {p.cierre && (
                    <div className="mt-6">
                      <p className="mb-4 font-semibold">{p.cierre}</p>
                      <BotonInstagram texto={escribenos} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        </MarcoConScroll>
      </div>
    </section>
  );
}
