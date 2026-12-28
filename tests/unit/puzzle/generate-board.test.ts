import { describe, expect, it } from 'vitest';
import { locales } from '@/i18n/config';
import { generateBoard } from '@/puzzle/generate-board';
import { levelIds } from '@/puzzle/types';
import { problemsOf, rulesByLevel, stepOf } from './invariants';
import { wordLists } from './word-lists';

describe('generateBoard', () => {
  it('uses every allowed direction and word count', () => {
    levelIds.forEach((level) => {
      const boards = Array.from({ length: 100 }, (_, seed) =>
        generateBoard({ level, locale: 'en', words: wordLists.en.animals, seed }),
      );
      const steps = new Set(boards.flatMap((board) => board.words.map(stepOf)));
      const counts = new Set(boards.map((board) => board.words.length));
      const [min, max] = rulesByLevel[level].count;

      expect([...steps].sort()).toEqual([...rulesByLevel[level].steps].sort());
      expect(counts.size).toBe(max - min + 1);
    });
  });

  it('returns the same board for the same seed', () => {
    locales.forEach((locale) => {
      const words = wordLists[locale].foods;
      const options = { level: 'easy', locale, words, seed: 2026 } as const;

      expect(generateBoard(options)).toEqual(generateBoard(options));
    });
  });

  it('returns different boards for different seeds', () => {
    const boards = Array.from({ length: 200 }, (_, seed) =>
      generateBoard({ level: 'easy', locale: 'pt-br', words: wordLists['pt-br'].animals, seed }),
    );

    expect(new Set(boards.map((board) => board.grid.flat().join(''))).size).toBe(200);
  });

  it('moves to the next seed when every attempt is discarded', () => {
    const words = ['CAT', 'CATS', 'DOG', 'DOGS', 'COW', 'COWS', 'PIG', 'PIGS', 'HEN', 'HENS'];
    const options = { level: 'easy', locale: 'en', words } as const;
    const boards = Array.from({ length: 50 }, (_, seed) => ({
      seed,
      board: generateBoard({ ...options, seed }),
    }));
    const moved = boards.filter(({ seed, board }) => board.seed !== seed);

    expect(moved.length).toBeGreaterThan(0);
    boards.forEach(({ board }) => {
      expect(problemsOf(board, 'easy', words)).toEqual([]);
      expect(generateBoard({ ...options, seed: board.seed })).toEqual(board);
    });
  });

  it('accepts a palindrome', () => {
    const words = ['LEVEL', 'TIGER', 'HORSE', 'ZEBRA', 'PANDA'];
    const board = generateBoard({ level: 'easy', locale: 'en', words, seed: 1 });

    expect(board.words.map((word) => word.text)).toContain('LEVEL');
    expect(problemsOf(board, 'easy', words)).toEqual([]);
  });

  it('reports lists that can never produce a board', () => {
    const options = { level: 'easy', locale: 'en', seed: 1 } as const;

    expect(() => generateBoard({ ...options, words: ['CAT', 'DOG'] })).toThrow(RangeError);
    expect(() =>
      generateBoard({ ...options, words: ['CAT', 'CATS', 'SCAT', 'CATTLE', 'CATNIP'] }),
    ).toThrow('No valid board');
  });

  it('has a checker that notices broken boards', () => {
    const words = wordLists.en.animals;
    const board = generateBoard({ level: 'easy', locale: 'en', words, seed: 1 });
    const word = board.words[0]!;
    const blank = board.grid.map((row) => row.map(() => 'X'));
    const moved = { ...word, start: word.end, end: word.start };

    expect(problemsOf({ ...board, grid: blank }, 'easy', words)).toContain(
      `${word.text}: position`,
    );
    expect(problemsOf({ ...board, words: [moved] }, 'easy', words)).toEqual(
      expect.arrayContaining(['word count', `${word.text}: direction`, `${word.text}: position`]),
    );
  });
});
