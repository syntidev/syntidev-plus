# DESIGN_V3.md — synti.dev v3 «Estudio»

> Especificación de implementación del rediseño aprobado por Carlos (lienzo «D2 · Estudio con el relato completo», 2026-12-13).
> **Fuente de verdad visual:** `.doc/diseno-v3/D2-referencia.html` (abrir en Chrome). Si este documento y la referencia discrepan, manda la referencia.
> Reemplaza a BRAND_OLA.md en color, tipografía, forma y movimiento. BRAND_OLA sigue vigente en **tono de voz** (§7) y en el **logo**.

---

## 0. Qué es esta página

synti.dev es el **hub** de SYNTIdev: el sitio que impresiona y que lleva a los desarrollos que ya existen (ActivoPOS, SYNTIweb, lleva.app, ordena.menu, MecaFlow, Kredix…). No vende un producto: vende **soluciones por piezas**, que crecen con el negocio como un juego de bloques, más la pieza a la medida que haga falta.

Público: el dueño de negocio venezolano que todavía no cree en los sistemas. Lenguaje de negocio, no técnico. El público corporativo tendrá una página aparte (`/empresas`, fase posterior). **No se mezclan.**

## 1. Relato de la home (orden fijo)

| # | Sección | Componente | Contenido (site.json) |
|---|---|---|---|
| 1 | Hero: piezas que encajan en el marco del logo | `sections/Hero.astro` (reescribir) | `hero` + nuevas claves `hero.chip`, `hero.piezas[]`, `hero.nota` |
| 2 | Lo que escuchamos | `sections/Escuchamos.astro` (nuevo) | `hero.escuchamos` |
| 3 | El problema y la solución: 8 pares | `sections/Transformacion.astro` (nuevo, reemplaza la escena sticky `ui/Transformacion.astro`) | `transformacion` |
| 4 | Crecimiento por piezas (lego) | `sections/Escalera.astro` (reescribir) | `escalera` + `escalera.quinta` |
| 5 | Piezas en vitrina con productos emulados | `sections/Piezas.astro` (reescribir) + `components/emu/*.astro` | `piezas` + `piezas.emulaciones` |
| 6 | Cómo trabajamos + formas | `sections/Como.astro` (reescribir) | `como` |
| 7 | Casos: circuito Kredix / SYNTIfinca | `sections/Casos.astro` (reescribir) | `casos` |
| 8 | Cuaderno de campo | `sections/Cuaderno.astro` (reescribir) | `cuaderno` |
| 9 | Quién está detrás | `sections/Quien.astro` (reescribir) | `quien` |
| 10 | Principio + Protege Colitas | `sections/Principio.astro` (reescribir) | `principio`, `social` |
| 11 | Contacto | `sections/Contacto.astro` (reescribir) | `contacto` |
| — | Header, Footer | `sections/Header.astro`, `sections/Footer.astro` | `nav`, `footer` |

`ui/Trazo.astro` y `ui/Transformacion.astro` quedan fuera de la home (no se borran en esta fase; se retiran al certificar).

**Textos nuevos:** todo texto que la referencia tenga y `site.json` no, se agrega a `site.json` con la misma redacción de la referencia. Carlos autoriza esa escritura en `src/content/` para esta fase. Hay una pasada de lenguaje pendiente: no inventar textos fuera de la referencia.

## 2. Tokens (reemplazan los de BRAND_OLA en `tokens.css`)

```css
/* Color: fondo neutro tipo pared de galería; la marca habla en dos colores del logo */
--fondo:        #F5F6F6;  /* fondo general */
--bandeja:      #ECEFF0;  /* bandejas que agrupan tarjetas */
--hundido:      #F4F6F7;  /* paneles internos (diagramas, recuadros) */
--superficie:   #FFFFFF;  /* hojas y tarjetas */
--tinta:        #1C262C;  /* texto principal */
--texto-suave:  #5F6B71;  /* texto secundario: 5,07:1 sobre --fondo, 4,75:1 sobre --bandeja, 5,49:1 sobre blanco. Medido. */
--caribe:       #0B5D7A;  /* marca: estructura, enlaces, acción secundaria */
--caribe-claro: #2E8BA8;  /* degradados, pulsos, flechas */
--sol:          #E9B44C;  /* la pieza: botones de lego, puntos del logo, CTA sobre oscuro */
--noche:        #0E2A3A;  /* botón principal, hojas oscuras */
--linea:        #C8D2D6;  /* punteados y separadores */
--ok:#2E9E6A; --demo:#2E8BA8; --privado:#7A858A; --desarrollo:#E9B44C; /* estados */

/* Elevación: una sola luz; borde de 1px incluido en la sombra */
--e-tarjeta: 0 0 0 1px rgba(14,42,58,.10), 0 1px 2px rgba(14,42,58,.06), 0 3px 6px -2px rgba(14,42,58,.06), 0 12px 24px -12px rgba(14,42,58,.14), 0 1px 0 rgba(255,255,255,.9) inset;
--e-hover:   0 0 0 1px rgba(11,93,122,.28), 0 2px 4px rgba(14,42,58,.06), 0 22px 40px -16px rgba(14,42,58,.26), 0 1px 0 rgba(255,255,255,.9) inset;
--e-objeto:  0 0 0 1px rgba(14,42,58,.05), 0 2px 4px rgba(14,42,58,.05), 0 24px 48px -20px rgba(14,42,58,.18);

/* Radios por jerarquía */
--r-pieza: 14px;  --r-tarjeta: 20px;  --r-panel: 26px;  --r-hoja: 40px;  --r-pill: 999px;

/* Tipografía */
--fuente: 'Geist', system-ui, sans-serif;   /* única familia del sitio */
--fs-h1: 68px;  --fs-h2: 50px;  --fs-h3: 19–24px;  --fs-texto: 16–17px;  --fs-meta: 12–14px;
--peso-titulo: 500;  --tracking-titulo: -.03em (h2) / -.035em (h1);
```

- **Geist** autoalojada (woff2, latin, pesos 400/500/600). Se eliminan Source Serif 4 e IBM Plex.
- Las fuentes de los productos (**Fraunces 600, Plus Jakarta Sans 400/600/700, Space Grotesk 500/600**) se usan **solo dentro de las emulaciones** (§5). Autoalojadas, subset latin, `font-display: swap`.
- Ningún texto informativo por debajo de 4,5:1 (meta, pie legal y enlaces incluidos). El gris `#9AA5AA` de la referencia queda solo para la palabra SYNTIdev decorativa del pie.
- Nada de texto en mayúsculas sostenidas como etiqueta. Etiquetas en pastilla blanca, en minúscula de oración.

## 3. Formas y piezas reutilizables

| Pieza | Regla |
|---|---|
| **Hoja** | Sección blanca `--superficie`, `--r-hoja`, `--e-tarjeta`, margen lateral 10px. Alterna con secciones sobre `--fondo`. |
| **Tarjeta** | `--superficie`, `--r-tarjeta`, `--e-tarjeta`. Toda tarjeta lleva la clase de hover (§4). |
| **Bandeja** | `--bandeja`, radio 28px, padding 14px, agrupa tarjetas. |
| **Pastilla (kicker)** | blanca, `--e-tarjeta`, 13px, encima de cada h2. |
| **Estado** | pastilla blanca con punto de color del estado; `white-space: nowrap`. |
| **Botones de lego** | 2 o 3 rectángulos sol 22×9px, radio 6/6/2/2, encima de las piezas de la escalera y de las formas (1, 2, 3 según la forma). |
| **Marco del logo** | corchetes Caribe (trazo 8px, puntas redondas) en esquinas superior izquierda e inferior derecha + puntos sol en las otras dos. Rodea el tablero de piezas del hero. |
| **Reglas** | reglas finas numeradas cada 50 en los márgenes de la primera hoja. Solo ≥1280px. |
| **Íconos** | dibujados en SVG lineal, nunca emoji, nunca 3D de banco. |

## 4. Movimiento (CSS + SVG, 0 KB de JS)

1. **Carga del hero (una vez):** los trazos de circuito se dibujan; titular y bajada entran con desenfoque; las 12 piezas entran desordenadas (traslación + giro por pieza con `--dx --dy --r`) y encajan en cuadrícula 4×3 con 70ms entre piezas; después el marco del logo se traza y los puntos sol aparecen con rebote.
2. **Ambiente:** resplandor Caribe/sol que deriva 14s detrás del hero; malla de puntos con máscara radial; pulsos (`<animateMotion>`) que viajan por los trazos hacia el centro; cinta de marcas en desplazamiento infinito.
3. **Scroll (`animation-timeline: view()`, con `@supports`):** tarjetas y bandejas suben 44px. Dentro de una bandeja se anima la bandeja completa, nunca sus tarjetas hijas (si no, se ven fuera de la bandeja mientras suben); en los 8 pares, la línea que tacha el problema se dibuja. Solo `transform`/`background-size`, nunca `opacity` (para que sin soporte todo quede visible).
4. **Casos:** pulsos sol viajan de conciliación, cartera e indicadores al panel admin.
5. **Hover «aquí estás»:** la tarjeta sube 4px, pasa a `--e-hover` y aparecen los corchetes del logo (3px Caribe, 16px) en sus esquinas, deslizándose 5px hacia afuera. También con `:focus-within`.
6. **`prefers-reduced-motion`:** todo quieto en su estado final, pulsos ocultos, hover sin desplazamiento.

## 5. Emulaciones de producto (sin capturas)

Prohibido usar capturas o imágenes de fondo de los productos en el layout. Cada producto se **recrea en HTML/CSS** como componente `src/components/emu/<Producto>.astro`, con datos de ejemplo (nunca datos reales), en los colores de su marca y con enlace al sitio real.

| Componente | Marca | Qué muestra | Enlace |
|---|---|---|---|
| `EmuActivoPOS` | noche `#0B1B3A`, azul `#0038BD`, ámbar `#EF8E01`, Fraunces | Tarjeta «Tu día, hoy» + venta en curso con total y Cobrar | activopos.com |
| `EmuSyntiweb` | `#0A1628`, `#2563EB`/`#60A5FA`, Space Grotesk | Página de un negocio ficticio en navegador con botón WhatsApp | syntiweb.com |
| `EmuLleva` | violeta `#7C3AED`, Plus Jakarta | Teléfono: tienda con categorías, productos y «Pedir por WhatsApp» | lleva.app |
| `EmuOrdena` | naranja `#E8541A`, Plus Jakarta | Teléfono: carta con platos, precios y «Ver pedido» | ordena.menu |
| `EmuKredix` | neutro + noche | Cartera por antigüedad con semáforo, dinero en la calle, pago conciliado | sin enlace: «Sistema privado: datos ficticios» |
| `EmuMecaFlow` | neutro + ámbar | Orden de servicio con pasos, fotos de entrada, historial | sin enlace: «Demo disponible a pedido» |

Los datos de ejemplo viven en `site.json` (`piezas.emulaciones`), no en el componente. Nota visible «Datos de ejemplo» en cada tarjeta.

## 6. Reglas de contenido

- **Ninguna ciudad en hero ni secciones** (regla de CLAUDE.md). Solo el pie puede decir «Hecho en Margarita por SYNTIdev». Las emulaciones tampoco llevan ciudades.
- Nombres de clientes reales (onbikemargarita.com, cafeconbike.com, heladeriabolivar.com) **no** aparecen en la home hasta que Carlos confirme el permiso. Van en `/casos` (fase posterior).
- **Cero fachadas:** el formulario de contacto, hasta que exista F2, es un `<form action="https://wa.me/584243244788" method="get">` con un solo `<textarea name="text">` y botón «Enviar por WhatsApp». «Agendar una demo» abre WhatsApp con `piezas.demoMensaje`.
- El selector Kredix / SYNTIfinca funciona sin JS (inputs `radio` + `:checked`).
- Foto de Carlos: espacio con proporción 4:5. Hasta tener foto real, se deja el bloque de cita sin foto (no placeholder visible en producción).

## 7. Adaptación móvil (no dibujada; reglas obligatorias)

| Elemento | ≥1100 | 760–1099 | <760 |
|---|---|---|---|
| Tablero de piezas del hero | 4×3 | 3×4 | 2×6, piezas 100% de ancho de columna, marco del logo escalado |
| Escuchamos | 4 col | 2 col | 1 col |
| 8 pares | 2 col | 1 col | 1 col; problema arriba, flecha abajo-girada, solución |
| Escalera lego | 5 col escalonadas | 2 col sin escalón | 1 col sin escalón, en orden 1→5 |
| Vitrina | 4 col, emulaciones span 2 | 2 col, span 2 = ancho completo | 1 col |
| Casos | 2 col | 1 col, diagrama debajo | 1 col; el diagrama se reemplaza por la lista de nodos |
| Cuaderno, oficios | 3 col | 2 col | 1 col |
| Reglas y trazos | sí | no | no |
| H1 / H2 | 68 / 50 | 56 / 40 | 44 / 34 |
| Encabezado | logo, enlaces, 2 botones | logo, «Cuéntanos tu caso», menú | **una sola fila**: logo, «Cuéntanos tu caso» compacto, menú; «Escríbenos» va dentro del menú |

Texto de cuerpo nunca menor a 15px. Botones mínimo 44px de alto.

## 8. Criterios de aceptación (por sección)

- Captura real 1440px y 390px comparada contra `D2-referencia.html`.
- `npx astro check` 0 errores · `npm run build` limpio · JS público 0 KB (salvo lo que ya exista y esté justificado).
- Contraste AA en todo texto. Foco visible en todo elemento interactivo.
- Sin scroll horizontal de 320 a 1920px. CLS ≤ 0.05.
- `prefers-reduced-motion` verificado.
- Ningún `box-shadow`, color o radio fuera de tokens.
