import { describe, expect, it } from 'vitest';
import { site } from '@/config/site';
import { locales } from '@/i18n/config';
import type { Page } from '@/i18n/utils';
import { pageMetadata, serializeJsonLd, structuredData } from '@/lib/seo';

const origin = 'https://example.test';
const pages: Page[] = ['home', 'how-to-play', 'faq', 'support'];
const all = locales.flatMap((locale) => pages.map((page) => pageMetadata(locale, page, origin)));

describe('page metadata', () => {
  it.each(all)('keeps $canonical within the search result limits', ({ title, description }) => {
    expect(title).toContain(site.name);
    expect(title.length).toBeLessThanOrEqual(60);
    expect(description.length).toBeLessThanOrEqual(160);
  });

  it('gives every page and language its own title, description and address', () => {
    for (const field of ['title', 'description', 'canonical'] as const) {
      expect(new Set(all.map((metadata) => metadata[field])).size).toBe(all.length);
    }
  });

  it('points to the same page in every language, with the default one as fallback', () => {
    expect(pageMetadata('fr', 'how-to-play', origin).alternates).toEqual([
      { hreflang: 'pt-BR', href: `${origin}/how-to-play/` },
      { hreflang: 'en', href: `${origin}/en/how-to-play/` },
      { hreflang: 'es', href: `${origin}/es/how-to-play/` },
      { hreflang: 'fr', href: `${origin}/fr/how-to-play/` },
      { hreflang: 'it', href: `${origin}/it/how-to-play/` },
      { hreflang: 'x-default', href: `${origin}/how-to-play/` },
    ]);
  });

  it('lists the other Open Graph locales', () => {
    const { ogLocale, ogAlternateLocales } = pageMetadata('en', 'home', origin);

    expect(ogLocale).toBe('en_US');
    expect(ogAlternateLocales).toEqual(['pt_BR', 'es_ES', 'fr_FR', 'it_IT']);
  });
});

describe('structured data', () => {
  const data = locales.flatMap((locale) => pages.map((page) => structuredData(locale, page, origin)));

  it('never claims ratings, reviews or download counts', () => {
    expect(JSON.stringify(data)).not.toMatch(/aggregateRating|ratingValue|review|interactionCount|downloadCount/i);
  });

  it('describes the free Android app and the video on the home page', () => {
    expect(structuredData('en', 'home', origin)).toMatchObject({
      '@graph': [
        { '@type': 'MobileApplication', operatingSystem: 'Android', offers: { price: '0' } },
        { '@type': 'VideoObject', duration: 'PT57S', sameAs: 'https://youtu.be/SXVWTWwbxHg', thumbnailUrl: `${origin}/video/word-evolution-poster.jpg` },
      ],
    });
  });

  it('exists only for the home page and the questions', () => {
    expect(structuredData('it', 'faq', origin)).toMatchObject({ '@type': 'FAQPage', inLanguage: 'it' });
    expect(structuredData('it', 'how-to-play', origin)).toBeUndefined();
    expect(structuredData('it', 'support', origin)).toBeUndefined();
  });

  it('answers with the real amounts instead of the variables', () => {
    expect(JSON.stringify(data)).not.toMatch(/\{\w+\}/);
  });

  it('cannot close the script element that carries it', () => {
    expect(serializeJsonLd({ name: '</script>' })).not.toContain('<');
  });
});
