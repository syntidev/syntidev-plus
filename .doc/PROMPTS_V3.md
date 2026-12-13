# PROMPTS_V3.md — implementación de synti.dev v3 «Estudio»

Un prompt por fase, para **CLI-B** (frontend público). No se arranca una fase sin que Claude Web haya dado «LISTO» a la anterior con capturas reales.
Todas las fases trabajan en la rama `diseno/v3` (sin ñ en el nombre de rama, para evitar problemas de codificación en Windows y en el VPS).

---

## V3-0 — Base: rama, tokens, fuentes, layout, header y footer

```
# CLI-B — V3-0 BASE (tokens, fuentes, layout, header, footer)

/instinct-status
/emil-design-eng
/impeccable craft
/frontend-design
/typeset
/coding-standards
/ponytail ultra

Lee completos: CLAUDE.md, .doc/SYSTEM_MAP.md, .doc/DESIGN_V3.md.
Abre en Chrome .doc/diseno-v3/D2-referencia.html: es la fuente de verdad visual. No interpretes: copia medidas, colores, radios y sombras de ese archivo.

Tarea:
1. git fetch && git checkout -b diseno/v3 origin/main
2. tokens.css: reemplaza los tokens de color, tipografía, forma y elevación por los de DESIGN_V3.md §2. Conserva espaciados y breakpoints que otros componentes usen; lo que quede sin uso se declara, no se borra.
3. Fuentes: autoaloja en public/fonts/ Geist (400/500/600), Fraunces (600), Plus Jakarta Sans (400/600/700) y Space Grotesk (500/600), woff2 subset latin, @font-face con font-display:swap. Geist es la única fuente del sitio; las otras tres solo las usarán los componentes de src/components/emu/. Retira de Base.astro la carga de Source Serif 4 e IBM Plex (no borres los archivos todavía).
4. Header.astro: igual a la referencia (logo + SYNTIdev, enlaces a #problema #soluciones #casos #cuaderno #quien, botones «Escríbenos» y «Cuéntanos tu caso» en pastilla). Debajo de 1100px, menú desplegable sin JS con <details>/<summary>.
5. Footer.astro: igual a la referencia (isotipo en cuadro blanco, «Hecho en Margarita por SYNTIdev», línea punteada, © y enlaces legales existentes, palabra SYNTIdev gigante desvanecida). Conserva los enlaces legales actuales.
6. index.astro: deja la home con Header + Footer y las secciones actuales detrás de un comentario con el orden nuevo de DESIGN_V3.md §1, para irlas reemplazando en fases siguientes.

Verificación: npx astro check (0 errores) · npm run build (limpio) · captura 1440px y 390px del header y footer junto a la referencia.
Reporte en el formato de .doc/AGENTS.md. Commit con el bloque estándar, push de la rama. No hagas merge a main.
```

---

## V3-1 — Hero de piezas + Lo que escuchamos

```
# CLI-B — V3-1 HERO (piezas en el marco del logo) + ESCUCHAMOS

/instinct-status
/emil-design-eng
/impeccable craft
/frontend-design
/animate
/ui-ux-pro-max
/ponytail ultra

Lee .doc/DESIGN_V3.md (§1, §3, §4, §7) y abre .doc/diseno-v3/D2-referencia.html.
Carlos autoriza agregar a src/content/site.json las claves nuevas que pide esta fase, con la redacción exacta de la referencia: hero.chip, hero.piezas (12, la última «La pieza que te falta»), hero.nota.

Tarea:
1. Hero.astro reescrito: pastilla con isotipo, h1 en dos líneas, remate en Caribe, bajada, dos botones, tablero de 12 piezas con el marco del logo, nota debajo. Fondo: resplandor + malla de puntos + trazos de circuito con pulsos (SVG <animateMotion>).
2. Movimiento de carga exactamente como DESIGN_V3.md §4.1 (variables --dx --dy --r por pieza, mismos retrasos). Ambiente §4.2. Todo en CSS/SVG, 0 KB de JS.
3. Escuchamos.astro nuevo: bandeja con las 4 frases de hero.escuchamos en tarjetas.
4. Clase global de hover «aquí estás» (DESIGN_V3.md §4.5) en global.css, aplicada a piezas y tarjetas.
5. Responsive según §7 (tablero 4×3 → 3×4 → 2×6). prefers-reduced-motion §4.6.

Verificación: astro check, build, captura 1440 y 390 del hero en estado final, video corto o 3 capturas de la secuencia de carga, prueba con reduced-motion activado. Peso JS y peso de página.
Reporte formato AGENTS.md. Commit + push a diseno/v3.
```

---

## V3-2 — El problema y la solución + Crecimiento por piezas

```
# CLI-B — V3-2 TRANSFORMACIÓN (8 pares) + ESCALERA LEGO

/instinct-status
/emil-design-eng
/impeccable craft
/frontend-design
/animate
/ponytail ultra

Lee .doc/DESIGN_V3.md y abre la referencia. Claves nuevas autorizadas en site.json: transformacion.kicker, transformacion.bajada, escalera.kicker, escalera.quinta (titulo, etiqueta «Pieza 5, sin límite», texto tomado de escalera.ademas, cta), escalera.cierre. Redacción exacta de la referencia.

Tarea:
1. sections/Transformacion.astro nuevo: primera hoja blanca con reglas en los márgenes, pastilla, h2, bajada, bandeja con los 8 pares (problema tachado → flecha → solución + beneficio), línea final tituloEspejo. Tachado animado por scroll (§4.3).
2. Escalera.astro reescrito: 4 piezas escalonadas (desfases 132/88/44/0 px) + quinta pieza abierta en sol, con botones de lego. Marcas como etiquetas en pastilla. Responsive §7.
3. Quita de index.astro la escena ui/Transformacion.astro (no borres el archivo).

Verificación y reporte como V3-1.
```

---

## V3-3 — Vitrina con productos emulados

```
# CLI-B — V3-3 VITRINA + EMULACIONES DE PRODUCTO

/instinct-status
/emil-design-eng
/impeccable craft
/frontend-design
/typeset
/ponytail ultra

Lee .doc/DESIGN_V3.md §5 y copia de la referencia cada emulación (ventana a ventana).
Claves autorizadas en site.json: piezas.emulaciones (datos de ejemplo de cada producto), piezas.kicker, textos de lleva.app y ordena.menu como tarjetas propias.

Tarea:
1. src/components/emu/: EmuActivoPOS, EmuSyntiweb, EmuLleva, EmuOrdena, EmuKredix, EmuMecaFlow. HTML/CSS puro, datos desde props (no texto fijo en el componente), fuentes de cada marca solo dentro del componente.
2. Piezas.astro reescrito como cuadrícula de la referencia: ActivoPOS y SYNTIweb (span 2), lleva y ordena (1+1), Kredix (2), MecaFlow (2), Desarrollos a medida, Sport Bar, Gestión de fincas, franja oscura con el consejo y «Agendar una demo» (WhatsApp con piezas.demoMensaje), cinta de marcas.
3. Prohibido usar archivos de public/img/pantallas/ en esta sección.
4. Responsive §7.

Verificación: capturas 1440/390, comparación lado a lado con la referencia por cada emulación. Reporte + commit + push.
```

---

## V3-4 — Cómo trabajamos + Casos + Cuaderno

```
# CLI-B — V3-4 CÓMO + CASOS (circuito) + CUADERNO

/instinct-status
/emil-design-eng
/impeccable craft
/frontend-design
/animate
/ponytail ultra

Tarea:
1. Como.astro: 4 pasos numerados + 3 formas con 1, 2 y 3 botones de lego.
2. Casos.astro: selector Kredix / SYNTIfinca sin JS (radio + :checked). Diagrama de circuito en SVG generado desde casos.lista[].nodos, con pulsos en los nodos alPanel. SYNTIfinca usa el mismo componente con su centro y nodos. En <760px el diagrama se reemplaza por la lista de nodos.
3. Cuaderno.astro: 6 entradas en tarjetas (meta, estado, rubro, problema, lo que encontramos, lo que construimos).

Verificación y reporte como fases anteriores.
```

---

## V3-5 — Quién está detrás + Principio + Contacto

```
# CLI-B — V3-5 QUIÉN + PRINCIPIO/SOCIAL + CONTACTO

/instinct-status
/emil-design-eng
/impeccable craft
/frontend-design
/ponytail ultra

Tarea:
1. Quien.astro: hoja blanca, cita firmada (sin foto hasta que Carlos entregue una real; deja la proporción 4:5 preparada detrás de un flag en site.json), 3 oficios con lección, bandeja «Lo que no se ve».
2. Principio.astro: hoja oscura con el principio, la cita en sol y la tarjeta de Protege Colitas.
3. Contacto.astro: tarjeta con los 3 puntos de la primera conversación + botón WhatsApp; formulario GET a wa.me con un solo textarea name="text" (DESIGN_V3.md §6). Cero fachadas.

Verificación y reporte.
```

---

## V3-6 — Cierre: móvil completo, pulido y auditoría

```
# CLI-B — V3-6 CIERRE (390px, pulido con taste e impeccable)

/instinct-status
/impeccable craft
/typeset
/animate
(tu skill taste)

Regla: la referencia D2 manda. Lo que impeccable o taste sugieran se aplica solo si no contradice la referencia ni DESIGN_V3.md. Lista cada cambio que hagas por sugerencia de una skill.

Tarea:
1. Recorrido completo a 320, 390, 768, 1024, 1440 y 1920 px: sin scroll horizontal, sin texto cortado, tablas de §7 cumplidas.
2. Pulido de detalle (espaciados, estados de foco, contraste AA, alturas de tarjetas en una misma fila).
3. Retirar del código lo que quedó sin uso (ui/Trazo, ui/Transformacion, fuentes viejas, tokens viejos), declarándolo en el commit.
4. Actualizar .doc/SYSTEM_MAP.md.

Después: CLI-C corre /web-quality-audit, /core-web-vitals y /accessibility sobre la rama. Sin P0 ni P1 → Carlos aprueba con capturas → merge a main → deploy.
```
