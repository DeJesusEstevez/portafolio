/* =========================================================================
   APP — arma el lomo, rutea entre mundos con el barrido tornasol, y maneja
   los dos ejes: idioma (ES/EN, con default por mundo) y modo (Cómo funciona /
   Cómo está construido). Nada aquí sabe de un proyecto concreto: todo sale
   de PROJECTS. Ese es el contrato de extensibilidad.
   ========================================================================= */
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const mdBold = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  const state = { lang:'es', mode:'funciona', current:null, userLang:false };
  const T  = k => (I18N[state.lang] && I18N[state.lang][k]) || k;
  const LL = o => o ? (state.lang === 'en' ? o.en : o.es) : '';

  const stage     = document.getElementById('stage');
  const spineList = document.getElementById('spine-list');

  const find = id => PROJECTS.find(p => p.id === id);

  const WA_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.03c-.24.68-1.42 1.32-1.95 1.37-.5.05-.98.24-3.3-.69-2.78-1.1-4.55-3.96-4.69-4.15-.14-.19-1.13-1.5-1.13-2.86 0-1.36.71-2.03.96-2.31.25-.28.55-.35.73-.35l.53.01c.17 0 .4-.06.62.47.24.57.81 1.97.88 2.11.07.14.12.31.02.5-.09.19-.14.31-.28.48l-.42.49c-.14.14-.28.29-.12.57.16.28.71 1.17 1.53 1.9 1.05.94 1.94 1.23 2.22 1.37.28.14.44.12.6-.07.17-.19.69-.81.87-1.09.18-.28.36-.23.62-.14.25.09 1.62.76 1.9.9.28.14.46.21.53.33.07.12.07.68-.17 1.36Z"/></svg>';

  /* ── construir un mundo (nodo .world) ── */
  function buildWorld(id){
    const sec = document.createElement('section');
    sec.className = 'world';
    if (id === 'about'){ buildAbout(sec); return sec; }

    const p = find(id);
    sec.dataset.world = p.world;
    sec.dataset.mode  = state.mode;
    const kindMap = { producto:'ui.kindProducto', ingenieria:'ui.kindIngenieria', experiencia:'ui.kindExperiencia' };
    const kind   = T(kindMap[p.kind] || 'ui.kindProducto');
    const status = p.status === 'live' ? T('ui.live') : T('ui.shipped');
    const isTour = p.demo === 'tour';
    const runLabel = isTour ? T('ui.tour') : (state.lang === 'en' ? 'Try it here' : 'Pruébalo aquí');
    const note = isTour ? T('ui.tourNote') : T('ui.demoNote');

    sec.innerHTML = `
      <div class="world__scroll"><div class="world__inner">
        <header class="world__head">
          <p class="world__index">${p.index} — ${kind}</p>
          <h1 class="world__title">${esc(p.name)}</h1>
          <p class="world__tag">${esc(LL(p.tag))}</p>
          <div class="world__reads">
            <span class="read"><span class="read__dot read__dot--${p.status==='live'?'live':'ship'}"></span>${status}</span>
            ${p.metrics.map(m => `<span class="read"><b>${esc(m.val)}</b> ${esc(LL(m.label))}</span>`).join('')}
            ${p.url ? `<a class="read read--link" href="${p.url}" target="_blank" rel="noopener">${T('ui.openApp')} ↗</a>` : ''}
          </div>
        </header>

        <div class="world__body">
          <div class="only-run">
            <div class="world__lede">${LL(p.lede).map(x => `<p>${mdBold(x)}</p>`).join('')}</div>
            <p class="world__section-label">${runLabel}</p>
            <div class="world__demo" data-demo></div>
            <p class="world__note">${note}</p>
            ${ctaHtml(p)}
          </div>

          <div class="only-build">
            <div class="world__lede"><p>${mdBold(LL(p.build.summary))}</p></div>
            <p class="world__section-label">${T('ui.builtWith')}</p>
            <div class="build-grid">${p.build.cells.map(c => `<div class="build-cell"><h4>${esc(LL(c.h))}</h4><p>${esc(LL(c.p))}</p></div>`).join('')}</div>
            <div class="stack-tags">${p.build.stack.map(s => `<span class="stack-tag">${esc(s)}</span>`).join('')}</div>
            <div class="metric-row">${p.metrics.map(m => `<div class="metric"><div class="metric__val">${esc(m.val)}</div><div class="metric__label">${esc(LL(m.label))}</div></div>`).join('')}</div>
            ${p.url ? `<div class="world__links"><a class="world__link" href="${p.url}" target="_blank" rel="noopener">${T('ui.openApp')} ↗</a></div>` : ''}
          </div>
        </div>
      </div></div>`;

    // montar el demo vivo
    const slot = sec.querySelector('[data-demo]');
    mountDemo(slot, p);
    return sec;
  }

  function ctaHtml(p){
    if (!p.whatsapp) return '';
    const msg = state.lang === 'en'
      ? `Hi José, I saw ${p.name} in your portfolio and I'd like to know more.`
      : `Hola José, vi ${p.name} en tu portafolio y quiero saber más.`;
    const line1 = state.lang === 'en' ? 'Message me on WhatsApp' : 'Escríbeme por WhatsApp';
    const line2 = state.lang === 'en' ? 'Straight to me — I answer.' : 'Te respondo yo, directo.';
    return `<a class="world__cta" href="https://wa.me/${WA}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">
      ${WA_SVG}<span>${line1}<small>${line2}</small></span></a>`;
  }

  function mountDemo(slot, p){
    const lang = effLang(p);
    try{
      if (p.demo === 'tour') Demos.tour(slot, lang, p);
      else if (p.demo === 'launch') Demos.launch(slot, lang, p);
      else if (Demos[p.demo]) Demos[p.demo](slot, lang);
    }catch(err){ slot.innerHTML = `<p class="world__note">demo: ${esc(err.message)}</p>`; }
  }

  function buildAbout(sec){
    sec.dataset.world = 'about';
    sec.dataset.mode = state.mode;
    sec.innerHTML = `
      <div class="world__scroll"><div class="world__inner">
        <header class="world__head">
          <p class="world__index">00 — ${state.lang==='en'?'Author':'Autor'}</p>
          <h1 class="world__title">${esc(LL(ABOUT.name))}</h1>
          <p class="world__tag">${esc(LL(ABOUT.role))}</p>
        </header>
        <div class="world__body">
          <div class="world__lede">
            <p style="font-size:clamp(1.3rem,3vw,1.9rem);line-height:1.3;color:var(--ink);font-weight:600">${esc(LL(ABOUT.claim))}</p>
            ${LL(ABOUT.body).map(x=>`<p>${mdBold(x)}</p>`).join('')}
          </div>
          <p class="world__section-label">${state.lang==='en'?'At a glance':'De un vistazo'}</p>
          <div class="build-grid">${ABOUT.facts.map(f=>`<div class="build-cell"><h4>${esc(LL(f.k))}</h4><p>${esc(LL(f.v))}</p></div>`).join('')}</div>
          <p class="world__section-label">${state.lang==='en'?'Find me':'Encuéntrame'}</p>
          <div class="world__links">${ABOUT.links.map(l=>`<a class="world__link" href="${l.url}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('')}</div>
        </div>
      </div></div>`;
  }

  const effLang = p => state.userLang ? state.lang : ((p && p.defaultLang) || 'es');

  /* ── navegación con barrido ── */
  function select(id, opts = {}){
    if (id === state.current && !opts.force) return;
    const p = id === 'about' ? null : find(id);
    if (!opts.force && !p && id !== 'about') return;

    if (!state.userLang){                      // idioma default por mundo
      const dl = id === 'about' ? 'es' : (p.defaultLang || 'es');
      if (dl !== state.lang){ state.lang = dl; reflectLang(); renderSpine(); }
    }

    const incoming = buildWorld(id);
    const outgoing = stage.querySelector('.world');
    const desktop  = matchMedia('(min-width:861px)').matches && !Tornasol.reduce.matches;
    state.current = id;
    markSpine(id);

    if (!outgoing || !desktop){
      if (outgoing) outgoing.remove();
      stage.appendChild(incoming);
      if (outgoing && incoming.animate) incoming.animate([{opacity:0},{opacity:1}], {duration:220, easing:'ease'});
      window.scrollTo({ top:0 });
    } else {
      incoming.classList.add('is-incoming');
      stage.appendChild(incoming);
      Tornasol.sweep({ stage, incoming, outgoing, onDone: () => incoming.classList.remove('is-incoming') });
    }
  }

  function rerenderCurrent(){
    const outgoing = stage.querySelector('.world');
    const incoming = buildWorld(state.current);
    if (outgoing) stage.replaceChild(incoming, outgoing); else stage.appendChild(incoming);
  }

  /* ── lomo / índice ── */
  function renderSpine(){
    spineList.innerHTML = PROJECTS.map(p => {
      const status = p.status === 'live' ? T('ui.live') : T('ui.shipped');
      return `<li><a class="proj" href="#" data-id="${p.id}">
        <span class="proj__num">${p.index}</span>
        <span>
          <span class="proj__name">${esc(p.name)}</span>
          <span class="proj__read"><span class="proj__dot proj__dot--${p.status==='live'?'live':'ship'}"></span>${status} · ${esc(p.metrics[0].val)}</span>
        </span></a></li>`;
    }).join('');
    markSpine(state.current);
    const live = PROJECTS.filter(p => p.status === 'live').length;
    const cnt = document.getElementById('spine-count');
    cnt.textContent = state.lang === 'en'
      ? `${PROJECTS.length} projects · ${live} live`
      : `${PROJECTS.length} proyectos · ${live} en vivo`;
  }

  function markSpine(id){
    spineList.querySelectorAll('.proj').forEach(a => a.classList.toggle('is-current', a.dataset.id === id));
    document.querySelector('[data-nav-about]')?.classList.toggle('is-current', id === 'about');
  }

  /* ── toggles del chrome ── */
  function reflectLang(){
    document.documentElement.lang = state.lang;
    document.querySelectorAll('.lang-toggle__btn').forEach(b => {
      const on = b.dataset.lang === state.lang;
      b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on);
    });
    applyChromeI18n();
  }
  function reflectMode(){
    document.querySelectorAll('.mode-toggle__btn').forEach(b => {
      const on = b.dataset.mode === state.mode;
      b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on);
    });
    const w = stage.querySelector('.world'); if (w) w.dataset.mode = state.mode;
  }
  function applyChromeI18n(){
    document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = T(el.dataset.i18n));
    document.querySelector('.mode-toggle__btn[data-mode="funciona"]').textContent = T('mode.funciona');
    document.querySelector('.mode-toggle__btn[data-mode="construido"]').textContent = T('mode.construido');
  }

  /* ── wiring ── */
  function wire(){
    spineList.addEventListener('click', e => {
      const a = e.target.closest('.proj'); if (!a) return;
      e.preventDefault(); select(a.dataset.id);
    });
    document.querySelector('[data-nav-about]').addEventListener('click', e => { e.preventDefault(); select('about'); });
    document.querySelector('[data-nav-home]').addEventListener('click', e => { e.preventDefault(); select(PROJECTS[0].id); });

    document.querySelector('.mode-toggle').addEventListener('click', e => {
      const b = e.target.closest('.mode-toggle__btn'); if (!b) return;
      state.mode = b.dataset.mode; reflectMode();
    });
    document.querySelector('.lang-toggle').addEventListener('click', e => {
      const b = e.target.closest('.lang-toggle__btn'); if (!b) return;
      state.userLang = true;
      if (b.dataset.lang === state.lang) return;
      state.lang = b.dataset.lang;
      reflectLang(); renderSpine(); rerenderCurrent();
    });
  }

  /* ── init ── */
  function init(){
    Tornasol.wordmark();
    renderSpine();
    reflectLang();
    reflectMode();
    wire();
    select(PROJECTS[0].id, { force:true });   // aterriza en Contáfacil
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
