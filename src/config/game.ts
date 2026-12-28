export const categoryIds = [
  'animals',
  'foods',
  'professions',
  'technology',
  'countries',
  'sports',
  'nature',
  'science',
  'objects',
  'movies',
] as const;

export type CategoryId = (typeof categoryIds)[number];

export const hintCost = 30;

export const victoryRewards = {
  coins: { easy: 15, medium: 25, hard: 40, firstOfDay: 50, noInvalidSelection: 25 },
  xp: { easy: 40, medium: 70, hard: 120, noHints: 20, noInvalidSelection: 30 },
} as const;

export const titleLevels = [1, 10, 25, 50, 100, 250, 500] as const;

export const rewardValues = {
  hintCost,
  easyCoins: victoryRewards.coins.easy,
  mediumCoins: victoryRewards.coins.medium,
  hardCoins: victoryRewards.coins.hard,
  firstOfDayCoins: victoryRewards.coins.firstOfDay,
  noInvalidCoins: victoryRewards.coins.noInvalidSelection,
} as const;

export const easyVictoryExample = {
  coins:
    victoryRewards.coins.easy +
    victoryRewards.coins.firstOfDay +
    victoryRewards.coins.noInvalidSelection,
  xp: victoryRewards.xp.easy + victoryRewards.xp.noHints + victoryRewards.xp.noInvalidSelection,
} as const;
