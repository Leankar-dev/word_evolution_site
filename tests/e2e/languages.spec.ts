import { expect, test } from '@playwright/test';

const origin = 'http://localhost:4321';
const versions = [
  { prefix: '', lang: 'pt-BR', label: 'Português (Brasil)' },
  { prefix: '/en', lang: 'en', label: 'English' },
  { prefix: '/es', lang: 'es', label: 'Español' },
  { prefix: '/fr', lang: 'fr', label: 'Français' },
  { prefix: '/it', lang: 'it', label: 'Italiano' },
];
const pages = ['/', '/how-to-play/', '/faq/', '/support/'];

for (const path of pages) {
  test(`${path} names itself and its translations to search engines`, async ({ page }) => {
    const alternates = [
      ...versions.map(({ prefix, lang }) => [lang, origin + prefix + path]),
      ['x-default', origin + path],
    ];

    for (const { prefix } of versions) {
      await page.goto(prefix + path);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', origin + prefix + path);
      expect(
        await page
          .locator('link[rel="alternate"][hreflang]')
          .evaluateAll((all) => all.map((link) => [link.getAttribute('hreflang'), link.getAttribute('href')])),
      ).toEqual(alternates);
    }
  });

  test(`${path} stays on the same page when the language changes`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(path);

    for (const { prefix, lang, label } of [...versions.slice(1), versions[0]!]) {
      await page.locator('[data-language-picker] summary').click();
      await page.locator('[data-language-picker]').getByRole('link', { name: label }).click();
      await expect(page).toHaveURL(prefix + path);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
    }
  });
}

test('the 404 page has no address of its own for search engines', async ({ page }) => {
  await page.goto('/missing-page/');

  await expect(page.locator('link[rel="canonical"], link[rel="alternate"]')).toHaveCount(0);
});

test.describe('with the browser in another language', () => {
  test.use({ locale: 'fr-FR' });

  test('does not redirect', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveURL('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  });
});
