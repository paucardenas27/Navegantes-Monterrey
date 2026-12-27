import { enlaceEmbebido } from "@/lib/video";

/* Videos de YouTube. Los enlaces se escriben en config/fotos.ts. */
export function Videos({ enlaces, titulo }: { enlaces: string[]; titulo: string }) {
  const videos = enlaces.map(enlaceEmbebido).filter((v): v is string => !!v);
  if (videos.length === 0) return null;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {videos.map((v, i) => (
        <iframe key={v} src={v} title={`${titulo} ${i + 1}`} loading="lazy" allowFullScreen className="aspect-video w-full rounded-2xl" />
      ))}
    </div>
  );
}
