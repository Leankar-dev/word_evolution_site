import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { locales } from '@/i18n/config';
import { letterFrequencies } from '@/puzzle/frequencies';
import { demoCategories } from '@/puzzle/types';
import { wordLists } from './word-lists';

const origin = readFileSync(new URL('../../../src/assets/ORIGIN.md', import.meta.url), 'utf8');

describe.each(locales)('word lists in %s', (locale) => {
  it('match the checksum recorded from the app', () => {
    const content = demoCategories
      .map((category) => `${category}:${wordLists[locale][category].join(',')}`)
      .join('\n');
    const checksum = createHash('sha256').update(content).digest('hex');

    expect(origin).toContain(`| \`${locale}\` | \`${checksum}\` |`);
  });

  it.each(demoCategories)('has 100 distinct unaccented words in %s', (category) => {
    const words = wordLists[locale][category];

    expect(new Set(words).size).toBe(100);
    expect(words.filter((word) => !/^[A-Z]{3,}$/.test(word))).toEqual([]);
  });

  it('has a frequency for each letter of the alphabet', () => {
    const frequencies = letterFrequencies[locale];

    expect(Object.keys(frequencies).sort().join('')).toBe('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    expect(Object.values(frequencies).every((frequency) => frequency > 0)).toBe(true);
  });
});
