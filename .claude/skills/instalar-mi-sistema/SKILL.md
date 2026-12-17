---
name: instalar-mi-sistema
description: Instala en Claude Code / Orca la skill personal que el arquitecto descargó del cuestionario (archivo sistema-*.zip o SKILL.md en Descargas), para que quede disponible en todos sus proyectos. Úsala cuando diga «instala mi sistema», «ya descargué mi skill», «instalar skill» o después de llenar el cuestionario.
---

# Instalar la skill personal

El usuario es arquitecto, no programa. Español de México, claro. Explica cada paso en una línea antes de hacerlo.

## 1. Encontrar el archivo
Busca en la carpeta de Descargas el archivo más reciente que se llame `sistema-*.zip` (o, si no hay, un `SKILL.md` reciente):
- Mac: `ls -t ~/Downloads/sistema-*.zip 2>/dev/null | head -3`
- Windows (PowerShell): `Get-ChildItem "$env:USERPROFILE\Downloads\sistema-*.zip" | Sort-Object LastWriteTime -Descending | Select-Object -First 3`

Si hay varios, muestra los nombres con su fecha y pregunta cuál. Si no hay ninguno, dile que lo descargue desde la pestaña «2 · Skill» del cuestionario (`/abrir-herramienta`) y espera.

## 2. Instalar
La carpeta de skills personales es `~/.claude/skills/` (Windows: `%USERPROFILE%\.claude\skills\`). Créala si no existe.
- Mac: `mkdir -p ~/.claude/skills && unzip -o "<archivo.zip>" -d ~/.claude/skills/`
- Windows: `New-Item -ItemType Directory -Force "$env:USERPROFILE\.claude\skills" | Out-Null; Expand-Archive -Force "<archivo.zip>" "$env:USERPROFILE\.claude\skills"`
- Si solo hay `SKILL.md`: lee la línea `name:` de su encabezado, crea `~/.claude/skills/<name>/` y copia ahí el archivo.

Si ya existía una versión anterior con el mismo nombre, avisa que se va a reemplazar por la nueva (es lo esperado cuando actualiza sus respuestas).

## 3. Comprobar
- Muestra la ruta final y las primeras 4 líneas del `SKILL.md` instalado.
- Dile: «Cierra y vuelve a abrir la sesión de Claude en Orca. Luego prueba: *hazme un carrusel sobre los errores que encarecen una casa*». También puede escribir `/<name>`.
- Sugiere el siguiente paso: `/producir-todo` para que Claude le arme landing, imán, contenido y anuncios en la carpeta `entregas/`.

## Reglas
- No modifiques el contenido del `SKILL.md`.
- Nunca pidas ni escribas claves de API: esto funciona con su cuenta de Claude, sin API.
- No borres otras skills del usuario.
