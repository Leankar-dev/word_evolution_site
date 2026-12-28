import { describe, expect, it } from 'vitest';
import {
  cancelSelection,
  completesWord,
  createGame,
  hintCell,
  markCell,
  selectLine,
} from '@/demo/state';
import { nextCell } from '@/demo/keyboard';
import { snapToLine } from '@/demo/pointer';
import { generateBoard } from '@/puzzle/generate-board';
import { words } from '@/puzzle/words/pt-br';

const board = generateBoard({ level: 'easy', locale: 'pt-br', words: words.animals, seed: 7 });
const [first, second] = board.words as [(typeof board.words)[0], (typeof board.words)[0]];

describe('demo state', () => {
  it('finds a word with two marks, in either order', () => {
    const started = markCell(createGame(board), first.end);
    const { state, event } = markCell(started.state, first.start);

    expect(started.event).toEqual({ type: 'started', cell: first.end });
    expect(event).toEqual({ type: 'found', word: first, remaining: board.words.length - 1 });
    expect(state.start).toBeNull();
    expect([...state.found]).toEqual([first.text]);
  });

  it('cancels when the same cell is marked twice', () => {
    const { state } = markCell(createGame(board), first.start);

    expect(markCell(state, first.start)).toEqual(cancelSelection(state));
  });

  it('misses without keeping the start or changing the found words', () => {
    const { state, event } = selectLine(createGame(board), first.start, second.end);

    expect(event).toEqual({ type: 'missed' });
    expect(state).toEqual(createGame(board));
  });

  it('does not count a word twice', () => {
    const { state } = selectLine(createGame(board), first.start, first.end);
    const again = selectLine(state, first.start, first.end);

    expect(completesWord(state, first.start, first.end)).toBe(false);
    expect(again.event).toEqual({ type: 'repeated', word: first });
    expect(again.state.found.size).toBe(1);
  });

  it('completes with the last word and then has no hint', () => {
    let game = createGame(board);
    const events = board.words.map((word) => {
      const { state, event } = selectLine(game, word.start, word.end);
      game = state;
      return event.type;
    });

    expect(events.at(-1)).toBe('completed');
    expect(events.filter((type) => type === 'completed')).toHaveLength(1);
    expect(hintCell(game)).toBeNull();
  });

  it('hints the first letter of the shortest missing word', () => {
    const shortest = Math.min(...board.words.map(({ text }) => text.length));
    const cell = hintCell(createGame(board));

    expect(board.words.find(({ start }) => start === cell)?.text).toHaveLength(shortest);
  });
});

describe('snapToLine', () => {
  const start = { row: 5, col: 5 };

  it('follows the closest direction', () => {
    expect(snapToLine(start, { x: 3.1, y: 0.4 }, 10)).toEqual({ row: 5, col: 8 });
    expect(snapToLine(start, { x: -0.3, y: 2.2 }, 10)).toEqual({ row: 7, col: 5 });
    expect(snapToLine(start, { x: 2.2, y: -1.8 }, 10)).toEqual({ row: 3, col: 7 });
  });

  it('stays on the board and on the start for small moves', () => {
    expect(snapToLine(start, { x: 20, y: 0 }, 10)).toEqual({ row: 5, col: 9 });
    expect(snapToLine(start, { x: -9, y: -9 }, 10)).toEqual({ row: 0, col: 0 });
    expect(snapToLine(start, { x: 0.2, y: 0.1 }, 10)).toEqual(start);
  });
});

describe('nextCell', () => {
  it('moves inside the board and ignores other keys', () => {
    expect(nextCell({ row: 0, col: 0 }, 'ArrowRight', 10)).toEqual({ row: 0, col: 1 });
    expect(nextCell({ row: 0, col: 0 }, 'ArrowUp', 10)).toEqual({ row: 0, col: 0 });
    expect(nextCell({ row: 9, col: 4 }, 'ArrowDown', 10)).toEqual({ row: 9, col: 4 });
    expect(nextCell({ row: 3, col: 4 }, 'End', 10)).toEqual({ row: 3, col: 9 });
    expect(nextCell({ row: 3, col: 4 }, 'a', 10)).toBeNull();
  });
});
