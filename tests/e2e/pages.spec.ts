import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { findForbidden } from '../forbidden';
import { pageText } from './page-text';

const versions = [
  { prefix: '', lang: 'pt-BR', 'how-to-play': 'Como jogar', faq: 'Perguntas frequentes', support: 'Suporte', missing: 'Página não encontrada', subject: 'Suporte do Word Evolution', home: 'https://leankar.dev/' },
  { prefix: '/en', lang: 'en', 'how-to-play': 'How to play', faq: 'Frequently asked questions', support: 'Support', missing: 'Page not found', subject: 'Word Evolution support', home: 'https://leankar.dev/en/' },
  { prefix: '/es', lang: 'es', 'how-to-play': 'Cómo jugar', faq: 'Preguntas frecuentes', support: 'Soporte', missing: 'Página no encontrada', subject: 'Soporte de Word Evolution', home: 'https://leankar.dev/es/' },
  { prefix: '/fr', lang: 'fr', 'how-to-play': 'Comment jouer', faq: 'Questions fréquentes', support: 'Assistance', missing: 'Page introuvable', subject: 'Assistance Word Evolution', home: 'https://leankar.dev/en/' },
  { prefix: '/it', lang: 'it', 'how-to-play': 'Come si gioca', faq: 'Domande frequenti', support: 'Assistenza', missing: 'Pagina non trovata', subject: 'Assistenza Word Evolution', home: 'https://leankar.dev/en/' },
] as const;
const pages = ['how-to-play', 'faq', 'support'] as const;

const overflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

const openAnswers = (page: Page) =>
  page.locator('main details').evaluateAll((all) => all.forEach((item) => item.setAttribute('open', '')));

const violations = async (page: Page) => (await new AxeBuilder({ page }).analyze()).violations;

for (const version of versions) {
  const { prefix, lang, missing, home, subject } = version;

  for (const name of pages) {
    const path = `${prefix}/${name}/`;

    test.describe(path, () => {
      test('is published with its own heading and no forbidden claim', async ({ page }) => {
        const response = await page.goto(path);
        const text = await pageText(page);

        expect(response?.status()).toBe(200);
        await expect(page.locator('html')).toHaveAttribute('lang', lang);
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(version[name]);
        expect(findForbidden(text)).toEqual([]);
        expect(text).not.toMatch(/\{\w+\}|undefined|NaN/);
      });

      test('does not scroll sideways on any width or with the text at 200%', async ({ page }) => {
        await page.goto(path);
        await openAnswers(page);
        for (const width of [320, 360, 768, 1024, 1440]) {
          await page.setViewportSize({ width, height: 700 });
          expect(await overflow(page), `${width}px`).toBe(0);
        }
        await page.addStyleTag({ content: 'html { font-size: 200% }' });
        for (const width of [320, 1024]) {
          await page.setViewportSize({ width, height: 700 });
          expect(await overflow(page), `${width}px at 200%`).toBe(0);
        }
      });

      test('has no accessibility violations in either theme', async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        for (const colorScheme of ['light', 'dark'] as const) {
          await page.emulateMedia({ colorScheme });
          await page.goto(path);
          await openAnswers(page);
          expect(await violations(page), colorScheme).toEqual([]);
        }
      });
    });
  }

  test(`${prefix}/support/ writes to the support address with a subject`, async ({ page }) => {
    await page.goto(`${prefix}/support/`);

    await expect(page.locator('[data-support-button]')).toHaveAttribute(
      'href',
      `mailto:leankar.dev@gmail.com?subject=${encodeURIComponent(subject)}`,
    );
  });

  test(`the 404 page under ${prefix || '/'} answers in the language of the address`, async ({ page }) => {
    const response = await page.goto(`${prefix}/missing-page/`);

    expect(response?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(missing);
    await expect(page.locator('[data-leankar-link]')).toHaveAttribute('href', home);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    for (const width of [320, 1440]) {
      await page.setViewportSize({ width, height: 700 });
      expect(await overflow(page), `${width}px`).toBe(0);
    }
    expect(await violations(page)).toEqual([]);
  });
}

test('the 404 page shows every language without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/en/missing-page/');

  await expect(page.getByRole('heading', { level: 1 })).toHaveText(versions.map(({ missing }) => missing));
  await context.close();
});

test('the sitemap lists the internal pages and leaves the 404 out', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap-0.xml')).text();

  for (const { prefix } of versions) {
    for (const name of pages) expect(sitemap).toContain(`<loc>http://localhost:4321${prefix}/${name}/</loc>`);
  }
  expect(sitemap).not.toContain('404');
});

test('every internal link and anchor leads somewhere', async ({ page, request }) => {
  const paths = versions.flatMap(({ prefix }) => ['/', ...pages.map((name) => `/${name}/`)].map((path) => prefix + path));
  const ids = new Map<string, string[]>();
  const links = new Set<string>();

  for (const path of [...paths, '/missing-page/']) {
    await page.goto(path);
    ids.set(path, await page.locator('[id]').evaluateAll((all) => all.map((item) => item.id)));
    const hrefs = await page
      .locator('a[href^="/"], a[href^="#"]')
      .evaluateAll((all) => all.map((item) => (item as HTMLAnchorElement).pathname + (item as HTMLAnchorElement).hash));
    hrefs.forEach((href) => links.add(href));
  }

  const files = [...links].filter((link) => /\.\w+$/.test(link));
  for (const file of files) expect((await request.head(file)).status(), file).toBe(200);

  const broken = [...links].filter((link) => !files.includes(link)).filter((link) => {
    const [path, hash] = link.split('#') as [string, string | undefined];
    return !ids.has(path) || (hash !== undefined && !ids.get(path)!.includes(hash));
  });
  expect(broken).toEqual([]);
});

test('how to play shows the amounts of the app', async ({ page }) => {
  await page.goto('/how-to-play/');

  const rows = await page
    .locator('#rewards tbody tr')
    .evaluateAll((all) => all.map((row) => [...row.children].map((cell) => cell.textContent!.replace('–', '').trim())));
  expect(rows).toEqual([
    ['Vitória no Fácil', '15', '40'],
    ['Vitória no Médio', '25', '70'],
    ['Vitória no Difícil', '40', '120'],
    ['Primeira vitória do dia', '50', 'nada'],
    ['Sem usar dica', 'nada', '20'],
    ['Sem traço inválido', '25', '30'],
  ]);
  await expect(page.locator('#titles tbody td')).toHaveText(['1', '10', '25', '50', '100', '250', '500']);
  await expect(page.locator('#levels li')).toHaveCount(3);
});

test('the page index jumps to a chapter below the header', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/how-to-play/');
  await page.getByRole('navigation', { name: 'Nesta página' }).getByRole('link', { name: 'Os sete títulos' }).click();

  await expect(page).toHaveURL('/how-to-play/#titles');
  const heading = page.getByRole('heading', { name: 'Os sete títulos' });
  await expect(heading).toBeInViewport({ ratio: 1 });
  expect((await heading.boundingBox())!.y).toBeGreaterThanOrEqual(72);
});
