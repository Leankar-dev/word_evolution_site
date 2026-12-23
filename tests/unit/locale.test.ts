import { describe, expect, it } from 'vitest';
import { privacyAnchors } from '@/config/site';
import { astroLocales, defaultLocale, locales, sitemapLocales } from '@/i18n/config';
import { getLocalePaths, localizedPath, mainSiteUrl, playStoreUrl, privacyPolicyUrl } from '@/i18n/utils';

describe('locales', () => {
  it('publishes the five app languages with Brazilian Portuguese at the root', () => {
    expect(locales).toEqual(['pt-br', 'en', 'es', 'fr', 'it']);
    expect(defaultLocale).toBe('pt-br');
    expect(astroLocales[0]).toEqual({ path: 'pt-br', codes: ['pt-BR'] });
    expect(sitemapLocales).toEqual({ 'pt-br': 'pt-BR', en: 'en', es: 'es', fr: 'fr', it: 'it' });
  });

  it('prefixes every version except the default one', () => {
    expect(getLocalePaths().map(({ params }) => params.lang)).toEqual([undefined, 'en', 'es', 'fr', 'it']);
    expect(localizedPath('pt-br', 'home')).toBe('/');
    expect(localizedPath('pt-br', 'how-to-play')).toBe('/how-to-play/');
    expect(localizedPath('fr', 'home', 'play')).toBe('/fr/#play');
    expect(localizedPath('it', 'support')).toBe('/it/support/');
  });
});

describe('external destinations', () => {
  it.each([
    ['pt-br', 'https://leankar.dev/'],
    ['en', 'https://leankar.dev/en/'],
    ['es', 'https://leankar.dev/es/'],
    ['fr', 'https://leankar.dev/en/'],
    ['it', 'https://leankar.dev/en/'],
  ] as const)('sends the Leankar.dev logo of %s to %s', (locale, url) => {
    expect(mainSiteUrl(locale)).toBe(url);
  });

  it.each(locales)('opens the privacy policy in the language of %s', (locale) => {
    expect(privacyPolicyUrl(locale)).toBe(
      `https://leankar-dev.github.io/word_evolution_privacy_policy/#${privacyAnchors[locale]}`,
    );
  });

  it.each(locales)('tags the Google Play link of %s with its placement and language', (locale) => {
    const url = new URL(playStoreUrl(locale, 'demo'));

    expect(url.origin + url.pathname).toBe('https://play.google.com/store/apps/details');
    expect(Object.fromEntries(url.searchParams)).toEqual({
      id: 'leankar.dev.word_evolution',
      referrer: `utm_source=wordevolution_site&utm_medium=web&utm_campaign=demo&utm_content=${locale}`,
    });
  });
});
