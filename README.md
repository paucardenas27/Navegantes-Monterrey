# Sitio de Navegantes Monterrey

Guía para principiantes. No necesitas saber programar para cambiar textos y horarios.

## Ver el sitio en tu computadora
1. Abre en VS Code la carpeta `Navegantes-Monterrey` (la de afuera, la que tiene este archivo).
2. Abre una terminal (menú **Terminal > New Terminal**).
3. Solo la primera vez, escribe `npm install` y presiona Enter. Necesitas tener [Node.js](https://nodejs.org) instalado.
4. Escribe `npm run dev`.
5. Abre http://localhost:3000 en el navegador.

Para apagarlo, haz clic en la terminal y presiona `Ctrl + C`. El enlace solo funciona en tu computadora y mientras esté encendido.

## Cambiar cosas
Edita, guarda (`Cmd + S`) y el navegador se actualiza solo.

| Quiero cambiar... | Archivo |
|---|---|
| Un texto | `messages/es.json` |
| Un día, hora o lugar | `config/horarios.ts` |
| Esconder o mostrar algo | `config/visibilidad.ts` |
| El Instagram y el formulario | `config/sitio.ts` |
| Fotos y videos | `config/fotos.ts` |
| PDFs para descargar | `config/recursos.ts` |
| Colores | `src/app/globals.css` |

**Textos:** cambia solo lo que está a la derecha de los dos puntos, entre comillas. No borres comillas ni comas.

**Horarios:** cambia `null` por el dato entre comillas, por ejemplo `dia: "Domingo"`. El aviso "Pendiente" desaparece solo y el dato cambia en todas las páginas.

**Esconder:** cambia `visible: true` por `visible: false`.

**Respuestas pendientes de preguntas frecuentes:** en `messages/es.json`, cambia `"respuesta": null` por `"respuesta": "Tu texto"`.

**Fotos y videos:** las instrucciones están al principio de `config/fotos.ts`.

**PDFs:** las instrucciones están al principio de `config/recursos.ts`.

## Traducir
`messages/en.json` y `messages/ko.json` tienen la misma estructura que el español, con los textos vacíos (`""`). Llena cada uno. Lo que siga vacío se muestra en español, con el aviso "Pendiente: traducción". Los campos que dicen `null` se llenan cuando exista la respuesta en español. Una persona coreana debe revisar el coreano.

## Antes de publicar (obligatorio)
En `config/visibilidad.ts`:
1. Esconde los idiomas sin traducir: `en: { visible: false }` y `ko: { visible: false }`.
2. Esconde todo lo pendiente: `pendientes: { visible: false }`. Esto quita los avisos, las preguntas sin respuesta, los recursos sin archivo y, si todavía no hay correo, el formulario.
3. Si algo no está confirmado (por ejemplo, el ministerio de ejército), escóndelo.
4. Revisa `PENDIENTES.md` y recorre el sitio completo.

Luego ejecuta `npm run check` y `npm run build`. Ambos deben terminar sin errores.

## Publicar
El sitio está preparado para [Vercel](https://vercel.com): se importa el repositorio de GitHub y Vercel lo construye. Cuando quede conectado, cada cambio que subas a la rama `main` se publica solo, así que haz primero la lista de arriba.

## Si algo falla
- **"no space left on device":** tu disco está lleno. Libera algunos GB.
- **`EACCES` al hacer `npm install`:** la memoria temporal de npm tiene permisos dañados. Se arregla con `sudo chown -R $(id -u):$(id -g) ~/.npm` (pide tu contraseña de la Mac).
- **El sitio se ve raro:** apágalo con `Ctrl + C` y vuelve a ejecutar `npm run dev`.

`AGENTS.md` lo crea Next.js automáticamente para los asistentes de código; no necesitas editarlo.
