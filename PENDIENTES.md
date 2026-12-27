# Pendientes

## Aprobaciones (resolver antes de publicar)
- [ ] Los líderes aprueban la guía de marca versión 2 ("Aventura y mar"), ya aplicada al sitio, y el logo.
- [ ] Saber si existe un archivo original del logo de la iglesia. Si existe, sustituye al actual.
- [ ] The Navigators o Los Navegantes México autorizan usar la vela.
- [ ] Los líderes revisan los textos del sitio: los redacté yo a partir de tus datos y de la guía.
- [ ] Los líderes confirman los versículos de inicio (Mateo 6:33, NVI, y Juan 3:16) y la versión de Juan 3:16 que se citará.
- [ ] Decidir si el PDF de `docs/` se sube a GitHub (si el repositorio es público, cualquiera podrá verlo).

## Datos que faltan
- [ ] Correo de la iglesia para el formulario de contacto, y elegir el servicio de envío (`formulario` en `config/sitio.ts`).
- [ ] Reunión dominical: día, hora y lugar.
- [ ] Estudio de Juan y evangelización: día y hora.
- [ ] Summer y Winter Training Program: fecha y lugar.
- [ ] Concurso de memorización: lugar.

## Contenido que falta
- [ ] Videos (YouTube "No listado") de Summer, Winter y concurso de memorización (`config/fotos.ts`).
- [ ] Fotos y videos de "Viviendo en comunidad cristiana".
- [ ] PDFs de Recursos (`config/recursos.ts`): Puente de la Vida, estudios bíblicos, rueda, mano de la oración y versículos.
- [ ] Preguntas frecuentes: costo, idiomas de las reuniones e hijos.

## Traducciones
- [ ] Inglés (`messages/en.json`).
- [ ] Coreano (`messages/ko.json`), revisado por una persona coreana.

## Antes de publicar
- [ ] Ocultar los idiomas sin traducir.
- [ ] Ocultar todo lo pendiente (`pendientes: { visible: false }`).
- [ ] `npm run check` y `npm run build` sin errores.

- [ ] Foto de la portada: confirmar que todas las personas reconocibles autorizaron publicarla (menores: padre, madre o tutor). Si no, `fotoPortada: { visible: false }` en `config/visibilidad.ts`.
- [ ] El Puente de la Vida: confirmar la autorización de The Navigators. Mientras tanto, se puede esconder con `puente: { visible: false }`.
- [ ] Los líderes revisan los textos y versículos (NVI) del Puente de la Vida. El Juan 3:16 de arriba del logo usa Reina-Valera 1960.
- [ ] Fotos del Estudio de Juan y evangelización: permiso de cada persona reconocible. `evangelismo-2.jpg` y `-3.jpg` incluyen niños (permiso de padre, madre o tutor). Si no hay permiso, `visible: false` en `config/fotos.ts` y borrar el archivo de `public/fotos/`.
- [ ] Los líderes aprueban el texto sobre The Navigators, "Qué hacemos" y el aviso de privacidad del formulario.
- [ ] Permiso de The Navigators para publicar la rueda, la mano de la oración y sus estudios.
- [ ] Actualizar el "Versículo de promesa del año 2026" cuando cambie el año.
- [x] Fotos con niños (`inicio-1.jpg`, `inicio-5.jpg`, `evangelismo-2.jpg`, `evangelismo-3.jpg`): la persona responsable confirmó el 27/12/2026 que tiene permiso de sus padres o tutores.
