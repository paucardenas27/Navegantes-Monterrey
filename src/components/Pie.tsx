import { sitio } from "../../config/sitio";

/* Pie de página: solo el logo. */
export function Pie() {
  return (
    <footer className="bg-teal py-12">
      <div className="contenedor flex justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo/logo-blanco.svg" alt={sitio.nombre} width={220} height={46} />
      </div>
    </footer>
  );
}
