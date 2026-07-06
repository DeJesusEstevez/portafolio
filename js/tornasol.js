/* =========================================================================
   TORNASOL — la firma. Un solo menisco de lámina delgada barre la pantalla
   re-entintando el mundo en una pasada continua (~480ms). La iridiscencia
   vive SOLO en el borde en movimiento; en reposo los mundos son mates.
   Más: el wordmark atrapa un brillo tornasol que sigue al cursor.
   ========================================================================= */

const Tornasol = (() => {
  const cvs = document.getElementById('sweep');
  const ctx = cvs.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(pointer:fine)');

  function resize(){
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cvs.width  = Math.max(1, cvs.clientWidth  * dpr);
    cvs.height = Math.max(1, cvs.clientHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize);

  // Menisco iridiscente en la posición x (borde húmedo que barre)
  function drawBand(x){
    const w = cvs.clientWidth, h = cvs.clientHeight;
    ctx.clearRect(0, 0, w, h);
    const bw = Math.max(96, w * 0.11);
    const g = ctx.createLinearGradient(x - bw, 0, x + bw * 0.30, 0);
    g.addColorStop(0.00, 'rgba(55,201,214,0)');     // cian, arranca en nada
    g.addColorStop(0.34, 'rgba(55,201,214,0.09)');
    g.addColorStop(0.54, 'rgba(138,107,255,0.12)'); // magenta/violeta
    g.addColorStop(0.72, 'rgba(233,182,74,0.11)');  // oro
    g.addColorStop(0.90, 'rgba(255,255,255,0.15)');
    g.addColorStop(1.00, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - bw, 0, bw * 1.35, h);
    // filo húmedo: una línea de luz muy fina en la cabeza del menisco
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.fillRect(x - 1, 0, 1.5, h);
  }

  // Transición de escritorio: recorta el mundo entrante de izq→der bajo el menisco
  function sweep({ stage, incoming, outgoing, onDone }){
    resize();
    incoming.style.clipPath = 'inset(0 100% 0 0)';
    incoming.style.willChange = 'clip-path';
    const w = cvs.clientWidth;
    const dur = 480;
    let t0 = null;

    function step(ts){
      if (t0 == null) t0 = ts;
      const p = Math.min(1, (ts - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);      // easeOutCubic ≈ cubic-bezier(.2,.8,.2,1)
      incoming.style.clipPath = `inset(0 ${(1 - e) * 100}% 0 0)`;
      drawBand(e * w);
      if (p < 1) requestAnimationFrame(step);
      else finish();
    }
    function finish(){
      ctx.clearRect(0, 0, cvs.clientWidth, cvs.clientHeight);
      incoming.style.clipPath = '';
      incoming.style.willChange = '';
      if (outgoing && outgoing.parentNode) outgoing.remove();
      onDone && onDone();
    }
    requestAnimationFrame(step);
  }

  // Brillo tornasol del wordmark siguiendo el cursor (parallax de lámina delgada)
  function wordmark(){
    const wm = document.getElementById('wordmark');
    if (!wm) return;
    const SOLID = '#EDE7DC';
    wm.style.webkitBackgroundClip = 'text';
    wm.style.backgroundClip = 'text';
    wm.style.color = 'transparent';
    wm.style.webkitTextFillColor = 'transparent';
    wm.style.backgroundRepeat = 'no-repeat';
    wm.style.backgroundImage = SOLID;   // reposo: grafito claro, mate

    if (reduce.matches || !fine.matches) { wm.style.backgroundImage = SOLID; wm.style.color = SOLID; wm.style.webkitTextFillColor = ''; return; }

    let raf = 0;
    function move(e){
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = wm.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const dist = Math.hypot(dx, dy);
        if (dist > 260) { wm.style.backgroundImage = SOLID; return; }   // lejos: mate
        const x = ((e.clientX - r.left) / r.width) * 100;
        const y = ((e.clientY - r.top) / r.height) * 100;
        wm.style.backgroundImage =
          `radial-gradient(150px 70px at ${x}% ${y}%,` +
          `#37c9d6 0%, #8a6bff 26%, #e9b64a 48%, ${SOLID} 74%)`;
      });
    }
    window.addEventListener('pointermove', move, { passive:true });
  }

  return { sweep, wordmark, resize, reduce, fine };
})();
