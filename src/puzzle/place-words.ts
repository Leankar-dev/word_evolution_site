import { cellsFrom, isInside } from '@/puzzle/directions';
import type { Random } from '@/puzzle/random';
import type { Cell, Direction, DraftGrid, Level, PlacedWord } from '@/puzzle/types';

const attemptsPerWord = 150;

const neighborDeltas: readonly Cell[] = [
  { row: -1, col: 0 },
  { row: 1, col: 0 },
  { row: 0, col: -1 },
  { row: 0, col: 1 },
];

interface Candidate {
  direction: Direction;
  cells: Cell[];
}

interface Placement {
  grid: DraftGrid;
  words: PlacedWord[];
}

function centroidOf(cells: readonly Cell[]): Cell {
  const sum = cells.reduce(
    (total, cell) => ({ row: total.row + cell.row, col: total.col + cell.col }),
    { row: 0, col: 0 },
  );
  return { row: sum.row / cells.length, col: sum.col / cells.length };
}

function distanceBetween(a: Cell, b: Cell): number {
  return Math.hypot(a.row - b.row, a.col - b.col);
}

function fits(grid: DraftGrid, cells: readonly Cell[], word: string): boolean {
  return cells.every((cell, index) => {
    if (!isInside(cell, grid.length)) return false;
    const letter = grid[cell.row]![cell.col];
    return letter === null || letter === word[index];
  });
}

function countCrossings(grid: DraftGrid, cells: readonly Cell[]): number {
  return cells.filter((cell) => grid[cell.row]![cell.col] !== null).length;
}

function countEmptyNeighbors(grid: DraftGrid, cells: readonly Cell[]): number {
  const size = grid.length;
  const own = new Set(cells.map((cell) => cell.row * size + cell.col));
  return cells
    .flatMap((cell) =>
      neighborDeltas.map((delta) => ({ row: cell.row + delta.row, col: cell.col + delta.col })),
    )
    .filter(
      (cell) =>
        isInside(cell, size) &&
        !own.has(cell.row * size + cell.col) &&
        grid[cell.row]![cell.col] === null,
    ).length;
}

function findBestCandidate(
  word: string,
  grid: DraftGrid,
  level: Level,
  placedCells: readonly Cell[],
  random: Random,
): Candidate | null {
  const boardCentroid = placedCells.length > 0 ? centroidOf(placedCells) : null;
  let best: Candidate | null = null;
  let bestScore = Number.NEGATIVE_INFINITY;

  for (let attempt = 0; attempt < attemptsPerWord; attempt++) {
    const start = { row: random.nextInt(level.size), col: random.nextInt(level.size) };
    const direction = level.directions[random.nextInt(level.directions.length)]!;
    const cells = cellsFrom(start, direction, word.length);
    if (!fits(grid, cells, word)) continue;

    const distance = boardCentroid ? distanceBetween(centroidOf(cells), boardCentroid) : 0;
    const score =
      countCrossings(grid, cells) * 3 - countEmptyNeighbors(grid, cells) - distance * 0.1;
    if (score > bestScore) {
      bestScore = score;
      best = { direction, cells };
    }
  }

  return best;
}

export function placeWords(
  words: readonly string[],
  level: Level,
  random: Random,
): Placement | null {
  const grid: DraftGrid = Array.from({ length: level.size }, () =>
    Array.from({ length: level.size }, () => null),
  );
  const placedWords: PlacedWord[] = [];
  const placedCells: Cell[] = [];

  for (const text of [...words].sort((a, b) => b.length - a.length)) {
    const candidate = findBestCandidate(text, grid, level, placedCells, random);
    if (!candidate) return null;

    const { direction, cells } = candidate;
    cells.forEach((cell, index) => {
      grid[cell.row]![cell.col] = text[index]!;
    });
    placedWords.push({ text, start: cells[0]!, end: cells.at(-1)!, direction });
    placedCells.push(...cells);
  }

  return { grid, words: placedWords };
}
