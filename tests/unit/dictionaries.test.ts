import { describe, expect, it } from 'vitest';
import { locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/utils';

function entries(value: unknown, path = ''): [string, string][] {
  if (typeof value === 'string') return [[path, value]];
  return Object.entries(value as object).flatMap(([key, child]) => entries(child, path ? `${path}.${key}` : key));
}

function variables(text: string): string[] {
  return (text.match(/\{\w+\}/g) ?? []).sort();
}

const reference = new Map(entries(getDictionary('pt-br')));

describe.each(locales)('dictionary of %s', (locale) => {
  const texts = entries(getDictionary(locale));

  it('has the same keys and variables as the reference', () => {
    expect(texts.map(([key]) => key).sort()).toEqual([...reference.keys()].sort());
    for (const [key, text] of texts) expect(variables(text), key).toEqual(variables(reference.get(key)!));
  });

  it('has no empty text and no pending mark', () => {
    for (const [key, text] of texts) {
      expect(text.trim(), key).not.toBe('');
      expect(text, key).not.toMatch(/PENDENTE|A CONFIRMAR|TODO/);
    }
  });

  it('keeps titles and descriptions within the search limits', () => {
    for (const { title, description } of Object.values(getDictionary(locale).meta)) {
      expect(title.length).toBeLessThanOrEqual(60);
      expect(description.length).toBeLessThanOrEqual(160);
    }
  });
});

describe('punctuation', () => {
  const failing = (locale: 'es' | 'fr', isWrong: (text: string) => boolean) =>
    entries(getDictionary(locale)).filter(([, text]) => isWrong(text)).map(([key]) => key);

  it('keeps a non-breaking space before French double marks and inside the quotes', () => {
    expect(failing('fr', (text) => /[^\u00a0][:;?!»](?=[\s.,»]|$)|«(?!\u00a0)/.test(text))).toEqual([]);
  });

  it('opens every Spanish question and exclamation', () => {
    const count = (text: string, mark: string) => text.split(mark).length;

    expect(
      failing('es', (text) => count(text, '¿') !== count(text, '?') || count(text, '¡') !== count(text, '!')),
    ).toEqual([]);
  });
});

it('gives every page and language its own title and description', () => {
  const all = locales.flatMap((locale) => Object.values(getDictionary(locale).meta));

  expect(new Set(all.map(({ title }) => title)).size).toBe(all.length);
  expect(new Set(all.map(({ description }) => description)).size).toBe(all.length);
});
