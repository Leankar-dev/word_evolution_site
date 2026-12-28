import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Locator, type Page } from '@playwright/test';
import type { Locale } from '../../src/i18n/config';
import { generateBoard } from '../../src/puzzle/generate-board';
import { cellsFrom } from '../../src/puzzle/directions';
import type { Board, Cell, PlacedWord, WordLists } from '../../src/puzzle/types';
import { words as en } from '../../src/puzzle/words/en';
import { words as es } from '../../src/puzzle/words/es';
import { words as fr } from '../../src/puzzle/words/fr';
import { words as it } from '../../src/puzzle/words/it';
import { words as ptBr } from '../../src/puzzle/words/pt-br';

const versions: { path: string; locale: Locale; words: WordLists }[] = [
  { path: '/', locale: 'pt-br', words: ptBr },
  { path: '/en/', locale: 'en', words: en },
  { path: '/es/', locale: 'es', words: es },
  { path: '/fr/', locale: 'fr', words: fr },
  { path: '/it/', locale: 'it', words: it },
];

async function openDemo(page: Page, path = '/'): Promise<Locator> {
  await page.goto(path);
  await page.locator('#play').scrollIntoViewIfNeeded();
  const demo = page.locator('[data-demo][data-ready]');
  await expect(demo).toBeVisible();
  await demo.locator('[data-demo-grid]').scrollIntoViewIfNeeded();
  return demo;
}

const cellAt = (demo: Locator, { row, col }: Cell) =>
  demo.locator(`[data-cell][data-row="${row}"][data-col="${col}"]`);

const lettersOf = async (demo: Locator) =>
  (await demo.locator('[data-cell]').allTextContents()).map((text) => text.trim()).join('');

async function readWords(demo: Locator): Promise<PlacedWord[]> {
  const letters = await lettersOf(demo);
  const texts = await demo.locator('[data-word-text]').allTextContents();
  return texts.map((text) => {
    for (const direction of ['right', 'down'] as const) {
      for (let index = 0; index < 100; index++) {
        const start = { row: Math.floor(index / 10), col: index % 10 };
        const cells = cellsFrom(start, direction, text.length);
        const end = cells.at(-1)!;
        if (end.row > 9 || end.col > 9) continue;
        if (cells.map(({ row, col }) => letters[row * 10 + col]).join('') === text) {
          return { text, start, end, direction };
        }
      }
    }
    throw new Error(`${text} is not on the board`);
  });
}

async function drag(page: Page, demo: Locator, start: Cell, end: Cell, release = true) {
  const from = (await cellAt(demo, start).boundingBox())!;
  const to = (await cellAt(demo, end).boundingBox())!;
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
  await page.mouse.down();
  await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 6 });
  if (release) await page.mouse.up();
}

const isFound = (demo: Locator, word: PlacedWord) => demo.locator(`[data-word="${word.text}"][data-found]`);

for (const { path, locale, words } of versions) {
  test(`${path} starts with the board made at build time, in its language`, async ({ page }) => {
    const board: Board = generateBoard({ level: 'easy', locale, words: words.animals, seed: 7 });
    const demo = await openDemo(page, path);

    expect(await lettersOf(demo)).toBe(board.grid.flat().join(''));
    expect(await demo.locator('[data-word-text]').allTextContents()).toEqual(board.words.map(({ text }) => text));
  });
}

test('is won by dragging, in both ways, and offers a new board', async ({ page }) => {
  const demo = await openDemo(page);
  const words = await readWords(demo);

  for (const [index, word] of words.entries()) {
    const ends: [Cell, Cell] = index % 2 ? [word.end, word.start] : [word.start, word.end];
    await drag(page, demo, ...ends);
    await expect(isFound(demo, word)).toBeVisible();
    await expect(demo.locator('.mark-ring')).toHaveCount(index + 1);
  }
  await expect(demo.getByRole('status')).toContainText('Todas as palavras encontradas!');
  await expect(demo.locator('[data-play-badge="demo"]')).toBeVisible();
  await expect(demo.getByRole('button', { name: 'Dica' })).toBeDisabled();
  expect((await new AxeBuilder({ page }).include('[data-demo]').analyze()).violations).toEqual([]);

  const before = await lettersOf(demo);
  await demo.locator('[data-demo-finished]').getByRole('button', { name: 'Novo tabuleiro' }).click();
  await expect(demo.locator('[data-demo-finished]')).toBeHidden();
  await expect(demo.locator('.mark-ring')).toHaveCount(0);
  await expect(demo.locator('[data-cell]').first()).toBeFocused();
  expect(await lettersOf(demo)).not.toBe(before);
  expect((await readWords(demo)).length).toBeGreaterThanOrEqual(5);
});

test('recognises a word before the button is released', async ({ page }) => {
  const demo = await openDemo(page);
  const [word] = (await readWords(demo)) as [PlacedWord];

  await drag(page, demo, word.start, word.end, false);
  await expect(isFound(demo, word)).toBeVisible();
  await page.mouse.up();
  await expect(demo.locator('.mark-live')).toHaveCount(0);
});

test('clears a wrong line', async ({ page }) => {
  const demo = await openDemo(page);

  await drag(page, demo, { row: 0, col: 0 }, { row: 2, col: 2 });
  await expect(demo.getByRole('status')).toHaveText('Não é uma palavra da lista.');
  await expect(demo.locator('.mark-live')).toHaveCount(0);
  await expect(demo.locator('[data-word][data-found]')).toHaveCount(0);
});

test('is played with two clicks', async ({ page }) => {
  const demo = await openDemo(page);
  const [word] = (await readWords(demo)) as [PlacedWord];

  await cellAt(demo, word.start).click();
  await expect(demo.locator('.mark-live')).toHaveCount(1);
  await expect(demo.getByRole('status')).toContainText('Início marcado');
  await cellAt(demo, word.end).click();
  await expect(isFound(demo, word)).toBeVisible();
});

test('is played with the keyboard, with a single tab stop', async ({ page }) => {
  const demo = await openDemo(page);
  const words = await readWords(demo);
  const word = words.find(({ direction }) => direction === 'down') ?? words[0]!;

  await expect(demo.locator('[data-cell][tabindex="0"]')).toHaveCount(1);
  await cellAt(demo, { row: 0, col: 0 }).focus();
  for (let row = 0; row < word.start.row; row++) await page.keyboard.press('ArrowDown');
  for (let col = 0; col < word.start.col; col++) await page.keyboard.press('ArrowRight');
  await expect(cellAt(demo, word.start)).toBeFocused();

  await page.keyboard.press('Enter');
  await page.keyboard.press('Escape');
  await expect(demo.getByRole('status')).toHaveText('Marcação cancelada.');
  await page.keyboard.press('Space');
  const key = word.direction === 'down' ? 'ArrowDown' : 'ArrowRight';
  for (let step = 1; step < word.text.length; step++) await page.keyboard.press(key);
  await page.keyboard.press('Enter');

  await expect(isFound(demo, word)).toBeVisible();
  await expect(demo.locator('[data-cell][tabindex="0"]')).toHaveCount(1);
  await expect(demo.getByRole('status')).toContainText(`${word.text} encontrada.`);
});

test('shows a hint for two seconds', async ({ page }) => {
  const demo = await openDemo(page);

  await demo.getByRole('button', { name: 'Dica' }).click();
  await expect(demo.locator('.mark-hint')).toHaveCount(1);
  await expect(demo.getByRole('status')).toHaveText(/^Dica: [A-Z], linha \d+, coluna \d+\.$/);
  await expect(demo.locator('.mark-hint')).toHaveCount(0);
});

test('changes category', async ({ page }) => {
  const demo = await openDemo(page);
  const button = demo.getByRole('button', { name: 'Comidas' });

  await button.click();
  await expect(button).toHaveAttribute('aria-pressed', 'true');
  await expect(demo.getByRole('grid')).toHaveAttribute('aria-label', /Comidas/);
  for (const { text } of await readWords(demo)) expect(ptBr.foods).toContain(text);
});

test('stores nothing and sends nothing', async ({ page, context }) => {
  const sent: string[] = [];
  page.on('request', (request) => {
    const { protocol, origin, pathname, search } = new URL(request.url());
    if (protocol === 'blob:') return;
    const isStaticFile =
      request.method() === 'GET' &&
      origin === 'http://localhost:4321' &&
      search === '' &&
      /(\/|\.\w+)$/.test(pathname) &&
      !['fetch', 'xhr', 'ping', 'eventsource', 'websocket'].includes(request.resourceType());
    if (!isStaticFile) sent.push(`${request.method()} ${request.resourceType()} ${request.url()}`);
  });
  const demo = await openDemo(page);

  const [word] = (await readWords(demo)) as [PlacedWord];
  await drag(page, demo, word.start, word.end);
  await expect(isFound(demo, word)).toBeVisible();
  await demo.locator('[data-demo-new]').first().click();
  await demo.getByRole('button', { name: 'Dica' }).click();

  expect(sent).toEqual([]);
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
  expect(await context.cookies()).toEqual([]);
});

test.describe('on a 320 px touch screen', () => {
  test.use({ viewport: { width: 320, height: 640 }, hasTouch: true });

  test('has cells large enough, a side margin to scroll and works with taps', async ({ page }) => {
    const demo = await openDemo(page);
    const box = (await cellAt(demo, { row: 0, col: 0 }).boundingBox())!;
    const [word] = (await readWords(demo)) as [PlacedWord];

    expect(box.width).toBeGreaterThanOrEqual(27);
    expect(box.height).toBeGreaterThanOrEqual(27);
    expect(box.x).toBeGreaterThanOrEqual(16);
    await expect(demo.getByRole('grid')).toHaveCSS('touch-action', 'none');
    await expect(page.locator('body')).toHaveCSS('touch-action', 'auto');

    await cellAt(demo, word.start).tap();
    await cellAt(demo, word.end).tap();
    await expect(isFound(demo, word)).toBeVisible();
  });

  test('is played by sliding a finger without scrolling the page', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'only Chromium can send a real finger slide');
    const demo = await openDemo(page);
    const words = await readWords(demo);
    const word = words.find(({ direction }) => direction === 'down') ?? words[0]!;
    const center = async (cell: Cell) => {
      const box = (await cellAt(demo, cell).boundingBox())!;
      return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    };
    const [from, to] = [await center(word.start), await center(word.end)];
    const scroll = await page.evaluate(() => scrollY);
    const session = await page.context().newCDPSession(page);
    const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', touchPoints: { x: number; y: number }[]) =>
      session.send('Input.dispatchTouchEvent', { type, touchPoints });

    await touch('touchStart', [from]);
    for (let step = 1; step <= 8; step++) {
      const part = step / 8;
      await touch('touchMove', [{ x: from.x + (to.x - from.x) * part, y: from.y + (to.y - from.y) * part }]);
    }
    await touch('touchEnd', []);

    await expect(isFound(demo, word)).toBeVisible();
    expect(await page.evaluate(() => scrollY)).toBe(scroll);
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('shows a readable board, its words and no dead button', async ({ page }) => {
    await page.goto('/');
    const demo = page.locator('[data-demo]');

    await expect(demo.locator('[data-cell]')).toHaveCount(100);
    expect((await readWords(demo)).length).toBeGreaterThanOrEqual(5);
    await expect(demo.getByText('dá para imprimir')).toBeVisible();
    expect(await demo.getByRole('button').count()).toBe(0);
  });
});
