import { expect, test } from '@playwright/test';

for (const viewport of [
  { name: 'móvil', width: 320, height: 700 },
  { name: 'escritorio', width: 1280, height: 800 },
]) {
  test(`la página es usable en ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({
      width: viewport.width,
      height: viewport.height,
    });
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      ),
    ).toBe(true);
  });
}
