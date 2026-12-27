"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sitio } from "../../config/sitio";
import { visibilidad } from "../../config/visibilidad";

/* Símbolo del encabezado (la barra es pequeña y el logo con nombre no cabe). En Inicio no sale, porque ahí está el logo grande. */
export function LogoEncabezado({ idioma }: { idioma: string }) {
  const enInicio = usePathname() === `/${idioma}`;
  if (enInicio && visibilidad.secciones.inicio.logoGrande.visible) return null;
  return (
    <Link href={`/${idioma}`} className="flex min-h-11 items-center px-1">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo/simbolo-blanco.svg" alt={sitio.nombre} width={32} height={32} className="size-8 object-contain" />
    </Link>
  );
}
