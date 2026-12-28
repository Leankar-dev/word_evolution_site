export const levelIds = ['easy', 'medium', 'hard'] as const;

export type LevelId = (typeof levelIds)[number];

export const demoCategories = ['animals', 'foods', 'sports'] as const;

export type DemoCategory = (typeof demoCategories)[number];

export type WordLists = Record<DemoCategory, readonly string[]>;

export type Direction =
  | 'right'
  | 'left'
  | 'down'
  | 'up'
  | 'down-right'
  | 'down-left'
  | 'up-right'
  | 'up-left';

export interface Range {
  min: number;
  max: number;
}

export interface Level {
  size: number;
  wordCount: Range;
  wordLength: Range;
  occupancy: Range;
  directions: readonly Direction[];
}

export interface Cell {
  row: number;
  col: number;
}

export interface PlacedWord {
  text: string;
  start: Cell;
  end: Cell;
  direction: Direction;
}

export type Grid = readonly (readonly string[])[];

export type DraftGrid = (string | null)[][];

export interface Board {
  level: LevelId;
  seed: number;
  size: number;
  grid: Grid;
  words: readonly PlacedWord[];
}
