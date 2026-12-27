import type { Metadata } from "next";
import Link from "next/link";
import { clasesDeFuentes } from "@/lib/fuentes";
import { obtenerTextos } from "@/lib/idiomas";
import "./globals.css";

export const metadata: Metadata = { title: "404 | Navegantes Monterrey" };

export default function NoEncontrada() {
  const { t } = obtenerTextos("es");
  return (
    <html lang="es" className={clasesDeFuentes}>
      <body>
        <main className="contenedor seccion">
          <h1 className="text-titulo!">{t.noEncontrada.titulo}</h1>
          <p className="mt-4 mb-8">{t.noEncontrada.texto}</p>
          <Link href="/" className="boton-principal">{t.noEncontrada.volver}</Link>
        </main>
      </body>
    </html>
  );
}
