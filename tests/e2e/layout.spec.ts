import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const versions = [
  { path: '/', locale: 'pt-br', home: 'https://leankar.dev/', policy: 'política-de-privacidade--word-evolution', menu: 'Abrir menu' },
  { path: '/en/', locale: 'en', home: 'https://leankar.dev/en/', policy: 'privacy-policy--word-evolution', menu: 'Open menu' },
  { path: '/es/', locale: 'es', home: 'https://leankar.dev/es/', policy: 'política-de-privacidad--word-evolution', menu: 'Abrir menú' },
  { path: '/fr/', locale: 'fr', home: 'https://leankar.dev/en/', policy: 'politique-de-confidentialité--word-evolution', menu: 'Ouvrir le menu' },
  { path: '/it/', locale: 'it', home: 'https://leankar.dev/en/', policy: 'informativa-sulla-privacy--word-evolution', menu: 'Apri il menu' },
];
const widths = [320, 360, 768, 1024, 1440];

const overflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

for (const { path, locale, home, policy, menu } of versions) {
  test.describe(path, () => {
    test('links the main site first, the policy and the tagged store', async ({ page }) => {
      await page.goto(path);
      const first = page.locator('header a').first();

      await expect(first).toHaveAttribute('href', home);
      await expect(first).not.toHaveAttribute('target', '_blank');
      await expect(first.getByRole('img', { name: 'Leankar.dev' })).toBeVisible();
      await expect(page.locator('[data-privacy-link]')).toHaveAttribute(
        'href',
        `https://leankar-dev.github.io/word_evolution_privacy_policy/#${policy}`,
      );

      const stores = await page
        .locator('a[href^="https://play.google.com"]')
        .evaluateAll((links) => links.map((link) => new URL((link as HTMLAnchorElement).href).searchParams.get('referrer')));
      expect(stores.length).toBeGreaterThan(0);
      for (const referrer of stores) {
        expect(referrer).toMatch(
          new RegExp(`^utm_source=wordevolution_site&utm_medium=web&utm_campaign=(header|hero|demo|final)&utm_content=${locale}$`),
        );
      }
    });

    test('keeps the header in one row without scrolling sideways', async ({ page }) => {
      await page.goto(path);

      for (const width of widths) {
        await page.setViewportSize({ width, height: 700 });
        const logo = (await page.locator('[data-leankar-link]').boundingBox())!;

        expect(await overflow(page), `${width}px`).toBe(0);
        expect((await page.locator('header').boundingBox())!.height, `${width}px`).toBeLessThanOrEqual(80);
        expect([logo.width, logo.height], `${width}px`).toEqual(width < 360 ? [64, 50] : [72, 56]);
      }
    });

    test('does not scroll sideways with the text at 200%', async ({ page }) => {
      await page.goto(path);
      await page.addStyleTag({ content: 'html { font-size: 200% }' });

      for (const width of [320, 1024, 1440]) {
        await page.setViewportSize({ width, height: 700 });
        expect(await overflow(page), `${width}px`).toBe(0);
      }
      await page.setViewportSize({ width: 320, height: 700 });
      await page.getByRole('button', { name: menu }).click();
      expect(await overflow(page)).toBe(0);
      expect(
        await page.locator('[data-site-menu]').evaluate((element) => element.scrollWidth - element.clientWidth),
      ).toBe(0);
    });

    for (const scheme of ['light', 'dark'] as const) {
      test(`has no accessibility violations in the ${scheme} theme`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme });
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto(path);
        await page.getByRole('button', { name: menu }).click();
        expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

        await page.setViewportSize({ width: 1280, height: 844 });
        await page.locator('[data-theme-picker] summary').click();
        expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      });
    }
  });
}

test('collapses the navigation on narrow screens and returns focus on Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Abrir menu' });
  const link = page.getByRole('banner').getByRole('link', { name: 'Como jogar' });

  await expect(link).toBeHidden();
  await toggle.click();
  await expect(link).toBeVisible();
  await expect(page.getByRole('button', { name: 'Fechar menu' })).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(link).toBeHidden();
  await expect(toggle).toBeFocused();
});

test('shows the navigation on wide screens', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  const banner = page.getByRole('banner');

  await expect(banner.getByRole('link', { name: 'Como jogar' })).toBeVisible();
  await expect(banner.getByRole('link', { name: 'Suporte' })).toBeHidden();
  await expect(banner.getByRole('button', { name: 'Abrir menu' })).toBeHidden();
});

test('keeps the anchor when changing language', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/#play');
  await page.locator('[data-language-picker] summary').click();
  await page.locator('[data-language-picker]').getByRole('link', { name: 'English' }).click();

  await expect(page).toHaveURL('/en/#play');
});

test('changes language from the mobile menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Abrir menu' }).click();
  await page.getByRole('banner').getByRole('link', { name: 'Français' }).click();

  await expect(page).toHaveURL('/fr/');
});

test('skips to the content from the keyboard', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'Safari only tabs to links when the reader enables it');
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Pular para o conteúdo' })).toBeFocused();
  await page.keyboard.press('Enter');

  await expect(page.locator('main')).toBeFocused();
});
