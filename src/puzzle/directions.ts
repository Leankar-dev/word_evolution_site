import type { Cell, Direction } from '@/puzzle/types';

export const directionDeltas: Record<Direction, Cell> = {
  right: { row: 0, col: 1 },
  left: { row: 0, col: -1 },
  down: { row: 1, col: 0 },
  up: { row: -1, col: 0 },
  'down-right': { row: 1, col: 1 },
  'down-left': { row: 1, col: -1 },
  'up-right': { row: -1, col: 1 },
  'up-left': { row: -1, col: -1 },
};

export const allDirections = Object.keys(directionDeltas) as Direction[];

export function cellsFrom(start: Cell, direction: Direction, length: number): Cell[] {
  const delta = directionDeltas[direction];
  return Array.from({ length }, (_, step) => ({
    row: start.row + delta.row * step,
    col: start.col + delta.col * step,
  }));
}

export function isInside(cell: Cell, size: number): boolean {
  return cell.row >= 0 && cell.col >= 0 && cell.row < size && cell.col < size;
}

export function isSameCell(a: Cell, b: Cell): boolean {
  return a.row === b.row && a.col === b.col;
}
