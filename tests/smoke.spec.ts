import { expect, test } from '@playwright/test';

test('la home responde 200 y tiene un solo h1', async ({ page }) => {
  const respuesta = await page.goto('/');
  expect(respuesta?.status()).toBe(200);
  await expect(page.locator('h1')).toHaveCount(1);
});

test('a 390px no hay scroll horizontal', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(sobra).toBeLessThanOrEqual(0);
});

test('con movimiento reducido todo el contenido se ve sin esperar', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  // Texto que está maquetado (no display:none) pero invisible por opacity o visibility
  const ocultos = await page.evaluate(() =>
    [...document.querySelectorAll('body *')]
      // Lo que la propia página saca del foco o del lector está oculto a propósito
      .filter((e) => !e.closest('[aria-hidden="true"], [tabindex="-1"]'))
      .filter((e) => [...e.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim()))
      .filter((e) => e.checkVisibility() && !e.checkVisibility({ opacityProperty: true, visibilityProperty: true }))
      .map((e) => e.textContent?.trim().slice(0, 60)),
  );
  expect(ocultos).toEqual([]);
});

test('ningún enlace interno apunta a un ancla inexistente', async ({ page }) => {
  await page.goto('/');
  const rotas = await page.evaluate(() =>
    [...document.querySelectorAll('a[href^="#"], a[href^="/#"]')]
      .map((a) => a.getAttribute('href') ?? '')
      .filter((href) => {
        const id = decodeURIComponent(href.slice(href.indexOf('#') + 1));
        return id !== '' && !document.getElementById(id);
      }),
  );
  expect(rotas).toEqual([]);
});

for (const ancho of [1440, 390]) {
  test(`captura de página completa a ${ancho}px`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `tests/capturas/home-${ancho}.png`, fullPage: true });
  });
}

test('el mostrador responde: al elegir un problema cambia la solución', async ({ page }) => {
  await page.goto('/');
  const visible = () =>
    page.evaluate(() =>
      [...document.querySelectorAll('.mostrador .ficha')]
        .filter((f) => getComputedStyle(f).visibility === 'visible')
        .map((f) => f.querySelector('h2')?.textContent),
    );
  await page.locator('.mostrador label.voz[data-n="3"]').click();
  await expect.poll(visible).toEqual(['Kredix']);
  await page.keyboard.press('ArrowDown');
  await expect.poll(visible).toEqual(['MecaFlow']);
});

for (const sala of ['soluciones', 'casos', 'cuaderno', 'quien']) {
  test(`la sala /${sala} responde 200, tiene un solo h1 y no desborda a 390px`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const respuesta = await page.goto(`/${sala}`);
    expect(respuesta?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(sobra).toBeLessThanOrEqual(0);
    const rotas = await page.evaluate(() =>
      [...document.querySelectorAll('a[href^="#"]')]
        .map((a) => a.getAttribute('href') ?? '')
        .filter((href) => href.length > 1 && !document.getElementById(decodeURIComponent(href.slice(1)))),
    );
    expect(rotas).toEqual([]);
  });
}
