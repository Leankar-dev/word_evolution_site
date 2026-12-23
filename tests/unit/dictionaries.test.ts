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
