/*
 * La ruta de la guía de marca: sale de un punto abierto y llega al puerto (punto dorado),
 * siempre junto a la invitación a escribir. Es el único adorno del sitio.
 */
export function Puerto() {
  return (
    <>
      {/* En celular va recta, a la izquierda */}
      <div aria-hidden className="ml-3 flex flex-col items-center self-start md:hidden">
        <span className="size-4 rounded-full border-4 border-teal" />
        <span className="h-14 border-l-4 border-dotted border-teal" />
        <span className="size-5 rounded-full bg-dorado" />
      </div>
      {/* En tableta y computadora va del título al botón */}
      <div aria-hidden className="relative hidden h-24 min-w-16 flex-1 md:block">
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" fill="none" className="size-full overflow-visible">
          <path d="M0 30C25 30 28 4 52 16S82 34 100 20" vectorEffect="non-scaling-stroke" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" className="stroke-teal" />
        </svg>
        <span className="absolute top-3/4 left-0 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-teal bg-teal-claro" />
        <span className="absolute top-1/2 right-0 size-5 translate-x-1/2 -translate-y-1/2 rounded-full bg-dorado" />
      </div>
    </>
  );
}
