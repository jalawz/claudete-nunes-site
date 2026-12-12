import { test, expect } from '@playwright/test';
import { seedConsent } from './helpers';

test.use({ viewport: { width: 390, height: 844 } });

test.beforeEach(async ({ page }) => {
  await seedConsent(page);
  await page.goto('/');
});

test('menu mobile abre com clique e fecha com Escape', async ({ page }) => {
  const btn = page.locator('.mobile-menu-btn');
  const menu = page.locator('#mobile-menu');

  await expect(btn).toBeVisible();
  await expect(btn).toHaveAttribute('aria-expanded', 'false');
  await expect(menu).toBeHidden();

  await btn.click();
  await expect(btn).toHaveAttribute('aria-expanded', 'true');
  await expect(menu).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(btn).toHaveAttribute('aria-expanded', 'false');
  await expect(menu).toBeHidden();
  await expect(btn).toBeFocused();
});

test('clicar em um link fecha o menu', async ({ page }) => {
  const btn = page.locator('.mobile-menu-btn');
  await btn.click();
  await expect(btn).toHaveAttribute('aria-expanded', 'true');

  await page.locator('#mobile-menu').getByRole('link', { name: 'Especialidades' }).click();
  await expect(btn).toHaveAttribute('aria-expanded', 'false');
});
