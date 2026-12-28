import type { Locale } from '@/i18n/config';
import { pickWeightedIndex, type Random } from '@/puzzle/random';

export const letterFrequencies: Record<Locale, Record<string, number>> = {
  'pt-br': {
    A: 14.6, E: 12.6, O: 10.7, S: 7.8, R: 6.5, I: 6.2, N: 5.1, D: 5, M: 4.7, U: 4.6, T: 4.3, C: 3.9,
    L: 2.8, P: 2.5, V: 1.7, G: 1.3, H: 1.3, Q: 1.2, B: 1, F: 1, Z: 0.5, J: 0.4, X: 0.3, K: 0.02,
    W: 0.01, Y: 0.01,
  },
  en: {
    E: 12.7, T: 9.1, A: 8.2, O: 7.5, I: 7, N: 6.7, S: 6.3, H: 6.1, R: 6, D: 4.3, L: 4, C: 2.8,
    U: 2.8, M: 2.4, W: 2.4, F: 2.2, G: 2, Y: 2, P: 1.9, B: 1.5, V: 1, K: 0.8, J: 0.15, X: 0.15,
    Q: 0.1, Z: 0.07,
  },
  es: {
    E: 13.7, A: 12.5, O: 8.7, S: 8, R: 6.9, N: 6.7, I: 6.2, D: 5.9, L: 5, C: 4.7, T: 4.6, U: 3.9,
    M: 3.2, P: 2.5, B: 1.4, G: 1, V: 0.9, Y: 0.9, Q: 0.9, H: 0.7, F: 0.7, Z: 0.5, J: 0.4, X: 0.2,
    W: 0.02, K: 0.01,
  },
  fr: {
    E: 14.7, S: 7.9, A: 7.6, T: 7.2, I: 7.5, N: 7.1, R: 6.6, U: 6.3, O: 5.8, L: 5.5, D: 3.7, C: 3.3,
    P: 3, M: 3, V: 1.8, Q: 1.4, F: 1.1, G: 1.1, B: 0.9, H: 0.7, X: 0.4, J: 0.6, Z: 0.3, Y: 0.3,
    W: 0.1, K: 0.05,
  },
  it: {
    E: 11.8, A: 11.7, I: 11.3, O: 9.8, N: 6.9, L: 6.5, R: 6.4, T: 5.6, S: 5, C: 4.5, D: 3.7, P: 3.1,
    U: 3, M: 2.5, V: 2.1, G: 1.6, H: 1.5, F: 1, B: 0.9, Q: 0.5, Z: 0.5, J: 0.01, K: 0.01, W: 0.01,
    X: 0.01, Y: 0.01,
  },
};

export function randomLetter(locale: Locale, random: Random): string {
  const frequencies = letterFrequencies[locale];
  return Object.keys(frequencies)[pickWeightedIndex(Object.values(frequencies), random)]!;
}
