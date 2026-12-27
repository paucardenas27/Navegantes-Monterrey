"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { Textos } from "@/lib/idiomas";

type Props = { t: Textos["quienesSomos"]["contacto"]; destino: string | null };

const campo = "mt-1 block min-h-11 w-full rounded-xl border-2 border-linea bg-blanco px-4 py-2 text-cuerpo";

/* Formulario de contacto. La dirección de envío está en config/sitio.ts. */
export function Formulario({ t, destino }: Props) {
  const [estado, setEstado] = useState<"listo" | "enviando" | "enviado" | "error">("listo");

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!destino) return;
    const formulario = e.currentTarget;
    const datos = new FormData(formulario);
    // Campo trampa: una persona no lo ve; si viene lleno, es un robot.
    if (datos.get("sitio_web")) return;
    datos.delete("sitio_web");
    setEstado("enviando");
    try {
      const respuesta = await fetch(destino, { method: "POST", body: datos, headers: { Accept: "application/json" } });
      if (!respuesta.ok) throw new Error();
      formulario.reset();
      setEstado("enviado");
    } catch {
      setEstado("error");
    }
  }

  return (
    <form onSubmit={enviar} className="grid max-w-2xl gap-4 text-etiqueta font-semibold">
      <label>
        {t.nombre}
        <input name="nombre" required autoComplete="name" maxLength={100} className={campo} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          {t.correo}
          <input name="correo" type="email" required autoComplete="email" maxLength={150} className={campo} />
        </label>
        <label>
          {t.numero}
          <input name="numero" type="tel" autoComplete="tel" maxLength={20} className={campo} />
        </label>
      </div>
      <label>
        {t.ayuda}
        <select name="ayuda" required defaultValue="" className={campo}>
          <option value="" disabled>
            {t.elige}
          </option>
          {Object.entries(t.opciones).map(([id, texto]) => (
            <option key={id} value={texto}>
              {texto}
            </option>
          ))}
        </select>
      </label>
      <label>
        {t.mensaje}
        <textarea name="mensaje" required rows={5} maxLength={2000} className={campo} />
      </label>
      <input name="sitio_web" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <p className="text-fuente font-normal">{t.privacidad}</p>
      <button type="submit" disabled={!destino || estado === "enviando"} className="boton-principal justify-self-start disabled:opacity-40">
        <Send aria-hidden size={20} />
        {estado === "enviando" ? t.enviando : t.enviar}
      </button>
      <p aria-live="polite">{estado === "enviado" ? t.enviado : estado === "error" ? t.error : ""}</p>
    </form>
  );
}
