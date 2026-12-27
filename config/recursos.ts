/*
 * ARCHIVOS PARA DESCARGAR (página Recursos)
 *
 * Copia el PDF a la carpeta public/recursos/ y agrégalo en su lista:
 *     estudios: [{ nombre: "Estudio 1", archivo: "/recursos/estudio-1.pdf" }],
 * Una lista vacía muestra "Pendiente".
 *
 * La rueda y la mano son material de The Navigators: solo archivos oficiales y con permiso.
 */

export type Archivo = { nombre: string; archivo: string };

export const archivos: Record<"puente" | "estudios" | "rueda" | "mano" | "memorizacion", Archivo[]> = {
  puente: [],
  estudios: [],
  rueda: [],
  mano: [],
  memorizacion: [],
};
