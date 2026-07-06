# Tornasol — portafolio-experiencia de José de Jesús

Una sola superficie iridiscente con un **armazón grafito fijo** (lomo/índice + franja superior) que **muda de piel por completo** al elegir un proyecto: cada mundo nace del dominio real de su proyecto (papel de auditoría, libreta de colmado, recibo de nómina, señalización vial, sala de control…). Los demos **funcionan de verdad**, client-side, dentro de cada mundo.

Sitio 100% estático, **$0**, listo para Netlify. Concepto y decisiones en `../DISENO-TORNASOL.md`.

## Ver en local

Cualquiera de las dos:

- **Rápido:** abre `index.html` en el navegador (doble clic). Carga las fuentes desde internet.
- **Server (recomendado):**
  ```
  python -m http.server 8765 --directory .
  ```
  y abre http://localhost:8765

## Desplegar (Netlify, $0)

Arrastra la carpeta `tornasol/` a Netlify (drag & drop) o:
```
netlify deploy --dir "tornasol" --prod --site <site-id>
```

## Cómo está armado

| Archivo | Qué hace |
|---|---|
| `index.html` | El armazón (franja + lomo + escenario + lienzo del barrido). No cambia. |
| `css/armazon.css` | El chrome grafito constante — el ancla que evita que parezcan 10 plantillas. |
| `css/worlds.css` | Layout de mundo compartido + **una paleta de tokens por proyecto** (`[data-world="…"]`). |
| `css/demos.css` | Estilos de los demos; heredan la piel de su mundo vía tokens. |
| `js/data.js` | **Todo el contenido.** Array `PROJECTS` + textos ES/EN + `ABOUT`. |
| `js/tornasol.js` | El barrido (menisco de lámina delgada en canvas) + brillo del wordmark que sigue el cursor. |
| `js/demos.js` | Los demos vivos (validador 606/607/608, libreta, prestaciones, quiz, e-CF, terminal, tablero). |
| `js/app.js` | Arma el lomo, rutea con el barrido, maneja idioma (ES/EN) y modo (funciona/construido). |

## ➕ Agregar un proyecto (el contrato de extensibilidad)

Esto es lo que pediste: **crecer la página = soltar una config**. Para sumar un proyecto:

1. **Agrega un objeto a `PROJECTS` en `js/data.js`.** Copia uno existente y cambia:
   - `id`, `index` (`'11'`), `name`, `kind` (`'producto'` | `'ingenieria'`), `status` (`'live'` | `'shipped'`), `url`, `defaultLang`, `whatsapp`.
   - `world`: la clave de la piel (ver paso 2). `demo`: la clave del demo (ver paso 3) o `'tour'`.
   - `metrics`, `tag`, `lede`, `build` — todo en `{es, en}`.
   El lomo, las lecturas de instrumento y el ruteo **se arman solos**.

2. **Define la piel** en `css/worlds.css`: un bloque `.world[data-world="tu-mundo"]{ --base; --ink; --accent; --rule; --field; --f-display; --f-body; --f-data; --radius-sm; --texture; --light; }`. Ahí vive el ambiente del proyecto (base, tinta, acento, textura, tipografía).

3. **(Opcional) Demo vivo:** agrega `funcion(root, lang)` a `Demos` en `js/demos.js` y referénciala con la clave en `demo`. Si no hay demo, usa `'tour'` (recorrido guiado enlatado, ideal para proyectos con datos sensibles).

Nada más. No hay build step ni framework.

## Pendientes / roadmap

- [ ] **Self-host de fuentes** (Cabinet Grotesk, Newsreader, Bricolage, Overpass, Caveat, JetBrains Mono) para que cargue sin internet y sin depender de CDN. Hoy usa Google Fonts + Fontshare por `<link>`.
- [ ] Confirmar con José el **stack/arquitectura real** de DELCA, Banca Simón, UAO y hilo (los paneles "Cómo está construido" tienen una nota "pendiente de confirmar").
- [ ] Demos reales para los buques de ingeniería (mapa PostGIS jugable de DELCA, cascada de 512 tests de Banca) — hoy son recorridos guiados.
- [ ] Favicon / meta Open Graph / manifest PWA propios del portafolio.
- [ ] QA en móvil real (el lomo colapsa a barra horizontal; el barrido cae a fundido).

## Notas de diseño

- La **iridiscencia vive solo en el borde que barre**; los mundos en reposo son mates y comprometidos con un solo ambiente (nunca el gradiente morado-azul de relleno).
- El **idioma muda por mundo**: herramientas cívicas RD abren en español; ingeniería/IA (hilo, Chess, DELCA, Banca) en inglés. El toggle ES/EN del lomo siempre manda.
- Respeta `prefers-reduced-motion` (el barrido cae a fundido/instantáneo) y contraste por paleta.
