import type { Dictionary } from './pt-br';

export const fr: Dictionary = {
  meta: {
    home: {
      title: 'Word Evolution\u00a0: mots mêlés pour Android',
      description:
        'Mots mêlés gratuits pour Android\u00a0: une nouvelle grille à chaque partie, dix catégories et trois niveaux. Essayez dans votre navigateur.',
    },
    howToPlay: {
      title: 'Comment jouer\u00a0: niveaux et indices · Word Evolution',
      description:
        'Comment marquer les mots, ce qui change entre Facile, Moyen et Difficile, le prix d’un indice et comment gagner pièces, XP et titres.',
    },
    faq: {
      title: 'Questions fréquentes · Word Evolution',
      description:
        'Réponses sur l’installation, les niveaux, les indices, les langues, les publicités, la confidentialité et la progression.',
    },
    support: {
      title: 'Assistance · Word Evolution',
      description:
        'Un problème dans Word Evolution\u00a0? Voyez quoi préciser et écrivez au développeur.',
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
    pageIndex: 'Sur cette page',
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
      'Faites glisser le doigt ou la souris sur les lettres, ou touchez la première puis la dernière. C’est une démonstration du niveau Facile\u00a0: les mots vont vers la droite ou vers le bas.',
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
      'Au niveau Facile, les mots vont vers la droite ou vers le bas. Au niveau Moyen, deux diagonales s’ajoutent. Au niveau Difficile, ils apparaissent dans les huit directions, y compris à l’envers.',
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
      'Chacune compte 100 mots par langue. Ils peuvent revenir dans une autre partie, toujours sur une nouvelle grille.',
  },
  progress: {
    title: 'Chaque victoire compte',
    intro: 'Vous gagnez des XP pour monter de niveau et des pièces à échanger contre des indices.',
    example:
      'Exemple\u00a0: une victoire au niveau Facile, la première du jour, sans indice ni tracé invalide, rapporte {xp} XP et {coins} pièces.',
    titles: 'Il y a sept titres de joueur, de Débutant à Immortel.',
    statistics:
      'Les statistiques montrent les parties, le meilleur temps et la série de victoires, ainsi que les chiffres par catégorie et par niveau.',
  },
  privacy: {
    title: 'Sans inscription, et pour les publicités, c’est vous qui décidez',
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
      home: {
        caption: 'Écran d’accueil, avec votre progression',
        alt: 'Écran d’accueil avec le bouton Play, sept parties, un meilleur temps de 40 secondes et 43 mots',
      },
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
        alt: 'Partie au niveau Moyen, catégorie Nature, avec cinq des neuf mots trouvés',
      },
      easyGame: {
        caption: 'Partie au niveau Facile',
        alt: 'Partie au niveau Facile, catégorie Objets, avec quatre des cinq mots trouvés',
      },
      victory: {
        caption: 'Résultat d’une victoire',
        alt: 'Message de victoire avec 1690 points, 90 XP, 40 pièces et un niveau gagné',
      },
      statistics: {
        caption: 'Statistiques par catégorie et par niveau',
        alt:
          'Écran des statistiques avec le nombre de parties dans chaque catégorie et à chaque niveau',
      },
      lightTheme: {
        caption: 'Le même jeu avec le thème clair',
        alt: 'Partie avec le thème clair, niveau Moyen, avec six des neuf mots trouvés',
      },
      lightStatistics: {
        caption: 'Résumé des statistiques, avec le thème clair',
        alt: 'Écran des statistiques avec le thème clair\u00a0: parties terminées, mots, meilleur temps et série de victoires',
      },
    },
  },
  video: {
    title: 'Le jeu en mouvement',
    name: 'Vidéo de présentation de Word Evolution, d’une durée de 57 secondes',
    download: 'Télécharger la vidéo',
    youtube: 'Voir sur YouTube',
    transcript: 'Transcription de la vidéo',
    note:
      'La vidéo est en portugais, avec musique et effets, sans voix off. Voici ses textes et ses scènes, traduits\u00a0:',
    lines: [
      '0:00 · «\u00a0Le trouvez-vous en 3 secondes\u00a0? CANARIO.\u00a0» Un compte à rebours de 3 à 1 défile à côté d’une grille. «\u00a0Trouvé\u00a0!\u00a0» Le mot, «\u00a0canari\u00a0» en portugais, était en diagonale.',
      '0:05 · «\u00a0Word Evolution. Les mots mêlés pour Android.\u00a0» L’image recule et montre la même grille dans l’application.',
      '0:08 · «\u00a0Une nouvelle grille à chaque partie.\u00a0» Sept parties différentes défilent.',
      '0:12 · «\u00a0À l’horizontale. À la verticale. En diagonale. Même à l’envers.\u00a0» Un mot est trouvé dans chaque direction.',
      '0:18 · «\u00a010×10, Facile. 12×12, Moyen. 15×15, Difficile. 8 directions. Jusqu’à 15 mots.\u00a0» Une partie au niveau Difficile, en accéléré.',
      '0:24 · «\u00a0Bloqué\u00a0? Demandez un indice. Il montre où commence le mot.\u00a0» Toucher l’ampoule coûte 30 pièces et met une lettre en évidence.',
      '0:28 · «\u00a0+170 XP, +65 pièces. Niveau supérieur\u00a0!\u00a0» L’écran de victoire apparaît avec des confettis.',
      '0:32 · «\u00a010 catégories. 100 mots dans chacune.\u00a0» Les icônes des catégories et l’écran de nouvelle partie apparaissent.',
      '0:36 · «\u00a05 langues. Dans les menus et dans les mots.\u00a0» Le jeu apparaît en anglais, espagnol, français, italien et portugais.',
      '0:41 · «\u00a0Clair. Sombre.\u00a0» La même partie dans les deux thèmes.',
      '0:44 · «\u00a0Sans inscription. Fonctionne sans internet. À vous de jouer.\u00a0»',
      '0:48 · «\u00a0Téléchargez gratuitement. Disponible sur Google Play. Site officiel\u00a0: https://leankar.dev.\u00a0» Un QR code mène à la page de l’application.',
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
    title: 'Qui est derrière l’application',
    story:
      'Je suis Leankar.dev, développeur mobile. Je crée des applications Android avec Flutter et je les publie sur Google Play. Avec Word Evolution, l’idée est d’ouvrir, de choisir un thème et de commencer à chercher.',
    invite:
      'Vous avez trouvé une erreur, vous avez une idée ou vous voulez suggérer une catégorie\u00a0? Écrivez-moi.',
  },
  faq: {
    title: 'Questions fréquentes',
    intro: 'Vous n’avez pas trouvé la réponse\u00a0?',
    support: 'Contacter l’assistance',
    quickTitle: 'Questions rapides',
    more: 'Voir toutes les questions',
    groups: {
      install: {
        title: 'Installation',
        items: {
          free: {
            question: 'Est-ce gratuit\u00a0?',
            answer:
              'Oui. Il n’y a pas d’achats intégrés. Ceux qui les acceptent voient des publicités sur l’écran d’accueil, dans les Statistiques et entre les parties.',
          },
          devices: {
            question: 'Sur quels appareils fonctionne-t-elle\u00a0?',
            answer: 'Sur les appareils équipés d’Android 7.0 ou d’une version ultérieure.',
          },
          iphone: {
            question: 'Existe-t-elle pour iPhone\u00a0?',
            answer:
              'Pour l’instant, uniquement pour Android. La grille de ce site fonctionne dans tout navigateur actuel, mais ce n’est qu’une démonstration.',
          },
          account: {
            question: 'Faut-il s’inscrire\u00a0?',
            answer: 'Non. Il suffit d’installer et de jouer.',
          },
        },
      },
      game: {
        title: 'Jeu et niveaux',
        items: {
          boards: {
            question: 'Les grilles se répètent-elles\u00a0?',
            answer:
              'Chaque partie tire au sort les mots, leurs positions et les lettres autour. Voir deux fois la même grille est très improbable.',
          },
          repeat: {
            question: 'Les mots se répètent-ils\u00a0?',
            answer:
              'Oui. Chaque catégorie compte 100 mots par langue, ils reviennent donc. Ce qui change, c’est la grille, générée sur le moment à chaque partie.',
          },
          levels: {
            question: 'Quelle est la différence entre les niveaux\u00a0?',
            answer:
              'La taille de la grille, le nombre de mots, leur longueur et les directions. Facile est en 10×10, Moyen en 12×12 et Difficile en 15×15.',
          },
          accents: {
            question: 'Pourquoi les mots apparaissent-ils sans accent\u00a0?',
            answer:
              'Pour que chaque case contienne une lettre simple, de A à Z. ZÈBRE, par exemple, apparaît comme ZEBRE, dans la liste et dans la grille.',
          },
          resume: {
            question: 'Puis-je m’arrêter et continuer plus tard\u00a0?',
            answer:
              'Oui. La partie est enregistrée à chaque mot trouvé et quand vous quittez, et vous continuez depuis l’écran d’accueil. Il n’y a qu’une partie à la fois.',
          },
        },
      },
      progress: {
        title: 'Indices et progression',
        items: {
          hint: {
            question: 'Comment fonctionne l’indice\u00a0?',
            answer:
              'Il coûte {hintCost} pièces et met en évidence, pendant 2 secondes, la première lettre du mot manquant le plus court.',
          },
          coins: {
            question: 'Comment gagner des pièces\u00a0?',
            answer:
              'En gagnant des parties\u00a0: {easyCoins} au niveau Facile, {mediumCoins} au niveau Moyen et {hardCoins} au niveau Difficile. La première victoire du jour ajoute {firstOfDayCoins}, et gagner sans tracé invalide ajoute {noInvalidCoins}.',
          },
          giveUp: {
            question: 'Que se passe-t-il si j’abandonne\u00a0?',
            answer:
              'La partie compte comme abandonnée dans les statistiques, et la série de victoires en cours revient à zéro. Vos pièces et vos XP ne changent pas.',
          },
        },
      },
      languages: {
        title: 'Langues',
        items: {
          which: {
            question: 'Quelles langues l’application propose-t-elle\u00a0?',
            answer:
              'Portugais du Brésil, anglais, espagnol, français et italien, dans les menus et dans les mots.',
          },
          change: {
            question: 'Comment changer la langue\u00a0?',
            answer:
              'À la première ouverture, l’application utilise la langue du téléphone si c’est l’une des cinq\u00a0; sinon, elle s’ouvre en anglais. Pour la changer, touchez le menu ☰, ouvrez Paramètres et choisissez la langue.',
          },
        },
      },
      ads: {
        title: 'Publicités et confidentialité',
        items: {
          has: {
            question: 'Y a-t-il des publicités\u00a0?',
            answer:
              'Seulement pour ceux qui les acceptent\u00a0: une bannière sur l’écran d’accueil et dans les Statistiques, et une publicité plein écran entre certaines parties.',
          },
          decline: {
            question: 'Et si je refuse les publicités\u00a0?',
            answer:
              'Le jeu fonctionne de la même façon, et il n’y a pas de publicité. Vous pouvez changer d’avis plus tard, dans Paramètres > Publicités.',
          },
          change: {
            question: 'Comment changer mon choix sur les publicités\u00a0?',
            answer:
              'Dans le menu ☰, ouvrez Paramètres > Publicités et activez ou désactivez «\u00a0Autoriser les publicités\u00a0». Si vous la désactivez, les publicités disparaissent aussitôt et la progression est conservée. Si l’option n’apparaît pas, mettez l’application à jour.',
          },
          offline: {
            question: 'Fonctionne-t-elle sans internet\u00a0?',
            answer:
              'Oui, vous pouvez jouer sans internet. Seules les publicités utilisent une connexion.',
          },
          newPhone: {
            question: 'Si je change de téléphone, est-ce que je perds ma progression\u00a0?',
            answer:
              'La progression reste sur l’appareil. La sauvegarde d’Android peut inclure les données de l’application, mais nous ne garantissons pas leur récupération.',
          },
        },
      },
      help: {
        title: 'Assistance',
        items: {
          contact: {
            question: 'Comment vous contacter\u00a0?',
            answer:
              'Par e-mail. La page d’assistance indique l’adresse et ce qu’il est utile de préciser.',
          },
        },
      },
    },
  },
  download: {
    title: 'Choisissez une catégorie et commencez',
    text: 'Gratuit, pour Android 7.0 ou version ultérieure.',
  },
  howToPlay: {
    title: 'Comment jouer',
    intro:
      'Trouvez les mots de la liste parmi les lettres. Voici les règles, les niveaux et votre progression.',
    words: {
      title: 'Trouver un mot',
      diagram: '{word} marqué sur une ligne, avec une flèche dans chaque sens',
      items: [
        'Faites glisser le doigt en ligne droite, de la première lettre à la dernière ou de la dernière à la première.',
        'Le mot est reconnu dès que le tracé est complet.',
        'La liste et la grille montrent les mots sans accent.',
        'Seul compte le mot placé par l’application. Si les mêmes lettres apparaissent ailleurs par hasard, le tracé est ignoré.',
      ],
    },
    levels: {
      title: 'Les trois niveaux de difficulté',
    },
    hints: {
      title: 'Demander un indice',
      items: [
        'Chaque indice coûte {hintCost} pièces.',
        'Il met en évidence, pendant 2 secondes, la première lettre du mot manquant le plus court.',
        'Avec moins de {hintCost} pièces, vous ne pouvez pas en demander. Gagner sans indice rapporte des XP en plus.',
      ],
    },
    rewards: {
      title: 'Gagner des pièces et des XP',
      intro: 'Les montants sont par victoire, et les bonus s’additionnent.',
      caption: 'Pièces et XP par victoire',
      reason: 'Motif',
      coins: 'Pièces',
      xp: 'XP',
      none: 'rien',
      victory: 'Victoire au niveau {level}',
      firstOfDay: 'Première victoire du jour',
      noHints: 'Sans indice',
      noInvalid: 'Sans tracé invalide',
      invalid:
        'Un tracé invalide change de direction en cours de route ou dépasse la longueur du mot le plus long. Marquer de mauvaises lettres en ligne droite puis relâcher ne fait pas perdre le bonus.',
    },
    titles: {
      title: 'Les sept titres',
      intro:
        'Les XP font monter votre niveau de joueur, et certains niveaux apportent un nouveau titre. Les derniers sont pour ceux qui jouent très longtemps.',
      caption: 'Niveau de joueur à partir duquel chaque titre commence',
      name: 'Titre',
      level: 'À partir du niveau',
      items: [
        'Débutant',
        'Explorateur',
        'Chasseur',
        'Spécialiste',
        'Maître',
        'Légendaire',
        'Immortel',
      ],
    },
    saving: {
      title: 'S’arrêter, continuer et abandonner',
      items: [
        'Quand vous quittez, la partie est enregistrée. Sur l’écran d’accueil, le bouton reprend là où vous en étiez.',
        'Il n’y a qu’une partie à la fois\u00a0: pour en commencer une autre, terminez ou abandonnez la partie en cours.',
        'L’abandon demande une confirmation. La partie compte comme abandonnée, et la série de victoires en cours revient à zéro.',
      ],
    },
    next: {
      title: 'À vous de jouer',
      text: 'Jouez une grille du niveau Facile ici, sur le site, ou téléchargez l’application.',
      demo: 'Jouer dans le navigateur',
    },
  },
  support: {
    title: 'Assistance',
    intro:
      'Un problème ou une suggestion\u00a0? Écrivez-moi. Avant, vérifiez si la réponse se trouve déjà dans les questions fréquentes.',
    faqLink: 'Voir les questions fréquentes',
    includeTitle: 'Ce qu’il faut préciser',
    include: [
      'Le modèle de l’appareil et la version d’Android.',
      'La version de l’application\u00a0: elle figure en bas du menu ☰, sur l’écran d’accueil.',
      'Ce que vous avez fait, ce que vous attendiez et ce qui s’est passé.',
      'Une capture d’écran, si elle aide à montrer le problème.',
    ],
    button: 'Écrire un e-mail',
    subject: 'Assistance Word Evolution',
  },
  notFound: {
    title: 'Page introuvable',
    text: 'L’adresse a peut-être changé ou contient une faute de frappe.',
    home: 'Aller à l’accueil',
    faq: 'Voir les questions fréquentes',
  },
};
