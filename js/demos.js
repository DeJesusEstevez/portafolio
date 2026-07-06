/* =========================================================================
   DEMOS — todo client-side, nada sale del navegador. Cada función monta una
   herramienta REAL dentro del mundo. La prueba viva es el punto; el tornasol
   es el marco.
   ========================================================================= */

const Demos = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const rd  = new Intl.NumberFormat('es-DO',{style:'currency',currency:'DOP',maximumFractionDigits:2});

  /* ── 01 · Contáfacil — validador 606/607/608 ─────────────────────────── */
  const SAMPLE_606 = [
    '130000000|202604|3',
    '131234567|1|1|B0100000001||20260415||0.00|1500.00|1500.00|270.00|0.00|0.00|0.00|0.00|270.00||0.00|0.00|0.00|0.00|0.00|1',
    '00112345|2|15|B01||20261332||0.00|500.00|500.00|90.00|0.00|0.00|0.00|0.00|90.00||0.00|0.00|0.00|0.00|0.00|9',
    '131234567|1|1|B0400000005||20260420||0.00|200.00|200.00|36.00|0.00|0.00|0.00|0.00|36.00||0.00|0.00|0.00|0.00|0.00|1'
  ].join('\n');

  const NCF_IDX = {'606':3,'607':2,'608':0}, FECHA_IDX = {'606':5,'607':5,'608':1}, COLS={'606':23,'607':23,'608':3};
  const fechaOK = v => {
    if(!/^\d{8}$/.test(v)) return false;
    const y=+v.slice(0,4),m=+v.slice(4,6),d=+v.slice(6,8);
    if(m<1||m>12||d<1||d>31) return false;
    const bis=(y%4===0&&(y%100!==0||y%400===0));
    const dim=[31,bis?29:28,31,30,31,30,31,31,30,31,30,31];
    return d<=dim[m-1];
  };
  const ncfOK = s => /^[A-Za-z0-9]{11}$/.test(s)||/^[A-Za-z0-9]{13}$/.test(s)||/^[A-Za-z0-9]{19}$/.test(s);

  function validar(texto, fmt, delim){
    const lines = texto.replace(/\r/g,'').split('\n').filter(l=>l.trim()!=='');
    if(!lines.length) return {rows:[], head:null};
    const D = delim==='\\t' ? '\t' : delim;
    const head = lines[0].split(D);
    const rows = [];
    // encabezado
    const hIssues=[];
    if(head.length!==3) hIssues.push({lvl:'err',id:'HE-01',msg:`El encabezado tiene ${head.length} campo(s); deben ser 3: RNC, Período AAAAMM, Cantidad.`});
    else{
      if(!/^\d{9}$|^\d{11}$/.test(head[0].trim())) hIssues.push({lvl:'err',id:'HE-02',msg:`RNC/Cédula del encabezado "${head[0]}" inválido (9 u 11 dígitos).`});
      const per=head[1].trim();
      if(!(/^\d{6}$/.test(per) && +per.slice(4,6)>=1 && +per.slice(4,6)<=12)) hIssues.push({lvl:'err',id:'HE-03',msg:`Período "${per}" inválido. Debe ser AAAAMM con mes 01–12.`});
    }
    rows.push({n:'H', raw:lines[0], issues:hIssues});
    // filas
    for(let i=1;i<lines.length;i++){
      const f = lines[i].split(D);
      const iss=[];
      if(f.length!==COLS[fmt]) iss.push({lvl:'warn',id:'HE-05',msg:`Tiene ${f.length} columnas; el ${fmt} usa ${COLS[fmt]}.`});
      if(fmt!=='608'){
        const tipoId=(f[1]||'').trim(), id=(f[0]||'').trim();
        const perm = fmt==='607'?['1','2','3']:['1','2'];
        if(tipoId && !perm.includes(tipoId)) iss.push({lvl:'err',id:'HE-06',msg:`Tipo de identificación "${tipoId}" no permitido en ${fmt} (válidos: ${perm.join(', ')}).`});
        if(tipoId==='1' && !/^\d{9}$/.test(id)) iss.push({lvl:'err',id:'HE-07',msg:`RNC "${id}" inválido: deben ser 9 dígitos, sin guiones.`});
        else if(tipoId==='2' && !/^\d{11}$/.test(id)) iss.push({lvl:'err',id:'HE-07',msg:`Cédula "${id}" inválida: deben ser 11 dígitos.`});
      }
      const ncf=(f[NCF_IDX[fmt]]||'').trim();
      if(!ncfOK(ncf)) iss.push({lvl:'err',id:'HE-08',msg:`NCF "${ncf}" con longitud inválida (${ncf.length}). Debe ser 11, 13 o 19.`});
      const fecha=(f[FECHA_IDX[fmt]]||'').trim();
      if(!fechaOK(fecha)) iss.push({lvl:'err',id:'HE-09',msg:`Fecha "${fecha}" inválida o imposible. Formato AAAAMMDD.`});
      if(fmt==='606' && /^B(03|04|33|34)/i.test(ncf) && !((f[4]||'').trim()))
        iss.push({lvl:'warn',id:'W-03',msg:'Parece Nota de Crédito/Débito pero falta el NCF modificado (col 5).'});
      rows.push({n:i, raw:lines[i], issues:iss});
    }
    return {rows};
  }

  function contafacil(root, lang){
    const t=(es,en)=>lang==='en'?en:es;
    root.innerHTML = `
      <form class="cf" novalidate>
        <div class="cf__bar">
          <label class="cf__sel">${t('Formato','Format')}
            <select name="fmt"><option value="606">606</option><option value="607">607</option><option value="608">608</option></select>
          </label>
          <label class="cf__sel">${t('Delimitador','Delimiter')}
            <select name="delim"><option value="|">|</option><option value=";">;</option><option value=",">,</option><option value="\\t">Tab</option></select>
          </label>
          <button type="button" class="cf__ghost" data-sample>${t('Cargar ejemplo','Load sample')}</button>
        </div>
        <textarea name="in" class="cf__area" spellcheck="false" placeholder="${t('Pega aquí tu 606, 607 o 608…','Paste your 606, 607 or 608 here…')}"></textarea>
        <div class="cf__actions">
          <button type="submit" class="cf__go">${t('Validar','Validate')}</button>
          <button type="reset" class="cf__ghost">${t('Limpiar','Clear')}</button>
        </div>
      </form>
      <div class="cf__report" aria-live="polite"></div>`;
    const form=root.querySelector('.cf'), rep=root.querySelector('.cf__report');
    root.querySelector('[data-sample]').onclick=()=>{ form.in.value=SAMPLE_606; form.fmt.value='606'; };
    form.onreset=()=>{ rep.innerHTML=''; };
    form.onsubmit=e=>{
      e.preventDefault();
      const txt=form.in.value.trim();
      if(!txt){ form.in.focus(); return; }
      const {rows}=validar(txt, form.fmt.value, form.delim.value);
      const errs=rows.reduce((a,r)=>a+r.issues.filter(i=>i.lvl==='err').length,0);
      const warns=rows.reduce((a,r)=>a+r.issues.filter(i=>i.lvl==='warn').length,0);
      const okRows=rows.filter(r=>r.n!=='H'&&!r.issues.some(i=>i.lvl==='err')).length;
      rep.innerHTML=`
        <div class="cf__verdict ${errs?'is-err':warns?'is-warn':'is-ok'}">
          ${errs? t(`${errs} error(es) que la DGII rechazaría`, `${errs} error(s) the DGII would reject`)
                : warns? t(`Sin errores · ${warns} advertencia(s) para revisar`, `No errors · ${warns} warning(s) to review`)
                : t('Todo en orden — listo para subir','All clear — ready to upload')}
        </div>
        ${rows.map(r=>{
          const bad=r.issues.some(i=>i.lvl==='err');
          const warn=!bad&&r.issues.some(i=>i.lvl==='warn');
          const stamp = r.n==='H' ? (bad?'ENCABEZADO ✕':'ENCABEZADO ✓')
                        : bad?'ERROR':warn?'REVISAR':'VÁLIDO';
          return `<div class="cf__row ${bad?'is-err':warn?'is-warn':'is-ok'}">
            <span class="cf__ln">${r.n==='H'?'—':String(r.n).padStart(2,'0')}</span>
            <div class="cf__rowbody">
              <code class="cf__raw">${esc(r.raw.slice(0,120))}${r.raw.length>120?'…':''}</code>
              ${r.issues.map(i=>`<p class="cf__iss cf__iss--${i.lvl}"><b>${i.id}</b> ${esc(i.msg)}</p>`).join('')}
            </div>
            <span class="cf__stamp">${stamp}</span>
          </div>`;
        }).join('')}`;
      rep.querySelectorAll('.cf__stamp').forEach((s,idx)=>{ s.style.animationDelay=(idx*45)+'ms'; });
    };
  }

  /* ── 02 · FiaoYa — libreta de fiados ─────────────────────────────────── */
  const FKEY='tornasol.fiaoya';
  const fLoad=()=>{ try{return JSON.parse(localStorage.getItem(FKEY))||[]}catch(_){return[]} };
  const fSave=d=>localStorage.setItem(FKEY,JSON.stringify(d));

  function fiaoya(root, lang){
    const t=(es,en)=>lang==='en'?en:es;
    let data=fLoad(), sel=data[0]?data[0].id:null;
    root.innerHTML=`<div class="fy">
      <div class="fy__left">
        <form class="fy__add">
          <input name="name" class="fy__inp" placeholder="${t('Nombre del cliente','Customer name')}" autocomplete="off" />
          <button class="fy__btn">${t('Agregar','Add')}</button>
        </form>
        <ul class="fy__clients"></ul>
        <p class="fy__grand"></p>
      </div>
      <div class="fy__right"></div>
    </div>`;
    const list=root.querySelector('.fy__clients'), right=root.querySelector('.fy__right'), grand=root.querySelector('.fy__grand'), addF=root.querySelector('.fy__add');
    const saldo=c=>c.items.reduce((a,m)=>a+(m.t==='fiao'?m.amount:-m.amount),0);
    function renderList(){
      list.innerHTML=data.length?data.map(c=>`<li class="fy__cli ${c.id===sel?'is-sel':''}" data-id="${c.id}">
        <span class="fy__cliname">${esc(c.name)}</span>
        <span class="fy__clibal">${rd.format(saldo(c))}</span></li>`).join('')
        : `<li class="fy__empty">${t('Sin clientes todavía. Agrega el primero.','No customers yet. Add the first one.')}</li>`;
      const total=data.reduce((a,c)=>a+saldo(c),0);
      grand.innerHTML= data.length? `${t('Total por cobrar','Total owed')} <b>${rd.format(total)}</b>`:'';
    }
    function renderRight(){
      const c=data.find(x=>x.id===sel);
      if(!c){ right.innerHTML=`<p class="fy__hint">${t('Elige un cliente o agrega uno para anotarle un fiao.','Pick a customer or add one to note a credit.')}</p>`; return; }
      right.innerHTML=`
        <header class="fy__head"><h3>${esc(c.name)}</h3><span class="fy__bal">${rd.format(saldo(c))}</span></header>
        <div class="fy__moves">${
          c.items.length? c.items.slice().reverse().map(m=>`<div class="fy__mv fy__mv--${m.t}">
            <span>${esc(m.desc||(m.t==='fiao'?t('Fiao','Credit'):t('Abono','Payment')))}</span>
            <b>${m.t==='fiao'?'+':'−'}${rd.format(m.amount)}</b></div>`).join('')
          : `<p class="fy__hint">${t('Todavía no debe nada.','Nothing owed yet.')}</p>` }
        </div>
        <form class="fy__op">
          <input name="desc" class="fy__inp" placeholder="${t('¿Qué se llevó?','What did they take?')}" autocomplete="off" />
          <input name="amt" class="fy__inp fy__inp--amt" inputmode="decimal" placeholder="RD$" />
          <div class="fy__opbtns">
            <button class="fy__btn" data-op="fiao">${t('Fiar','Credit')}</button>
            <button class="fy__btn fy__btn--pay" data-op="abono">${t('Abonar','Pay')}</button>
          </div>
        </form>`;
      const op=right.querySelector('.fy__op');
      op.querySelectorAll('[data-op]').forEach(b=>b.onclick=ev=>{
        ev.preventDefault();
        const amt=parseFloat(op.amt.value);
        if(!(amt>0)){ op.amt.focus(); return; }
        c.items.push({t:b.dataset.op, desc:op.desc.value.trim(), amount:amt, ts:Date.now()});
        fSave(data); renderList(); renderRight();
      });
    }
    addF.onsubmit=e=>{ e.preventDefault(); const n=addF.name.value.trim(); if(!n)return;
      const id='c'+Date.now(); data.push({id,name:n,items:[]}); sel=id; addF.reset(); fSave(data); renderList(); renderRight(); };
    list.onclick=e=>{ const li=e.target.closest('.fy__cli'); if(!li)return; sel=li.dataset.id; renderList(); renderRight(); };
    renderList(); renderRight();
  }

  /* ── 03 · ¿Cuánto Me Toca? — prestaciones (Ley 16-92) ────────────────── */
  const DIV=23.83;
  const difFechas=(a,b)=>{ let y=b.getFullYear()-a.getFullYear(),m=b.getMonth()-a.getMonth(),d=b.getDate()-a.getDate();
    if(d<0){ m--; d+=new Date(b.getFullYear(),b.getMonth(),0).getDate(); } if(m<0){ y--; m+=12; } return {años:y,meses:m,dias:d}; };
  const calcPreaviso=(años,mp)=> años>=1?28: mp>=6?14: mp>=3?7:0;
  function calcCesantia(años,mr,mp){ if(años<1) return mp>=6?13:mp>=3?6:0; let d=0; for(let i=1;i<=años;i++) d+= i<=5?21:23; if(mr>6)d+=13; else if(mr>3)d+=6; return d; }
  const calcVac=(años,mt,pend)=> (años<1?14*(mt/12): años<=5?14:18)+(pend||0);
  const MOT={a:{p:1,c:1,l:{es:'Desahucio del empleador',en:'Employer dismissal'}},b:{p:1,c:1,l:{es:'Despido injustificado',en:'Unjust firing'}},c:{p:1,c:1,l:{es:'Dimisión justificada',en:'Resignation for cause'}},d:{p:0,c:0,l:{es:'Renuncia',en:'Resignation'}},e:{p:0,c:0,l:{es:'Despido justificado',en:'Just-cause firing'}}};

  function prestaciones(root, lang){
    const t=(es,en)=>lang==='en'?en:es;
    root.innerHTML=`<form class="pr">
      <div class="pr__grid">
        <label class="pr__f">${t('Salario mensual (RD$)','Monthly salary (RD$)')}<input name="sal" inputmode="decimal" placeholder="35000" /></label>
        <label class="pr__f">${t('Fecha de ingreso','Start date')}<input name="in" type="date" /></label>
        <label class="pr__f">${t('Fecha de salida','End date')}<input name="out" type="date" /></label>
        <label class="pr__f">${t('Motivo de salida','Exit reason')}
          <select name="mot">
            <option value="a">${t('Desahucio del empleador','Employer dismissal')}</option>
            <option value="b">${t('Despido injustificado','Unjust firing')}</option>
            <option value="c">${t('Dimisión justificada','Resignation for cause')}</option>
            <option value="d">${t('Renuncia','Resignation')}</option>
            <option value="e">${t('Despido justificado','Just-cause firing')}</option>
          </select></label>
        <label class="pr__f">${t('Vacaciones pendientes (días)','Pending vacation (days)')}<input name="vac" inputmode="numeric" placeholder="0" /></label>
        <label class="pr__f">${t('¿Regalía ya pagada este año?','Christmas bonus already paid?')}
          <select name="reg"><option value="no">${t('No','No')}</option><option value="si">${t('Sí','Yes')}</option></select></label>
      </div>
      <button class="pr__go">${t('Calcular mi liquidación','Calculate')}</button>
    </form>
    <div class="pr__out" aria-live="polite"></div>`;
    const form=root.querySelector('.pr'), out=root.querySelector('.pr__out');
    form.onsubmit=e=>{
      e.preventDefault();
      const sal=parseFloat(form.sal.value); if(!(sal>0)){ form.sal.focus(); return; }
      if(!form.in.value||!form.out.value){ (form.in.value?form.out:form.in).focus(); return; }
      const A=form.in.value.split('-').map(Number), B=form.out.value.split('-').map(Number);
      const ing=new Date(A[0],A[1]-1,A[2]), sal2=new Date(B[0],B[1]-1,B[2]);
      if(sal2<=ing){ out.innerHTML=`<p class="pr__err">${t('La fecha de salida debe ser posterior a la de ingreso.','End date must be after start date.')}</p>`; return; }
      const {años,meses,dias}=difFechas(ing,sal2);
      const mp=meses+dias/30, mr=meses+dias/30, diario=sal/DIV, r=MOT[form.mot.value], items=[];
      if(r.p) items.push({n:t('Preaviso','Notice'), d:calcPreaviso(años,mp)});
      if(r.c) items.push({n:t('Auxilio de cesantía','Severance pay'), d:calcCesantia(años,mr,mp)});
      items.push({n:t('Vacaciones','Vacation'), d:calcVac(años,años*12+meses+dias/30, parseInt(form.vac.value)||0)});
      items.forEach(it=>it.monto=it.d*diario);
      // regalía
      let reg=0;
      if(form.reg.value!=='si'){ const ini=ing.getFullYear()<sal2.getFullYear()?new Date(sal2.getFullYear(),0,1):ing;
        let mm=(sal2.getFullYear()-ini.getFullYear())*12+(sal2.getMonth()-ini.getMonth())+(sal2.getDate()-ini.getDate())/30; mm=Math.min(12,Math.max(0,mm));
        reg=(sal/12)*mm; }
      const total=items.reduce((a,it)=>a+it.monto,0)+reg;
      out.innerHTML=`<div class="pr__receipt">
        <div class="pr__rhead"><span>${t('RECIBO DE PRESTACIONES','SEVERANCE RECEIPT')}</span><span>${r.l[lang==='en'?'en':'es']}</span></div>
        <dl class="pr__meta">
          <div><dt>${t('Antigüedad','Tenure')}</dt><dd>${años}a ${meses}m ${dias}d</dd></div>
          <div><dt>${t('Salario diario','Daily wage')}</dt><dd>${rd.format(diario)}</dd></div>
        </dl>
        <div class="pr__lines">
          ${items.map(it=>`<div class="pr__line"><span>${it.n}</span><span class="pr__days">${(+it.d.toFixed(2))} ${t('días','days')}</span><b>${rd.format(it.monto)}</b></div>`).join('')}
          ${reg>0?`<div class="pr__line"><span>${t('Regalía pascual (prop.)','Christmas bonus (prorated)')}</span><span class="pr__days">—</span><b>${rd.format(reg)}</b></div>`:''}
        </div>
        <div class="pr__total"><span>${t('TOTAL','TOTAL')}</span><b>${rd.format(total)}</b></div>
        <p class="pr__disc">${t('Cálculo orientativo según el Código de Trabajo (Ley 16-92). No sustituye asesoría legal.','Guideline estimate per the Labor Code (Law 16-92). Not legal advice.')}</p>
      </div>`;
    };
  }

  /* ── 04 · Aprueba RD — quiz de muestra ───────────────────────────────── */
  const QUIZ=[
    {q:{es:'¿Qué debes hacer ante una luz roja del semáforo?',en:'What must you do at a red traffic light?'},
     o:{es:['Detenerte por completo','Reducir y seguir','Tocar bocina y avanzar'],en:['Come to a full stop','Slow down and continue','Honk and proceed']},a:0},
    {q:{es:'El uso del cinturón de seguridad es…',en:'Seatbelt use is…'},
     o:{es:['Obligatorio para conductor y pasajeros','Solo para el conductor','Opcional en ciudad'],en:['Mandatory for driver and passengers','Driver only','Optional in the city']},a:0},
    {q:{es:'Ante una señal de PARE (STOP) debes…',en:'At a STOP sign you must…'},
     o:{es:['Detenerte totalmente y ceder el paso','Bajar la velocidad','Continuar si no ves a nadie'],en:['Fully stop and yield','Just slow down','Continue if no one is seen']},a:0},
    {q:{es:'En un cruce peatonal con peatones cruzando…',en:'At a crosswalk with pedestrians crossing…'},
     o:{es:['Cedes el paso al peatón','Tienes prioridad','Avanzas con cuidado sin detenerte'],en:['You yield to the pedestrian','You have priority','You proceed carefully without stopping']},a:0},
    {q:{es:'El casco en motocicleta es…',en:'A motorcycle helmet is…'},
     o:{es:['Obligatorio para conductor y acompañante','Solo para el conductor','Recomendado, no obligatorio'],en:['Mandatory for rider and passenger','Rider only','Recommended, not mandatory']},a:0},
  ];
  function aprueba(root, lang){
    const t=(es,en)=>lang==='en'?en:es; const L=o=>lang==='en'?o.en:o.es;
    root.innerHTML=`<form class="qz">${QUIZ.map((it,i)=>`
      <fieldset class="qz__q"><legend><span class="qz__n">${i+1}</span>${esc(L(it.q))}</legend>
        ${L(it.o).map((op,j)=>`<label class="qz__opt"><input type="radio" name="q${i}" value="${j}"><span>${esc(op)}</span></label>`).join('')}
      </fieldset>`).join('')}
      <button class="qz__go">${t('Ver mi puntaje','See my score')}</button>
      <div class="qz__result" aria-live="polite"></div>
    </form>`;
    const form=root.querySelector('.qz'), res=root.querySelector('.qz__result');
    form.onsubmit=e=>{
      e.preventDefault(); let score=0;
      QUIZ.forEach((it,i)=>{
        const fs=form.querySelectorAll(`[name="q${i}"]`); const chosen=[...fs].find(r=>r.checked);
        const legend=form.querySelectorAll('.qz__q')[i];
        legend.classList.remove('is-ok','is-bad');
        if(chosen){ const ok=+chosen.value===it.a; if(ok)score++; legend.classList.add(ok?'is-ok':'is-bad');
          [...fs].forEach(r=>{ const lab=r.closest('.qz__opt'); lab.classList.toggle('is-correct',+r.value===it.a); lab.classList.toggle('is-wrong',r.checked&&+r.value!==it.a); }); }
      });
      res.innerHTML=`<div class="qz__score ${score>=4?'is-pass':''}">${t('Puntaje','Score')}: <b>${score}/${QUIZ.length}</b> — ${score>=4?t('¡Vas bien!','Looking good!'):t('Repasa las falladas.','Review the misses.')}</div>`;
    };
  }

  /* ── 05 · CumpleFactura — vista previa e-CF ──────────────────────────── */
  function drawPseudoQR(cv, seed){
    const ctx=cv.getContext('2d'), N=21, cell=cv.width/N; ctx.clearRect(0,0,cv.width,cv.height);
    let h=0; for(let i=0;i<seed.length;i++) h=(h*31+seed.charCodeAt(i))>>>0;
    ctx.fillStyle='#1B2733';
    const rnd=()=>{ h=(h*1103515245+12345)>>>0; return (h>>>16)/65536; };
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){ if(rnd()>0.52) ctx.fillRect(x*cell,y*cell,cell+0.5,cell+0.5); }
    // marcas de posición
    [[0,0],[N-7,0],[0,N-7]].forEach(([ox,oy])=>{ ctx.clearRect(ox*cell,oy*cell,7*cell,7*cell); ctx.fillRect(ox*cell,oy*cell,7*cell,7*cell);
      ctx.clearRect((ox+1)*cell,(oy+1)*cell,5*cell,5*cell); ctx.fillStyle='#1B2733'; ctx.fillRect((ox+2)*cell,(oy+2)*cell,3*cell,3*cell); });
  }
  function cumplefactura(root, lang){
    const t=(es,en)=>lang==='en'?en:es;
    root.innerHTML=`<form class="cffe">
      <div class="cffe__grid">
        <label class="pr__f">${t('RNC emisor','Issuer RNC')}<input name="emisor" placeholder="130000000" autocomplete="off"/></label>
        <label class="pr__f">${t('RNC comprador','Buyer RNC')}<input name="comprador" placeholder="101010101" autocomplete="off"/></label>
        <label class="pr__f pr__f--wide">${t('Descripción','Description')}<input name="desc" placeholder="${t('Servicios de consultoría','Consulting services')}" autocomplete="off"/></label>
        <label class="pr__f">${t('Monto gravado (RD$)','Taxable amount (RD$)')}<input name="monto" inputmode="decimal" placeholder="10000"/></label>
      </div>
      <button class="pr__go">${t('Generar vista previa e-CF','Generate e-CF preview')}</button>
    </form>
    <div class="cffe__out" aria-live="polite"></div>`;
    const form=root.querySelector('.cffe'), out=root.querySelector('.cffe__out');
    form.onsubmit=e=>{
      e.preventDefault();
      const m=parseFloat(form.monto.value)||0, itbis=m*0.18, tot=m+itbis;
      const emisor=(form.emisor.value||'000000000').replace(/\D/g,'').padStart(9,'0').slice(0,9);
      let h=0; const seed=emisor+form.comprador.value+form.desc.value+m;
      for(let i=0;i<seed.length;i++) h=(h*33+seed.charCodeAt(i))>>>0;
      const encf='E31'+String(h%1000000000+1e9).slice(1,11);
      out.innerHTML=`<div class="ecf">
        <div class="ecf__top"><div><p class="ecf__label">${t('COMPROBANTE FISCAL ELECTRÓNICO','ELECTRONIC TAX VOUCHER')}</p><p class="ecf__type">e-CF · 31 · ${t('Crédito Fiscal','Tax Credit')}</p></div>
          <canvas class="ecf__qr" width="120" height="120" aria-label="código de muestra"></canvas></div>
        <div class="ecf__rows">
          <div class="ecf__r"><span>e-NCF</span><b>${encf}</b></div>
          <div class="ecf__r"><span>${t('RNC Emisor','Issuer RNC')}</span><b>${emisor}</b></div>
          <div class="ecf__r"><span>${t('RNC Comprador','Buyer RNC')}</span><b>${esc(form.comprador.value||'—')}</b></div>
          <div class="ecf__r"><span>${t('Concepto','Item')}</span><b>${esc(form.desc.value||'—')}</b></div>
        </div>
        <div class="ecf__tot">
          <div class="ecf__r"><span>${t('Gravado','Taxable')}</span><b>${rd.format(m)}</b></div>
          <div class="ecf__r"><span>ITBIS 18%</span><b>${rd.format(itbis)}</b></div>
          <div class="ecf__r ecf__r--grand"><span>Total</span><b>${rd.format(tot)}</b></div>
        </div>
        <p class="ecf__disc">${t('Vista previa de muestra. El código es ilustrativo, no válido ante la DGII.','Sample preview. The code is illustrative, not DGII-valid.')}</p>
      </div>`;
      drawPseudoQR(out.querySelector('.ecf__qr'), seed||'x');
    };
  }

  /* ── 09 · hilo — terminal embebida ───────────────────────────────────── */
  function hiloCanned(lang){
    const es = lang!=='en';
    return {
      'hilo retomar': es
        ? ['↳ Proyecto: tornasol · rama main',
           '  Última sesión: construiste 6 demos vivos + el barrido tornasol.',
           '  Seguías en: pulir los mundos de ingeniería y desplegar en Netlify.',
           '  Sin cambios sin commit.']
        : ['↳ Project: tornasol · branch main',
           '  Last session: you built 6 live demos + the tornasol sweep.',
           '  You were on: polishing the engineering worlds and shipping to Netlify.',
           '  No uncommitted changes.'],
      'hilo proyectos': es
        ? ['↳ Proyectos por actividad de git:',
           '  tornasol · banca-simon · delca · uao-facturacion · hilo · chess',
           '  (6 con trabajo esta semana)']
        : ['↳ Projects by recent git activity:',
           '  tornasol · banca-simon · delca · uao-facturacion · hilo · chess',
           '  (6 touched this week)'],
      'hilo doctor': es
        ? ['↳ node v20 ✓  git ✓  ANTHROPIC_API_KEY ✓',
           '  ingesters: git ✓  archivos ✓  estado ✓',
           '  todo en orden.']
        : ['↳ node v20 ✓  git ✓  ANTHROPIC_API_KEY ✓',
           '  ingesters: git ✓  files ✓  state ✓',
           '  all good.'],
    };
  }
  function hilo(root, lang){
    const t=(es,en)=>lang==='en'?en:es;
    const canned=hiloCanned(lang);
    const cmds=Object.keys(canned);
    root.innerHTML=`<div class="tm">
      <div class="tm__bar"><span class="tm__dot"></span><span class="tm__dot"></span><span class="tm__dot"></span><span class="tm__title">hilo — zsh</span></div>
      <div class="tm__screen" tabindex="0"></div>
      <div class="tm__chips">${cmds.map(c=>`<button class="tm__chip">${esc(c)}</button>`).join('')}</div>
    </div>`;
    const screen=root.querySelector('.tm__screen');
    const print=(lines,cls='')=>lines.forEach(l=>{ const d=document.createElement('div'); d.className='tm__ln '+cls; d.textContent=l; screen.appendChild(d); });
    function run(cmd){
      const p=document.createElement('div'); p.className='tm__ln tm__prompt'; p.innerHTML=`<span>hilo ▸</span> ${esc(cmd)}`; screen.appendChild(p);
      const res=canned[cmd]||[`hilo: ${t('comando de muestra no reconocido — prueba uno de los chips','sample command not recognized — try one of the chips')}`];
      let i=0; (function typeLine(){ if(i<res.length){ print([res[i]],'tm__out'); i++; screen.scrollTop=screen.scrollHeight; setTimeout(typeLine,120); } })();
      screen.scrollTop=screen.scrollHeight;
    }
    print([t('# terminal de muestra — hilo reconstruye en qué ibas','# sample terminal — hilo reconstructs where you left off'),''],'tm__hint');
    root.querySelectorAll('.tm__chip').forEach(b=>b.onclick=()=>run(b.textContent));
  }

  /* ── 10 · Chess Live — tablero reconstruido + barra de evaluación ────── */
  function chess(root, lang){
    const t=(es,en)=>lang==='en'?en:es;
    // posición ilustrativa (blancas con ventaja decisiva y mejor jugada Re8+ back-rank)
    const P={a8:'♜',b8:'♞',g8:'♚',f7:'♟',g7:'♟',h7:'♟',c5:'♗',e5:'♘',g1:'♔',e1:'♖',f2:'♙',g2:'♙',h2:'♙',d1:'♕'};
    const files='abcdefgh', cells=[];
    for(let r=8;r>=1;r--)for(let f=0;f<8;f++){ const sq=files[f]+r; const dark=(f+r)%2===0; cells.push(`<div class="cb__sq ${dark?'is-dark':'is-light'}" data-sq="${sq}">${P[sq]?`<span class="cb__p">${P[sq]}</span>`:''}</div>`); }
    root.innerHTML=`<div class="cbwrap">
      <div class="cb__evalbar" title="+9.9"><div class="cb__evalfill" style="height:6%"></div><span class="cb__evalnum">+9.9</span></div>
      <div class="cb">${cells.join('')}</div>
      <div class="cb__side">
        <p class="cb__read">Stockfish · <b>+9.9</b></p>
        <p class="cb__best">${t('Mejor jugada','Best move')}: <b>Re1–e8+</b></p>
        <button class="cb__btn" data-best>${t('Resaltar la jugada','Highlight the move')}</button>
        <p class="cb__note">${t('Posición reconstruida por visión; evaluación en vivo con Stockfish.','Position reconstructed by vision; live evaluation with Stockfish.')}</p>
      </div>
    </div>`;
    root.querySelector('[data-best]').onclick=()=>{ root.querySelectorAll('.cb__sq').forEach(s=>s.classList.remove('is-move')); ['e1','e8'].forEach(sq=>root.querySelector(`[data-sq="${sq}"]`)?.classList.add('is-move')); };
  }

  /* ── recorrido guiado (proyectos con datos sensibles) ────────────────── */
  const TOURS={
    delca:[{es:'Cargas el mapa de la red: cada feeder es un grafo geográfico sobre PostGIS.',en:'You load the network map: each feeder is a geographic graph over PostGIS.'},
           {es:'Panea y sigue una traza aguas abajo desde una subestación.',en:'Pan and follow a trace downstream from a substation.'},
           {es:'Corres una consulta espacial (¿qué hay dentro de este radio?) y ves el resultado resaltado.',en:'Run a spatial query (what’s within this radius?) and see it highlighted.'}],
    banca:[{es:'Abres una cuenta y ves su saldo inicial en cero.',en:'You open an account and see its starting balance at zero.'},
           {es:'Ejecutas una transferencia; el sistema valida fondos y registra ambos lados.',en:'You run a transfer; the system validates funds and records both sides.'},
           {es:'La suite de 512 pruebas confirma que ningún camino deja los saldos descuadrados.',en:'The 512-test suite confirms no path leaves balances unbalanced.'}],
    uao:[{es:'Entras con las credenciales demo de la pantalla de login.',en:'You sign in with the demo credentials on the login screen.'},
         {es:'Emites una factura con su NCF fiscal y registras el pago.',en:'You issue an invoice with its fiscal NCF and record the payment.'},
         {es:'Cierras la caja del día y revisas cuentas por cobrar en el dashboard.',en:'You close the day’s cash and review receivables on the dashboard.'}],
  };
  function tour(root, lang, project){
    const t=(es,en)=>lang==='en'?en:es; const steps=TOURS[project.id]||[];
    root.innerHTML=`<div class="tour">
      <p class="tour__note">✦ ${t('Recorrido guiado — datos de práctica, sin exponer información real.','Guided tour — practice data, no real information exposed.')}</p>
      <ol class="tour__steps">${steps.map((s,i)=>`<li class="tour__step"><span class="tour__num">${i+1}</span><p>${esc(lang==='en'?s.en:s.es)}</p></li>`).join('')}</ol>
    </div>`;
  }

  /* ── e-CF · lanzador de experiencia externa ──────────────────────────── */
  function launch(root, lang, project){
    const t=(es,en)=>lang==='en'?en:es;
    root.innerHTML=`<div class="launch">
      <a class="launch__frame" href="${project.url}" target="_blank" rel="noopener" aria-label="${t('Abrir la experiencia','Open the experience')}">
        <div class="launch__doc">
          <span class="launch__tag">e‑CF</span>
          <div class="launch__doch">Comprobante</div>
          <div class="launch__rows"><span></span><span></span><span class="short"></span></div>
          <div class="launch__seal">VÁLIDO</div>
        </div>
        <span class="launch__play" aria-hidden="true">▶</span>
      </a>
      <div class="launch__side">
        <a class="launch__cta" href="${project.url}" target="_blank" rel="noopener">${t('Abrir la experiencia completa','Open the full experience')} ↗</a>
        <p class="world__note">${t('Se abre en una pestaña nueva — es una página de scroll a pantalla completa.','Opens in a new tab — it’s a full-screen scroll page.')}</p>
      </div>
    </div>`;
  }

  return { contafacil, fiaoya, prestaciones, aprueba, cumplefactura, hilo, chess, tour, launch };
})();
