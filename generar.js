/* Genera el documento, la skill, el prompt maestro y la guía a partir de las respuestas. */
(function () {
  const SC = window.SC;

  const t = (v) => (v == null ? '' : String(v)).trim();
  const lista = (v) => (Array.isArray(v) ? v.filter((x) => t(x)) : t(v) ? [t(v)] : []);
  const celda = (v) => t(v).replace(/\|/g, '/').replace(/\n+/g, ' ');
  const minus = (s) => (s ? s.charAt(0).toLowerCase() + s.slice(1) : s);
  const unir = (arr, y = 'y') => (arr.length <= 1 ? arr.join('') : arr.slice(0, -1).join(', ') + ' ' + y + ' ' + arr[arr.length - 1]);
  const dinero = (n) => '$' + Math.round(n).toLocaleString('es-MX') + ' MXN';
  const num = (v) => { const n = parseFloat(String(v || '').replace(/[^0-9.]/g, '')); return isFinite(n) && n > 0 ? n : 0; };
  const llenar = (s, c) => s.replace(/\{(\w+)\}/g, (_, k) => (c[k] != null ? c[k] : '{' + k + '}'));

  SC.slug = function (s) {
    const base = t(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '');
    return 'sistema-' + (base || 'mi-despacho');
  };

  const SIN = {
    'Miedo a que el presupuesto se dispare': 'que el presupuesto se dispare',
    'Constructores que no cumplen o desaparecen': 'constructores que no cumplen',
    'No sabe por dónde empezar': 'perderse en el proceso',
    'Trámites y licencias complicados': 'pelearse con los trámites',
    'No visualiza cómo va a quedar': 'construir a ciegas',
    'Tiempos de obra que nunca terminan': 'obras que nunca terminan',
    'No sabe cuánto le va a costar': 'sorpresas en el costo',
    'Miedo a que le roben': 'miedo a que le roben',
    'Quiere aprovechar bien su terreno': 'desperdiciar su terreno',
    'Ya tuvo una mala experiencia con otro arquitecto': 'repetir una mala experiencia'
  };

  const VERBO = {
    'Una casa que sea suya, a su gusto': 'tener una casa propia a su gusto',
    'Saber el costo real antes de empezar': 'saber el costo real antes de empezar',
    'Que alguien se encargue de todo': 'construir con un solo responsable que se encargue de todo',
    'Terminar a tiempo': 'terminar a tiempo',
    'Que su propiedad valga más': 'que su propiedad valga más',
    'Espacios con luz y ventilación': 'vivir en espacios con luz y ventilación',
    'Un negocio que atraiga clientes': 'tener un negocio que atraiga clientes',
    'Construir por etapas según su dinero': 'construir por etapas según su dinero'
  };
  const sinPunto = (s) => t(s).replace(/[.\s]+$/, '');

  /* Contexto con todo lo derivado y valores por defecto. */
  SC.contexto = function (d) {
    const c = {};
    c.nombre = t(d.despacho) || 'Tu despacho';
    c.persona = t(d.persona) || c.nombre;
    c.ciudad = t(d.ciudad) || 'tu ciudad';
    c.esp = lista(d.especialidad);
    c.espTxt = c.esp.length ? unir(c.esp.map(minus)) : 'arquitectura';
    c.slug = SC.slug(d.despacho);
    c.cliente = t(d.cliente) || 'personas que quieren construir o remodelar';
    c.clienteCorto = c.cliente.split(/[.;]/)[0];
    c.dolores = lista(d.dolores);
    c.deseos = lista(d.deseos);
    c.objeciones = lista(d.objeciones);
    c.donde = lista(d.donde);
    c.tono = t(d.tono) || 'Cercano y claro';
    c.wa = t(d.whatsapp).replace(/\D/g, '');
    c.redes = t(d.redes);
    c.anios = t(d.anios);
    c.dif = t(d.diferenciador);
    c.proyectos = t(d.proyectos).split(/[,;\n]/).map((x) => x.trim()).filter(Boolean);
    c.pixel = t(d.pixel).replace(/\D/g, '');

    const base = SC.ESCALERA.map((e) => ({ ...e }));
    const esc = Array.isArray(d.escalera) ? d.escalera : [];
    c.escalera = base.map((e, i) => {
      const u = esc[i] || {};
      return {
        clave: e.clave, titulo: e.titulo,
        nombre: llenar(t(u.nombre) || e.nombre, { ciudad: c.ciudad }),
        precio: t(u.precio) || e.precio,
        incluye: llenar(t(u.incluye) || e.incluye, { ciudad: c.ciudad })
      };
    });
    const E = Object.fromEntries(c.escalera.map((e) => [e.clave, e]));
    c.E = E;

    const d1 = c.dolores[0] ? (SIN[c.dolores[0]] || minus(c.dolores[0])) : 'sorpresas en el costo';
    const s1 = c.deseos[0] ? (VERBO[c.deseos[0]] || minus(c.deseos[0])) : 'construir con tranquilidad';
    c.posicionamiento = `Ayudo a ${minus(sinPunto(c.clienteCorto))} (${c.ciudad}) a ${s1}, sin ${d1}.`;
    c.promesa = t(d.promesa) || `Tu proyecto en ${c.ciudad} con presupuesto claro desde el primer día y un solo responsable de principio a fin.`;

    c.objetivo = t(d.objetivo_landing) || 'Escribirme por WhatsApp';
    const msgWa = c.objetivo.includes('Agendar') ? `Hola, vengo de su página y quiero agendar: ${E.entrada.nombre}.`
      : c.objetivo.includes('imán') ? `Hola, quiero recibir: ${E.iman.nombre}.`
      : 'Hola, vengo de su página y quiero información.';
    c.waLink = c.wa ? `https://wa.me/${c.wa}?text=${encodeURIComponent(msgWa)}` : '(pon aquí tu enlace https://wa.me/52XXXXXXXXXX)';
    c.cta = c.objetivo.includes('Agendar') ? `Agenda tu ${minus(E.entrada.nombre)}`
      : c.objetivo.includes('imán') ? `Descarga gratis: ${E.iman.nombre}`
      : c.objetivo.includes('formulario') ? 'Déjame tus datos y te contacto hoy' : 'Escríbeme por WhatsApp';

    c.pilares = lista(d.pilares);
    if (!c.pilares.length) c.pilares = [SC.PILARES.educar, SC.PILARES.obra, SC.PILARES.proceso, SC.PILARES.oferta];
    c.formatos = lista(d.formatos);
    if (!c.formatos.length) c.formatos = ['Reel', 'Carrusel', 'Historia'];
    c.frecuencia = parseInt(d.frecuencia, 10) || 5;
    c.cara = t(d.cara) || 'Sí';
    c.testimonios = t(d.testimonios) || 'Todavía no';

    c.estilo = lista(d.estilo);
    c.materiales = lista(d.materiales);
    c.colores = t(d.colores);
    c.tipografia = t(d.tipografia);

    c.meta = num(d.meta);
    c.ticketN = num(d.ticket_nucleo);
    c.cierre = Math.min(num(d.cierre), 10);
    c.adsMes = num(d.presupuesto_ads);
    c.zonaAds = t(d.zona_ads) || c.ciudad;
    return c;
  };

  /* ---------- Bloques reutilizables ---------- */

  function preguntasCalificar(d, c) {
    const propias = t(d.calificar).split(/\n|\?\s*/).map((x) => x.trim()).filter((x) => x.length > 3).map((x) => x.replace(/^[¿\-•\d.)\s]+/, '').replace(/\?$/, ''));
    if (propias.length) return propias.map((x) => `¿${x}?`);
    return [
      '¿Qué quieres hacer: construir, remodelar o ampliar?',
      '¿Dónde está el terreno o la propiedad? ¿Cuántos m² tiene?',
      '¿Ya tienes algo avanzado (planos, licencia, presupuesto)?',
      '¿Qué presupuesto tienes pensado, aunque sea aproximado?',
      '¿Para cuándo te gustaría empezar?',
      '¿Quién más decide contigo?'
    ];
  }

  function guiones(d, c) {
    const E = c.E;
    const pre = preguntasCalificar(d, c).slice(0, 3);
    const g = [];
    g.push(['1. Primer mensaje (contesta en menos de 5 minutos)',
      `¡Hola! Soy ${c.persona} de ${c.nombre} 👋 Gracias por escribir. Para ayudarte bien, ¿me cuentas?\n1) ${pre[0] || '¿Qué quieres hacer?'}\n2) ${pre[1] || '¿Dónde está el terreno o la propiedad?'}\n3) ${pre[2] || '¿Para cuándo te gustaría empezar?'}`]);
    g.push(['2. Calificar con honestidad',
      'Perfecto, gracias. ¿Tienes un presupuesto pensado, aunque sea aproximado? Así te digo con claridad qué se puede hacer y qué no, sin hacerte perder tiempo.']);
    g.push(['3. Invitar al primer paso',
      `Con lo que me cuentas, lo mejor es empezar por aquí: ${E.entrada.nombre} — ${sinPunto(E.entrada.precio)}. ${sinPunto(E.entrada.incluye)}. ¿Te queda mejor el martes o el jueves?`]);
    g.push(['4. Confirmación un día antes',
      `Hola, te confirmo nuestra cita de mañana a las __:__ en __________. Si puedes, ten a la mano la ubicación y cualquier documento del terreno (escrituras, uso de suelo, fotos). ¡Nos vemos!`]);
    g.push(['5. Envío de propuesta',
      `Te comparto la propuesta de ${minus(E.nucleo.nombre)}. Incluye: ${minus(sinPunto(E.nucleo.incluye))}. ¿Te parece si la revisamos juntos en una llamada de 15 minutos para resolver dudas?`]);
    g.push(['6. Seguimiento día 2',
      '¡Hola! ¿Pudiste revisar la propuesta? Si tienes dudas con los alcances o con los pagos, con gusto te las aclaro.']);
    g.push(['7. Seguimiento día 5 (aporta algo útil)',
      `Te comparto esto que te puede servir para comparar propuestas: ${E.iman.nombre}. Aunque no trabajemos juntos, te ayuda a no llevarte sorpresas.`]);
    g.push(['8. Seguimiento día 10 (cierre amable)',
      'Quiero respetar tu tiempo: ¿sigues con la idea de construir en estos meses, o prefieres que te escriba más adelante? Cualquier respuesta está bien.']);
    g.push(['9. Reactivar a los 60 días',
      `¡Hola! Hace un tiempo platicamos de tu proyecto. Este mes estamos abriendo agenda para ${minus(E.nucleo.nombre)}. ¿Sigue en pie?`]);
    g.push(['10. Al entregar: reseña y recomendación',
      `Fue un gusto trabajar contigo. ¿Nos ayudarías con una reseña corta en Google o Facebook? Y si conoces a alguien que esté pensando en construir, ${E.continuidad.incluye ? 'recuerda: ' + minus(sinPunto(E.continuidad.incluye)) : 'nos encantaría ayudarle'}.`]);
    return g;
  }

  function calendario(c) {
    const dias = c.frecuencia >= 7 ? ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'] : c.frecuencia >= 5 ? ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'] : ['Lun', 'Mié', 'Vie'];
    const claves = Object.keys(SC.PILARES).filter((k) => c.pilares.includes(SC.PILARES[k]));
    const usar = claves.length ? claves : ['educar', 'obra', 'proceso', 'oferta'];
    // La oferta va una vez por semana (el último día); el resto rota.
    const sinOferta = usar.filter((k) => k !== 'oferta');
    const pos = {}; let iRot = 0; let iFmt = 0; let iProy = 0;
    const filas = [];
    for (let s = 1; s <= 4; s++) {
      dias.forEach((dia, i) => {
        let k;
        if (usar.includes('oferta') && i === dias.length - 1) k = 'oferta';
        else k = (sinOferta.length ? sinOferta : usar)[iRot++ % (sinOferta.length || usar.length)];
        const banco = SC.IDEAS[k];
        pos[k] = (pos[k] || 0);
        const idea = banco[pos[k]++ % banco.length];
        const proy = c.proyectos.length ? c.proyectos[iProy++ % c.proyectos.length] : 'una obra reciente';
        const fmt = k === 'oferta' && c.formatos.includes('Historia') ? 'Historia' : c.formatos[iFmt++ % c.formatos.length];
        filas.push({ sem: s, dia, pilar: SC.PILARES[k].split(' (')[0], fmt,
          idea: llenar(idea, { ciudad: c.ciudad, proyecto: proy, n: s + 1, entrada: minus(c.E.entrada.nombre), iman: c.E.iman.nombre, nucleo: minus(c.E.nucleo.nombre) }) });
      });
    }
    return filas;
  }

  function numeros(c) {
    if (!c.meta || !c.ticketN) return null;
    const proyectos = Math.ceil(c.meta / c.ticketN);
    const tasa = (c.cierre || 3) / 10;
    const propuestas = Math.ceil(proyectos / tasa);
    const visitas = Math.ceil(propuestas / 0.6);
    const conversaciones = Math.ceil(visitas / 0.25);
    return { proyectos, tasa, propuestas, visitas, conversaciones, semana: Math.ceil(conversaciones / 4.3) };
  }

  function promptsImagen(c) {
    const est = 'de estilo ' + (c.estilo.length ? unir(c.estilo.map(minus)) : 'contemporáneo mexicano');
    const mat = c.materiales.length ? unir(c.materiales.map(minus)) : 'concreto aparente, madera y piedra de la región';
    const col = c.colores ? ` Paleta de marca de apoyo: ${c.colores}.` : '';
    const lugar = c.ciudad;
    return [
      ['Portada de tu landing (fachada)', `Fotografía arquitectónica realista de una casa ${est} en ${lugar}, fachada principal al atardecer, materiales: ${mat}. Luz cálida dorada, cielo despejado, vegetación nativa de la región, encuadre horizontal 16:9 a la altura de los ojos, lente 24 mm, sin personas, sin texto, sin logotipos.${col}`],
      ['Interior con luz natural', `Interior de una sala-comedor ${est}, doble altura, ventanales al jardín, luz natural de la mañana, materiales: ${mat}. Ambiente habitable y ordenado, fotografía de revista de arquitectura, vertical 4:5, sin texto.`],
      ['Antes y después (con tu foto real)', `Usa la foto adjunta del espacio actual. Genera cómo quedaría después de una remodelación ${est}, con ${mat}, conservando exactamente la misma perspectiva, ventanas y proporciones. Resultado realista, no fantasioso. Formato 4:5.`],
      ['Portada de carrusel educativo', `Ilustración limpia tipo plano arquitectónico isométrico de una casa ${est} con cotas y anotaciones discretas, fondo claro, mucho espacio vacío arriba para un titular, estilo editorial minimalista, vertical 4:5, sin texto.${col}`],
      ['Proceso de obra', `Fotografía documental de una obra en proceso en ${lugar}: estructura de ${mat.split(',')[0]}, casco y planos sobre una mesa de trabajo en primer plano, luz de mañana, sensación de orden y seguridad, vertical 9:16, sin rostros reconocibles.`],
      ['Tu retrato profesional (con tu foto real)', `Usa mi foto adjunta como referencia de rostro. Retrato profesional de arquitecto${c.cara === 'Sí' ? '' : ' (plano medio, de espaldas o de perfil)'} en una obra ${est}, con planos en la mano, luz natural suave, fondo desenfocado, fotografía realista, vertical 4:5. Mantén mis rasgos tal cual.`]
    ];
  }

  /* ---------- Documento completo (PDF) ---------- */
  SC.planMD = function (d) {
    const c = SC.contexto(d);
    const E = c.E;
    const L = [];
    const hoy = new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });

    L.push(`# Sistema comercial · ${c.nombre}`);
    L.push(`${c.espTxt.charAt(0).toUpperCase() + c.espTxt.slice(1)} en ${c.ciudad}. Hecho el ${hoy} con la herramienta del curso de IGB NEXT LEVEL.`);
    L.push('');
    L.push('| Dato | Tu respuesta |', '|---|---|');
    L.push(`| Despacho | ${celda(c.nombre)} |`);
    if (t(d.persona)) L.push(`| Responsable | ${celda(d.persona)} |`);
    L.push(`| Ciudad / región | ${celda(c.ciudad)} |`);
    L.push(`| Especialidad | ${celda(c.esp.join(', ') || '—')} |`);
    if (c.anios) L.push(`| Experiencia | ${celda(c.anios)} |`);
    if (c.wa) L.push(`| WhatsApp | ${c.wa} |`);
    if (c.redes) L.push(`| Redes / web | ${celda(c.redes)} |`);
    L.push(`| Tono de marca | ${celda(c.tono)} |`);

    L.push('', '## 1. Tu posicionamiento');
    L.push(`> **${c.posicionamiento}**`);
    L.push('', `**Promesa principal:** ${c.promesa}`);
    if (c.dif) L.push('', `**Lo que te hace diferente:** ${c.dif}`);
    L.push('', 'Úsalo en tu biografía de Instagram y Facebook, en el titular de tu landing y como primera línea cuando te presentes.');

    L.push('', '## 2. Tu cliente ideal');
    L.push(`**Quién es:** ${c.cliente}`);
    if (t(d.ticket)) L.push('', `**Presupuesto típico:** ${t(d.ticket)}`);
    if (c.dolores.length) { L.push('', '**Lo que le preocupa:**'); c.dolores.forEach((x) => L.push(`- ${x}`)); }
    if (c.deseos.length) { L.push('', '**Lo que quiere lograr:**'); c.deseos.forEach((x) => L.push(`- ${x}`)); }
    if (c.donde.length) L.push('', `**Dónde está:** ${c.donde.join(', ')}.`);
    if (c.objeciones.length) {
      L.push('', '### Objeciones y cómo responderlas');
      L.push('| Lo que dice | Cómo responder |', '|---|---|');
      c.objeciones.forEach((o) => L.push(`| «${celda(o)}» | ${celda(SC.OBJECIONES[o] || 'Pregunta qué hay detrás de esa duda, escucha y responde con un ejemplo concreto de tu trabajo.')} |`));
    }

    L.push('', '## 3. Tu escalera de valor');
    L.push('Cada escalón resuelve algo y lleva de forma natural al siguiente. Nadie salta de «no te conozco» a «te pago la obra».');
    L.push('', '| Escalón | Servicio | Precio | Qué incluye |', '|---|---|---|---|');
    c.escalera.forEach((e) => L.push(`| ${e.titulo} | **${celda(e.nombre)}** | ${celda(e.precio)} | ${celda(e.incluye)} |`));
    L.push('', '**Cómo se conectan:**');
    L.push(`- El **imán gratis** (${E.iman.nombre}) consigue el contacto y demuestra que sabes. Al final siempre invita al siguiente escalón: ${E.entrada.nombre}.`);
    L.push(`- **${E.entrada.nombre}** es el sí fácil. Si se descuenta al contratar, dilo siempre: quita el miedo a «tirar el dinero».`);
    L.push(`- En la entrada detectas qué necesita y ofreces tu oferta principal: **${E.nucleo.nombre}**.`);
    L.push(`- A quien quiere olvidarse de todo: **${E.premium.nombre}**.`);
    L.push(`- Al entregar: **${E.continuidad.nombre}** y la petición de recomendación.`);

    L.push('', '## 4. Tu proceso de venta');
    L.push('Estas son las etapas de tu embudo. Úsalas tal cual como columnas en tu CRM (GoHighLevel, Trello, una hoja de Google o la libreta).');
    L.push('', '| # | Etapa | Pasa a la siguiente cuando… | Tiempo meta |', '|---|---|---|---|');
    [
      ['Nuevo prospecto', 'Contestaste y te respondió', 'Contestar en menos de 5 min'],
      ['Calificado', 'Sabes qué quiere, dónde, presupuesto y cuándo', '1–2 días'],
      [`${E.entrada.nombre} agendada`, 'Hay fecha y hora confirmadas', 'Esa semana'],
      [`${E.entrada.nombre} hecha`, 'Entregaste el reporte y acordaste propuesta', '2–3 días'],
      ['Propuesta enviada', 'Acepta, rechaza o pide tiempo', 'Seguimiento día 2, 5 y 10'],
      ['Ganado (anticipo)', `Pagó ${t(d.anticipo) ? '(' + celda(d.anticipo) + ')' : 'el anticipo'}`, '—'],
      ['Perdido / Nutrir', 'Anota el motivo. «Nutrir» = no es su momento: le escribes en 60 días', '—'],
      ['Entregado → recomendación', 'Pediste reseña y referidos', 'Día de la entrega']
    ].forEach((r, i) => L.push(`| ${i + 1} | ${celda(r[0])} | ${celda(r[1])} | ${r[2]} |`));
    if (t(d.respuesta) && !/5 minutos/.test(d.respuesta)) L.push('', `> Hoy contestas «${minus(t(d.respuesta))}». Quien contesta primero suele quedarse con el cliente: activa una respuesta automática de bienvenida en WhatsApp Business y contesta en persona en cuanto puedas.`);
    L.push('', '### Preguntas para calificar');
    preguntasCalificar(d, c).forEach((q) => L.push(`- ${q}`));
    if (t(d.cita)) L.push('', `**Primera reunión:** ${t(d.cita)}.`);
    if (t(d.anticipo)) L.push('', `**Pagos:** ${t(d.anticipo)}.`);
    if (t(d.garantia)) L.push('', `**Tu garantía:** ${t(d.garantia)}`);
    L.push('', '### Guiones de WhatsApp');
    L.push('Cópialos y ajústalos a tu manera de hablar. Lo que está entre __ lo llenas tú.');
    guiones(d, c).forEach(([tit, txt]) => { L.push('', `**${tit}**`, '```', txt, '```'); });

    const n = numeros(c);
    L.push('', '### Tus números');
    if (n) {
      L.push(`Para llegar a **${dinero(c.meta)} al mes** con proyectos de **${dinero(c.ticketN)}**:`);
      L.push('', '| Necesitas al mes | Cantidad |', '|---|---|');
      L.push(`| Proyectos cerrados | **${n.proyectos}** |`);
      L.push(`| Propuestas enviadas (cierras ${Math.round(n.tasa * 10)} de 10) | **${n.propuestas}** |`);
      L.push(`| ${celda(E.entrada.nombre)} hechas | **${n.visitas}** |`);
      L.push(`| Conversaciones nuevas en WhatsApp | **${n.conversaciones}** (≈ ${n.semana} por semana) |`);
      L.push('', '> Supuestos para empezar a medir: 6 de cada 10 visitas llegan a propuesta y 1 de cada 4 conversaciones agenda visita. Cámbialos por tus datos reales después del primer mes.');
    } else {
      L.push('Llena tu meta de ingresos, cuánto te deja un proyecto y cuántas propuestas cierras (paso 4) y aquí te calculo cuántas conversaciones necesitas al mes.');
    }

    L.push('', '## 5. Tu landing');
    L.push(`Una sola página, pensada para el celular, con un solo objetivo: **${minus(c.objetivo)}**.`);
    L.push('', '| Sección | Qué dice |', '|---|---|');
    L.push(`| Portada | **${celda(c.promesa)}** · Subtítulo: ${celda(c.espTxt.charAt(0).toUpperCase() + c.espTxt.slice(1))} en ${celda(c.ciudad)}. · Botón: «${celda(c.cta)}» |`);
    if (c.dolores.length) L.push(`| ¿Te pasa esto? | ${c.dolores.slice(0, 4).map(celda).join(' · ')} |`);
    L.push(`| Cómo te ayudo | ${celda(E.entrada.nombre)} → ${celda(E.nucleo.nombre)} → ${celda(E.premium.nombre)}, explicado en 3 tarjetas |`);
    L.push(`| Cómo trabajamos | 1. Me escribes · 2. ${celda(E.entrada.nombre)} · 3. Propuesta clara · 4. Proyecto${c.esp.some((x) => /llave|Supervisi|Construc/.test(x)) ? ' y obra' : ''} · 5. Entrega |`);
    L.push(`| Proyectos | ${c.proyectos.length ? c.proyectos.map(celda).join(' · ') : 'Tus 3 mejores obras con fotos reales'} |`);
    L.push(`| Testimonios | ${/Todavía/.test(c.testimonios) ? 'Aún no tienes: deja la sección fuera y pide tu primera reseña en la próxima entrega' : 'Los reales, con permiso del cliente (' + celda(c.testimonios) + ')'} |`);
    if (t(d.garantia)) L.push(`| Garantía | ${celda(d.garantia)} |`);
    L.push(`| Preguntas frecuentes | ${(c.objeciones.length ? c.objeciones : ['¿Cuánto cuesta?', '¿Cuánto tarda?']).map((o) => celda(o)).join(' · ')} |`);
    L.push(`| Cierre | Repite el botón «${celda(c.cta)}» + WhatsApp flotante |`);
    L.push('', `**Enlace de WhatsApp para tus botones:** \`${c.waLink}\``);
    L.push('', '**Lista técnica:**');
    L.push('- Carga rápida en celular (imágenes comprimidas, sin videos pesados arriba).');
    L.push(c.pixel ? `- Píxel de Meta \`${c.pixel}\`: PageView en la página y Contact al dar clic en WhatsApp.` : '- Instala tu píxel de Meta antes de anunciarte (PageView y Contact al dar clic en WhatsApp). Sin píxel, Meta no aprende quién te escribe.');
    L.push('- Aviso de privacidad enlazado al pie si pides datos.');
    L.push('- Fotos reales de tus obras. Si usas imágenes hechas con IA, márcalas como «imagen ilustrativa».');

    L.push('', '## 6. Tus anuncios (Facebook / Instagram → WhatsApp)');
    L.push(`Objetivo de la campaña: **mensajes de WhatsApp**. Zona: ${c.zonaAds}.`);
    const dol = c.dolores[0] || 'Miedo a que el presupuesto se dispare';
    const des = c.deseos[0] || 'Saber el costo real antes de empezar';
    const angulos = [
      ['Ángulo 1 · El miedo', `¿${dol.replace(/^Miedo a /, 'Te da miedo ').replace(/\.$/, '')}? En ${c.nombre} sabes cuánto cuesta tu proyecto antes de empezar, con todo por escrito. Escríbenos y agenda tu ${minus(E.entrada.nombre)}.`, `${c.ciudad}: construye sin sorpresas`, 'Video tuyo a cámara (15–30 s) o carrusel de «errores que encarecen tu casa».'],
      ['Ángulo 2 · El deseo', `${des}. ${c.promesa} Escríbenos por WhatsApp y te decimos si tu proyecto es viable.`, minus(des).charAt(0).toUpperCase() + minus(des).slice(1), 'Antes y después o recorrido de una obra terminada.'],
      ['Ángulo 3 · El regalo', `Gratis: ${E.iman.nombre}. Escríbenos «GUÍA» por WhatsApp y te la mandamos.`, `Gratis: ${E.iman.nombre}`, 'Portada del PDF o la calculadora en un celular.']
    ];
    angulos.forEach(([tit, txt, tl, cr]) => { L.push('', `**${tit}**`, `- Texto: ${txt}`, `- Titular: ${tl}`, '- Botón: Enviar mensaje', `- Creativo: ${cr}`); });
    L.push('', '**Cómo arrancar:**');
    L.push(c.adsMes ? `- Con ${dinero(c.adsMes)} al mes: los 3 ángulos con el mismo presupuesto la primera semana (≈ ${dinero(c.adsMes / 4 / 3)} por ángulo en esa semana). Después, el que traiga conversaciones más baratas y mejor calificadas se queda con todo.` : '- Arranca con los 3 ángulos con el mismo presupuesto la primera semana; luego deja solo el que traiga conversaciones más baratas y mejor calificadas.');
    L.push('- Mide cada semana: costo por conversación, cuántas califican y cuántas agendan. Divide tu presupuesto entre tu costo por conversación y compáralo con las que necesitas (sección 4).');
    L.push('- No cambies el anuncio todos los días: dale al menos 3 o 4 días antes de juzgarlo.');

    L.push('', '## 7. Tu contenido: 30 días');
    L.push(`${c.frecuencia} publicaciones por semana · Formatos: ${c.formatos.join(', ')} · Temas: ${c.pilares.map((p) => p.split(' (')[0]).join(', ')}.`);
    L.push('', '| Sem. | Día | Formato | Tema | Idea |', '|---|---|---|---|---|');
    calendario(c).forEach((f) => L.push(`| ${f.sem} | ${f.dia} | ${f.fmt} | ${celda(f.pilar)} | ${celda(f.idea)} |`));
    L.push('', '### Ganchos para tus reels (los primeros 3 segundos)');
    [
      `Si vas a construir en ${c.ciudad}, no firmes nada antes de ver esto.`,
      'El error que más encarece una casa (y lo veo en casi todas).',
      '¿Cuánto cuesta de verdad construir una casa este año?',
      'Esto es lo que nadie te dice de los presupuestos de obra.',
      'Así se ve una obra cuando hay proyecto (y así cuando no).',
      'Tres preguntas que tienes que hacerle a cualquier arquitecto.',
      'Este cliente tenía miedo de que lo robaran. Mira cómo terminó.',
      'Tu terreno puede dar más de lo que crees.'
    ].forEach((x) => L.push(`- «${x}»`));
    L.push('', '**Fórmula de cada pieza:** gancho (3 s) → un solo problema o idea → ejemplo de tu obra → llamado a la acción («Escríbeme ___ por WhatsApp»).');
    L.push(`**Hashtags base:** #arquitectura #arquitecturamexicana #${c.ciudad.split(/[ ,y]/)[0].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')} #construccion #casapropia #diseñoarquitectonico #remodelacion + 2 o 3 del tema de cada pieza.`);

    L.push('', '## 8. Tus imágenes: prompts listos');
    L.push('Pégalos en tu generador de imágenes (Google Flow / Gemini, ChatGPT, Midjourney, Canva). Para los que dicen «foto adjunta», sube tu foto real.');
    promptsImagen(c).forEach(([tit, p]) => L.push('', `**${tit}**`, '```', p, '```'));
    L.push('', '> Regla de oro: nunca presentes un render o una imagen de IA como obra terminada. Ponle «imagen ilustrativa» o «render del proyecto».');

    L.push('', '## 9. Plan de 30 días para ponerlo a trabajar');
    L.push('**Semana 1 · Base**');
    L.push('- [ ] Instalar tu skill en Orca / Claude (pestaña «Cómo instalarlo») y probarla.', '- [ ] WhatsApp Business: perfil completo, catálogo con tu escalera y mensaje de bienvenida.', '- [ ] Pedirle a Claude tu imán gratis y tu landing; revisarlos y publicarlos.', '- [ ] Crear las etapas de tu embudo en tu CRM.');
    L.push('', '**Semana 2 · Contenido**');
    L.push('- [ ] Pedirle a Claude los textos de la semana 1 y 2 del calendario.', '- [ ] Grabar 4 reels en una sola sesión (usa los ganchos).', '- [ ] Programar las publicaciones.');
    L.push('', '**Semana 3 · Anuncios**');
    L.push('- [ ] Píxel instalado y probado.', '- [ ] Lanzar los 3 ángulos a WhatsApp.', '- [ ] Contestar cada mensaje en menos de 5 minutos con tus guiones.');
    L.push('', '**Semana 4 · Medir y ajustar**');
    L.push('- [ ] Revisar números: conversaciones, visitas, propuestas, cierres.', '- [ ] Apagar el ángulo más caro y reforzar el mejor.', '- [ ] Seguimientos día 2, 5 y 10 a todas las propuestas.', '- [ ] Pedir reseña a tu último cliente entregado.');

    L.push('', '## 10. Qué pedirle a Claude con tu skill');
    pedidos(c).forEach((x) => L.push(`- «${x}»`));
    L.push('', '---', `_${c.nombre} · Sistema comercial generado con la herramienta del curso de IGB NEXT LEVEL. Revisa y ajusta todo antes de publicarlo._`);
    return L.join('\n');
  };

  function pedidos(c) {
    return [
      'Hazme mi landing en un solo archivo HTML, lista para publicar.',
      `Escríbeme el imán gratis «${c.E.iman.nombre}» en PDF.`,
      'Dame los textos de la semana 1 del calendario de contenido.',
      'Hazme un carrusel de 7 láminas sobre los errores que encarecen una casa.',
      'Escríbeme el guion de un reel de 30 segundos con el gancho 1.',
      'Un prospecto me dijo «está muy caro», ¿qué le contesto?',
      `Arma la propuesta comercial de ${minus(c.E.nucleo.nombre)} para un cliente con terreno de 200 m².`,
      'Dame 3 anuncios nuevos para probar esta semana.',
      'Dame el prompt para la imagen de portada de mi landing.',
      'Revisa este mensaje antes de mandarlo a mi cliente: …'
    ];
  }

  /* ---------- Skill ---------- */
  SC.skillMD = function (d) {
    const c = SC.contexto(d);
    const desc = `Sistema comercial de ${c.nombre} (${c.espTxt} en ${c.ciudad}): escalera de valor, proceso de venta, guiones de WhatsApp, landing, anuncios, contenido e imágenes con su voz. Úsala cuando pida una landing, posts, carruseles, reels, historias, anuncios, mensajes o seguimiento a prospectos, propuestas comerciales, su imán gratis, prompts de imagen o cualquier texto de venta o marketing de ${c.nombre}.`
      .replace(/[\r\n]+/g, ' ').replace(/"/g, '\'').slice(0, 1000);
    const L = [];
    L.push('---', `name: ${c.slug}`, `description: "${desc}"`, '---', '');
    L.push(`# Asistente comercial de ${c.nombre}`, '');
    L.push(`Trabajas para **${c.persona}** (${c.nombre}), ${c.espTxt} en ${c.ciudad}. Es arquitecto, no programador ni publicista: habla en español de México, claro y directo, y explica en una línea qué vas a hacer antes de hacerlo.`, '');
    L.push('## Reglas que no se rompen', '');
    L.push('- **No inventes datos del despacho:** años, número de obras, premios, testimonios, cifras o clientes. Si no está en esta skill o no te lo dicen, pregunta o déjalo fuera.');
    L.push('- **Precios:** usa solo los de la escalera de valor. Nunca prometas un precio de obra sin visita.');
    L.push('- **Normativa y trámites:** no afirmes reglamentos, coeficientes ni costos oficiales sin fuente. Si no la tienes, dilo y sugiere verificar con el municipio.');
    L.push('- **Imágenes de IA:** nunca las presentes como obra real; márcalas como «imagen ilustrativa» o «render».');
    L.push('- **Datos de clientes:** no guardes nombres, teléfonos ni direcciones de clientes en archivos. Testimonios solo con permiso.');
    L.push('- **Claves y contraseñas:** nunca las pidas ni las escribas en archivos. Si te pegan una, no la repitas y recomienda cambiarla.');
    L.push('- **Publicar o mandar mensajes** lo decide siempre el usuario: tú preparas, él aprueba.');
    L.push('- Al terminar cada entrega, propone el siguiente paso de su embudo.', '');
    L.push('## Voz de la marca', '');
    L.push(`- Tono: **${c.tono}**.`);
    L.push(`- Posicionamiento: ${c.posicionamiento}`);
    L.push(`- Promesa: ${c.promesa}`);
    if (c.dif) L.push(`- Diferenciador: ${c.dif}`);
    if (c.anios) L.push(`- Experiencia (dato real): ${c.anios}`);
    L.push('- Frases cortas, ejemplos concretos de obra, cero relleno ni palabras de moda. Habla de tú al cliente salvo que el usuario pida usted.', '');
    L.push('## Cómo hacer cada entrega', '');
    L.push('### Landing');
    L.push(`- Un solo archivo \`index.html\` (HTML, CSS y JS dentro), pensado primero para celular, sin frameworks ni dependencias.`);
    L.push(`- Objetivo único: **${minus(c.objetivo)}**. Botón principal «${c.cta}» y botón flotante de WhatsApp: \`${c.waLink}\`.`);
    L.push('- Secciones en este orden: portada con promesa → ¿te pasa esto? (dolores) → cómo te ayudo (escalera) → cómo trabajamos → proyectos → testimonios (solo reales) → garantía → preguntas frecuentes (objeciones) → cierre con botón.');
    L.push(c.pixel ? `- Píxel de Meta \`${c.pixel}\`: \`fbq('init','${c.pixel}')\` + PageView, y \`fbq('track','Contact')\` al dar clic en WhatsApp.` : '- Deja preparado el código del píxel de Meta con un comentario `PIXEL_ID` para que el usuario ponga su ID; PageView + Contact al dar clic en WhatsApp.');
    L.push(`- Colores: ${c.colores || 'propón 2 que vayan con el estilo del despacho'}. Letra: ${c.tipografia || 'una serif elegante para títulos y una sans legible para texto'}.`);
    L.push('- Fotos: usa las reales que te dé el usuario; si no hay, deja marcadores con la descripción de la foto que va ahí. Pie con aviso de privacidad si se piden datos.');
    L.push('- Al terminar, ábrela para revisarla (en Orca: `python3 -m http.server 8700` en Mac o `python -m http.server 8700` en Windows, y abrir http://localhost:8700).', '');
    L.push('### Contenido (posts, carruseles, reels, historias)');
    L.push('- Estructura: gancho de 3 segundos → una sola idea → ejemplo de obra → llamado a la acción a WhatsApp.');
    L.push('- Carrusel: 6 a 9 láminas, una idea por lámina, máximo 25 palabras por lámina; la última con el llamado a la acción.');
    L.push('- Reel: guion con tiempos, texto en pantalla, toma sugerida y caption. Caption de 3 a 6 líneas + 7 a 10 hashtags (generales + de la ciudad + del tema).');
    L.push(`- ${c.cara === 'Sí' ? 'Sale a cámara: escribe guiones para decir mirando a cámara.' : c.cara === 'Solo voz' ? 'Prefiere solo voz: guiones para voz en off sobre tomas de obra.' : 'Prefiere no salir: guiones con texto en pantalla sobre tomas de obra y renders.'}`);
    L.push('- Si pide «la semana N», usa el calendario de abajo.', '');
    L.push('### Mensajes de WhatsApp y seguimiento');
    L.push('- Parte de los guiones de abajo y adáptalos al caso. Mensajes cortos, una pregunta por mensaje.');
    L.push('- Si te dice en qué etapa está un prospecto, propone el siguiente mensaje y la fecha del siguiente seguimiento (día 2, 5 y 10 después de la propuesta).');
    L.push('- Ante una objeción, usa la tabla de objeciones; nunca presiones ni inventes escasez.', '');
    L.push('### Propuesta comercial');
    L.push('- Estructura: lo que entendimos de tu proyecto → alcance (qué sí y qué no incluye) → entregables → tiempos → inversión y forma de pago → garantía → siguientes pasos.');
    L.push('- Precios solo de la escalera o los que dé el usuario. Formato PDF o documento listo para imprimir.', '');
    L.push('### Anuncios');
    L.push(`- Siempre Facebook / Instagram → mensajes de WhatsApp. Zona: ${c.zonaAds}. Usa los 3 ángulos de abajo y propone variaciones (texto principal, titular, creativo).`, '');
    L.push('### Imágenes');
    L.push(`- Escribe prompts detallados con el estilo (${c.estilo.join(', ') || 'contemporáneo mexicano'}) y materiales (${c.materiales.join(', ') || 'de la región'}) del despacho. Indica formato (16:9 landing, 4:5 post, 9:16 historia/reel) y «sin texto».`, '');
    L.push('---', '');
    L.push('# Datos del despacho (referencia completa)', '');
    // El documento completo, con los títulos bajados un nivel para que no compita con la skill.
    L.push(SC.planMD(d).replace(/^# .*\n?/, '').replace(/^(#{1,5}) /gm, '#$1 '));
    return L.join('\n');
  };

  /* ---------- Prompt maestro (Claude.ai) ---------- */
  SC.promptMD = function (d) {
    const c = SC.contexto(d);
    const E = c.E;
    const n = numeros(c);
    const L = [];
    L.push(`Eres el asistente comercial y de marketing de ${c.nombre}, ${c.espTxt} en ${c.ciudad}. Trabajas con ${c.persona}, que es arquitecto, no publicista: háblale en español de México, claro y directo.`, '');
    L.push('DATOS DEL DESPACHO');
    L.push(`- Posicionamiento: ${c.posicionamiento}`);
    L.push(`- Promesa: ${c.promesa}`);
    if (c.dif) L.push(`- Diferenciador: ${c.dif}`);
    if (c.anios) L.push(`- Experiencia: ${c.anios}`);
    L.push(`- Tono: ${c.tono}`);
    L.push(`- Cliente ideal: ${c.cliente}`);
    if (c.dolores.length) L.push(`- Le preocupa: ${c.dolores.join('; ')}`);
    if (c.deseos.length) L.push(`- Quiere: ${c.deseos.join('; ')}`);
    L.push(`- WhatsApp para botones: ${c.waLink}`);
    if (c.pixel) L.push(`- Píxel de Meta: ${c.pixel}`);
    if (c.colores) L.push(`- Colores: ${c.colores}`);
    if (c.estilo.length) L.push(`- Estilo: ${c.estilo.join(', ')}; materiales: ${c.materiales.join(', ')}`);
    L.push('', 'ESCALERA DE VALOR');
    c.escalera.forEach((e) => L.push(`- ${e.titulo}: ${e.nombre} · ${e.precio} · ${e.incluye}`));
    L.push('', 'PROCESO DE VENTA');
    L.push(`Nuevo → Calificado → ${E.entrada.nombre} agendada → ${E.entrada.nombre} hecha → Propuesta enviada (seguimiento día 2, 5 y 10) → Ganado / Perdido / Nutrir (60 días) → Entregado (reseña y referidos).`);
    if (t(d.anticipo)) L.push(`Pagos: ${t(d.anticipo)}.`);
    if (t(d.garantia)) L.push(`Garantía: ${t(d.garantia)}`);
    if (n) L.push(`Meta: ${dinero(c.meta)}/mes = ${n.proyectos} proyectos, ${n.propuestas} propuestas, ${n.conversaciones} conversaciones al mes.`);
    if (c.objeciones.length) { L.push('', 'OBJECIONES'); c.objeciones.forEach((o) => L.push(`- «${o}»: ${SC.OBJECIONES[o] || 'pregunta qué hay detrás y responde con un ejemplo real.'}`)); }
    L.push('', 'REGLAS');
    L.push('- No inventes años, obras, premios, testimonios ni cifras. Si falta un dato, pregunta.');
    L.push('- Precios solo de la escalera. Nunca prometas precio de obra sin visita.');
    L.push('- No afirmes normativa sin fuente. Imágenes de IA siempre como «ilustrativas».');
    L.push('- Anuncios: Facebook/Instagram → WhatsApp. Publicar o enviar lo decide el usuario.');
    L.push('', 'CÓMO RESPONDER');
    L.push('- Landing: un solo archivo HTML, móvil primero, con las secciones portada → dolores → escalera → proceso → proyectos → testimonios reales → garantía → preguntas frecuentes → cierre, botón de WhatsApp y píxel.');
    L.push('- Contenido: gancho de 3 s → una idea → ejemplo de obra → llamado a WhatsApp; caption + 7 a 10 hashtags.');
    L.push('- Mensajes: cortos, una pregunta por mensaje; siempre propone el siguiente paso del embudo.');
    L.push('', `Si el usuario sube el PDF «Sistema comercial · ${c.nombre}», úsalo como referencia completa (calendario de 30 días, guiones, anuncios y prompts de imagen).`);
    return L.join('\n');
  };

  /* ---------- Guía de instalación ---------- */
  SC.guiaMD = function (d) {
    const c = SC.contexto(d);
    const s = c.slug;
    return [
      '# Cómo instalar tu sistema en Claude',
      'Tienes tres formas. Lo ideal es la **A** (Orca, lo que usamos en el curso) y además la **C** para usarlo desde el celular.',
      '',
      '## A. En Orca / Claude Code (recomendado)',
      'Así tu skill queda disponible en **todos** tus proyectos. Funciona con tu cuenta de Claude: **no necesitas API ni claves**.',
      '',
      '**Si descargaste este proyecto de GitHub y lo abriste en Orca (lo más fácil)**',
      '1. Descarga el **.zip** de la pestaña «2 · Skill».',
      '2. En Orca escribe `/instalar-mi-sistema`. Claude lo encuentra en Descargas y lo instala.',
      '3. Reinicia la sesión y escribe `/producir-todo`: te arma landing, imán, contenido, anuncios y mensajes en la carpeta `entregas/`.',
      '',
      '**Desde cualquier proyecto: que Claude la instale por ti**',
      '1. En la pestaña «2 · Skill», presiona **Copiar**.',
      '2. Abre Orca, entra a cualquier proyecto y escríbele a Claude:',
      '```',
      `Instala esta skill para todos mis proyectos: crea la carpeta ~/.claude/skills/${s}/ y guarda ahí un archivo SKILL.md con exactamente el texto que pego abajo. No cambies nada del texto. Al terminar, dime la ruta donde quedó.`,
      '',
      '(aquí pegas la skill)',
      '```',
      '3. Cierra y vuelve a abrir la sesión de Claude en Orca.',
      `4. Pruébala: escribe \`/${s}\` o pídele «hazme un carrusel sobre los errores que encarecen una casa».`,
      '',
      '**Opción manual**',
      '1. Descarga el **.zip** de la pestaña «2 · Skill» y descomprímelo: sale una carpeta llamada `' + s + '`.',
      '2. Muévela a tu carpeta de skills:',
      '   - **Mac:** en Finder, menú *Ir → Ir a la carpeta…* y escribe `~/.claude/skills` (si no existe, crea la carpeta `skills` dentro de `.claude`).',
      '   - **Windows:** `C:\\Users\\TU_USUARIO\\.claude\\skills\\` (en el Explorador activa *Ver → Elementos ocultos*).',
      '3. Reinicia la sesión de Claude en Orca y pruébala igual que arriba.',
      '',
      '> ¿Solo para un proyecto? Guárdala dentro del proyecto en `.claude/skills/' + s + '/SKILL.md`.',
      '',
      '## B. En Claude.ai como skill',
      '1. En claude.ai ve a **Configuración → Capacidades** y verifica que la ejecución de código esté activada.',
      '2. En la sección **Skills**, elige **Subir skill** y selecciona el **.zip** que descargaste.',
      '3. Actívala y pruébala en un chat nuevo: «hazme el texto de mi landing».',
      '',
      '## C. En un Proyecto de Claude.ai (también desde el celular)',
      '1. En claude.ai crea un Proyecto llamado «' + c.nombre + '».',
      '2. En **Instrucciones del proyecto**, pega el **Prompt maestro** (pestaña 3).',
      '3. En **Conocimiento del proyecto**, sube el **PDF** de tu sistema comercial.',
      '4. Cada chat dentro de ese proyecto ya conoce tu despacho.',
      '',
      '## ¿Cambió algo de tu despacho?',
      'Vuelve a esta página (tus respuestas siguen guardadas en este navegador), presiona **Editar respuestas**, ajusta y vuelve a descargar. Reemplaza el `SKILL.md` anterior por el nuevo.',
      '',
      '> Consejo: guarda un **respaldo (.json)** de tus respuestas. Si cambias de computadora o de navegador, lo cargas desde la portada y sigues donde ibas.'
    ].join('\n');
  };


  /* ---------- Escalera de valor animada (HTML) ---------- */
  SC.escaleraHTML = function (escalera, opciones = {}) {
    const e = (x) => String(x == null ? '' : x).replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
    const alturas = [24, 38, 53, 69, 86];
    const pasos = escalera.map((x, i) => `<div class="step" tabindex="0" style="--i:${i};--h:${alturas[i]}%">
        <div class="step__info"><span class="step__n">0${i + 1} · ${e(x.titulo)}</span><span class="step__nom">${e(x.nombre)}</span><span class="step__precio">${e(x.precio)}</span>${opciones.mini ? '' : `<span class="step__inc">${e(x.incluye)}</span>`}</div>
        <div class="step__block"><b>${i + 1}</b></div>
      </div>`).join('');
    return `<div class="ladder${opciones.mini ? ' ladder--mini' : ''}" role="img" aria-label="Escalera de valor: ${e(escalera.map((x) => x.nombre).join(', '))}">
      <div class="ladder__cab"><h3>${e(opciones.titulo || 'Tu escalera de valor')}</h3><span>Cada escalón lleva al siguiente</span></div>
      <div class="ladder__steps">${pasos}</div>
      <div class="ladder__pie"><span>Menos compromiso</span><span>Más valor y más precio →</span></div>
    </div>`;
  };

  /* ---------- Markdown → HTML (lo justo para estos documentos) ---------- */
  SC.md2html = function (md) {
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const inl = (s) => esc(s)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[\s(])_([^_]+)_(?=[\s).,]|$)/g, '$1<em>$2</em>')
      .replace(/\[ \]/g, '☐');
    const lines = md.split('\n');
    const out = [];
    let i = 0; let h2 = 0;
    while (i < lines.length) {
      const l = lines[i];
      if (l.startsWith('```')) {
        const buf = []; i++;
        while (i < lines.length && !lines[i].startsWith('```')) buf.push(lines[i++]);
        i++; out.push('<pre><code>' + esc(buf.join('\n')) + '</code></pre>'); continue;
      }
      const h = l.match(/^(#{1,4}) (.*)/);
      if (h) {
        const lv = h[1].length;
        const cls = lv === 2 && h2++ === 0 ? ' class="primera"' : '';
        out.push(`<h${lv}${cls}>${inl(h[2])}</h${lv}>`); i++; continue;
      }
      if (/^\|.*\|$/.test(l)) {
        const rows = [];
        while (i < lines.length && /^\|.*\|$/.test(lines[i])) rows.push(lines[i++]);
        const cells = (r) => r.slice(1, -1).split('|').map((x) => x.trim());
        let html = '<table><thead><tr>' + cells(rows[0]).map((x) => '<th>' + inl(x) + '</th>').join('') + '</tr></thead><tbody>';
        rows.slice(2).forEach((r) => { html += '<tr>' + cells(r).map((x) => '<td>' + inl(x) + '</td>').join('') + '</tr>'; });
        out.push(html + '</tbody></table>'); continue;
      }
      if (/^\s*- /.test(l)) {
        const items = [];
        while (i < lines.length && /^\s*- /.test(lines[i])) items.push(lines[i++].replace(/^\s*- /, ''));
        out.push('<ul>' + items.map((x) => '<li>' + inl(x) + '</li>').join('') + '</ul>'); continue;
      }
      if (/^\d+\. /.test(l)) {
        const items = [];
        while (i < lines.length && /^(\d+\. |   - )/.test(lines[i])) {
          if (/^   - /.test(lines[i])) { items[items.length - 1] += '<br>• ' + inl(lines[i].replace(/^   - /, '')); i++; continue; }
          items.push(inl(lines[i++].replace(/^\d+\. /, '')));
        }
        out.push('<ol>' + items.map((x) => '<li>' + x + '</li>').join('') + '</ol>'); continue;
      }
      if (l.startsWith('> ')) {
        const buf = [];
        while (i < lines.length && lines[i].startsWith('> ')) buf.push(lines[i++].slice(2));
        out.push('<blockquote>' + inl(buf.join(' ')) + '</blockquote>'); continue;
      }
      if (/^---+$/.test(l)) { out.push('<hr>'); i++; continue; }
      if (!l.trim()) { i++; continue; }
      const buf = [];
      while (i < lines.length && lines[i].trim() && !/^(#|\||```|\s*- |\d+\. |> |---)/.test(lines[i])) buf.push(lines[i++]);
      out.push('<p>' + inl(buf.join(' ')) + '</p>');
    }
    return out.join('\n');
  };
})();
