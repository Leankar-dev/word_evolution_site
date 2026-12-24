import { expect, test, type Page } from '@playwright/test';

const lightBackground = 'rgb(237, 242, 252)';
const darkBackground = 'rgb(10, 14, 31)';

test.use({ viewport: { width: 1280, height: 800 } });

async function choose(page: Page, option: string) {
  await page.locator('[data-theme-picker] summary').click();
  await page.locator('[data-theme-picker]').getByRole('button', { name: option, exact: true }).click();
}

test('follows the system theme by default', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');

  await expect(page.locator('body')).toHaveCSS('background-color', darkBackground);
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
});

test('remembers a manual choice until the visitor returns to automatic', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');

  await choose(page, 'Escuro');
  await expect(page.locator('body')).toHaveCSS('background-color', darkBackground);
  await expect(page.locator('[data-theme-picker] summary')).toHaveAttribute('aria-label', 'Tema: escuro');
  await page.reload();
  await expect(page.locator('body')).toHaveCSS('background-color', darkBackground);
  await expect(page.locator('meta[name="theme-color"]').first()).toHaveAttribute('content', '#0B1736');

  await choose(page, 'Automático');
  await expect(page.locator('body')).toHaveCSS('background-color', lightBackground);
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
});

test('applies the saved theme before the page is drawn', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.addInitScript(() => {
    localStorage.setItem('we-theme', 'dark');
    new MutationObserver((_, observer) => {
      if (!document.body) return;
      observer.disconnect();
      Object.assign(window, { themeAtFirstPaint: document.documentElement.dataset.theme });
    }).observe(document, { childList: true, subtree: true });
  });
  await page.goto('/');

  expect(await page.evaluate(() => (window as unknown as { themeAtFirstPaint: string }).themeAtFirstPaint)).toBe('dark');
});

test('keeps working when storage is blocked', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('blocked', 'SecurityError');
      },
    });
  });
  await page.goto('/');
  await choose(page, 'Escuro');

  await expect(page.locator('body')).toHaveCSS('background-color', darkBackground);
});

test('changes the theme from the mobile menu', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Abrir menu' }).click();
  const dark = page.locator('[data-theme-segments]').getByRole('button', { name: 'Escuro' });
  await dark.click();

  await expect(page.locator('body')).toHaveCSS('background-color', darkBackground);
  await expect(dark).toHaveAttribute('aria-pressed', 'true');
});

test('closes the theme picker with Escape', async ({ page }) => {
  await page.goto('/');
  const summary = page.locator('[data-theme-picker] summary');

  await summary.click();
  await page.keyboard.press('Escape');

  await expect(page.locator('[data-theme-picker]')).not.toHaveAttribute('open');
  await expect(summary).toBeFocused();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });

  test('keeps the system theme, the navigation and the languages', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    const banner = page.getByRole('banner');

    await expect(page.locator('body')).toHaveCSS('background-color', darkBackground);
    await expect(banner.getByRole('link', { name: 'Como jogar' })).toBeVisible();
    await expect(banner.getByRole('link', { name: 'Français' })).toBeVisible();
    await expect(banner.locator('[data-theme-segments]')).toBeHidden();
  });
});
