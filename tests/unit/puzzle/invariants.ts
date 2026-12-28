import { describe, expect, it } from 'vitest';
import type { Locale } from '@/i18n/config';
import { generateBoard } from '@/puzzle/generate-board';
import {
  demoCategories,
  levelIds,
  type Board,
  type LevelId,
  type PlacedWord,
} from '@/puzzle/types';
import { wordLists } from './word-lists';

interface Rules {
  size: number;
  count: [number, number];
  length: [number, number];
  steps: string[];
  seeds: number;
}

const forward = ['0,1', '1,0'];
const diagonal = ['1,1', '-1,1'];
const backward = ['0,-1', '-1,0', '1,-1', '-1,-1'];

export const rulesByLevel: Record<LevelId, Rules> = {
  easy: { size: 10, count: [5, 7], length: [3, 8], steps: forward, seeds: 300 },
  medium: {
    size: 12,
    count: [8, 10],
    length: [4, 10],
    steps: [...forward, ...diagonal],
    seeds: 30,
  },
  hard: {
    size: 15,
    count: [11, 15],
    length: [5, 12],
    steps: [...forward, ...diagonal, ...backward],
    seeds: 30,
  },
};

export function stepOf({ start, end }: PlacedWord): string {
  return `${Math.sign(end.row - start.row)},${Math.sign(end.col - start.col)}`;
}

function linesOf(grid: Board['grid']): string[] {
  const lines = new Map<string, string>();
  grid.forEach((letters, row) => {
    letters.forEach((letter, col) => {
      [`row ${row}`, `col ${col}`, `down ${row - col}`, `up ${row + col}`].forEach((key) => {
        lines.set(key, (lines.get(key) ?? '') + letter);
      });
    });
  });
  return [...lines.values()];
}

function countIn(lines: string[], text: string): number {
  return lines.reduce((total, line) => {
    let count = 0;
    for (let at = line.indexOf(text); at !== -1; at = line.indexOf(text, at + 1)) count++;
    return total + count;
  }, 0);
}

function readingsOf(lines: string[], text: string): number {
  const reversed = [...text].reverse().join('');
  return countIn(lines, text) + (reversed === text ? 0 : countIn(lines, reversed));
}

function lettersBetween(board: Board, word: PlacedWord): string {
  const [rowStep, colStep] = stepOf(word).split(',').map(Number) as [number, number];
  const { start, end } = word;
  let letters = '';
  for (let step = 0; step < board.size; step++) {
    const row = start.row + rowStep * step;
    const col = start.col + colStep * step;
    letters += board.grid[row]?.[col] ?? '';
    if (row === end.row && col === end.col) return letters;
  }
  return '';
}

export function problemsOf(board: Board, level: LevelId, pool: readonly string[]): string[] {
  const { size, count, length, steps } = rulesByLevel[level];
  const texts = board.words.map((word) => word.text);
  const lines = linesOf(board.grid);

  const boardChecks: [boolean, string][] = [
    [board.size === size && board.grid.length === size, 'size'],
    [board.grid.every((row) => row.length === size), 'row size'],
    [board.grid.flat().every((letter) => /^[A-Z]$/.test(letter)), 'empty cell'],
    [texts.length >= count[0] && texts.length <= count[1], 'word count'],
    [new Set(texts).size === texts.length, 'repeated word'],
  ];
  const wordChecks = board.words.flatMap((word): [boolean, string][] => [
    [pool.includes(word.text), `${word.text}: unknown`],
    [word.text.length >= length[0] && word.text.length <= length[1], `${word.text}: length`],
    [steps.includes(stepOf(word)), `${word.text}: direction`],
    [lettersBetween(board, word) === word.text, `${word.text}: position`],
    [readingsOf(lines, word.text) === 1, `${word.text}: readable elsewhere`],
  ]);

  return [...boardChecks, ...wordChecks].filter(([valid]) => !valid).map(([, problem]) => problem);
}

export function describeInvariants(locale: Locale): void {
  describe.each(levelIds)(`${locale} boards, %s`, (level) => {
    it.each(demoCategories)('keep every rule in %s', { timeout: 30_000 }, (category) => {
      const words = wordLists[locale][category];
      const failures = Array.from({ length: rulesByLevel[level].seeds }, (_, seed) => ({
        seed,
        problems: problemsOf(generateBoard({ level, locale, words, seed }), level, words),
      })).filter(({ problems }) => problems.length > 0);

      expect(failures).toEqual([]);
    });
  });
}
