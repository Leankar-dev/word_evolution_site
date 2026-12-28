import type { Locale } from '@/i18n/config';
import { randomLetter } from '@/puzzle/frequencies';
import { levels } from '@/puzzle/levels';
import { placeWords } from '@/puzzle/place-words';
import { countOccurrences, scoreBoard } from '@/puzzle/quality';
import { createRandom } from '@/puzzle/random';
import { selectWords } from '@/puzzle/select-words';
import type { Board, LevelId } from '@/puzzle/types';

const attemptsPerSeed = 8;
const maxSeeds = 100;
const acceptedQuality = 50;

export interface BoardOptions {
  level: LevelId;
  locale: Locale;
  words: readonly string[];
  seed: number;
}

function generateFromSeed({ level: levelId, locale, words, seed }: BoardOptions): Board | null {
  const level = levels[levelId];
  const random = createRandom(seed);
  let best: Board | null = null;
  let bestQuality = -1;

  for (let attempt = 0; attempt < attemptsPerSeed; attempt++) {
    const placement = placeWords(selectWords(words, level, random), level, random);
    if (!placement) continue;

    const grid = placement.grid.map((row) =>
      row.map((letter) => letter ?? randomLetter(locale, random)),
    );
    if (placement.words.some((word) => countOccurrences(grid, word.text) !== 1)) continue;

    const quality = scoreBoard(placement.words, level);
    if (quality > bestQuality) {
      bestQuality = quality;
      best = { level: levelId, seed, size: level.size, grid, words: placement.words };
    }
    if (quality >= acceptedQuality) break;
  }

  return best;
}

export function generateBoard(options: BoardOptions): Board {
  for (let offset = 0; offset < maxSeeds; offset++) {
    const board = generateFromSeed({ ...options, seed: (options.seed + offset) >>> 0 });
    if (board) return board;
  }
  throw new Error(`No valid board after ${maxSeeds} seeds`);
}
