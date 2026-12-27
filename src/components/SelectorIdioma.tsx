"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nombresDeIdioma, type Idioma } from "@/lib/idiomas";

export function SelectorIdioma({ actual, idiomas, etiqueta }: { actual: Idioma; idiomas: Idioma[]; etiqueta: string }) {
  const resto = usePathname().split("/").slice(2).join("/");
  if (idiomas.length < 2) return null;
  return (
    <ul aria-label={etiqueta} className="flex gap-0.5">
      {idiomas.map((idioma) => (
        <li key={idioma}>
          <Link
            href={`/${idioma}${resto ? `/${resto}` : ""}`}
            hrefLang={idioma}
            lang={idioma}
            aria-current={idioma === actual ? "true" : undefined}
            className={`flex min-h-10 min-w-7 items-center justify-center rounded-lg px-0.5 text-fuente font-semibold sm:min-w-9 sm:px-1 ${
              idioma === actual ? "bg-blanco text-teal-profundo" : "text-blanco hover:bg-blanco/20"
            }`}
          >
            {nombresDeIdioma[idioma]}
          </Link>
        </li>
      ))}
    </ul>
  );
}
