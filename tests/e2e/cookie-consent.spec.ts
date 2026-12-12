import { test, expect } from '@playwright/test';

// Cada teste roda em um contexto novo => localStorage vazio (banner deve aparecer).
test.beforeEach(async ({ page }) => {
  // Evita requisição real ao GA quando o consentimento de analytics é aceito
  await page.route('https://www.googletagmanager.com/**', (route) => route.abort());
  await page.goto('/');
});

test('banner aparece sem consentimento salvo', async ({ page }) => {
  const banner = page.locator('#cookie-banner');
  await expect(banner).toHaveClass(/is-visible/, { timeout: 5000 });
});

test('rejeitar salva apenas cookies necessários', async ({ page }) => {
  const banner = page.locator('#cookie-banner');
  await expect(banner).toHaveClass(/is-visible/, { timeout: 5000 });

  await page.locator('#cookie-reject').click();
  await expect(banner).not.toHaveClass(/is-visible/);

  const consent = await page.evaluate(() => JSON.parse(localStorage.getItem('cookie-consent')!));
  expect(consent.version).toBe(1);
  expect(consent.categories).toEqual({ necessary: true });
});

test('aceitar salva analytics', async ({ page }) => {
  const banner = page.locator('#cookie-banner');
  await expect(banner).toHaveClass(/is-visible/, { timeout: 5000 });

  await page.locator('#cookie-accept').click();
  await expect(banner).not.toHaveClass(/is-visible/);

  const consent = await page.evaluate(() => JSON.parse(localStorage.getItem('cookie-consent')!));
  expect(consent.categories.necessary).toBe(true);
  expect(consent.categories.analytics).toBe(true);
});

test('consentimento persiste após recarregar', async ({ page }) => {
  const banner = page.locator('#cookie-banner');
  await expect(banner).toHaveClass(/is-visible/, { timeout: 5000 });
  await page.locator('#cookie-accept').click();

  await page.reload();
  // dá tempo do setTimeout(500ms) do banner, caso ele fosse aparecer
  await page.waitForTimeout(800);
  await expect(banner).not.toHaveClass(/is-visible/);
});

test('detalhes abrem e fecham com Escape', async ({ page }) => {
  const banner = page.locator('#cookie-banner');
  await expect(banner).toHaveClass(/is-visible/, { timeout: 5000 });

  const toggle = page.locator('#cookie-details-toggle');
  const details = page.locator('#cookie-details');

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(details).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(details).toBeHidden();
});

test('botão de preferências no footer reabre o banner', async ({ page }) => {
  const banner = page.locator('#cookie-banner');
  await expect(banner).toHaveClass(/is-visible/, { timeout: 5000 });

  await page.locator('#cookie-accept').click();
  await expect(banner).not.toHaveClass(/is-visible/);

  await page.locator('.footer-cookie-prefs').click();
  await expect(banner).toHaveClass(/is-visible/);
});
