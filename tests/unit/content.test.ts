import { describe, expect, it } from 'vitest';
import { rewardValues, titleLevels, victoryRewards } from '@/config/game';
import { locales } from '@/i18n/config';
import { format } from '@/i18n/format';
import { getDictionary } from '@/i18n/utils';
import { levels } from '@/puzzle/levels';
import type { WordLists } from '@/puzzle/types';

describe('game numbers', () => {
  it('match the rules of the app', () => {
    expect(rewardValues).toEqual({
      hintCost: 30,
      easyCoins: 15,
      mediumCoins: 25,
      hardCoins: 40,
      firstOfDayCoins: 50,
      noInvalidCoins: 25,
    });
    expect(victoryRewards.xp).toEqual({ easy: 40, medium: 70, hard: 120, noHints: 20, noInvalidSelection: 30 });
    expect(titleLevels).toEqual([1, 10, 25, 50, 100, 250, 500]);
  });
});

describe.each(locales)('texts of %s', (locale) => {
  const { faq, howToPlay } = getDictionary(locale);

  it('name one title per title level', () => {
    expect(howToPlay.titles.items).toHaveLength(titleLevels.length);
  });

  it('leave no variable without a value', () => {
    const answers = Object.values(faq.groups).flatMap(({ items }) => Object.values(items).map(({ answer }) => answer));

    for (const text of [...answers, ...howToPlay.hints.items]) {
      expect(format(text, rewardValues)).not.toMatch(/[{}]/);
    }
  });

  it('state the real board sizes and the real number of words', async () => {
    const { words } = (await import(`../../src/puzzle/words/${locale}.ts`)) as { words: WordLists };

    for (const { size } of Object.values(levels)) {
      expect(faq.groups.game.items.levels.answer).toContain(`${size}×${size}`);
    }
    expect(faq.groups.game.items.repeat.answer).toContain('100');
    for (const [id, list] of Object.entries(words)) expect(list, id).toHaveLength(100);
  });
});
