import { allDirections } from '@/puzzle/directions';
import type { Level, LevelId } from '@/puzzle/types';

export const levels: Record<LevelId, Level> = {
  easy: {
    size: 10,
    wordCount: { min: 5, max: 7 },
    wordLength: { min: 3, max: 8 },
    occupancy: { min: 25, max: 45 },
    directions: ['right', 'down'],
  },
  medium: {
    size: 12,
    wordCount: { min: 8, max: 10 },
    wordLength: { min: 4, max: 10 },
    occupancy: { min: 40, max: 60 },
    directions: ['right', 'down', 'down-right', 'up-right'],
  },
  hard: {
    size: 15,
    wordCount: { min: 11, max: 15 },
    wordLength: { min: 5, max: 12 },
    occupancy: { min: 50, max: 70 },
    directions: allDirections,
  },
};
