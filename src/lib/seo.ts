import { defaultLocale, localeMeta, locales, type Locale } from '@/i18n/config';
import { localizedPath, type Page } from '@/i18n/utils';

export function languageLinks(locale: Locale, page: Page, origin: string | URL) {
  const url = (target: Locale) => new URL(localizedPath(target, page), origin).href;

  return {
    canonical: url(locale),
    alternates: [
      ...locales.map((option) => ({ hreflang: localeMeta[option].lang, href: url(option) })),
      { hreflang: 'x-default', href: url(defaultLocale) },
    ],
  };
}

export type LanguageLinks = ReturnType<typeof languageLinks>;
