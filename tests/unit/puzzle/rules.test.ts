import { describe, expect, it } from 'vitest';
import { cellsFrom } from '@/puzzle/directions';
import { generateBoard } from '@/puzzle/generate-board';
import { findHintWord } from '@/puzzle/hint';
import { levels } from '@/puzzle/levels';
import { countOccurrences, scoreBoard } from '@/puzzle/quality';
import { createRandom } from '@/puzzle/random';
import { findSelectedWord, lineBetween } from '@/puzzle/selection';
import type { Direction, PlacedWord } from '@/puzzle/types';
import { words } from '@/puzzle/words/en';

const board = generateBoard({ level: 'hard', locale: 'en', words: words.animals, seed: 7 });

function place(text: string, row: number, col: number, direction: Direction): PlacedWord {
  const start = { row, col };
  return { text, start, end: cellsFrom(start, direction, text.length).at(-1)!, direction };
}

describe('createRandom', () => {
  it('stays inside the range and reaches every value', () => {
    const random = createRandom(42);
    const values = Array.from({ length: 1000 }, () => random.nextInt(8));

    expect([...new Set(values)].sort()).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
  });
});

describe('lineBetween', () => {
  it('follows rows, columns and diagonals in both ways', () => {
    expect(lineBetween({ row: 2, col: 4 }, { row: 2, col: 2 })).toEqual([
      { row: 2, col: 4 },
      { row: 2, col: 3 },
      { row: 2, col: 2 },
    ]);
    expect(lineBetween({ row: 3, col: 0 }, { row: 1, col: 2 })).toEqual([
      { row: 3, col: 0 },
      { row: 2, col: 1 },
      { row: 1, col: 2 },
    ]);
  });

  it('returns the cell itself when start and end are the same', () => {
    expect(lineBetween({ row: 1, col: 1 }, { row: 1, col: 1 })).toEqual([{ row: 1, col: 1 }]);
  });

  it('rejects cells that are not aligned', () => {
    expect(lineBetween({ row: 0, col: 0 }, { row: 1, col: 2 })).toBeNull();
  });
});

describe('findSelectedWord', () => {
  it('finds every word in both ways', () => {
    board.words.forEach((word) => {
      expect(findSelectedWord(board, word.start, word.end)).toBe(word);
      expect(findSelectedWord(board, word.end, word.start)).toBe(word);
    });
  });

  it('ignores partial and longer selections', () => {
    board.words.forEach(({ text, start, direction }) => {
      const cells = cellsFrom(start, direction, text.length + 1);

      expect(findSelectedWord(board, start, cells.at(-1)!)).toBeNull();
      expect(findSelectedWord(board, start, cells.at(-3)!)).toBeNull();
    });
  });
});

describe('findHintWord', () => {
  it('goes from the shortest to the longest missing word', () => {
    const found = new Set<string>();
    const lengths: number[] = [];
    for (let word = findHintWord(board, found); word; word = findHintWord(board, found)) {
      found.add(word.text);
      lengths.push(word.text.length);
    }

    expect(found.size).toBe(board.words.length);
    expect(lengths).toEqual([...lengths].sort((a, b) => a - b));
  });
});

describe('board quality', () => {
  it('combines occupancy and crossings with the weights of the app', () => {
    const separate = [place('ABCDE', 0, 0, 'right'), place('FGHIJ', 2, 0, 'right')];
    const crossed = [place('ABCDE', 0, 0, 'right'), place('AFGHI', 0, 0, 'down')];

    expect(scoreBoard([], levels.easy)).toBe(0);
    expect(scoreBoard(separate, levels.easy)).toBe(24);
    expect(scoreBoard(crossed, levels.easy)).toBe(42);
  });

  it('counts readings in any direction and a palindrome only once', () => {
    const grid = ['CATX', 'XAXX', 'XXTX', 'ANAX'].map((row) => [...row]);

    expect(countOccurrences(grid, 'CAT')).toBe(2);
    expect(countOccurrences(grid, 'ANA')).toBe(1);
    expect(countOccurrences(grid, 'DOG')).toBe(0);
  });
});
