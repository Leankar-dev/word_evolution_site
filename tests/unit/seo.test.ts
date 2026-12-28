import { expect, it } from 'vitest';
import { languageLinks } from '@/lib/seo';

const origin = 'https://example.test';

it('points to the same page in every language, with the default one as fallback', () => {
  expect(languageLinks('fr', 'how-to-play', origin)).toEqual({
    canonical: `${origin}/fr/how-to-play/`,
    alternates: [
      { hreflang: 'pt-BR', href: `${origin}/how-to-play/` },
      { hreflang: 'en', href: `${origin}/en/how-to-play/` },
      { hreflang: 'es', href: `${origin}/es/how-to-play/` },
      { hreflang: 'fr', href: `${origin}/fr/how-to-play/` },
      { hreflang: 'it', href: `${origin}/it/how-to-play/` },
      { hreflang: 'x-default', href: `${origin}/how-to-play/` },
    ],
  });
});
