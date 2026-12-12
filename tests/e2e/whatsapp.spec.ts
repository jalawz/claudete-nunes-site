import { test, expect } from '@playwright/test';
import { seedConsent, WHATSAPP_NUMBER } from './helpers';

test.beforeEach(async ({ page }) => {
  await seedConsent(page);
  await page.goto('/');
});

test('todos os links de WhatsApp apontam para o número correto', async ({ page }) => {
  const links = page.locator(`a[href*="wa.me/${WHATSAPP_NUMBER}"]`);
  const count = await links.count();
  expect(count).toBeGreaterThan(0);

  for (let i = 0; i < count; i++) {
    const link = links.nth(i);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
  }
});

test('CTA do hero leva mensagem pré-preenchida', async ({ page }) => {
  const cta = page.locator('.hero-actions a[href*="wa.me"]');
  const href = await cta.getAttribute('href');
  expect(href).toContain('text=');
  expect(decodeURIComponent(href as string)).toContain('Olá Claudete');
});

test('botão flutuante de WhatsApp está presente e correto', async ({ page }) => {
  const float = page.locator('.whatsapp-float a');
  await expect(float).toHaveAttribute('href', new RegExp(`wa\\.me/${WHATSAPP_NUMBER}`));
  await expect(float).toHaveAttribute('target', '_blank');
  await expect(float).toHaveAttribute('aria-label', /WhatsApp/i);
});
