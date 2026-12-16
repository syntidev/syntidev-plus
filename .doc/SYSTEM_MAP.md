# SYSTEM_MAP.md — syntidev-plus
# Árbitro único del estado real. Se actualiza al cerrar cada fase.
# Última actualización: 2026-12-15 · Fase actual: F1 con la v4 en `main` (pendiente de deploy)

---

## Estado

> Borrador CLI-A (M0, 2026-12-13) para que Carlos lo apruebe. Cada línea dice cómo se comprobó.

**Git** (`git log`, `git branch -a`)
- Repo: `github.com/syntidev/syntidev-plus`. El último cambio de código del sitio en `origin/main` es `e044c8a` (2026-11-24).
- `diseno/v3`: V3-0 a V3-6 hechos (home v3 completa), sin merge ni deploy. Incluye `main` con M0 (`3346056`). Pendiente: auditoría final y aprobación de Carlos con capturas.
  - Home v3: hero, escuchamos, 8 pares, escalera, vitrina con productos recreados en código, cómo trabajamos, casos (circuito sin JS), cuaderno, quién, principio con sello de Protege Colitas, contacto por WhatsApp, pie con compromisos y legales.
  - Páginas: `/privacidad`, `/terminos`, `/cookies` (nueva: el sitio no usa cookies).
  - JS público: un script inline < 1 KB (formulario que arma el mensaje de WhatsApp). Sin cookies, sin terceros.
  - Retirado en V3-6: `ui/Trazo`, `ui/Transformacion`, fuentes IBM Plex y Source Serif, capturas `img/pantallas/`, clases v2 de `global.css` y el bloque de tokens heredado.
  - RIF en pie y legales: V-12361774-2 (persona natural). Razón social de la empresa: [POR CONFIRMAR CARLOS].
- `chore/maquinaria` (M0): fusionada en `main`, sin deploy.
- `diseno/v4` (2026-12-15), fusionada en `main`: la portada pasa de 11 secciones a 5 escenas y la profundidad se muda a 4 salas. Punto de retorno: rama `diseno/vivas` (`548d21c`).
  - Portada v4: mostrador (el visitante elige su problema y la pieza viva aparece en el marco del isotipo; radio + `:checked`, sin JS), recorrido (la escalera se arma con el scroll, sección fijada, solo CSS), frase de «cómo trabajamos» con las tres formas, puertas a las salas y contacto.
  - Salas nuevas: `/soluciones` (vitrina, 8 pares y cómo trabajamos), `/casos`, `/cuaderno`, `/quien` (quién y principio). Cada una con su `h1`, su descripción y el formulario de contacto.
  - Retirados de la portada: `Hero`, `Escuchamos` y `Escalera` (su contenido vive en el mostrador y el recorrido).
  - Comprobado en local sobre lo compilado: `astro check` 0 errores; 11 pruebas E2E en verde; JS público 3,2 KB de 25; home 297 KB de 600; Lighthouse móvil 0,98, LCP 2,0 s, CLS 0; axe sin errores en la portada a 1440 y 390.
  - Pendiente de Carlos: aprobar las tres frases nuevas del mostrador (pedidos por WhatsApp, carta en fotos, «me buscan en internet»).

**Producción** (`curl` y lectura externa, 2026-12-13 15:51)
- https://synti.dev sirve la **v3** (merge `21f37d0` en `main`; en el VPS, merge local `01a5dd7`). HTTP/2 200, `content-encoding: gzip`, `/cookies` 200, sin `[PENDIENTE]` en la home.
- https://nuevo.synti.dev responde 200 con `X-Robots-Tag: noindex, nofollow`.

**Deploy**
- `scripts/deploy.sh`: primera ejecución real el 2026-12-13 (`FORCE=1`), publicó sin errores. La vuelta atrás (`--rollback`) aún no se ha ejecutado en el VPS.
- [POR CONFIRMAR CARLOS] Si el `/var/www/syntidev/deploy.sh` antiguo del VPS llegó a ejecutarse, y con qué comandos se publicó la v2.
- [POR CONFIRMAR CARLOS] PM2 `syntidev` en `127.0.0.1:3005`, vhost de Nginx, certificado Let's Encrypt (vence 2027-02-17) y Cloudflare en DNS only: anotado el 2026-11-19, sin reverificar (no hubo acceso al VPS).
- [POR CONFIRMAR CARLOS] Sitio viejo en Hostinger (82.198.236.90) como respaldo: rollback devolviendo el registro A de synti.dev a esa IP.

**Base de datos**
- Aún no hay esquema Prisma en el repo (`prisma/` solo tiene `.gitkeep`). Prevista: MySQL 8.0 del VPS, base `syntidev`, usuario `syntidev_app`.

## Regla del Policía

```
F0 Fundación (scaffold + tokens + deploy esqueleto)   ✅ certificada
F1 Sitio público (secciones + movimiento)             🟢 en producción · pendiente aprobación visual final
F2 La esponja (registro de visitas, eventos, leads)   🔒
F3 Panel privado (/panel)                              🔒
F4 Calidad + corte de DNS desde Hostinger             🔒
```

## Fases

### F0 — Fundación
Astro 7 + node adapter + TS strict + tokens.css + fuentes autoalojadas + estructura de carpetas + `src/content/` con textos `[PENDIENTE]` + página vacía con layout base + deploy esqueleto en VPS.
**Cierra cuando:** `npm run build` limpio, la home vacía responde en el VPS con SSL, 0 KB de JS en el público.

### F1 — Sitio público
Secciones como componentes `.astro`: Header · Hero (horizonte) · Quién está detrás (firma + oficios) · Cómo trabajamos (pasos + formas) · Cuaderno de campo (entradas de casos) · Piezas probadas · Principio + acción social · Contacto · Footer. Los 7 movimientos firma de BRAND_OLA.
**Cierra cuando:** captura 1440px y 390px aprobadas por Carlos, presupuesto de rendimiento cumplido, `prefers-reduced-motion` verificado.

### F2 — La esponja
Prisma: `Visit`, `Event`, `Lead`, `WaClick`. Endpoints: `POST /api/e` (eventos con `sendBeacon`), `POST /api/lead`, `GET /go/wa` (registra y redirige a WhatsApp con código). Filtro de bots, IP con hash, consentimiento. Aviso de lead nuevo por n8n.
**Cierra cuando:** un lead real de prueba aparece en la base con su fuente, y el aviso llega.

### F3 — Panel
`/panel` con login de un usuario (sesión en cookie firmada, contraseña con argon2). Embudo de leads (nuevo → contactado → visita → propuesta → cliente / descartado), tablero de visitas y fuentes, detalle de cada lead con su recorrido.
**Cierra cuando:** Carlos opera un lead real de principio a fin sin abrir el correo.

### F4 — Calidad y lanzamiento
Auditoría CLI-C, Playwright completo, Lighthouse, SEO (sitemap, OG, schema Organization), política de privacidad, corte de DNS de Hostinger al VPS.

## Pendientes operativos

- Reactivar proxy de Cloudflare con SSL Full (strict)
- Primera ejecución real de `scripts/deploy.sh` en el VPS (tras el merge de `chore/maquinaria`)
- finca.synti.dev (HTML estático) sigue en Hostinger vía comodín: migrar al VPS antes de dar de baja Hostinger
- Certificados vencidos ajenos en el VPS (lleva.app-0001, ordena.menu, socialia, syntiweb.com-0001)
- F2: la esponja debe leer la IP real desde CF-Connecting-IP cuando el proxy esté activo

## Decisiones abiertas (Carlos)

1. Texto definitivo de la cita firmada
2. Dirección del pie de página
3. Fotos reales para hero y casos
4. Qué casos entran al "cuaderno de campo" y si alguno puede ir con nombre (permiso escrito)
