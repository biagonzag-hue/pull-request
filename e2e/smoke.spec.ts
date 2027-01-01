import { expect, test } from '@playwright/test';

test('tela inicial abre com manifest pt-BR e service worker registrado', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1, name: 'Pull Request' })).toBeVisible();
  await expect(page.getByText('Adicionar à Tela de Início')).toBeVisible();

  const manifestHref = await page.locator('link[rel="manifest"]').getAttribute('href');
  expect(manifestHref).toBeTruthy();

  const manifestResponse = await page.request.get(manifestHref ?? '/manifest.webmanifest');
  expect(manifestResponse.ok()).toBe(true);

  const manifest = (await manifestResponse.json()) as {
    name?: string;
    lang?: string;
    display?: string;
  };
  expect(manifest.name).toBe('Pull Request');
  expect(manifest.lang).toBe('pt-BR');
  expect(manifest.display).toBe('standalone');

  await expect
    .poll(async () =>
      page.evaluate(async () => {
        if (!('serviceWorker' in navigator)) {
          return false;
        }
        const registration = await navigator.serviceWorker.getRegistration();
        return Boolean(registration);
      }),
    )
    .toBe(true);
});
