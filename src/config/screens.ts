import categories from '@/assets/screens/categories.webp';
import easyGame from '@/assets/screens/easy-game.webp';
import home from '@/assets/screens/home.webp';
import lightStatistics from '@/assets/screens/light-statistics.webp';
import lightTheme from '@/assets/screens/light-theme.webp';
import mediumGame from '@/assets/screens/medium-game.webp';
import newGame from '@/assets/screens/new-game.webp';
import statistics from '@/assets/screens/statistics.webp';
import victory from '@/assets/screens/victory.webp';

export const screens = {
  home,
  newGame,
  categories,
  mediumGame,
  easyGame,
  victory,
  statistics,
  lightTheme,
  lightStatistics,
};

export type ScreenId = keyof typeof screens;
