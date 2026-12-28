import { pickWeightedIndex, type Random } from '@/puzzle/random';
import type { Level } from '@/puzzle/types';

export function selectWords(pool: readonly string[], level: Level, random: Random): string[] {
  const { wordCount, wordLength } = level;
  const remaining = pool.filter(
    (word) => word.length >= wordLength.min && word.length <= wordLength.max,
  );
  if (remaining.length < wordCount.min) {
    throw new RangeError(`Expected ${wordCount.min} eligible words, received ${remaining.length}`);
  }

  const desired = wordCount.min + random.nextInt(wordCount.max - wordCount.min + 1);
  const count = Math.min(desired, remaining.length);
  const prefersLongWords = count === wordCount.min;

  return Array.from({ length: count }, () => {
    const weights = remaining.map((word) =>
      prefersLongWords ? (word.length - wordLength.min + 1) ** 2 : 1,
    );
    return remaining.splice(pickWeightedIndex(weights, random), 1)[0]!;
  });
}
