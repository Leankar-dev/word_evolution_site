import type { Dictionary } from './pt-br';

export const fr: Dictionary = {
  meta: {
    home: {
      title: 'Word Evolution\u00a0: mots mêlés pour Android',
      description:
        'Mots mêlés gratuits pour Android\u00a0: une nouvelle grille à chaque partie, dix catégories et trois niveaux. Essayez dans votre navigateur.',
    },
  },
  a11y: {
    skipToContent: 'Aller au contenu',
    appHome: 'Word Evolution, accueil',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    mainNav: 'Navigation principale',
    footerNav: 'Liens de pied de page',
    opensInNewTab: 'ouvre un nouvel onglet',
  },
  nav: {
    play: 'Jouer',
    howToPlay: 'Comment jouer',
    faq: 'FAQ',
    support: 'Assistance',
    privacy: 'Politique de confidentialité',
  },
  header: {
    download: 'Télécharger',
    languageButton: 'FR, langue\u00a0: français',
    language: 'Langue',
    theme: 'Thème',
    themeCurrent: 'Thème\u00a0: {choice}',
    themeAuto: 'Automatique',
    themeLight: 'Clair',
    themeDark: 'Sombre',
  },
  footer: {
    contact: 'E-mail d’assistance\u00a0:',
    trademark: 'Google Play et le logo Google Play sont des marques de Google LLC.',
  },
  common: {
    badgeAlt: 'Disponible sur Google Play',
    screensInPortuguese:
      'Les écrans sont en portugais. L’application existe aussi en anglais, espagnol, français et italien.',
  },
  hero: {
    title: 'Des mots mêlés avec une nouvelle grille à chaque partie',
    lead:
      'Choisissez parmi dix catégories et trois niveaux. Si vous êtes bloqué, demandez un indice.',
    tryDemo: 'Jouer ici même',
    languageNotice:
      'L’application s’ouvre en portugais. Pour changer\u00a0: menu ☰ > Configurações > Idioma.',
  },
  categories: {
    animals: 'Animaux',
    foods: 'Aliments',
    professions: 'Métiers',
    technology: 'Technologie',
    countries: 'Pays',
    sports: 'Sports',
    nature: 'Nature',
    science: 'Science',
    objects: 'Objets',
    movies: 'Films',
  },
  demo: {
    title: 'Essayez',
    intro:
      'Faites glisser sur les lettres, ou touchez la première puis la dernière. C’est une démonstration du niveau Facile\u00a0: les mots vont vers la droite ou vers le bas.',
    keyboard:
      'Au clavier\u00a0: les flèches déplacent, Entrée marque le début et la fin, Échap annule.',
    noScript:
      'Pour jouer ici, activez JavaScript. Sans lui, vous pouvez imprimer cette grille et la résoudre sur papier.',
    chooseCategory: 'Catégorie de la démonstration',
    board: 'Grille de 10 lignes et 10 colonnes, catégorie {category}',
    cell: '{letter}, ligne {row}, colonne {column}',
    words: 'Mots',
    wordFound: 'trouvé',
    progress: '{found} sur {total} trouvés',
    hint: 'Indice',
    hintNote:
      'Montre la première lettre d’un mot. Dans l’application, chaque indice coûte {cost} pièces.',
    newBoard: 'Nouvelle grille',
    newBoardReady: 'Nouvelle grille\u00a0: {category}, {count} mots.',
    started: 'Début marqué\u00a0: {cell}.',
    cancelled: 'Sélection annulée.',
    missed: 'Ce n’est pas un mot de la liste.',
    repeated: '{word} a déjà été trouvé.',
    found: '{word} trouvé. Il en reste {count}.',
    foundLeavingOne: '{word} trouvé. Il en reste {count}.',
    hintShown: 'Indice\u00a0: {cell}.',
    finished: 'Tous les mots sont trouvés\u00a0!',
    finishedText: 'L’application propose dix catégories et des grilles plus grandes.',
  },
  levels: {
    title: 'Du 10×10 au 15×15',
    intro:
      'En Facile, les mots vont vers la droite ou vers le bas. En Moyen, deux diagonales s’ajoutent. En Difficile, ils apparaissent dans les huit directions, y compris à l’envers.',
    size: '{size}×{size}',
    summary: '{minWords} à {maxWords} mots, de {minLetters} à {maxLetters} lettres',
    easy: {
      name: 'Facile',
      directions: 'Droite et bas',
    },
    medium: {
      name: 'Moyen',
      directions: 'Droite, bas et deux diagonales',
    },
    hard: {
      name: 'Difficile',
      directions: 'Les huit directions',
    },
    more: 'Voir comment jouer',
  },
  categoryList: {
    title: 'Dix catégories au choix',
    intro:
      'Chacune compte 50 mots par langue. Ils peuvent revenir dans une autre partie, toujours sur une nouvelle grille.',
  },
  progress: {
    title: 'Chaque victoire compte',
    intro: 'Vous gagnez des XP pour monter de niveau et des pièces à échanger contre des indices.',
    example:
      'Exemple\u00a0: une victoire en Facile, la première du jour, sans indice ni tracé invalide, rapporte {xp} XP et {coins} pièces.',
    titles: 'Il y a sept titres de joueur, de Débutant à Immortel.',
    statistics:
      'Les statistiques montrent les parties, le meilleur temps et la série de victoires, ainsi que les chiffres par catégorie et par niveau.',
  },
  privacy: {
    title: 'Sans inscription, et vous décidez pour les publicités',
    device: 'Votre progression reste sur l’appareil\u00a0; la sauvegarde d’Android peut l’inclure.',
    ads:
      'L’application pose la question des publicités à la première ouverture. Si vous refusez, il n’y a pas de publicité.',
    internet:
      'Le jeu fonctionne sans internet\u00a0; seules les publicités utilisent une connexion.',
    link: 'Lire la politique de confidentialité',
  },
  gallery: {
    title: 'L’application vue de l’intérieur',
    region: 'Écrans de l’application, à faire défiler horizontalement',
    screens: {
      newGame: {
        caption: 'Choix du niveau et de la catégorie',
        alt:
          'Écran de nouvelle partie avec les niveaux Facile, Moyen et Difficile et les premières catégories',
      },
      categories: {
        caption: 'D’autres catégories, avec Sports sélectionnée',
        alt:
          'Écran de nouvelle partie avec les catégories Pays, Sports, Nature, Science, Objets et Films',
      },
      mediumGame: {
        caption: 'Partie au niveau Moyen',
        alt: 'Partie au niveau Moyen, catégorie Sports, avec quatre des neuf mots trouvés',
      },
      easyGame: {
        caption: 'Partie au niveau Facile',
        alt: 'Partie au niveau Facile, catégorie Objets, avec cinq des six mots trouvés',
      },
      victory: {
        caption: 'Résultat d’une victoire',
        alt: 'Message de victoire avec 1759 points, 90 XP et 90 pièces',
      },
      statistics: {
        caption: 'Statistiques par catégorie et par niveau',
        alt:
          'Écran des statistiques avec le nombre de parties dans chaque catégorie et à chaque niveau',
      },
      lightTheme: {
        caption: 'Le même jeu avec le thème clair',
        alt: 'Partie avec le thème clair, niveau Moyen, avec huit des neuf mots trouvés',
      },
    },
  },
  video: {
    title: 'Le jeu en mouvement',
    name: 'Vidéo de présentation de Word Evolution, d’une durée de 1 minute et 10 secondes',
    download: 'Télécharger la vidéo',
    transcript: 'Transcription de la vidéo',
    note:
      'La vidéo est en portugais, avec musique et effets, sans narration. Voici ses textes et ses scènes, traduits\u00a0:',
    lines: [
      '0:00 · «\u00a0Avez-vous déjà joué deux fois aux mêmes mots mêlés\u00a0? Ici, chaque partie est une nouvelle grille.\u00a0» Trois grilles différentes alternent.',
      '0:04 · «\u00a0Une nouvelle grille à chaque partie. Des grilles générées sur le moment.\u00a0» Le logo et l’écran d’accueil apparaissent.',
      '0:10 · «\u00a03 niveaux de difficulté\u00a0: Facile 10×10, Moyen 12×12, Difficile 15×15. 10 catégories au choix.\u00a0»',
      '0:18 · «\u00a0À chaque partie, une nouvelle grille. Générée sur le moment, à partir de zéro.\u00a0» Une partie en Moyen commence.',
      '0:21 · «\u00a0Faites glisser et trouvez. Passez le doigt sur les lettres.\u00a0»',
      '0:26 · «\u00a0Bloqué\u00a0? Utilisez un indice. Chaque indice coûte 30 pièces.\u00a0»',
      '0:31 · «\u00a0Mot après mot, jusqu’à la victoire.\u00a0»',
      '0:38 · «\u00a0Jusqu’à 15×15. Pour les vrais maîtres. 11–15 mots par grille.\u00a0» Une partie en Difficile, en accéléré.',
      '0:46 · «\u00a0Victoire\u00a0! +170 XP, +65 pièces. Jouez, progressez et gagnez des pièces.\u00a0»',
      '0:50 · «\u00a0Suivez votre évolution. Niveau et pièces, statistiques par catégorie, meilleur temps et série de victoires.\u00a0»',
      '0:56 · «\u00a05 langues. Choisissez la vôtre.\u00a0» La langue de l’application change dans l’écran des paramètres.',
      '1:00 · «\u00a0Téléchargez gratuitement sur Google Play. Site officiel\u00a0: leankar.dev.\u00a0» Un QR code mène à la page de l’application.',
    ],
  },
  requirements: {
    title: 'Ce qu’il vous faut',
    system: {
      term: 'Appareil',
      value: 'Android 7.0 ou version ultérieure',
    },
    price: {
      term: 'Prix',
      value: 'Gratuit, avec des publicités pour ceux qui les acceptent. Pas d’achats intégrés.',
    },
    languages: {
      term: 'Langues',
      value: 'Portugais, anglais, espagnol, français et italien',
    },
  },
  about: {
    title: 'Qui l’a créé',
    story:
      'Je suis Leankar.dev, développeur mobile. Je crée des applications Android avec Flutter et je les publie sur Google Play. Avec Word Evolution, l’idée est d’ouvrir, de choisir un thème et de commencer à chercher.',
    invite:
      'Vous avez trouvé une erreur, une idée à partager ou une catégorie à suggérer\u00a0? Écrivez-moi.',
  },
  faq: {
    quickTitle: 'Questions rapides',
    more: 'Voir toutes les questions',
    items: {
      free: {
        question: 'Est-ce gratuit\u00a0?',
        answer:
          'Oui. Il n’y a pas d’achats intégrés. Ceux qui les acceptent voient des publicités sur l’écran d’accueil, dans les Statistiques et entre les parties.',
      },
      repeat: {
        question: 'Les mots se répètent-ils\u00a0?',
        answer:
          'Oui. Chaque catégorie compte 50 mots par langue, ils reviennent donc. Ce qui change, c’est la grille, générée sur le moment à chaque partie.',
      },
      decline: {
        question: 'Et si je refuse les publicités\u00a0?',
        answer:
          'Le jeu fonctionne de la même façon, et il n’y a pas de publicité. Pour changer d’avis plus tard, il faut aujourd’hui effacer les données de l’application, ce qui supprime la progression.',
      },
      offline: {
        question: 'Fonctionne-t-il sans internet\u00a0?',
        answer:
          'Oui, vous pouvez jouer sans internet. Seules les publicités utilisent une connexion.',
      },
    },
  },
  download: {
    title: 'Choisissez une catégorie et commencez',
    text: 'Gratuit, pour Android 7.0 ou version ultérieure.',
  },
};
