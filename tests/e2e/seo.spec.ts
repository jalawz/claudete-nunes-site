import { test, expect } from '@playwright/test';
import { seedConsent } from './helpers';

test.beforeEach(async ({ page }) => {
  await seedConsent(page);
});

test('robots.txt existe e aponta o sitemap', async ({ request }) => {
  const res = await request.get('/robots.txt');
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toContain('User-agent: *');
  expect(body).toContain('Sitemap:');
});

test('sitemap-index.xml existe', async ({ request }) => {
  const res = await request.get('/sitemap-index.xml');
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toContain('<urlset');
});

test('página 404 customizada retorna status 404', async ({ page }) => {
  const res = await page.goto('/pagina-que-nao-existe/');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Página Não Encontrada');
});

test('página de privacidade carrega', async ({ page }) => {
  const res = await page.goto('/privacidade/');
  expect(res?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Política de Privacidade');
});

test('página psicóloga online carrega', async ({ page }) => {
  const res = await page.goto('/psicologaonline/');
  expect(res?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});
