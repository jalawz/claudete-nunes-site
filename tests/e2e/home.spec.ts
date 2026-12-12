import { test, expect } from '@playwright/test';
import { seedConsent } from './helpers';

test.beforeEach(async ({ page }) => {
  await seedConsent(page);
  await page.goto('/');
});

test('home carrega com título e hero', async ({ page }) => {
  await expect(page).toHaveTitle(/Psicóloga Claudete Nunes/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Psicoterapia');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    /claudetenunes\.com/,
  );
});

test('dados estruturados JSON-LD são válidos', async ({ page }) => {
  const scripts = page.locator('script[type="application/ld+json"]');
  const count = await scripts.count();
  expect(count).toBeGreaterThan(0);

  for (let i = 0; i < count; i++) {
    const raw = await scripts.nth(i).textContent();
    expect(raw).toBeTruthy();
    expect(() => JSON.parse(raw as string)).not.toThrow();
  }
});

test('metas de SEO/Open Graph presentes', async ({ page }) => {
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /.+/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /.+/);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    'content',
    'summary_large_image',
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');
});

test('seções principais estão presentes', async ({ page }) => {
  for (const id of ['especialidades', 'sobre', 'contato']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});
