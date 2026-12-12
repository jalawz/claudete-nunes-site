import { test, expect } from '@playwright/test';
import { seedConsent } from './helpers';

test.beforeEach(async ({ page }) => {
  await seedConsent(page);
  await page.goto('/');
});

test('envio vazio é bloqueado pela validação', async ({ page }) => {
  const form = page.locator('.contact-form');
  await expect(form).toBeVisible();

  await form.locator('button[type="submit"]').click();

  await expect(page.locator('#name')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#name')).toBeFocused();
  await expect(form.locator('.form-error').first()).toContainText('obrigatório');
  await expect(page.locator('#consent-lgpd')).toHaveAttribute('aria-invalid', 'true');
});

test('envio válido mostra mensagem de sucesso e limpa o formulário', async ({ page }) => {
  await page.route('https://formspree.io/**', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }),
  );

  const form = page.locator('.contact-form');
  await form.locator('#name').fill('Maria Teste');
  await form.locator('#email').fill('maria@example.com');
  await form.locator('#phone').fill('(11) 99999-9999');
  await form.locator('#subject').selectOption('agendamento');
  await form.locator('#message').fill('Olá, gostaria de agendar uma sessão.');
  await form.locator('#consent-lgpd').check();

  await form.locator('button[type="submit"]').click();

  await expect(page.locator('.form-status.success')).toBeVisible();
  await expect(page.locator('.form-status.success')).toContainText('Obrigado');
  await expect(form.locator('#name')).toHaveValue('');
  await expect(page).toHaveURL(/\/$/);
});

test('erro no servidor mostra mensagem amigável', async ({ page }) => {
  await page.route('https://formspree.io/**', (route) =>
    route.fulfill({ status: 500, contentType: 'application/json', body: '{"errors":[]}' }),
  );

  const form = page.locator('.contact-form');
  await form.locator('#name').fill('Maria Teste');
  await form.locator('#email').fill('maria@example.com');
  await form.locator('#subject').selectOption('duvida');
  await form.locator('#message').fill('Tenho uma dúvida.');
  await form.locator('#consent-lgpd').check();

  await form.locator('button[type="submit"]').click();

  await expect(page.locator('.form-status.error')).toBeVisible();
  await expect(page.locator('.form-status.error')).toContainText('não foi possível');
});

test('e-mail inválido é rejeitado', async ({ page }) => {
  const form = page.locator('.contact-form');
  await form.locator('#name').fill('Maria Teste');
  await form.locator('#email').fill('email-invalido');
  await form.locator('#email').blur();

  await expect(page.locator('#email')).toHaveAttribute('aria-invalid', 'true');
});
