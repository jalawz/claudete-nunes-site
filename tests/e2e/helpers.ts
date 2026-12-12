import type { Page } from '@playwright/test';

export const WHATSAPP_NUMBER = '5511981847166';

/**
 * Injeta um consentimento de cookies salvo antes da navegação.
 * Com `analytics: false` o banner fica oculto e nenhum script externo carrega.
 */
export async function seedConsent(page: Page, analytics = false) {
  await page.addInitScript((allowAnalytics) => {
    localStorage.setItem(
      'cookie-consent',
      JSON.stringify({
        version: 1,
        timestamp: new Date().toISOString(),
        categories: { necessary: true, analytics: allowAnalytics },
      }),
    );
  }, analytics);
}

/** Garante que não há consentimento salvo (banner deve aparecer). */
export async function clearConsent(page: Page) {
  await page.addInitScript(() => {
    localStorage.removeItem('cookie-consent');
  });
}
