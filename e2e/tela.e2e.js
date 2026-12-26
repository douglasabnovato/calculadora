/*
 * tela.e2e.js · tamanho da calculadora, área de toque e largura da página (#59).
 */
const { test, expect } = require("@playwright/test");

const calc = (page) => page.getByRole("region", { name: "Calculadora" });
const semRolagemLateral = (page) => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);

test("tela larga: calculadora de 440 px no meio, com 260 px livres ou mais de cada lado", async ({ page }) => {
  for (const [width, height] of [[1280, 800], [1920, 1080]]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const caixa = await calc(page).boundingBox();
    expect(Math.round(caixa.width)).toBe(440);
    expect(Math.abs(caixa.x + caixa.width / 2 - width / 2)).toBeLessThanOrEqual(1);
    expect(caixa.x).toBeGreaterThanOrEqual(260);
    expect(await page.evaluate(() => document.documentElement.scrollHeight <= window.innerHeight)).toBe(true);
  }
});

test("celular: sem rolagem lateral, e os botões têm 44 px ou mais", async ({ page }) => {
  for (const width of [320, 375]) {
    await page.setViewportSize({ width, height: 700 });
    await page.goto("/");
    expect(await semRolagemLateral(page)).toBe(true);
    for (const botao of await page.getByRole("button").all()) {
      const { width: largura, height: altura } = await botao.boundingBox();
      expect(largura).toBeGreaterThanOrEqual(44);
      expect(altura).toBeGreaterThanOrEqual(44);
    }
  }
});

test("a 320 px, com a letra reserva mais larga, o cabeçalho cabe na tela", async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (rota) => rota.abort());
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/");
  await page.addStyleTag({ content: '* { font-family: Verdana, "DejaVu Sans" !important; }' });
  for (const nome of ["Usar tema escuro", "Usar tema claro"]) {
    const botao = page.getByRole("button", { name: nome });
    await expect(botao).toBeVisible();
    expect(await semRolagemLateral(page)).toBe(true);
    await botao.click();
  }
});

test("a 320 px, conta comprida e aviso de erro da cópia cabem no visor", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(Navigator.prototype, "clipboard", { get: () => undefined, configurable: true });
  });
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/");
  for (const key of [..."123456789012", "+", ..."123456789012", "F9"]) await page.keyboard.press(key);
  await page.getByRole("button", { name: "Copiar resultado" }).click();
  await expect(page.locator(".display-status")).toContainText("Não foi possível copiar");
  const cabe = await page.locator(".display").evaluate((el) => el.scrollHeight <= el.clientHeight && el.scrollWidth <= el.clientWidth);
  expect(cabe).toBe(true);
  expect(await semRolagemLateral(page)).toBe(true);
});
/* fim de tela.e2e.js */
