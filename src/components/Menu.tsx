"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu as IconoMenu, X } from "lucide-react";
import { useState } from "react";

type Props = { enlaces: { href: string; texto: string }[]; abrir: string; cerrar: string };

/* En computadora el menú se ve siempre; en celular y tableta se despliega. */
export function Menu({ enlaces, abrir, cerrar }: Props) {
  const [abierto, setAbierto] = useState(false);
  const ruta = usePathname();
  if (enlaces.length === 0) return null;

  return (
    <>
      <button
        type="button"
        className="ml-auto flex size-10 items-center justify-center rounded-lg text-blanco hover:bg-blanco/20 lg:hidden"
        aria-expanded={abierto}
        aria-controls="menu-principal"
        aria-label={abierto ? cerrar : abrir}
        onClick={() => setAbierto(!abierto)}
      >
        {abierto ? <X aria-hidden /> : <IconoMenu aria-hidden />}
      </button>
      <nav
        id="menu-principal"
        aria-label={abrir}
        className={`${abierto ? "flex" : "hidden"} order-last w-full flex-col border-t border-blanco/40 pt-2 lg:ml-auto lg:flex lg:w-auto lg:self-stretch lg:flex-row lg:gap-0 lg:border-t-0 lg:pt-0`}
      >
        {enlaces.map(({ href, texto }) => (
          <Link
            key={href}
            href={href}
            onClick={() => setAbierto(false)}
            aria-current={ruta === href ? "page" : undefined}
            className="flex min-h-11 items-center border-y-4 border-transparent px-3 lg:px-2.5 text-fuente font-semibold text-blanco -outline-offset-4! not-aria-[current=page]:hover:bg-dorado not-aria-[current=page]:hover:text-teal-profundo not-aria-[current=page]:active:bg-dorado not-aria-[current=page]:active:text-teal-profundo aria-[current=page]:border-b-dorado"
          >
            {texto}
          </Link>
        ))}
      </nav>
    </>
  );
}
