import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { createServer } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));
const boardSize = 518;

const server = await createServer({
  root,
  configFile: false,
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
  resolve: { alias: { '@': `${root}src` } },
});

const dataUrl = async (path, mime) => `data:${mime};base64,${(await readFile(`${root}${path}`)).toString('base64')}`;

const escapeHtml = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

const capsule = ({ start, end }, fill, stroke) => {
  const rows = end.row - start.row;
  const cols = end.col - start.col;
  const angle = (Math.atan2(rows, cols) * 180) / Math.PI;
  return `<rect x="-0.42" y="-0.42" width="${Math.hypot(rows, cols) + 0.84}" height="0.84" rx="0.42" fill="${fill}" stroke="${stroke}" stroke-width="0.05" transform="translate(${start.col + 0.5} ${start.row + 0.5}) rotate(${angle})"/>`;
};

const covers = ({ start, end }, row, col) =>
  row >= start.row && row <= end.row && col >= start.col && col <= end.col;

const boardSvg = ({ grid, words, size }, colors) => {
  const [live, ...found] = words.slice(0, 3);
  const marks = [
    ...found.map((word) => capsule(word, colors.found, colors.ring)),
    capsule(live, colors.live, colors.liveRing),
  ];
  const letters = grid.flatMap((line, row) =>
    line.map((letter, col) => {
      const fill = covers(live, row, col)
        ? colors.onTile
        : found.some((word) => covers(word, row, col))
          ? colors.on
          : colors.letter;
      return `<text x="${col + 0.5}" y="${row + 0.7}" fill="${fill}">${letter}</text>`;
    }),
  );
  return `<svg viewBox="0 0 ${size} ${size}" width="${boardSize}" height="${boardSize}" font-size="0.56" text-anchor="middle">${marks.join('')}${letters.join('')}</svg>`;
};

const template = ({ size, colors, font, symbol, board, lang, name, headline, note, developer }) => `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<style>
@font-face { font-family: Atkinson; font-weight: 700; src: url(${font}) format('woff2'); }
* { box-sizing: border-box; margin: 0; }
body {
  width: ${size.width}px;
  height: ${size.height}px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 48px;
  padding: 0 40px 0 56px;
  background: ${colors.band};
  color: ${colors.inverse};
  font-family: Atkinson, sans-serif;
  font-weight: 700;
  overflow: hidden;
}
.copy { display: grid; gap: 28px; }
.app { display: flex; align-items: center; gap: 20px; font-size: 40px; white-space: nowrap; }
.app img { width: 92px; border-radius: 18px; }
.headline { font-size: 54px; line-height: 1.08; letter-spacing: -0.02em; text-wrap: balance; }
.note { font-size: 25px; line-height: 1.35; }
.board { padding: 16px; border-radius: 28px; background: ${colors.paper}; }
.board svg { display: block; }
</style>
</head>
<body>
<div class="copy">
  <p class="app"><img src="${symbol}" alt="">${escapeHtml(name)}</p>
  <p class="headline">${escapeHtml(headline)}</p>
  <p class="note">${escapeHtml(note)}<br>${escapeHtml(developer)}</p>
</div>
<div class="board">${board}</div>
</body>
</html>`;

let browser;

try {
  const load = (path) => server.ssrLoadModule(path);
  const { locales, localeMeta } = await load('/src/i18n/config.ts');
  const { getDictionary } = await load('/src/i18n/utils.ts');
  const { site } = await load('/src/config/site.ts');
  const { themes } = await load('/src/styles/tokens.ts');
  const { ogImage } = await load('/src/lib/seo.ts');
  const { generateBoard } = await load('/src/puzzle/generate-board.ts');

  const colors = themes.light;
  const font = await dataUrl(
    'node_modules/@fontsource/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-700-normal.woff2',
    'font/woff2',
  );
  const symbol = await dataUrl('src/assets/brand/app-symbol.webp', 'image/webp');
  const size = { width: ogImage.width, height: ogImage.height };

  await mkdir(`${root}public/og`, { recursive: true });
  browser = await chromium.launch();
  const tab = await browser.newPage({ viewport: size });

  for (const locale of locales) {
    const t = getDictionary(locale);
    const { words } = await load(`/src/puzzle/words/${locale}.ts`);
    const board = generateBoard({ level: 'easy', locale, words: words.animals, seed: 7 });
    await tab.setContent(
      template({
        size,
        colors,
        font,
        symbol,
        board: boardSvg(board, colors),
        lang: localeMeta[locale].lang,
        name: site.name,
        headline: t.hero.title,
        note: t.download.text,
        developer: site.developer,
      }),
    );
    await tab.evaluate(() => document.fonts.ready);
    await tab.screenshot({ path: `${root}public${ogImage.path(locale)}`, type: 'jpeg', quality: 86 });
    console.log(`public${ogImage.path(locale)}`);
  }
} finally {
  await browser?.close();
  await server.close();
}
