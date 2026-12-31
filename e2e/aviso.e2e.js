/*
 * aviso.e2e.js · aviso para quem usa um navegador que não consegue abrir a calculadora.
 * O navegador antigo é simulado trocando o JavaScript do site por um código com erro de sintaxe.
 */
const { test, expect } = require("@playwright/test");
const { AxeBuilder } = require("@axe-core/playwright");

const aviso = (page) => page.locator("#aviso-navegador");

for (const width of [320, 1280]) {
  test(`JavaScript que o navegador não entende: o aviso aparece e cabe em ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.route("**/static/*.js", (route) =>
      route.fulfill({ contentType: "text/javascript", body: "sintaxe que o navegador não entende" })
    );
    await page.goto("/");
    await expect(aviso(page)).toBeVisible();
    await expect(aviso(page)).toContainText("atualize o navegador");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    const { violations } = await new AxeBuilder({ page }).include("#aviso-navegador").analyze();
    expect(violations.map((v) => v.id)).toEqual([]);
  });
}

test("navegador atual: o aviso não aparece", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".workspace")).toBeVisible();
  await page.waitForTimeout(2500);
  await expect(aviso(page)).toBeHidden();
});
test("montagem atrasada: o aviso sai quando a página abre", async ({ page }) => {
  await page.route("**/static/*.js", (route) => route.fulfill({ contentType: "text/javascript", body: "" }));
  await page.goto("/");
  await expect(aviso(page)).toBeVisible({ timeout: 10000 });
  await page.evaluate(() => {
    document.getElementById("root").innerHTML = '<div class="workspace"></div>';
  });
  await expect(aviso(page)).toBeHidden();
});
/* fim de aviso.e2e.js */
