/* Convierte un enlace de YouTube en el enlace para verlo dentro de la página. */
export function enlaceEmbebido(url: string) {
  const id = url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)?.[1];
  return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
}
