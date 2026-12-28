import { expect, test } from '@playwright/test';
import { findForbidden } from '../forbidden';

const versions = [
  { path: '/', badge: 'Disponível no Google Play' },
  { path: '/en/', badge: 'Get it on Google Play' },
  { path: '/es/', badge: 'Disponible en Google Play' },
  { path: '/fr/', badge: 'Disponible sur Google Play' },
  { path: '/it/', badge: 'Disponibile su Google Play' },
];
const sections = [
  'play', 'levels', 'categories', 'progress', 'privacy', 'gallery', 'video', 'requirements', 'about', 'faq',
];

for (const { path, badge } of versions) {
  test.describe(path, () => {
    test('shows the store badge without scrolling on a small phone', async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 640 });
      await page.goto(path);
      const image = page.locator('[data-play-badge="hero"]').getByRole('img', { name: badge });

      await expect(image).toBeInViewport({ ratio: 1 });
      expect(await image.evaluate((element: HTMLImageElement) => element.decode().then(() => element.naturalWidth))).toBeGreaterThan(0);
    });

    test('has every section, once and in order', async ({ page }) => {
      await page.goto(path);

      expect(await page.locator('main section[id]').evaluateAll((items) => items.map(({ id }) => id))).toEqual(sections);
      await expect(page.locator('[data-play-badge="final"]')).toBeVisible();
      await expect(page.locator('#categories li')).toHaveCount(10);
      await expect(page.locator('#levels li')).toHaveCount(3);
    });

    test('warns that the app opens in Portuguese only outside pt-BR', async ({ page }) => {
      await page.goto(path);

      await expect(page.locator('[data-language-notice]')).toHaveCount(path === '/' ? 0 : 1);
    });

    test('offers the video with a transcript and no autoplay', async ({ page, request }) => {
      await page.goto(path);
      const video = page.locator('#video video');

      await expect(video).toHaveAttribute('controls');
      await expect(video).toHaveAttribute('playsinline');
      await expect(video).not.toHaveAttribute('autoplay');
      await expect(page.locator('[data-transcript] li')).toHaveCount(12);
      for (const file of [await video.getAttribute('poster'), await video.locator('source').getAttribute('src')]) {
        expect((await request.head(file!)).status(), file!).toBe(200);
      }
    });

    test('makes no forbidden claim and leaves no template mark', async ({ page }) => {
      await page.goto(path);
      const text = await page.evaluate(() => {
        const copy = document.body.cloneNode(true) as HTMLElement;
        copy.querySelectorAll('script, style').forEach((element) => element.remove());
        const labels = [...copy.querySelectorAll('[alt], [aria-label]')].map(
          (element) => element.getAttribute('alt') ?? element.getAttribute('aria-label'),
        );
        return [copy.textContent, ...labels].join('\n');
      });

      expect(findForbidden(text)).toEqual([]);
      expect(text).not.toMatch(/\{\w+\}|undefined|NaN/);
    });
  });
}
