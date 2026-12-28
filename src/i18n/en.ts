import type { Dictionary } from './pt-br';

export const en: Dictionary = {
  meta: {
    home: {
      title: 'Word Evolution: word search for Android',
      description:
        'Free word search for Android with a new board every game, ten categories and three difficulty levels. Try it in your browser.',
    },
  },
  a11y: {
    skipToContent: 'Skip to content',
    appHome: 'Word Evolution, home page',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mainNav: 'Main navigation',
    footerNav: 'Footer links',
    opensInNewTab: 'opens in a new tab',
  },
  nav: {
    play: 'Play',
    howToPlay: 'How to play',
    faq: 'FAQ',
    support: 'Support',
    privacy: 'Privacy policy',
  },
  header: {
    download: 'Download',
    languageButton: 'EN, language: English',
    language: 'Language',
    theme: 'Theme',
    themeCurrent: 'Theme: {choice}',
    themeAuto: 'Automatic',
    themeLight: 'Light',
    themeDark: 'Dark',
  },
  footer: {
    contact: 'Support email:',
    trademark: 'Google Play and the Google Play logo are trademarks of Google LLC.',
  },
  common: {
    badgeAlt: 'Get it on Google Play',
    screensInPortuguese:
      'The screens are in Portuguese. The app also works in English, Spanish, French and Italian.',
  },
  hero: {
    title: 'Word search with a new board every game',
    lead: 'Choose from ten categories and three levels. If you get stuck, ask for a hint.',
    tryDemo: 'Play right here',
    languageNotice: 'The app opens in Portuguese. To change it: menu ☰ > Configurações > Idioma.',
  },
  categories: {
    animals: 'Animals',
    foods: 'Foods',
    professions: 'Professions',
    technology: 'Technology',
    countries: 'Countries',
    sports: 'Sports',
    nature: 'Nature',
    science: 'Science',
    objects: 'Objects',
    movies: 'Movies',
  },
  demo: {
    title: 'Try it',
    intro:
      'Drag across the letters, or tap the first and the last one. This is a demo of the Easy level: words run right or down.',
    keyboard: 'On a keyboard: arrows move, Enter marks the start and the end, and Esc cancels.',
    noScript:
      'To play here, turn on JavaScript. Without it, you can print this board and solve it on paper.',
    chooseCategory: 'Demo category',
    board: 'Board with 10 rows and 10 columns, category {category}',
    cell: '{letter}, row {row}, column {column}',
    words: 'Words',
    wordFound: 'found',
    progress: '{found} of {total} found',
    hint: 'Hint',
    hintNote: 'Shows the first letter of a word. In the app, each hint costs {cost} coins.',
    newBoard: 'New board',
    newBoardReady: 'New board: {category}, {count} words.',
    started: 'Start marked: {cell}.',
    cancelled: 'Selection cancelled.',
    missed: 'Not a word on the list.',
    repeated: '{word} was already found.',
    found: '{word} found. {count} left.',
    foundLeavingOne: '{word} found. {count} left.',
    hintShown: 'Hint: {cell}.',
    finished: 'All words found!',
    finishedText: 'The app has ten categories and larger boards.',
  },
  levels: {
    title: 'From 10×10 to 15×15',
    intro:
      'On Easy, words run right or down. Medium adds two diagonals. On Hard, they run in all eight directions, including backwards.',
    size: '{size}×{size}',
    summary: '{minWords} to {maxWords} words, {minLetters} to {maxLetters} letters long',
    easy: {
      name: 'Easy',
      directions: 'Right and down',
    },
    medium: {
      name: 'Medium',
      directions: 'Right, down and two diagonals',
    },
    hard: {
      name: 'Hard',
      directions: 'All eight directions',
    },
    more: 'See how to play',
  },
  categoryList: {
    title: 'Ten categories to choose from',
    intro:
      'Each one has 50 words per language. They can come back in another game, always on a new board.',
  },
  progress: {
    title: 'Every win counts',
    intro: 'You earn XP to level up and coins to spend on hints.',
    example:
      'Example: a win on Easy, the first of the day, with no hints and no invalid stroke, is worth {xp} XP and {coins} coins.',
    titles: 'There are seven player titles, from Beginner to Immortal.',
    statistics:
      'Statistics show games, best time and winning streak, plus the numbers by category and by level.',
  },
  privacy: {
    title: 'No sign-up, and you decide about ads',
    device: 'Your progress stays on the device; the Android backup may include it.',
    ads: 'The app asks about ads the first time you open it. If you decline, no ads are shown.',
    internet: 'The game works without internet; only ads use a connection.',
    link: 'Read the privacy policy',
  },
  gallery: {
    title: 'A look inside the app',
    region: 'App screens, scrolling sideways',
    screens: {
      newGame: {
        caption: 'Choosing the level and the category',
        alt: 'New game screen with the Easy, Medium and Hard levels and the first categories',
      },
      categories: {
        caption: 'More categories, with Sports selected',
        alt:
          'New game screen with the Countries, Sports, Nature, Science, Objects and Movies categories',
      },
      mediumGame: {
        caption: 'A game on Medium',
        alt: 'Game on the Medium level, Sports category, with four of the nine words found',
      },
      easyGame: {
        caption: 'A game on Easy',
        alt: 'Game on the Easy level, Objects category, with five of the six words found',
      },
      victory: {
        caption: 'The result of a win',
        alt: 'Victory message with 1759 points, 90 XP and 90 coins',
      },
      statistics: {
        caption: 'Statistics by category and by level',
        alt: 'Statistics screen with the number of games in each category and each level',
      },
      lightTheme: {
        caption: 'The same game in the light theme',
        alt: 'Game in the light theme, Medium level, with eight of the nine words found',
      },
    },
  },
  video: {
    title: 'The game in motion',
    name: 'Word Evolution introduction video, 1 minute and 10 seconds long',
    download: 'Download the video',
    transcript: 'Video transcript',
    note:
      'The video is in Portuguese, with music and sound effects and no narration. These are its texts and scenes, translated:',
    lines: [
      '0:00 · “Have you ever played the same word search twice? Here, every game is a new board.” Three different boards alternate.',
      '0:04 · “A new board every game. Boards generated on the spot.” The logo and the home screen appear.',
      '0:10 · “3 difficulty levels: Easy 10×10, Medium 12×12, Hard 15×15. 10 categories to choose from.”',
      '0:18 · “Every game, a new board. Generated on the spot, from scratch.” A game on Medium begins.',
      '0:21 · “Drag and find. Slide your finger over the letters.”',
      '0:26 · “Stuck? Use a hint. Each hint costs 30 coins.”',
      '0:31 · “Word by word, all the way to victory.”',
      '0:38 · “Up to 15×15. For true masters. 11–15 words per board.” A game on Hard, sped up.',
      '0:46 · “Victory! +170 XP, +65 coins. Play, level up and earn coins.”',
      '0:50 · “Follow your progress. Level and coins, statistics by category, best time and winning streak.”',
      '0:56 · “5 languages. Choose yours.” The app language changes on the settings screen.',
      '1:00 · “Download free on Google Play. Official site: leankar.dev.” A QR code leads to the app page.',
    ],
  },
  requirements: {
    title: 'What you need',
    system: {
      term: 'Device',
      value: 'Android 7.0 or later',
    },
    price: {
      term: 'Price',
      value: 'Free, with ads for those who accept them. No in-app purchases.',
    },
    languages: {
      term: 'Languages',
      value: 'Portuguese, English, Spanish, French and Italian',
    },
  },
  about: {
    title: 'Who makes it',
    story:
      'I’m Leankar.dev, a mobile developer. I build Android apps with Flutter and publish them on Google Play. With Word Evolution, the idea is to open it, pick a topic and start searching.',
    invite: 'Found a bug, have an idea or want to suggest a category? Write to me.',
  },
  faq: {
    quickTitle: 'Quick questions',
    more: 'See all questions',
    items: {
      free: {
        question: 'Is it free?',
        answer:
          'Yes. There are no in-app purchases. Those who accept see ads on the home screen, in Statistics and between games.',
      },
      repeat: {
        question: 'Do words repeat?',
        answer:
          'Yes. Each category has 50 words per language, so they come back. What changes is the board, generated on the spot for every game.',
      },
      decline: {
        question: 'What if I decline ads?',
        answer:
          'The game works the same way, and no ads are shown. To change your choice later, you currently have to clear the app data, which erases your progress.',
      },
      offline: {
        question: 'Does it work without internet?',
        answer: 'Yes, you can play without internet. Only ads use a connection.',
      },
    },
  },
  download: {
    title: 'Pick a category and start',
    text: 'Free, for Android 7.0 or later.',
  },
};
