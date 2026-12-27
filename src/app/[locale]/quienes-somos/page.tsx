import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { sitio } from "../../../../config/sitio";
import { visibilidad } from "../../../../config/visibilidad";
import { Seccion, TituloPagina } from "@/components/Bloques";
import { BotonInstagram } from "@/components/BotonInstagram";
import { Formulario } from "@/components/Formulario";
import { Pendiente } from "@/components/Pendiente";
import { prepararPagina, verPendientes } from "@/lib/paginas";

const ver = visibilidad.secciones.quienesSomos;

export async function generateMetadata({ params }: PageProps<"/[locale]/quienes-somos">): Promise<Metadata> {
  const { t } = await prepararPagina(params, "quienesSomos");
  return { title: t.nav.quienesSomos };
}

export default async function QuienesSomos({ params }: PageProps<"/[locale]/quienes-somos">) {
  const { t } = await prepararPagina(params, "quienesSomos");
  const q = t.quienesSomos;

  return (
    <>
      <TituloPagina titulo={q.titulo} intro={q.intro} />

      {ver.navigators.visible && (
        <Seccion titulo={q.navigators.titulo}>
          <p className="mb-4 max-w-2xl">{q.navigators.texto}</p>
          <p className="mb-6 max-w-2xl">{q.navigators.lema}</p>
          <a href="https://www.navigators.org" target="_blank" rel="noopener noreferrer" className="boton-secundario">
            {q.navigators.boton}
            <ExternalLink aria-hidden size={18} />
          </a>
        </Seccion>
      )}

      {ver.queEs.visible && (
        <Seccion titulo={q.queEs.titulo} className="bg-teal-claro">
          <p className="max-w-2xl">{q.queEs.texto}</p>
          <h3 className="mt-8 mb-2">{q.queEs.queHacemos}</h3>
          <p className="max-w-2xl">{q.queEs.hacemos}</p>
        </Seccion>
      )}

      {ver.contacto.visible && (
        <Seccion id="contacto" titulo={q.contacto.titulo}>
          {sitio.formulario || verPendientes ? (
            <>
              <p className="mb-6 max-w-2xl">{q.contacto.texto}</p>
              {!sitio.formulario && (
                <p className="mb-6">
                  <Pendiente t={t} dato={q.contacto.pendiente} />
                </p>
              )}
              <Formulario t={q.contacto} destino={sitio.formulario} />
            </>
          ) : (
            // Sin formulario y sin avisos pendientes: queda el mensaje por Instagram.
            <BotonInstagram texto={t.comun.escribenos} />
          )}
        </Seccion>
      )}
    </>
  );
}
