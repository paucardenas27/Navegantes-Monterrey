/*
 * FOTOS Y VIDEOS
 *
 * Fotos: copia el archivo a public/fotos/ y agrega aquí una línea como las de abajo.
 * Para esconder una foto, cambia  visible: true  por  visible: false.
 * Toda persona reconocible debe autorizar su foto (menores: padre, madre o tutor).
 *
 * Videos: súbelos a YouTube (como "No listado") y pega el enlace entre comillas.
 * Ejemplo: veranoSTP: ["https://youtu.be/XXXXXXXXXXX"],
 */

// "posicion" (solo en Inicio) dice qué altura de la foto se ve: "0%" arriba, "100%" abajo.
export type Foto = { archivo: string; visible: boolean; posicion?: string };

// Carrusel grande de Inicio, en el orden en que salen.
export const fotosDeInicio: Foto[] = [
  { archivo: "/fotos/inicio-1.jpg", visible: true, posicion: "50% 85%" }, // Sale una niña: confirmar permiso
  { archivo: "/fotos/inicio-2.jpg", visible: true, posicion: "50% 100%" },
  { archivo: "/fotos/inicio-3.jpg", visible: true, posicion: "50% 88%" },
  { archivo: "/fotos/inicio-4.jpg", visible: true, posicion: "50% 72%" },
  { archivo: "/fotos/inicio-5.jpg", visible: true, posicion: "50% 64%" }, // Salen niños: confirmar permiso
  { archivo: "/fotos/inicio-6.jpg", visible: true, posicion: "50% 72%" },
  { archivo: "/fotos/inicio-7.jpg", visible: true, posicion: "50% 46%" },
  { archivo: "/fotos/portada.jpg", visible: false }, // La foto que estaba antes
];

// Estudio de Juan: una foto por campus. El nombre debe ser igual al de config/horarios.ts.
export const fotosDeJuan: Record<string, Foto> = {
  "Tec de Monterrey": { archivo: "/fotos/estudio-tec.jpg", visible: true },
  "UANL, campus de Medicina": { archivo: "/fotos/estudio-medicina.jpg", visible: true },
  "UANL, Mederos": { archivo: "/fotos/estudio-mederos.jpg", visible: true },
  "UANL, Ciudad Universitaria": { archivo: "/fotos/estudio-cu.jpg", visible: true },
};

export const fotosDeEvangelizacion: Foto[] = [
  { archivo: "/fotos/evangelismo-1.jpg", visible: true },
  { archivo: "/fotos/evangelismo-2.jpg", visible: true }, // Sale un niño pequeño: confirmar permiso
  { archivo: "/fotos/evangelismo-3.jpg", visible: true }, // Salen niños: confirmar permiso
  { archivo: "/fotos/evangelismo-4.jpg", visible: true },
];

// "Viviendo en comunidad cristiana": todavía no llegan las fotos.
export const fotosDeComunidad: Foto[] = [];

export const videos: Record<"veranoSTP" | "inviernoWTP" | "memorizacion" | "comunidad", string[]> = {
  veranoSTP: [],
  inviernoWTP: [],
  memorizacion: [],
  comunidad: [],
};
