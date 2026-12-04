import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('la página principal se sirve y muestra su contenido', async ({
  page,
}) => {
  const response = await page.goto('/');
  expect(response?.ok()).toBeTruthy();
  await expect(page).toHaveTitle('Tu próximo proyecto');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    'Una página inicial para comenzar un nuevo proyecto web.',
  );
  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Explorar la documentación de Astro' }),
  ).toHaveAttribute('href', 'https://docs.astro.build/es/');
});

test('la página principal supera las comprobaciones automáticas de accesibilidad', async ({
  page,
}) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
