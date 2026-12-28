import { describe, expect, it } from 'vitest';
import { findForbidden } from '../forbidden';

describe('forbidden claims', () => {
  it('are found whatever the case and spacing', () => {
    expect(findForbidden('Um jogo SEM\u00a0anúncios que nunca se\nrepete.')).toEqual([
      'sem anúncios',
      'nunca se repete',
    ]);
  });

  it('are accepted only inside a whole allowed sentence', () => {
    expect(findForbidden('If you decline, no ads are shown.')).toEqual([]);
    expect(findForbidden('A game with no ads.')).toEqual(['no ads']);
  });
});
