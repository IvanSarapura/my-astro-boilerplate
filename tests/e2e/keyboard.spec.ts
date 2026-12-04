import { expect, test } from '@playwright/test';

test('los enlaces principales se alcanzan mediante el teclado', async ({
  page,
}) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Explorar la documentación de Astro' }),
  ).toBeFocused();
});
