/*
 * DÍAS, HORAS Y LUGARES
 *
 * Este es el ÚNICO lugar donde se escriben. Lo que cambies aquí cambia en todas las páginas.
 *
 * - null significa "todavía no lo sabemos": el sitio muestra "Pendiente".
 * - Para llenar un dato, cambia null por un texto entre comillas.
 *     dia: "Domingo",
 * - Si quieres que cambie según el idioma:
 *     dia: { es: "Domingo", en: "Sunday", ko: "일요일" },
 */

export type Dato = string | { es: string; en?: string; ko?: string } | null;

export type Horario = {
  fecha?: Dato;
  dia?: Dato;
  hora?: Dato;
  lugar?: Dato;
};

export const horarios = {
  // La reunión dominical todavía NO está confirmada.
  dominical: { dia: null, hora: null, lugar: null } as Horario,
  evangelismo: {
    dia: null,
    hora: null,
    lugar: "Tec de Monterrey, UANL Medicina, Mederos y Ciudad Universitaria",
  } as Horario,
  enLinea: { dia: null, hora: null, lugar: null } as Horario,
  unoAUno: { dia: null, hora: null, lugar: null } as Horario,
  parejas: { dia: null, hora: null, lugar: null } as Horario,
  veranoSTP: { fecha: null, lugar: null } as Horario,
  inviernoWTP: { fecha: null, lugar: null } as Horario,
  memorizacion: {
    fecha: { es: "Abril y noviembre", en: "April and November", ko: "4월과 11월" },
    lugar: null,
  } as Horario,
  campamento: { fecha: null, lugar: null } as Horario,
  navidad: { fecha: null, hora: null, lugar: null } as Horario,
  deportes: { dia: null, hora: null, lugar: null } as Horario,
  convivencia: { dia: null, hora: null, lugar: null } as Horario,
};

// Estudio del libro de Juan: un renglón por campus.
export const estudioDeJuan: { campus: string; dia: Dato; hora: Dato }[] = [
  { campus: "Tec de Monterrey", dia: null, hora: null },
  { campus: "UANL, campus de Medicina", dia: null, hora: null },
  { campus: "UANL, Mederos", dia: null, hora: null },
  { campus: "UANL, Ciudad Universitaria", dia: null, hora: null },
];
