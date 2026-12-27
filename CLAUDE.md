# Sitio de Navegantes Monterrey

@AGENTS.md

Sitio de una iglesia cristiana en Monterrey. Lo mantiene una persona principiante: **explica todo en español sencillo**.

**Objetivo:** que quien busca una iglesia (en especial universitarios) la conozca y mande mensaje por Instagram a @nav_monterrey (https://www.instagram.com/nav_monterrey).

## Reglas de trabajo
- No hagas commit, push ni publiques nada sin permiso.
- Antes de cambiar el diseño, lee completa la guía en `docs/` (incluidas las imágenes). Si una petición la contradice, avisa.
- Después de cambiar algo: `npm run check` y `npm run build`, y revisa celular, tableta y computadora.

## Contenido
- No inventes horarios, direcciones, testimonios, cifras ni teléfonos. Usa el aviso "Pendiente".
- La reunión dominical no está confirmada: día, hora y lugar siguen pendientes hasta que te den el dato.
- La ilustración de la rueda es material de The Navigators: no la dibujes.
- https://navigators-seoulc.org/main.html es solo referencia de estructura. No copies estilo, textos, fotos, testimonios, estadísticas ni logo.
- Voz cercana y sencilla, que entienda alguien que nunca ha ido a una iglesia.

Datos confirmados: empezó en 2019, cuando Younggyun Hong y Kyunga Lee vinieron de Corea a México como misioneros. Estudio de Juan en Tec de Monterrey, UANL Medicina, Mederos y Ciudad Universitaria. Concurso de memorización en abril y noviembre. Summer y Winter Training Program.

## Dónde va cada cosa
| Qué | Archivo |
|---|---|
| Mostrar u ocultar (`visible: true/false`) | `config/visibilidad.ts` |
| Días, horas y lugares (único lugar) | `config/horarios.ts` |
| Instagram y envío del formulario | `config/sitio.ts` |
| Fotos y videos (carruseles, campus) | `config/fotos.ts` |
| PDFs de la página Recursos | `config/recursos.ts` |
| Textos por idioma (nunca dentro de componentes) | `messages/es.json`, `en.json`, `ko.json` |
| Colores y tamaños (único lugar) | `src/app/globals.css` |
| Descarga de tipografías | `src/lib/fuentes.ts` |

Toda página, sección, pestaña o actividad nueva debe poder ocultarse. Una página oculta desaparece del menú y de los botones.

## Diseño
- Guía vigente: `docs/Guia de marca Navegantes Monterrey v2.pdf` ("Aventura y mar", pedida por la persona responsable; falta que la aprueben los líderes). La anterior queda solo como historial.
- Color principal `#008C95` (el más fuerte: barra, portada, pie y formas; pedido por la persona responsable; no para letras), mar hondo `#0F3A40` (solo letras), vela `#CBA244`, agua baja `#D6E9E8`, arena `#EFE3C2` (solo versículos), tinta `#17282C`, coral `#B8432B`, blanco.
- Botón principal: vela con texto mar hondo. Secundario: borde teal. Nunca texto dorado sobre fondo claro. Coral solo para pendientes, siempre con la palabra "Pendiente".
- El único adorno es la ruta punteada (`src/components/Puerto.tsx`), junto a la invitación a escribir. Nunca cruza texto ni caras.
- Montserrat para todo; versículos en Patrick Hand; en coreano Noto Sans KR y Noto Serif KR, sin itálica.
- Tamaños: portada 40 a 72 px, título 30 a 48, subtítulo 22, cuerpo 18, etiqueta 16, fuente 14, versículo 26 a 44.
- Iconos Lucide con los nombres de la guía. Sin emojis.
- Logo en `public/logo/`, como imagen, sin redibujar ni recolorear. Ancho mínimo 140 px; más chico, solo el símbolo.
- Sin fotos de stock ni personas generadas con IA. Donde falte una foto, espacio en teal claro. Toda persona reconocible debe autorizar su foto (menores: padre, madre o tutor).
- Inicio abre con un degradado de cielo, horizonte dorado, mar y cruz (`src/components/Amanecer.tsx`), pedido por la persona responsable. Un barco (`Barco.tsx`) sale del sol y baja al hacer scroll hasta el Puente; no debe tapar texto. El mar tiene olas como manchas de agua (`Olas.tsx`); con el cursor brilla solo la ola tocada, nunca un círculo de luz.
- Encabezado: barra pequeña, flotante, centrada y con esquinas redondeadas, en color principal con letras y logo blancos; idiomas a la izquierda, del mismo tamaño que el menú, y menú a la derecha. En el menú, al seleccionar una opción aparece un rectángulo dorado de todo el alto de la barra, sin esquinas redondeadas; la página actual solo lleva una línea dorada abajo. Menú desplegable en celular.
- Sin botón de Instagram en el encabezado (decisión de la persona responsable). Animaciones sutiles.
- El Puente de la Vida (`src/components/PuenteDeLaVida.tsx`): texto del PDF de la iglesia, hablando de "tú", con la oración para recibir a Jesús (paso 8), con dibujos propios.

## Qué va en cada página (decidido por la persona responsable)
No repetir contenido entre páginas. Días, horas, lugares y campus solo en Actividades.
- **Inicio:** logo grande, la pregunta "¿Buscas conocer más a Cristo…?" con el botón "Visítanos" (lleva al formulario de Quiénes somos), Puente de la Vida, invitación a estudiantes (lleva al Estudio de Juan), foto, "Versículo de promesa del año 2026" (Mateo 6:33) y "Escríbenos".
- **Quiénes somos:** The Navigators, Navegantes Monterrey y contacto con formulario.
- **Actividades:** reunión dominical, Estudio de Juan (foto por campus), evangelización (carrusel), Summer y Winter Training Program, concurso de memorización y "Viviendo en comunidad cristiana".
- **Recursos:** PDFs; la rueda y la mano de la oración solo con archivos oficiales y permiso.
- **Preguntas frecuentes.** Ministerios está escondida.
- **Pie:** solo el logo.

## Técnica
Next.js, TypeScript, Tailwind CSS, compatible con Vercel, sin base de datos. Idiomas en `/es`, `/en`, `/ko` con selector visible. Celular primero, accesible y rápido.

## Antes de publicar
1. Ocultar los idiomas sin traducir (`idiomas` en `config/visibilidad.ts`).
2. Ocultar todo lo pendiente (`pendientes: { visible: false }`) y revisar página por página.
3. Revisar la lista de `PENDIENTES.md`.
