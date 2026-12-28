import { isSameCell } from '@/puzzle/directions';
import { findHintWord } from '@/puzzle/hint';
import { findSelectedWord } from '@/puzzle/selection';
import type { Board, Cell, PlacedWord } from '@/puzzle/types';

export interface GameState {
  board: Board;
  found: ReadonlySet<string>;
  start: Cell | null;
}

export type GameEvent =
  | { type: 'started'; cell: Cell }
  | { type: 'cancelled' }
  | { type: 'missed' }
  | { type: 'repeated'; word: PlacedWord }
  | { type: 'found'; word: PlacedWord; remaining: number }
  | { type: 'completed'; word: PlacedWord };

export interface Transition {
  state: GameState;
  event: GameEvent;
}

export function createGame(board: Board): GameState {
  return { board, found: new Set(), start: null };
}

export function cancelSelection(state: GameState): Transition {
  return { state: { ...state, start: null }, event: { type: 'cancelled' } };
}

export function selectLine(state: GameState, start: Cell, end: Cell): Transition {
  const idle = { ...state, start: null };
  const word = findSelectedWord(state.board, start, end);
  if (!word) return { state: idle, event: { type: 'missed' } };
  if (state.found.has(word.text)) return { state: idle, event: { type: 'repeated', word } };

  const found = new Set([...state.found, word.text]);
  const remaining = state.board.words.length - found.size;
  return {
    state: { ...idle, found },
    event: remaining === 0 ? { type: 'completed', word } : { type: 'found', word, remaining },
  };
}

export function markCell(state: GameState, cell: Cell): Transition {
  if (!state.start) return { state: { ...state, start: cell }, event: { type: 'started', cell } };
  if (isSameCell(state.start, cell)) return cancelSelection(state);
  return selectLine(state, state.start, cell);
}

export function completesWord(state: GameState, start: Cell, end: Cell): boolean {
  const word = findSelectedWord(state.board, start, end);
  return word !== null && !state.found.has(word.text);
}

export function hintCell(state: GameState): Cell | null {
  return findHintWord(state.board, state.found)?.start ?? null;
}
