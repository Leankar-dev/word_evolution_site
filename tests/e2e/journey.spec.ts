import { expect, test, type Locator, type Page } from '@playwright/test';

const cell = (page: Page, row: number, col: number) => page.locator(`[data-cell][data-row="${row}"][data-col="${col}"]`);

const overflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

async function openMenuIfCollapsed(page: Page, press: (target: Locator) => Promise<void>) {
  const toggle = page.getByRole('banner').getByRole('button', { name: 'Abrir menu' });
  if (await toggle.isVisible()) await press(toggle);
}

test('plays, reads the rules, looks for help and changes language', async ({ page, hasTouch }) => {
  const press = (target: Locator) => (hasTouch ? target.tap() : target.click());

  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Caça-palavras com um tabuleiro novo a cada partida');
  await expect(page.locator('[data-leankar-link]')).toBeVisible();

  await press(page.getByRole('link', { name: 'Jogar aqui mesmo' }));
  await expect(page).toHaveURL('/#play');
  await expect(page.locator('[data-demo][data-ready]')).toBeVisible();
  await press(cell(page, 9, 2));
  await press(cell(page, 9, 9));
  await expect(page.locator('[data-word="PAPAGAIO"][data-found]')).toBeVisible();
  await press(page.locator('[data-demo-new]').first());
  await expect(page.locator('[data-word][data-found]')).toHaveCount(0);
  expect(await overflow(page)).toBe(0);

  await openMenuIfCollapsed(page, press);
  await press(page.getByRole('banner').getByRole('link', { name: 'Como jogar' }));
  await expect(page).toHaveURL('/how-to-play/');
  await press(page.getByRole('navigation', { name: 'Nesta página' }).getByRole('link', { name: 'Os sete títulos' }));
  await expect(page).toHaveURL('/how-to-play/#titles');
  await expect(page.getByRole('heading', { name: 'Os sete títulos' })).toBeInViewport();
  expect(await overflow(page)).toBe(0);

  await press(page.getByRole('contentinfo').getByRole('link', { name: 'FAQ' }));
  await expect(page).toHaveURL('/faq/');
  const question = page.locator('main details').first();
  await press(question.locator('summary'));
  await expect(question.locator('p')).toBeVisible();
  expect(await overflow(page)).toBe(0);

  await press(page.getByRole('contentinfo').getByRole('link', { name: 'Suporte' }));
  await expect(page).toHaveURL('/support/');
  await expect(page.locator('[data-support-button]')).toBeVisible();

  await openMenuIfCollapsed(page, press);
  const picker = page.locator('[data-language-picker] summary');
  if (await picker.isVisible()) await press(picker);
  await press(page.getByRole('banner').getByRole('link', { name: 'Italiano' }).filter({ visible: true }));
  await expect(page).toHaveURL('/it/support/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'it');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Assistenza');
  expect(await overflow(page)).toBe(0);
});

test('opens the transcript and leaves the video still', async ({ page, hasTouch }) => {
  await page.goto('/#video');
  const summary = page.locator('#video summary');

  await expect(page.locator('#video video')).not.toHaveAttribute('autoplay');
  await (hasTouch ? summary.tap() : summary.click());
  await expect(page.locator('[data-transcript]')).toBeVisible();
});

test('sends every store link to Google Play in a new tab', async ({ page }) => {
  await page.goto('/');
  const links = page.locator('a[href^="https://play.google.com/"]');

  expect(await links.count()).toBeGreaterThan(1);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
  }
});
