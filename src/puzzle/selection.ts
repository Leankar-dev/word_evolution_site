import { isSameCell } from '@/puzzle/directions';
import type { Board, Cell, PlacedWord } from '@/puzzle/types';

export function lineBetween(start: Cell, end: Cell): Cell[] | null {
  const rows = end.row - start.row;
  const cols = end.col - start.col;
  if (rows !== 0 && cols !== 0 && Math.abs(rows) !== Math.abs(cols)) return null;

  const steps = Math.max(Math.abs(rows), Math.abs(cols));
  return Array.from({ length: steps + 1 }, (_, step) => ({
    row: start.row + Math.sign(rows) * step,
    col: start.col + Math.sign(cols) * step,
  }));
}

export function findSelectedWord(board: Board, start: Cell, end: Cell): PlacedWord | null {
  return (
    board.words.find(
      (word) =>
        (isSameCell(word.start, start) && isSameCell(word.end, end)) ||
        (isSameCell(word.start, end) && isSameCell(word.end, start)),
    ) ?? null
  );
}
