export interface Random {
  next(): number;
  nextInt(max: number): number;
}

export function createRandom(seed: number): Random {
  let state = seed >>> 0;

  function next(): number {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), state | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 0x100000000;
  }

  return { next, nextInt: (max) => Math.floor(next() * max) };
}

export function pickWeightedIndex(weights: readonly number[], random: Random): number {
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  const roll = random.next() * total;
  let cumulative = 0;
  const index = weights.findIndex((weight) => {
    cumulative += weight;
    return roll <= cumulative;
  });
  return index === -1 ? weights.length - 1 : index;
}
