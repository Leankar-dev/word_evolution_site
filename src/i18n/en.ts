import type { Dictionary } from './pt-br';

export const en: Dictionary = {
  meta: {
    home: {
      title: 'Word Evolution: word search for Android',
      description:
        'Free word search for Android with a new board every game, ten categories and three difficulty levels. Try it in your browser.',
    },
    howToPlay: {
      title: 'How to play: levels, hints and coins · Word Evolution',
      description:
        'How to mark words, what changes between Easy, Medium and Hard, what a hint costs, and how to earn coins, XP and titles.',
    },
    faq: {
      title: 'Frequently asked questions · Word Evolution',
      description:
        'Answers about installing, levels, hints, languages, ads, privacy and progress in Word Evolution.',
    },
    support: {
      title: 'Support · Word Evolution',
      description:
        'Found a problem in Word Evolution? See what to include and write to the developer.',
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
    pageIndex: 'On this page',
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
    cancelled: 'Selection canceled.',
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
      'Each one has 100 words per language. They can come back in another game, always on a new board.',
  },
  progress: {
    title: 'Every win counts',
    intro: 'You earn XP to level up and coins to spend on hints.',
    example:
      'Example: a win on Easy, the first of the day, with no hints and no invalid swipe, is worth {xp} XP and {coins} coins.',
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
      home: {
        caption: 'Home screen, with your progress',
        alt: 'Home screen with the Play button, seven games, a best time of 40 seconds and 43 words',
      },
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
        alt: 'Game on the Medium level, Nature category, with five of the nine words found',
      },
      easyGame: {
        caption: 'A game on Easy',
        alt: 'Game on the Easy level, Objects category, with four of the five words found',
      },
      victory: {
        caption: 'The result of a win',
        alt: 'Victory message with 1690 points, 90 XP, 40 coins and a level up',
      },
      statistics: {
        caption: 'Statistics by category and by level',
        alt: 'Statistics screen with the number of games in each category and each level',
      },
      lightTheme: {
        caption: 'The same game in the light theme',
        alt: 'Game in the light theme, Medium level, with six of the nine words found',
      },
      lightStatistics: {
        caption: 'Statistics summary, in the light theme',
        alt: 'Statistics screen in the light theme with completed games, words, best time and win streak',
      },
    },
  },
  video: {
    title: 'The game in motion',
    name: 'Word Evolution introduction video, 57 seconds long',
    download: 'Download the video',
    youtube: 'Watch on YouTube',
    transcript: 'Video transcript',
    note:
      'The video is in Portuguese, with music and sound effects and no narration. These are its texts and scenes, translated:',
    lines: [
      '0:00 · “Can you find it in 3 seconds? CANARIO.” A countdown from 3 to 1 runs next to a board. “Found it!” The word, Portuguese for canary, was on the diagonal.',
      '0:05 · “Word Evolution. The word search for Android.” The picture pulls back to show the same board inside the app.',
      '0:08 · “A new board every game.” Seven different games go by.',
      '0:12 · “Horizontally. Vertically. Diagonally. Even backwards.” One word is found in each direction.',
      '0:18 · “10×10, Easy. 12×12, Medium. 15×15, Hard. 8 directions. Up to 15 words.” A game on Hard, sped up.',
      '0:24 · “Stuck? Ask for a hint. It shows where the word starts.” Tapping the light bulb costs 30 coins and highlights a letter.',
      '0:28 · “+170 XP, +65 coins. Level up!” The victory screen appears with confetti.',
      '0:32 · “10 categories. 100 words in each.” The category icons and the new game screen appear.',
      '0:36 · “5 languages. In the menus and in the words.” The game appears in English, Spanish, French, Italian and Portuguese.',
      '0:41 · “Light. Dark.” The same game in both themes.',
      '0:44 · “No sign-up. Works without internet. Now it’s your turn.”',
      '0:48 · “Download free. Get it on Google Play. Official site: https://leankar.dev.” A QR code leads to the app page.',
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
    title: 'Frequently asked questions',
    intro: 'Didn’t find the answer?',
    support: 'Contact support',
    quickTitle: 'Quick questions',
    more: 'See all questions',
    groups: {
      install: {
        title: 'Installing',
        items: {
          free: {
            question: 'Is it free?',
            answer:
              'Yes. There are no in-app purchases. Those who accept see ads on the home screen, in Statistics and between games.',
          },
          devices: {
            question: 'Which devices does it work on?',
            answer: 'Devices with Android 7.0 or later.',
          },
          iphone: {
            question: 'Is there an iPhone version?',
            answer:
              'For now, Android only. The board on this site works in any current browser, but it is just a demo.',
          },
          account: {
            question: 'Do I need to sign up?',
            answer: 'No. Just install and play.',
          },
        },
      },
      game: {
        title: 'Game and levels',
        items: {
          boards: {
            question: 'Do boards repeat?',
            answer:
              'Every game picks the words, their positions and the letters around them at random. Seeing the same board twice is very unlikely.',
          },
          repeat: {
            question: 'Do words repeat?',
            answer:
              'Yes. Each category has 100 words per language, so they come back. What changes is the board, generated on the spot for every game.',
          },
          levels: {
            question: 'What is the difference between the levels?',
            answer:
              'The size of the board, the number of words, their length and the directions. Easy is 10×10, Medium is 12×12 and Hard is 15×15.',
          },
          accents: {
            question: 'Why do words appear without accents?',
            answer:
              'So that each square holds a plain letter from A to Z. This matters in the other languages: the Portuguese LEÃO, for example, appears as LEAO.',
          },
          resume: {
            question: 'Can I stop and continue later?',
            answer:
              'Yes. The game is saved after every word you find and when you leave, and you continue from the home screen. There is only one game at a time.',
          },
        },
      },
      progress: {
        title: 'Hints and progress',
        items: {
          hint: {
            question: 'How does the hint work?',
            answer:
              'It costs {hintCost} coins and highlights, for 2 seconds, the first letter of the shortest missing word.',
          },
          coins: {
            question: 'How do I earn coins?',
            answer:
              'By winning games: {easyCoins} on Easy, {mediumCoins} on Medium and {hardCoins} on Hard. The first win of the day adds {firstOfDayCoins}, and winning with no invalid swipe adds {noInvalidCoins}.',
          },
          giveUp: {
            question: 'What happens if I give up?',
            answer:
              'The game counts as abandoned in the statistics, and your current winning streak goes back to zero. Your coins and XP don’t change.',
          },
        },
      },
      languages: {
        title: 'Languages',
        items: {
          which: {
            question: 'Which languages does the app have?',
            answer:
              'Brazilian Portuguese, English, Spanish, French and Italian, in the menus and in the words.',
          },
          change: {
            question: 'How do I change the language?',
            answer:
              'The first time it opens, the app uses your phone’s language if it is one of the five; otherwise it opens in English. To change it, tap the ☰ menu, open Settings and pick a language.',
          },
        },
      },
      ads: {
        title: 'Ads and privacy',
        items: {
          has: {
            question: 'Does it have ads?',
            answer:
              'Only for those who accept them: a banner on the home screen and in Statistics, and a full-screen ad between some games.',
          },
          decline: {
            question: 'What if I decline ads?',
            answer:
              'The game works the same way, and no ads are shown. You can change your choice later in Settings > Ads.',
          },
          change: {
            question: 'How do I change my choice about ads?',
            answer:
              'In the ☰ menu, open Settings > Ads and turn “Allow ads” on or off. When you turn it off, ads disappear right away and your progress is kept. If you don’t see the option, update the app.',
          },
          offline: {
            question: 'Does it work without internet?',
            answer: 'Yes, you can play without internet. Only ads use a connection.',
          },
          newPhone: {
            question: 'Will I lose my progress if I change phones?',
            answer:
              'Your progress stays on the device. The Android backup may include the app data, but we can’t guarantee it will be restored.',
          },
        },
      },
      help: {
        title: 'Support',
        items: {
          contact: {
            question: 'How do I contact you?',
            answer: 'By email. The support page shows the address and what is worth including.',
          },
        },
      },
    },
  },
  download: {
    title: 'Pick a category and start',
    text: 'Free, for Android 7.0 or later.',
  },
  howToPlay: {
    title: 'How to play',
    intro:
      'Find the listed words among the letters. Here are the rules, the levels and how you move forward.',
    words: {
      title: 'Finding a word',
      diagram: '{word} marked in a row, with an arrow in each direction',
      items: [
        'Drag in a straight line, from the first letter to the last or from the last to the first.',
        'The word is recognized as soon as the swipe is complete.',
        'The list and the board show words without accents.',
        'Only the word the app placed on the board counts. If the same letters happen to appear elsewhere, the swipe is ignored.',
      ],
    },
    levels: {
      title: 'The three difficulty levels',
    },
    hints: {
      title: 'Asking for a hint',
      items: [
        'Each hint costs {hintCost} coins.',
        'It highlights, for 2 seconds, the first letter of the shortest missing word.',
        'With fewer than {hintCost} coins, you can’t ask for one. Winning without hints earns extra XP.',
      ],
    },
    rewards: {
      title: 'Earning coins and XP',
      intro: 'Amounts are per win, and bonuses add up.',
      caption: 'Coins and XP per win',
      reason: 'Reason',
      coins: 'Coins',
      xp: 'XP',
      none: 'none',
      victory: 'Win on {level}',
      firstOfDay: 'First win of the day',
      noHints: 'No hints used',
      noInvalid: 'No invalid swipe',
      invalid:
        'An invalid swipe is one that changes direction midway or runs longer than the longest word. Marking wrong letters in a straight line and letting go doesn’t cost you the bonus.',
    },
    titles: {
      title: 'The seven titles',
      intro:
        'XP raises your player level, and some levels bring a new title. The last ones are for people who play for a very long time.',
      caption: 'Player level at which each title starts',
      name: 'Title',
      level: 'From level',
      items: [
        'Beginner',
        'Explorer',
        'Hunter',
        'Specialist',
        'Master',
        'Legendary',
        'Immortal',
      ],
    },
    saving: {
      title: 'Stopping, continuing and giving up',
      items: [
        'When you leave, the game is saved. On the home screen, the button then picks up where you left off.',
        'There is only one game at a time: to start another, finish the current one or give up.',
        'Giving up asks for confirmation. The game counts as abandoned, and your current winning streak goes back to zero.',
      ],
    },
    next: {
      title: 'Your turn',
      text: 'Play an Easy board here on the site, or download the app.',
      demo: 'Play in the browser',
    },
  },
  support: {
    title: 'Support',
    intro:
      'Found a problem or have a suggestion? Write to me. First, check whether the answer is already in the frequently asked questions.',
    faqLink: 'See the frequently asked questions',
    includeTitle: 'What to include',
    include: [
      'The device model and the Android version.',
      'The app version: it is at the bottom of the ☰ menu, on the home screen.',
      'What you did, what you expected and what happened.',
      'A screenshot, if it helps show the problem.',
    ],
    button: 'Write an email',
    subject: 'Word Evolution support',
  },
  notFound: {
    title: 'Page not found',
    text: 'The address may have changed or contain a typo.',
    home: 'Go to the home page',
    faq: 'See the frequently asked questions',
  },
};
