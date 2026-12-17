---
name: producir-todo
description: Con la skill personal del despacho ya instalada (o con el respaldo .json del cuestionario), produce en la carpeta entregas/ los materiales listos para usar — landing en HTML, imán gratis imprimible, primera semana de contenido, anuncios, mensajes de WhatsApp y prompts de imagen. Úsala cuando diga «producir todo», «hazme todo», «arma mis entregables» o «ya instalé mi sistema, ¿y ahora?».
---

# Producir los entregables del despacho

El usuario es arquitecto, no programa. Español de México, claro. Trabajas con **su cuenta de Claude**: no uses ni pidas claves de API.

## 0. Datos del despacho
Usa, en este orden, lo primero que encuentres:
1. Su skill personal instalada: `~/.claude/skills/sistema-*/SKILL.md` (Windows: `%USERPROFILE%\.claude\skills\sistema-*\SKILL.md`). Si hay varias, pregunta cuál.
2. Un respaldo `respaldo-sistema-*.json` en Descargas.
Si no hay nada, dile que primero llene el cuestionario (`/abrir-herramienta`) y se detenga.

Lee el archivo completo antes de escribir. **No inventes** años, obras, testimonios, premios ni cifras: solo lo que está ahí. Donde falte algo, deja un marcador visible `[PENDIENTE: …]`.

## 1. Plan
Dile en 5 líneas lo que vas a crear y en qué carpeta. Crea `entregas/` en la raíz de este proyecto.

## 2. Entregables (uno por uno, avisando al terminar cada uno)
1. `entregas/landing/index.html` — un solo archivo, móvil primero, sin dependencias, con la estructura de landing, el enlace de WhatsApp y el píxel de Meta de la skill (si no hay ID, deja el código comentado con `PIXEL_ID`). Animación sutil al hacer scroll, la escalera de valor en tarjetas, botón flotante de WhatsApp, preguntas frecuentes desplegables. Fotos: marcadores con la descripción de la foto que va ahí.
2. `entregas/iman/index.html` — el imán gratis como documento bonito para imprimir o guardar en PDF (tamaño carta). Datos de costos u oficiales solo si están en la skill; si no, `[PENDIENTE: verificar con el municipio]`.
3. `entregas/contenido-semana-1.md` — las piezas de la semana 1 del calendario: guion o láminas completas, caption y 7 a 10 hashtags cada una.
4. `entregas/anuncios.md` — los 3 ángulos listos para copiar a Meta (texto, titular, creativo) + 2 variaciones de cada uno.
5. `entregas/whatsapp.md` — los guiones listos para respuestas rápidas de WhatsApp Business (con atajo sugerido: /hola, /visita, /propuesta…).
6. `entregas/prompts-imagen.md` — los prompts de imagen, más 4 nuevos para las piezas de la semana 1.

## 3. Revisar
- Abre la landing y el imán en el navegador (Mac `open`, Windows `Start-Process`) y pídele que los revise.
- Haz una lista de todos los `[PENDIENTE]` que quedaron para que los complete.
- Recuérdale: publicar, mandar mensajes y lanzar anuncios lo decide él. Imágenes de IA siempre como «ilustrativas».
