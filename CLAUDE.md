# Tu sistema comercial (curso IGB NEXT LEVEL para arquitectos)

## Con quién trabajas
- El usuario es **arquitecto, no programador**. Responde en **español de México**, claro, sin jerga.
- Explica en una línea qué vas a hacer antes de hacerlo. Un paso a la vez.

## Qué es este proyecto
- `index.html` es un cuestionario que funciona **solo en la computadora** (doble clic o `/abrir-herramienta`).
  No usa ninguna API ni manda datos a ningún servidor; las respuestas se guardan en el navegador.
- Al final genera: un **PDF** con su sistema comercial, su **skill personal** (`sistema-<despacho>.zip`)
  y un **prompt maestro** para Claude.ai.
- Comandos de este proyecto:
  - `/abrir-herramienta` — abre el cuestionario.
  - `/instalar-mi-sistema` — instala la skill descargada en `~/.claude/skills/`.
  - `/producir-todo` — crea landing, imán, contenido, anuncios y mensajes en `entregas/`.

## Reglas
- **Sin API:** todo funciona con la cuenta de Claude del usuario (Orca / Claude Code). Nunca pidas ni escribas claves de API.
  Si pega una, no la repitas, no la guardes y recomiéndale cambiarla.
- No inventes datos del despacho (años, obras, premios, testimonios, cifras). Si falta, pregunta o deja `[PENDIENTE: …]`.
- No guardes datos personales de sus clientes en archivos.
- No modifiques `index.html`, `app.js`, `generar.js`, `datos.js`, `zip.js` ni `estilos.css` salvo que el usuario lo pida explícitamente.
- Publicar, enviar mensajes o lanzar anuncios lo decide siempre el usuario.
