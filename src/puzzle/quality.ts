import { allDirections, cellsFrom } from '@/puzzle/directions';
import type { Grid, Level, PlacedWord, Range } from '@/puzzle/types';

function scoreOccupancy(occupancy: number, { min, max }: Range): number {
  if (occupancy < min) return (100 * occupancy) / min;
  if (occupancy <= max) return 100;
  return Math.max(0, 100 - ((occupancy - max) * 100) / (100 - max));
}

export function scoreBoard(words: readonly PlacedWord[], level: Level): number {
  if (words.length === 0) return 0;

  const cells = words.flatMap((word) => cellsFrom(word.start, word.direction, word.text.length));
  const usedCells = new Set(cells.map((cell) => cell.row * level.size + cell.col)).size;
  const occupancy = (usedCells / level.size ** 2) * 100;
  const crossings = Math.min(100, ((cells.length - usedCells) / words.length) * 100);

  return Math.round(scoreOccupancy(occupancy, level.occupancy) * 0.6 + crossings * 0.4);
}

export function countOccurrences(grid: Grid, text: string): number {
  const size = grid.length;
  const found = new Set<string>();

  grid.forEach((letters, row) => {
    letters.forEach((letter, col) => {
      if (letter !== text[0]) return;
      for (const direction of allDirections) {
        const cells = cellsFrom({ row, col }, direction, text.length);
        if (!cells.every((cell, index) => grid[cell.row]?.[cell.col] === text[index])) continue;
        const ends = [cells[0]!, cells.at(-1)!].map((cell) => cell.row * size + cell.col);
        found.add(ends.sort((a, b) => a - b).join('-'));
      }
    });
  });

  return found.size;
}
