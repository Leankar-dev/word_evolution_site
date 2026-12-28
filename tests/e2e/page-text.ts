import type { Page } from '@playwright/test';

export const pageText = (page: Page) =>
  page.evaluate(() => {
    const copy = document.body.cloneNode(true) as HTMLElement;
    copy.querySelectorAll('script, style').forEach((element) => element.remove());
    const labels = [...copy.querySelectorAll('[alt], [aria-label]')].map(
      (element) => element.getAttribute('alt') ?? element.getAttribute('aria-label'),
    );
    return [copy.textContent, ...labels].join('\n');
  });
