import { MessageCircle } from "lucide-react";
import { sitio } from "../../config/sitio";

export function BotonInstagram({ texto, className = "boton-principal" }: { texto: string; className?: string }) {
  return (
    <a href={sitio.instagramEnlace} target="_blank" rel="noopener noreferrer" className={className}>
      <MessageCircle aria-hidden size={20} />
      {texto}
    </a>
  );
}
