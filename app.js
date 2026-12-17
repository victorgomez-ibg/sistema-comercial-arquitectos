/* Interfaz: cuestionario por pasos, guardado local, resultados y descargas. */
(function () {
  const SC = window.SC;
  const CLAVE = 'aec-sistema-comercial-v1';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  let datos = {};
  let paso = 0;
  let leadEnviado = false;

  /* ---------- Guardado ---------- */
  function cargar() { try { datos = JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (e) { datos = {}; } }
  let tGuardar;
  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch (e) { /* modo privado: seguimos sin guardar */ }
    clearTimeout(tGuardar);
    $('#guardado').textContent = 'Guardado en este navegador ✓';
    tGuardar = setTimeout(() => { $('#guardado').textContent = ''; }, 2000);
  }
  function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 2200); }

  /* ---------- Vistas ---------- */
  function mostrar(id) {
    ['#v-inicio', '#v-form', '#v-res'].forEach((v) => { $(v).hidden = v !== id; });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- Render de campos ---------- */
  function campoHTML(f) {
    const v = datos[f.id];
    const opc = f.opc ? ' <span class="opc">(opcional)</span>' : '';
    const ayuda = f.ayuda ? `<span class="ayuda">${esc(f.ayuda)}</span>` : '';
    const id = 'f-' + f.id;
    if (f.tipo === 'texto' || f.tipo === 'numero') {
      const tipo = f.tipo === 'numero' ? 'text" inputmode="numeric' : 'text';
      return `<div class="campo"><label for="${id}">${esc(f.label)}${opc}</label>${ayuda}<input type="${tipo}" id="${id}" data-id="${f.id}" value="${esc(v || '')}" placeholder="${esc(f.ph || '')}"></div>`;
    }
    if (f.tipo === 'area') {
      return `<div class="campo"><label for="${id}">${esc(f.label)}${opc}</label>${ayuda}<textarea id="${id}" data-id="${f.id}" placeholder="${esc(f.ph || '')}">${esc(v || '')}</textarea></div>`;
    }
    if (f.tipo === 'chips' || f.tipo === 'multi') {
      const multi = f.tipo === 'multi';
      const sel = multi ? (Array.isArray(v) ? v : []) : [v];
      const otros = multi ? sel.filter((x) => !f.opciones.includes(x)) : [];
      const chips = f.opciones.map((o, i) => `<label class="chip"><input type="${multi ? 'checkbox' : 'radio'}" name="${id}" data-id="${f.id}" value="${esc(o)}" ${sel.includes(o) ? 'checked' : ''}><span>${esc(o)}</span></label>`).join('');
      const otro = f.otro ? `<div class="otro"><input type="text" data-otro="${f.id}" aria-label="Otra opción para: ${esc(f.label)}" placeholder="Otra (sepáralas con coma)" value="${esc(otros.join(', '))}"></div>` : '';
      return `<fieldset class="campo" style="border:1px solid var(--line)"><legend class="lbl">${esc(f.label)}${opc}</legend>${ayuda}<div class="chips">${chips}</div>${otro}</fieldset>`;
    }
    if (f.tipo === 'escalera') {
      const esc0 = Array.isArray(datos.escalera) ? datos.escalera : [];
      const ciudad = (datos.ciudad || 'tu ciudad').trim();
      return SC.ESCALERA.map((e, i) => {
        const u = esc0[i] || {};
        const sug = (s) => s.replace('{ciudad}', ciudad);
        return `<div class="campo"><div class="escalon" style="border:0;padding:0">
          <div class="escalon__n">${i + 1} · ${esc(e.titulo)}<small>${esc(e.ayuda)}</small></div>
          <div class="escalon__c">
            <input type="text" aria-label="${esc(e.titulo)}: nombre del servicio" data-esc="${i}" data-k="nombre" value="${esc(u.nombre != null ? u.nombre : sug(e.nombre))}" placeholder="Nombre del servicio">
            <input type="text" aria-label="${esc(e.titulo)}: precio" data-esc="${i}" data-k="precio" value="${esc(u.precio != null ? u.precio : e.precio)}" placeholder="Precio">
            <textarea aria-label="${esc(e.titulo)}: qué incluye" data-esc="${i}" data-k="incluye" placeholder="Qué incluye">${esc(u.incluye != null ? u.incluye : sug(e.incluye))}</textarea>
          </div></div></div>`;
      }).join('');
    }
    return '';
  }

  function pintarPaso() {
    const P = SC.PASOS[paso];
    $('#paso').innerHTML = `<div class="paso-cab"><p class="eyebrow">Paso ${paso + 1} de ${SC.PASOS.length}</p><h2>${esc(P.titulo)}</h2><p>${esc(P.intro)}</p></div>` + P.campos.map(campoHTML).join('');
    $('#pasos').innerHTML = SC.PASOS.map((p, i) => `<button type="button" data-ir="${i}" ${i === paso ? 'aria-current="step"' : ''} class="${completo(i) ? 'hecho' : ''}">${i + 1}. ${esc(p.titulo)}</button>`).join('');
    $('#b-atras').disabled = paso === 0;
    $('#b-sig').textContent = paso === SC.PASOS.length - 1 ? 'Ver mi sistema ✓' : 'Siguiente →';
    $('#progreso').textContent = `${paso + 1} / ${SC.PASOS.length}`;
    if (P.id === 'escalera') { leerEscalera(); $('#paso .paso-cab').insertAdjacentHTML('afterend', '<div id="ladder-vivo"></div>'); vivo(); }
  }

  function completo(i) {
    return SC.PASOS[i].campos.some((f) => { const v = datos[f.id]; return Array.isArray(v) ? v.length : v && String(v).trim(); });
  }

  /* ---------- Lectura de campos ---------- */
  function leerEscalera() {
    const arr = SC.ESCALERA.map(() => ({}));
    $$('[data-esc]').forEach((el) => { arr[+el.dataset.esc][el.dataset.k] = el.value; });
    datos.escalera = arr;
  }

  function vivo() {
    const box = $('#ladder-vivo'); if (!box) return;
    const esc = SC.contexto(datos).escalera;
    const ya = box.querySelector('.ladder');
    if (!ya) { box.innerHTML = SC.escaleraHTML(esc, { mini: true, titulo: 'Así se ve tu escalera' }); return; }
    // Actualiza textos sin repetir la animación.
    $$('.step', box).forEach((st, i) => { st.querySelector('.step__nom').textContent = esc[i].nombre; st.querySelector('.step__precio').textContent = esc[i].precio; });
  }

  function leerCampo(el) {
    if (el.dataset.esc != null) { leerEscalera(); vivo(); return; }
    const id = el.dataset.id || el.dataset.otro;
    const f = SC.PASOS.flatMap((p) => p.campos).find((x) => x.id === id);
    if (!f) return;
    if (f.tipo === 'multi') {
      const marcados = $$(`input[data-id="${id}"]:checked`).map((x) => x.value);
      const otro = $(`[data-otro="${id}"]`);
      const extras = otro ? otro.value.split(',').map((x) => x.trim()).filter(Boolean) : [];
      datos[id] = [...marcados, ...extras];
    } else if (f.tipo === 'chips') {
      const m = $(`input[data-id="${id}"]:checked`);
      datos[id] = m ? m.value : '';
    } else {
      datos[id] = el.value;
    }
  }

  function faltantes() {
    return SC.PASOS[paso].campos.filter((f) => f.req && !String(datos[f.id] || '').trim());
  }

  /* ---------- Resultados ---------- */
  let cache = {};
  function generar() {
    cache = {
      plan: SC.planMD(datos),
      skill: SC.skillMD(datos),
      prompt: SC.promptMD(datos),
      guia: SC.guiaMD(datos),
      ctx: SC.contexto(datos)
    };
    $('#res-titulo').textContent = 'Sistema comercial · ' + cache.ctx.nombre;
    $('#doc').innerHTML = SC.md2html(cache.plan).replace(/(<h2[^>]*>3\. Tu escalera de valor<\/h2>)/, (m) => m + SC.escaleraHTML(cache.ctx.escalera, { titulo: cache.ctx.nombre }));
    $('#ladder-res').innerHTML = SC.escaleraHTML(cache.ctx.escalera, { titulo: 'La escalera de valor de ' + cache.ctx.nombre });
    $('#skill-txt').textContent = cache.skill;
    $('#prompt-txt').textContent = cache.prompt;
    $('#guia').innerHTML = SC.md2html(cache.guia);
    $('#skill-nombre').textContent = cache.ctx.slug;
    $('#skill-slash').textContent = '/' + cache.ctx.slug;
    if (!leadEnviado && window.fbq) { window.fbq('track', 'Lead'); leadEnviado = true; }
  }

  function pestaña(nombre) {
    $$('.tab').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === nombre)));
    $$('.panel').forEach((p) => { p.hidden = p.dataset.panel !== nombre; });
  }

  function descargar(nombre, contenido, tipo = 'text/markdown;charset=utf-8') {
    const blob = contenido instanceof Blob ? contenido : new Blob([contenido], { type: tipo });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = nombre; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  async function copiar(texto) {
    try { await navigator.clipboard.writeText(texto); toast('Copiado ✓'); }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = texto; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast('Copiado ✓'); } catch (e2) { toast('No se pudo copiar: selecciónalo a mano'); }
      ta.remove();
    }
  }

  /* ---------- Eventos ---------- */
  function iniciar() {
    cargar();
    if (Object.keys(datos).length) {
      $('#b-empezar').textContent = 'Continuar donde me quedé';
      const b = document.createElement('button');
      b.className = 'btn btn--sutil'; b.textContent = 'Empezar de cero';
      b.onclick = (ev) => { if (confirmarBorrado(ev)) { datos = {}; guardar(); paso = 0; pintarPaso(); mostrar('#v-form'); } };
      $('#v-inicio .acciones').appendChild(b);
    }

    $('#b-empezar').onclick = () => { paso = 0; pintarPaso(); mostrar('#v-form'); };
    $('#b-ejemplo').onclick = () => {
      datos = JSON.parse(JSON.stringify(SC.EJEMPLO));
      datos.escalera = SC.ESCALERA.map((e) => ({ nombre: e.nombre.replace('{ciudad}', 'Querétaro'), precio: e.clave === 'nucleo' ? 'Desde $450 MXN por m²' : e.precio, incluye: e.incluye }));
      guardar(); generar(); pestaña('doc'); mostrar('#v-res');
      toast('Ejemplo cargado: edítalo con tus datos');
    };
    $('#f-importar').onchange = (ev) => {
      const f = ev.target.files[0]; if (!f) return;
      f.text().then((txt) => {
        const obj = JSON.parse(txt);
        if (!obj || typeof obj !== 'object' || Array.isArray(obj)) throw new Error('formato');
        datos = obj; guardar(); generar(); pestaña('doc'); mostrar('#v-res'); toast('Respaldo cargado ✓');
      }).catch(() => toast('Ese archivo no es un respaldo válido'));
    };

    const form = $('#form');
    form.addEventListener('input', (e) => { leerCampo(e.target); guardar(); });
    form.addEventListener('change', (e) => { leerCampo(e.target); guardar(); });
    form.addEventListener('submit', (e) => e.preventDefault());

    $('#pasos').addEventListener('click', (e) => { const b = e.target.closest('[data-ir]'); if (b) { paso = +b.dataset.ir; pintarPaso(); window.scrollTo({ top: 0 }); } });
    $('#b-atras').onclick = () => { if (paso > 0) { paso--; pintarPaso(); window.scrollTo({ top: 0 }); } };
    $('#b-sig').onclick = () => {
      const f = faltantes();
      if (f.length) { toast('Falta: ' + f.map((x) => x.label.split(' (')[0]).join(', ')); $('#f-' + f[0].id).focus(); return; }
      if (paso < SC.PASOS.length - 1) { paso++; pintarPaso(); window.scrollTo({ top: 0 }); }
      else { generar(); pestaña('doc'); mostrar('#v-res'); }
    };

    $$('.tab').forEach((b) => { b.onclick = () => pestaña(b.dataset.tab); });
    $('#b-editar').onclick = () => { paso = 0; pintarPaso(); mostrar('#v-form'); };
    $('#b-respaldo').onclick = () => descargar(`respaldo-${cache.ctx.slug}.json`, JSON.stringify(datos, null, 2), 'application/json');
    $('#b-pdf').onclick = () => {
      pestaña('doc');
      const titulo = document.title;
      document.title = 'Sistema comercial - ' + cache.ctx.nombre;
      setTimeout(() => { window.print(); document.title = titulo; }, 50);
    };
    $('#b-md').onclick = () => descargar(`sistema-comercial-${cache.ctx.slug.replace(/^sistema-/, '')}.md`, cache.plan);
    $('#b-skillmd').onclick = () => descargar('SKILL.md', cache.skill);
    $('#b-zip').onclick = () => descargar(`${cache.ctx.slug}.zip`, SC.zip([{ nombre: `${cache.ctx.slug}/SKILL.md`, texto: cache.skill }]));
    $('#b-promptmd').onclick = () => descargar(`prompt-maestro-${cache.ctx.slug.replace(/^sistema-/, '')}.md`, cache.prompt);
    $$('[data-copiar]').forEach((b) => { b.onclick = () => copiar(cache[b.dataset.copiar]); });
    if (location.hash === '#ejemplo') $('#b-ejemplo').click();
  }

  function confirmarBorrado(ev) {
    // Sin diálogos del navegador: segundo clic confirma.
    const b = ev && ev.currentTarget;
    if (b && !b.dataset.armado) { b.dataset.armado = '1'; b.textContent = '¿Seguro? Clic otra vez para borrar'; setTimeout(() => { b.dataset.armado = ''; b.textContent = 'Empezar de cero'; }, 4000); return false; }
    return true;
  }

  iniciar();
})();
