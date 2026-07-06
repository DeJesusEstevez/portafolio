/* =========================================================================
   DATA — todo el contenido vive aquí. Agregar un proyecto = soltar un objeto
   en PROJECTS con su piel (world), su demo y su copy ES/EN. El lomo, las
   lecturas de instrumento y el ruteo se arman solos. Ese es el contrato.
   ========================================================================= */

const I18N = {
  es:{
    'spine.eyebrow':'Índice',
    'spine.about':'Sobre José',
    'mode.funciona':'Cómo funciona',
    'mode.construido':'Cómo está construido',
    'ui.live':'EN VIVO', 'ui.shipped':'ENTREGADO',
    'ui.openApp':'Abrir la app', 'ui.repo':'Ver repositorio',
    'ui.tour':'Recorrido guiado', 'ui.builtWith':'Construido con',
    'ui.demoNote':'Corre aquí mismo — nada se envía a ningún servidor.',
    'ui.tourNote':'Proyecto con datos sensibles: aquí va un recorrido guiado, no datos reales.',
    'ui.kindProducto':'Producto', 'ui.kindIngenieria':'Ingeniería', 'ui.kindExperiencia':'Experiencia',
    'about.role':'Est. Ing. de Software · INTEC · Trim. 11',
  },
  en:{
    'spine.eyebrow':'Index',
    'spine.about':'About José',
    'mode.funciona':'How it works',
    'mode.construido':'How it’s built',
    'ui.live':'LIVE', 'ui.shipped':'SHIPPED',
    'ui.openApp':'Open the app', 'ui.repo':'View repository',
    'ui.tour':'Guided tour', 'ui.builtWith':'Built with',
    'ui.demoNote':'Runs right here — nothing is sent to any server.',
    'ui.tourNote':'Project with sensitive data: this is a guided tour, not real records.',
    'ui.kindProducto':'Product', 'ui.kindIngenieria':'Engineering', 'ui.kindExperiencia':'Experience',
    'about.role':'Software Engineering student · INTEC · Term 11',
  }
};

const WA = '18294418256';   // WhatsApp para CTAs

const PROJECTS = [
  /* 01 ───────────────────────────────────────────────────────────────── */
  {
    id:'contafacil', index:'01', world:'contafacil', kind:'producto',
    demo:'contafacil', status:'live', url:'https://validadordgii.netlify.app',
    defaultLang:'es', whatsapp:true,
    name:'Contáfacil',
    metrics:[
      {val:'18', label:{es:'reglas verificadas',en:'verified rules'}},
      {val:'606·607·608', label:{es:'formatos DGII',en:'DGII formats'}},
      {val:'$0', label:{es:'costo, sin backend',en:'cost, no backend'}},
    ],
    tag:{
      es:'Valida tus formatos 606, 607 y 608 antes de subirlos a la DGII. Fila por fila, en tu navegador.',
      en:'Validate your 606, 607 and 608 files before uploading to the DGII. Row by row, in your browser.'
    },
    lede:{
      es:['Un envío rechazado por un RNC de 8 dígitos o un NCF mal formado te cuesta una mañana. Contáfacil lee tu archivo y **marca cada fila con problema** con la regla oficial que la explica y cómo corregirla.',
          'Pega abajo un 606, 607 o 608 —o carga el ejemplo— y velo trabajar. El cuño golpea VÁLIDO o ERROR sobre cada línea, como una revisión de escritorio.'],
      en:['A submission rejected over an 8-digit RNC or a malformed NCF costs you a morning. Contáfacil reads your file and **flags every problem row** with the official rule behind it and how to fix it.',
          'Paste a 606, 607 or 608 below — or load the sample — and watch it work. The stamp hits VÁLIDO or ERROR on each line, like a desk review.']
    },
    build:{
      summary:{
        es:'Ruleset conservador (solo confianza alta = error) sobre un parser tolerante a delimitadores. 18 reglas contrastadas con los instructivos oficiales de la DGII.',
        en:'Conservative ruleset (only high-confidence = error) over a delimiter-tolerant parser. 18 rules checked against the official DGII instructions.'
      },
      cells:[
        {h:{es:'Motor',en:'Engine'}, p:{es:'Validación por-campo en JavaScript puro: longitud de RNC/cédula, formato de NCF (11/13/19), fechas imposibles, topes por formato.',en:'Pure-JavaScript per-field validation: RNC/ID length, NCF format (11/13/19), impossible dates, per-format caps.'}},
        {h:{es:'Decisión clave',en:'Key decision'}, p:{es:'En modo automático el 606 y el 607 comparten 23 columnas: no se distinguen. Antes marcaba errores falsos; se corrigió para validar solo lo seguro.',en:'In auto mode 606 and 607 share 23 columns and are indistinguishable. It used to raise false errors; fixed to validate only what’s certain.'}},
        {h:{es:'Prueba',en:'Testing'}, p:{es:'validarTexto() probado en Node con casos de error, advertencia y válidos. Cero falsos positivos en el 607 de ejemplo.',en:'validarTexto() tested in Node with error, warning and valid cases. Zero false positives on the sample 607.'}},
      ],
      stack:['Vanilla JS','PWA','Regex ruleset','localStorage','Netlify']
    }
  },

  /* 02 ───────────────────────────────────────────────────────────────── */
  {
    id:'fiaoya', index:'02', world:'fiaoya', kind:'producto',
    demo:'fiaoya', status:'live', url:'https://fiaoya.netlify.app',
    defaultLang:'es', whatsapp:true,
    name:'FiaoYa',
    metrics:[
      {val:'10', label:{es:'clientes gratis',en:'free clients'}},
      {val:'RD$150+', label:{es:'Pro / mes',en:'Pro / month'}},
      {val:'offline', label:{es:'todo en el equipo',en:'all on device'}},
    ],
    tag:{
      es:'La libreta de fiados del colmado, pero que suma sola y no se moja. Anota, cobra, cuadra.',
      en:'The corner-store credit ledger — but it adds up by itself and doesn’t get wet. Note it, collect it, balance it.'
    },
    lede:{
      es:['El fiao vive en una libreta de papel que se pierde, se moja y no cuadra. FiaoYa es esa misma libreta: agregas un cliente, le anotas lo que se llevó, y **el saldo se lleva solo**.',
          'Pruébala aquí: agrega un cliente y anótale un fiao. Todo queda guardado en tu propio equipo —sin cuenta, sin internet.'],
      en:['Store credit lives in a paper notebook that gets lost, gets wet, and never adds up. FiaoYa is that same notebook: add a customer, note what they took, and **the balance keeps itself**.',
          'Try it here: add a customer and note a credit. Everything is saved on your own device — no account, no internet.']
    },
    build:{
      summary:{
        es:'App de una sola página con persistencia local y modelo freemium (10 clientes gratis, Pro activado manualmente por WhatsApp). Sin backend, sin costo de servidor.',
        en:'Single-page app with local persistence and a freemium model (10 free clients, Pro activated manually via WhatsApp). No backend, no server cost.'
      },
      cells:[
        {h:{es:'Datos',en:'Data'}, p:{es:'Clientes y movimientos en localStorage; el saldo corriente se recalcula en cada anotación. Exportable.',en:'Customers and entries in localStorage; the running balance recomputes on every entry. Exportable.'}},
        {h:{es:'Negocio',en:'Business'}, p:{es:'Gratis hasta 10 clientes como gancho; Pro por suscripción baja con activación humana — canal de confianza en RD.',en:'Free up to 10 clients as the hook; low-cost Pro subscription with human activation — a trust channel in the DR.'}},
        {h:{es:'Distribución',en:'Distribution'}, p:{es:'PWA instalable desde el navegador; base lista para empaquetar a Google Play como TWA.',en:'Installable PWA from the browser; ready to package to Google Play as a TWA.'}},
      ],
      stack:['Vanilla JS','localStorage','PWA / TWA','Freemium','Netlify']
    }
  },

  /* 03 ───────────────────────────────────────────────────────────────── */
  {
    id:'prestaciones', index:'03', world:'prestaciones', kind:'producto',
    demo:'prestaciones', status:'live', url:'https://prestacionesrd.netlify.app',
    defaultLang:'es', whatsapp:true,
    name:'¿Cuánto Me Toca?',
    metrics:[
      {val:'Ley 16-92', label:{es:'Código de Trabajo',en:'Labor Code'}},
      {val:'/23.83', label:{es:'salario diario',en:'daily wage'}},
      {val:'5', label:{es:'motivos de salida',en:'exit reasons'}},
    ],
    tag:{
      es:'Calcula tu liquidación laboral —preaviso, cesantía, vacaciones, regalía— con las fórmulas de la ley, no a ojo.',
      en:'Work out your severance — notice, severance pay, vacation, Christmas bonus — with the law’s formulas, not guesswork.'
    },
    lede:{
      es:['Cuando termina un trabajo, casi nadie sabe cuánto le toca. Esta calculadora aplica el **Código de Trabajo dominicano** paso a paso y te imprime el recibo desglosado: cuántos días de cada concepto y por qué.',
          'Mete tu salario, tus fechas y el motivo de salida. El recibo se arma abajo, concepto por concepto.'],
      en:['When a job ends, almost no one knows what they’re owed. This calculator applies the **Dominican Labor Code** step by step and prints an itemized receipt: how many days of each item, and why.',
          'Enter your salary, your dates and the exit reason. The receipt builds below, line by line.']
    },
    build:{
      summary:{
        es:'Fórmulas verificadas y corregidas contra el articulado (preaviso 7/14/28, cesantía 21/23 por tramo, Art. 80 párrafo para fracciones, vacaciones 14/18, regalía proporcional).',
        en:'Formulas verified and corrected against the statute (notice 7/14/28, severance 21/23 by bracket, Art. 80 for fractions, vacation 14/18, proportional bonus).'
      },
      cells:[
        {h:{es:'Precisión',en:'Precision'}, p:{es:'La fracción final de año se paga por Art. 80 (6 o 13 días), no a la tasa anual — un detalle que casi todas las calculadoras web fallan.',en:'The final fraction of a year is paid under Art. 80 (6 or 13 days), not the annual rate — a detail almost every web calculator gets wrong.'}},
        {h:{es:'Motivos',en:'Reasons'}, p:{es:'Desahucio, despido injustificado, dimisión, renuncia y despido justificado; cada uno activa los conceptos correctos.',en:'Employer dismissal, unjust firing, resignation-for-cause, resignation and just-cause firing; each triggers the right items.'}},
        {h:{es:'Salida',en:'Output'}, p:{es:'Recibo desglosado con días, salario diario y total; pensado para imprimir o mostrar en pantalla.',en:'Itemized receipt with days, daily wage and total; meant to print or show on screen.'}},
      ],
      stack:['Vanilla JS','Fórmulas Ley 16-92','PWA','Netlify']
    }
  },

  /* 04 ───────────────────────────────────────────────────────────────── */
  {
    id:'aprueba', index:'04', world:'aprueba', kind:'producto',
    demo:'aprueba', status:'live', url:'https://apruebard.netlify.app',
    defaultLang:'es', whatsapp:true,
    name:'Aprueba RD',
    metrics:[
      {val:'72', label:{es:'preguntas',en:'questions'}},
      {val:'Ley 63-17', label:{es:'de tránsito',en:'traffic law'}},
      {val:'INTRANT', label:{es:'examen teórico',en:'theory exam'}},
    ],
    tag:{
      es:'Practica el examen teórico de licencia del INTRANT con preguntas reales de la Ley 63-17.',
      en:'Practice the INTRANT theory license exam with real questions from Law 63-17.'
    },
    lede:{
      es:['Reprobar el teórico es perder el día y la cita. Aprueba RD te pone a practicar con **preguntas verificadas de la Ley 63-17**, con la respuesta correcta y el porqué.',
          'Aquí tienes 5 preguntas de muestra. Contéstalas y mira tu puntaje —igual que en la prueba.'],
      en:['Failing the theory test means losing the day and the appointment. Aprueba RD gets you practicing with **verified questions from Law 63-17**, each with the correct answer and the reason.',
          'Here are 5 sample questions. Answer them and see your score — just like the real exam.']
    },
    build:{
      summary:{
        es:'Banco de 72 preguntas contrastadas con la Ley 63-17, con retroalimentación por pregunta. Modo examen con puntaje y repaso de fallos.',
        en:'Bank of 72 questions checked against Law 63-17, with per-question feedback. Exam mode with scoring and review of misses.'
      },
      cells:[
        {h:{es:'Contenido',en:'Content'}, p:{es:'Preguntas redactadas y verificadas contra el articulado vigente, no copiadas de PDFs viejos.',en:'Questions written and verified against the current statute, not copied from old PDFs.'}},
        {h:{es:'Aprendizaje',en:'Learning'}, p:{es:'Cada respuesta explica por qué; el modo repaso insiste en lo que fallaste.',en:'Every answer explains why; review mode drills what you missed.'}},
        {h:{es:'Formato',en:'Format'}, p:{es:'PWA instalable, funciona en el teléfono camino a la cita.',en:'Installable PWA, works on the phone on the way to the appointment.'}},
      ],
      stack:['Vanilla JS','PWA','Netlify']
    }
  },

  /* 05 ───────────────────────────────────────────────────────────────── */
  {
    id:'cumplefactura', index:'05', world:'cumplefactura', kind:'producto',
    demo:'cumplefactura', status:'live', url:'https://cumplefactura.netlify.app',
    defaultLang:'es', whatsapp:true,
    name:'CumpleFactura',
    metrics:[
      {val:'Ley 32-23', label:{es:'facturación e-CF',en:'e-invoicing'}},
      {val:'e-CF', label:{es:'comprobante fiscal',en:'tax voucher'}},
      {val:'2026', label:{es:'obligatorio',en:'mandatory'}},
    ],
    tag:{
      es:'Entiende el comprobante fiscal electrónico (e-CF) de la Ley 32-23 y arma una vista previa en segundos.',
      en:'Understand the electronic tax voucher (e-CF) of Law 32-23 and build a preview in seconds.'
    },
    lede:{
      es:['La facturación electrónica dejó de ser opcional. CumpleFactura explica el e-CF sin jerga y te deja **ver cómo se ve un comprobante** antes de que la migración te agarre a última hora.',
          'Llena los campos y mira la vista previa del e-CF con su código. El dinero real está en el servicio de migración —esto es el gancho que lo abre.'],
      en:['E-invoicing stopped being optional. CumpleFactura explains the e-CF without jargon and lets you **see what a voucher looks like** before the migration catches you at the last minute.',
          'Fill in the fields and see the e-CF preview with its code. The real money is in the migration service — this is the lead magnet that opens it.']
    },
    build:{
      summary:{
        es:'Imán de leads para el servicio de migración a e-CF: contenido claro sobre la Ley 32-23 + un generador de vista previa que hace tangible el comprobante.',
        en:'Lead magnet for the e-CF migration service: clear content on Law 32-23 + a preview generator that makes the voucher tangible.'
      },
      cells:[
        {h:{es:'Estrategia',en:'Strategy'}, p:{es:'El producto no se vende; se regala como herramienta. El ingreso es el servicio de acompañamiento a la migración.',en:'The product isn’t sold; it’s given as a tool. Revenue is the migration onboarding service.'}},
        {h:{es:'Vista previa',en:'Preview'}, p:{es:'Renderiza un e-CF de ejemplo con sus campos y código a partir de lo que el usuario escribe, client-side.',en:'Renders a sample e-CF with its fields and code from what the user types, client-side.'}},
        {h:{es:'Timing',en:'Timing'}, p:{es:'Catalizador de calendario: el vencimiento de la obligación es el mejor momento de captación.',en:'Calendar catalyst: the compliance deadline is the best capture window.'}},
      ],
      stack:['Vanilla JS','PWA','Lead magnet','Netlify']
    }
  },

  /* 06 ───────────────────────────────────────────────────────────────── */
  {
    id:'delca', index:'06', world:'delca', kind:'ingenieria',
    demo:'tour', status:'live', url:'https://delca.onrender.com',
    defaultLang:'es', whatsapp:false,
    name:'DELCA',
    metrics:[
      {val:'96', label:{es:'pruebas Vitest',en:'Vitest tests'}},
      {val:'PostGIS', label:{es:'red geoespacial',en:'geospatial network'}},
      {val:'Render', label:{es:'desplegado',en:'deployed'}},
    ],
    tag:{
      es:'Plataforma para una distribuidora eléctrica: la red como grafo geográfico (PostGIS) + el lado comercial y fiscal RD —pagos, prepago, tarifa y antifraude.',
      en:'Platform for an electric utility: the grid as a geographic graph (PostGIS) plus the DR commercial and fiscal side — payments, prepaid, tariffs and anti-fraud.'
    },
    lede:{
      es:['DELCA modela la red eléctrica como lo que es —un grafo geográfico— con módulos de feeders, tableros, apagones, cortes, brigadas y telemetría, y encima el lado comercial dominicano (pagos, prepago, BonoLuz, tarifa, NCF/e-CF, antifraude). Está **desplegada en Render**; por trabajar con datos reales de infraestructura, aquí va un **recorrido guiado**.'],
      en:['DELCA models the grid as what it is — a geographic graph — with feeders, boards, outages, cuts, crews and telemetry, plus the Dominican commercial side (payments, prepaid, BonoLuz, tariffs, e-invoicing, anti-fraud). It’s **deployed on Render**; because it works with real infrastructure data, this is a **guided tour**.']
    },
    build:{
      summary:{
        es:'Backend TypeScript (Fastify + Prisma) sobre PostgreSQL/PostGIS y Redis, con índices GiST para lo geoespacial y una suite Vitest (~96 pruebas). Hay además un cliente móvil en Kotlin/Android.',
        en:'TypeScript backend (Fastify + Prisma) over PostgreSQL/PostGIS and Redis, with GiST indexes for the geospatial layer and a Vitest suite (~96 tests). There is also a Kotlin/Android mobile client.'
      },
      cells:[
        {h:{es:'Datos espaciales',en:'Spatial data'}, p:{es:'PostgreSQL + PostGIS con índices GiST para geometrías y trazas; consultas de vecindad y recorrido de feeders.',en:'PostgreSQL + PostGIS with GiST indexes for geometries and traces; neighborhood queries and feeder traversal.'}},
        {h:{es:'Backend',en:'Backend'}, p:{es:'Fastify 5 + Prisma 6 + Redis (ioredis), auth JWT y validación con zod; desplegado en Render con Docker y health check.',en:'Fastify 5 + Prisma 6 + Redis (ioredis), JWT auth and zod validation; deployed on Render with Docker and a health check.'}},
        {h:{es:'Alcance',en:'Scope'}, p:{es:'Más que un GIS: integra el lado comercial/fiscal RD (pagos, prepago, tarifa, NCF/e-CF, antifraude). ~96 pruebas Vitest.',en:'More than a GIS: it integrates the DR commercial/fiscal side (payments, prepaid, tariffs, e-invoicing, anti-fraud). ~96 Vitest tests.'}},
      ],
      stack:['TypeScript','Fastify','Prisma','PostgreSQL','PostGIS','Redis','Vitest','Render']
    }
  },

  /* 07 ───────────────────────────────────────────────────────────────── */
  {
    id:'banca', index:'07', world:'banca', kind:'ingenieria',
    demo:'tour', status:'shipped', url:null,
    defaultLang:'es', whatsapp:false,
    name:'Banca Simón',
    metrics:[
      {val:'512', label:{es:'pruebas',en:'tests'}},
      {val:'hash-chain', label:{es:'auditoría inmutable',en:'immutable audit'}},
      {val:'cliente real', label:{es:'en RD',en:'in the DR'}},
    ],
    tag:{
      es:'Sistema de gestión de préstamos para un prestamista real de RD: clientes, pagos, mora, pagarés y recibos —blindado con 512 pruebas y auditoría a prueba de manipulación.',
      en:'A loan-management system for a real Dominican lender: clients, payments, late fees, promissory notes and receipts — hardened with 512 tests and tamper-proof auditing.'
    },
    lede:{
      es:['Banca Simón es un sistema real para un prestamista de Sabana Grande de Boyá: da de alta clientes (con cédula RD y foto del documento), otorga préstamos con distintas frecuencias, calcula interés y mora, aplica pagos con el desglose correcto (mora → interés → capital) y genera pagarés y recibos en PDF. Lo que no puede fallar —que las cuentas cuadren— está blindado por **512 pruebas** y un log de auditoría con cadena de hashes. Aquí va un **recorrido guiado**; los datos son de práctica.'],
      en:['Banca Simón is a real system for a lender in Sabana Grande de Boyá: it registers clients (with Dominican ID and document photo), issues loans at different frequencies, computes interest and late fees, applies payments with the correct split (late-fee → interest → principal) and generates promissory notes and receipts as PDFs. What must never break — the books reconciling — is hardened by **512 tests** and a hash-chained audit log. Here’s a **guided tour**; the data is practice data.']
    },
    build:{
      summary:{
        es:'Next.js 15 (App Router) + React 19 + TypeScript estricto, SQLite con Drizzle ORM, montos en centavos (sin floats), RBAC por roles y auditoría append-only con cadena de hashes. 512 pruebas entre Vitest y Playwright.',
        en:'Next.js 15 (App Router) + React 19 + strict TypeScript, SQLite with Drizzle ORM, amounts in cents (no floats), role-based access and an append-only hash-chained audit log. 512 tests across Vitest and Playwright.'
      },
      cells:[
        {h:{es:'Integridad',en:'Integrity'}, p:{es:'Montos en enteros (centavos) y pagos con desglose mora→interés→capital; ningún flujo deja las cuentas descuadradas.',en:'Integer amounts (cents) and payments split late-fee→interest→principal; no flow leaves the books unbalanced.'}},
        {h:{es:'Auditoría',en:'Audit'}, p:{es:'Log append-only encadenado por hash: a prueba de manipulación, con RBAC (dueño / asistente).',en:'Append-only hash-chained log: tamper-evident, with RBAC (owner / assistant).'}},
        {h:{es:'Entrega',en:'Delivery'}, p:{es:'Genera pagarés notariales y recibos en PDF. Despliegue on-premise en la PC del cliente (Cloudflare Tunnel) pendiente.',en:'Generates notarial promissory notes and PDF receipts. On-premise deployment on the client’s PC (Cloudflare Tunnel) pending.'}},
      ],
      stack:['Next.js 15','React 19','TypeScript','SQLite','Drizzle','Vitest','Playwright']
    }
  },

  /* 08 ───────────────────────────────────────────────────────────────── */
  {
    id:'uao', index:'08', world:'uao', kind:'ingenieria',
    demo:'tour', status:'live', url:'https://uao-facturacion.vercel.app',
    defaultLang:'es', whatsapp:false,
    name:'UAO',
    metrics:[
      {val:'70', label:{es:'pruebas',en:'tests'}},
      {val:'NCF DGII', label:{es:'facturación fiscal',en:'fiscal invoicing'}},
      {val:'Vercel', label:{es:'en vivo',en:'live'}},
    ],
    tag:{
      es:'Facturación y contabilidad (“Libro Contable”) para una clínica oftalmológica: emite NCF fiscales, controla cuentas por cobrar, caja diaria y cierres mensuales.',
      en:'Invoicing and accounting (“Ledger”) for an ophthalmology clinic: issues fiscal NCF vouchers, tracks receivables, daily cash and monthly closings.'
    },
    lede:{
      es:['UAO Facturación lleva la contabilidad real de una clínica oftalmológica dominicana: emite comprobantes fiscales (NCF/DGII), maneja pagos, cuentas por cobrar, gastos, caja diaria y cierres mensuales con doble firma, más módulos de pacientes, doctores, seguros y servicios. Está **desplegado en vivo** (con credenciales demo en la pantalla de login); por ser datos contables reales, aquí va un **recorrido guiado**.'],
      en:['UAO Facturación runs the real accounting of a Dominican ophthalmology clinic: it issues fiscal vouchers (NCF/DGII), handles payments, receivables, expenses, daily cash and dual-signed monthly closings, plus patient, doctor, insurance and service modules. It’s **deployed live** (with demo credentials on the login screen); because this is real accounting data, here’s a **guided tour**.']
    },
    build:{
      summary:{
        es:'Next.js 15 + React 19 + TypeScript sobre PostgreSQL (Neon serverless) con Drizzle ORM y Better-Auth. 16 módulos de dominio, RBAC de 4 roles y 70 pruebas (Vitest con Testcontainers + Playwright). Desplegado en Vercel, tag v1.0.0.',
        en:'Next.js 15 + React 19 + TypeScript over PostgreSQL (Neon serverless) with Drizzle ORM and Better-Auth. 16 domain modules, 4-role RBAC and 70 tests (Vitest with Testcontainers + Playwright). Deployed on Vercel, tag v1.0.0.'
      },
      cells:[
        {h:{es:'Dominio fiscal',en:'Fiscal domain'}, p:{es:'Emite NCF de la DGII, cuentas por cobrar, gastos, caja diaria y cierres mensuales con doble firma; reportes en PDF y Excel.',en:'Issues DGII NCF vouchers, receivables, expenses, daily cash and dual-signed monthly closings; PDF and Excel reports.'}},
        {h:{es:'Datos',en:'Data'}, p:{es:'PostgreSQL en Neon con Drizzle y migraciones; auth real con Better-Auth y RBAC de 4 roles.',en:'PostgreSQL on Neon with Drizzle and migrations; real auth with Better-Auth and 4-role RBAC.'}},
        {h:{es:'Prueba',en:'Testing'}, p:{es:'70 pruebas: unit/integración con Testcontainers-Postgres + E2E Playwright. Desplegado y funcional (v1.0.0).',en:'70 tests: unit/integration with Testcontainers-Postgres + Playwright E2E. Deployed and functional (v1.0.0).'}},
      ],
      stack:['Next.js 15','React 19','TypeScript','PostgreSQL','Neon','Drizzle','Better-Auth','Vitest','Playwright','Vercel']
    }
  },

  /* 09 ───────────────────────────────────────────────────────────────── */
  {
    id:'hilo', index:'09', world:'hilo', kind:'ingenieria',
    demo:'hilo', status:'shipped', url:null,
    defaultLang:'en', whatsapp:false,
    name:'hilo',
    metrics:[
      {val:'48', label:{es:'pruebas',en:'tests'}},
      {val:'Claude SDK', label:{es:'síntesis',en:'synthesis'}},
      {val:'retomar', label:{es:'un comando',en:'one command'}},
    ],
    tag:{
      es:'Un CLI que te dice en qué ibas: junta señales de git, archivos y estado de cualquier proyecto y las resume con Claude para que retomes sin releer todo.',
      en:'A CLI that tells you where you left off: it gathers git, file and state signals from any project and summarizes them with Claude so you resume without re-reading everything.'
    },
    lede:{
      es:['Volver a un proyecto después de días duele: ¿en qué iba? hilo lee el estado real —git, archivos que tocaste, notas de sesión— y lo **sintetiza con Claude** en un “esto es lo que seguía”. Comandos: `retomar`, `proyectos`, `doctor`, `init`. Prueba la **terminal embebida** de abajo.'],
      en:['Coming back to a project after days hurts: what was I doing? hilo reads the real state — git, files you touched, session notes — and **synthesizes it with Claude** into a “here’s what was next.” Commands: `retomar`, `proyectos`, `doctor`, `init`. Try the **embedded terminal** below.']
    },
    build:{
      summary:{
        es:'CLI de Node.js (ESM) sobre el SDK oficial de Claude. Agrega señales de filesystem, git y archivos de estado mediante “ingesters” y las sintetiza. 48 pruebas con el runner nativo node:test.',
        en:'Node.js (ESM) CLI over the official Claude SDK. It aggregates filesystem, git and state-file signals through “ingesters” and synthesizes them. 48 tests with the native node:test runner.'
      },
      cells:[
        {h:{es:'Idea',en:'Idea'}, p:{es:'No es un chat: es memoria de trabajo. Reconstruye el contexto de “qué seguía” para cualquier repo.',en:'Not a chat: it’s working memory. It reconstructs the “what was next” context for any repo.'}},
        {h:{es:'Cómo',en:'How'}, p:{es:'Ingesters de git/fs/estado alimentan a Claude (SDK oficial); salida en la terminal, componible.',en:'git/fs/state ingesters feed Claude (official SDK); terminal output, composable.'}},
        {h:{es:'Prueba',en:'Testing'}, p:{es:'48 pruebas con node:test (46 pass, 2 skip). V0 funcional, local (tag v0.1.0).',en:'48 tests with node:test (46 pass, 2 skip). Working V0, local (tag v0.1.0).'}},
      ],
      stack:['Node.js','ESM','Claude SDK','node:test']
    }
  },

  /* 10 ───────────────────────────────────────────────────────────────── */
  {
    id:'chess', index:'10', world:'chess', kind:'ingenieria',
    demo:'chess', status:'shipped', url:null,
    defaultLang:'en', whatsapp:false,
    name:'Chess Live',
    metrics:[
      {val:'40', label:{es:'pruebas pytest',en:'pytest tests'}},
      {val:'OpenCV', label:{es:'visión',en:'vision'}},
      {val:'Stockfish', label:{es:'motor de análisis',en:'analysis engine'}},
    ],
    tag:{
      es:'Lee un tablero físico con visión por computadora y lo evalúa en vivo con Stockfish —la barra se mueve con la partida.',
      en:'Reads a physical board with computer vision and evaluates it live with Stockfish — the bar moves with the game.'
    },
    lede:{
      es:['Chess Live mira un tablero real por la cámara, reconstruye la posición y la pasa por Stockfish para decir quién va ganando y cuál es la mejor jugada. Abajo, una **posición ganadora** con su barra de evaluación en vivo.'],
      en:['Chess Live watches a real board through the camera, reconstructs the position and runs it through Stockfish to say who’s winning and what the best move is. Below, a **winning position** with its live evaluation bar.']
    },
    build:{
      summary:{
        es:'App de escritorio en Python: OpenCV + numpy detectan el tablero y clasifican piezas desde la cámara o la pantalla; python-chess reconstruye la posición y Stockfish la evalúa en un panel PySide6 en vivo. 40 pruebas con pytest.',
        en:'Python desktop app: OpenCV + numpy detect the board and classify pieces from the camera or screen; python-chess reconstructs the position and Stockfish evaluates it in a live PySide6 panel. 40 pytest tests.'
      },
      cells:[
        {h:{es:'Visión',en:'Vision'}, p:{es:'OpenCV/numpy: detección y alineación del tablero, clasificación de piezas y mapeo de casillas; captura por cámara o pantalla (mss).',en:'OpenCV/numpy: board detection and alignment, piece classification and square mapping; camera or screen capture (mss).'}},
        {h:{es:'Análisis',en:'Analysis'}, p:{es:'python-chess valida la legalidad y arma el FEN; Stockfish embebido da evaluación y mejor jugada, con filtro de estabilidad.',en:'python-chess validates legality and builds the FEN; embedded Stockfish gives evaluation and best move, with a stability filter.'}},
        {h:{es:'Prueba',en:'Testing'}, p:{es:'40 pruebas pytest sobre geometría, clasificador, mapeo, movimientos especiales y el servicio de Stockfish.',en:'40 pytest tests over geometry, classifier, mapping, special moves and the Stockfish service.'}},
      ],
      stack:['Python','OpenCV','NumPy','PySide6','python-chess','Stockfish','pytest']
    }
  },

  /* 11 · Experiencia ─────────────────────────────────────────────────── */
  {
    id:'ecf', index:'11', world:'ecf', kind:'experiencia',
    demo:'launch', status:'live', url:'https://facturard.netlify.app',
    defaultLang:'es', whatsapp:false,
    name:'e‑CF, explicado',
    metrics:[
      {val:'Ley 32-23', label:{es:'factura electrónica',en:'e-invoicing'}},
      {val:'scroll', label:{es:'animación dirigida',en:'scroll-driven'}},
      {val:'0 libs', label:{es:'vanilla',en:'no libraries'}},
    ],
    tag:{
      es:'Una explicación visual de la factura electrónica dominicana: un comprobante de papel cobra vida y se vuelve electrónico mientras scrolleas.',
      en:'A visual explainer of Dominican e-invoicing: a paper voucher comes alive and turns electronic as you scroll.'
    },
    lede:{
      es:['A veces la mejor forma de explicar algo es dejar que se **mueva**. Esta pieza scrollytelling enseña, sin jerga, qué es el e‑CF (Ley 32‑23), cómo viaja emisor→DGII→receptor y cuándo te toca —mientras la página entera migra de papel cálido a azul digital. Ábrela a pantalla completa; el scroll es la mitad de la historia.'],
      en:['Sometimes the best way to explain something is to let it **move**. This scrollytelling piece teaches, without jargon, what the e‑CF is (Law 32‑23), how it travels issuer→DGII→receiver and when it applies to you — while the whole page migrates from warm paper to digital blue. Open it full-screen; the scroll is half the story.']
    },
    build:{
      summary:{
        es:'Página de una sola pieza, HTML/CSS/JS vanilla sin librerías. Animación dirigida por scroll con IntersectionObserver; el comprobante fijo muda de estado y el body reescribe sus tokens de color con una transición. Respeta prefers-reduced-motion.',
        en:'Single-piece page, vanilla HTML/CSS/JS with no libraries. Scroll-driven animation with IntersectionObserver; the pinned voucher changes state and the body rewrites its color tokens through a transition. Respects prefers-reduced-motion.'
      },
      cells:[
        {h:{es:'Técnica',en:'Technique'}, p:{es:'Sin frameworks ni GSAP: IntersectionObserver + tokens CSS + position:sticky. Ligero y robusto.',en:'No frameworks or GSAP: IntersectionObserver + CSS tokens + position:sticky. Light and robust.'}},
        {h:{es:'Propósito',en:'Purpose'}, p:{es:'Doble: pieza de craft frontend y contenido útil para negocios RD (imán hacia Contáfacil/CumpleFactura).',en:'Dual: a frontend craft piece and useful content for DR businesses (a magnet toward Contáfacil/CumpleFactura).'}},
        {h:{es:'Tipografía',en:'Type'}, p:{es:'Clash Display + Newsreader + JetBrains Mono. Paleta que migra de papel a azul oficial DGII.',en:'Clash Display + Newsreader + JetBrains Mono. A palette migrating from paper to official DGII blue.'}},
      ],
      stack:['HTML','CSS','JavaScript','IntersectionObserver','Netlify']
    }
  },
];

/* Sobre José — hoja de instrumento del autor */
const ABOUT = {
  id:'about', world:'about', name:{es:'Sobre José',en:'About José'},
  role:{es:'Estudiante de Ingeniería de Software · INTEC · Trimestre 11',en:'Software Engineering student · INTEC · Term 11'},
  claim:{es:'Construyo y despliego software real y probado.',en:'I build and ship real, tested software.'},
  body:{
    es:['No hago ejercicios de clase: hago productos que se usan. **Ocho están en vivo en internet** —cálculo de prestaciones, fiados de colmado, validación fiscal DGII, examen de licencia, facturación electrónica, la contabilidad de una clínica (UAO), la plataforma de una distribuidora eléctrica (DELCA) y esta explicación interactiva del e‑CF— y en conjunto los proyectos suman **más de 700 pruebas automatizadas** (Banca Simón 512, DELCA 96, UAO 70, hilo 48, Chess 40…).',
        'Trabajo full-stack, de la idea al deploy: diseño, construyo, pruebo y publico. Me interesa el software que se entrega y aguanta uso, no el que se queda en la carpeta.'],
    en:['I don’t do classroom exercises: I make products people use. **Eight are live on the internet** — severance calculation, store credit, DGII tax validation, license exam, e-invoicing, a clinic’s accounting system (UAO), an electric utility’s platform (DELCA) and this interactive e‑CF explainer — and together the projects add up to **over 700 automated tests** (Banca Simón 512, DELCA 96, UAO 70, hilo 48, Chess 40…).',
        'I work full-stack, from idea to deploy: I design, build, test and ship. I care about software that gets delivered and survives real use, not software that stays in the folder.']
  },
  facts:[
    {k:{es:'Enfoque',en:'Focus'}, v:{es:'Full-stack · producto de punta a punta',en:'Full-stack · end-to-end product'}},
    {k:{es:'En vivo',en:'Live'}, v:{es:'8 proyectos desplegados',en:'8 projects deployed'}},
    {k:{es:'Rigor',en:'Rigor'}, v:{es:'700+ pruebas automatizadas',en:'700+ automated tests'}},
    {k:{es:'Base',en:'Based'}, v:{es:'Santo Domingo, RD',en:'Santo Domingo, DR'}},
  ],
  links:[
    {label:'GitHub · DeJesusEstevez', url:'https://github.com/DeJesusEstevez'},
    {label:'LinkedIn', url:'https://www.linkedin.com/in/jose-enrique-de-jesus-estevez'},
    {label:'WhatsApp', url:'https://wa.me/'+WA},
  ]
};
