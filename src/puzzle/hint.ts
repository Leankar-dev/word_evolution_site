import type { Board, PlacedWord } from '@/puzzle/types';

export function findHintWord(board: Board, foundWords: ReadonlySet<string>): PlacedWord | null {
  return board.words
    .filter((word) => !foundWords.has(word.text))
    .reduce<PlacedWord | null>(
      (shortest, word) => (shortest && shortest.text.length <= word.text.length ? shortest : word),
      null,
    );
}
