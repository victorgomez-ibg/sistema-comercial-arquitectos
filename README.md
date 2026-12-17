# Tu sistema comercial · Arquitectos

Herramienta del curso **Claude para arquitectos** de IGB NEXT LEVEL.

Respondes un cuestionario de 15 a 20 minutos sobre tu despacho y obtienes, hecho con tus datos:

- **PDF** con tu escalera de valor (animada en pantalla), proceso de venta, guiones de WhatsApp, tus números, landing, anuncios, 30 días de contenido y prompts de imagen.
- **Tu skill personal** para Orca / Claude Code y Claude.ai: Claude ya conoce tu despacho.
- **Prompt maestro** para un Proyecto de Claude.ai.

**No usa API ni claves.** Todo corre en tu computadora y trabaja con tu propia cuenta de Claude. Tus respuestas no salen de tu navegador.

## Cómo usarlo (5 pasos)

1. **Descárgalo:** en esta página de GitHub, botón verde **Code → Download ZIP**. Descomprímelo en tu carpeta de proyectos.
   (Si usas git: `git clone https://github.com/victorgomez-ibg/sistema-comercial-arquitectos.git`)
2. **Ábrelo en Orca:** «Explorar carpeta» y elige la carpeta `sistema-comercial-arquitectos`.
3. Escríbele a Claude: **`/abrir-herramienta`** y llena el cuestionario. Al final descarga tu **skill (.zip)** y tu **PDF**.
4. Escribe **`/instalar-mi-sistema`**: Claude instala tu skill para todos tus proyectos. Reinicia la sesión.
5. Escribe **`/producir-todo`**: Claude te arma en `entregas/` tu landing, tu imán gratis, la semana 1 de contenido, tus anuncios y tus mensajes de WhatsApp.

¿Sin Orca? Abre `index.html` con doble clic, o úsalo en línea: https://victorgomez-ibg.github.io/sistema-comercial-arquitectos/

Para ver un ejemplo lleno: agrega `#ejemplo` al final de la dirección.

## Qué hay aquí

| Archivo | Para qué |
|---|---|
| `index.html`, `estilos.css`, `app.js` | El cuestionario y la pantalla de resultados |
| `datos.js` | Preguntas, opciones, escalera sugerida e ideas de contenido |
| `generar.js` | Arma el PDF, la skill, el prompt maestro y la escalera animada |
| `zip.js` | Empaqueta tu skill en .zip sin internet |
| `.claude/skills/` | Los comandos `/abrir-herramienta`, `/instalar-mi-sistema` y `/producir-todo` |
| `CLAUDE.md` | Instrucciones para Claude en este proyecto |
