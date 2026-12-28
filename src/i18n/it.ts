import type { Dictionary } from './pt-br';

export const it: Dictionary = {
  meta: {
    home: {
      title: 'Word Evolution: crucipuzzle per Android',
      description:
        'Crucipuzzle gratuito per Android, con una griglia nuova a ogni partita, dieci categorie e tre livelli. Provalo nel browser.',
    },
  },
  a11y: {
    skipToContent: 'Vai al contenuto',
    appHome: 'Word Evolution, pagina iniziale',
    openMenu: 'Apri il menu',
    closeMenu: 'Chiudi il menu',
    mainNav: 'Navigazione principale',
    footerNav: 'Link a piè di pagina',
    opensInNewTab: 'si apre in una nuova scheda',
  },
  nav: {
    play: 'Gioca',
    howToPlay: 'Come si gioca',
    faq: 'FAQ',
    support: 'Assistenza',
    privacy: 'Informativa sulla privacy',
  },
  header: {
    download: 'Scarica',
    languageButton: 'IT, lingua: italiano',
    language: 'Lingua',
    theme: 'Tema',
    themeCurrent: 'Tema: {choice}',
    themeAuto: 'Automatico',
    themeLight: 'Chiaro',
    themeDark: 'Scuro',
  },
  footer: {
    contact: 'E-mail di assistenza:',
    trademark: 'Google Play e il logo di Google Play sono marchi di Google LLC.',
  },
  common: {
    badgeAlt: 'Disponibile su Google Play',
    screensInPortuguese:
      'Le schermate sono in portoghese. L’app funziona anche in inglese, spagnolo, francese e italiano.',
  },
  hero: {
    title: 'Crucipuzzle con una griglia nuova a ogni partita',
    lead: 'Scegli tra dieci categorie e tre livelli. Se ti blocchi, chiedi un indizio.',
    tryDemo: 'Gioca qui',
    languageNotice: 'L’app si apre in portoghese. Per cambiare: menu ☰ > Configurações > Idioma.',
  },
  categories: {
    animals: 'Animali',
    foods: 'Cibo',
    professions: 'Professioni',
    technology: 'Tecnologia',
    countries: 'Paesi',
    sports: 'Sport',
    nature: 'Natura',
    science: 'Scienza',
    objects: 'Oggetti',
    movies: 'Film',
  },
  demo: {
    title: 'Provalo',
    intro:
      'Trascina sulle lettere, oppure tocca la prima e l’ultima. È una dimostrazione del livello Facile: le parole vanno verso destra o verso il basso.',
    keyboard: 'Da tastiera: le frecce spostano, Invio segna l’inizio e la fine, Esc annulla.',
    noScript:
      'Per giocare qui, attiva JavaScript. Senza, puoi stampare questa griglia e risolverla su carta.',
    chooseCategory: 'Categoria della dimostrazione',
    board: 'Griglia di 10 righe e 10 colonne, categoria {category}',
    cell: '{letter}, riga {row}, colonna {column}',
    words: 'Parole',
    wordFound: 'trovata',
    progress: '{found} di {total} trovate',
    hint: 'Indizio',
    hintNote: 'Mostra la prima lettera di una parola. Nell’app, ogni indizio costa {cost} monete.',
    newBoard: 'Nuova griglia',
    newBoardReady: 'Nuova griglia: {category}, {count} parole.',
    started: 'Inizio segnato: {cell}.',
    cancelled: 'Selezione annullata.',
    missed: 'Non è una parola della lista.',
    repeated: '{word} è già stata trovata.',
    found: '{word} trovata. Ne mancano {count}.',
    foundLeavingOne: '{word} trovata. Ne manca {count}.',
    hintShown: 'Indizio: {cell}.',
    finished: 'Hai trovato tutte le parole!',
    finishedText: 'Nell’app ci sono dieci categorie e griglie più grandi.',
  },
  levels: {
    title: 'Dal 10×10 al 15×15',
    intro:
      'In Facile, le parole vanno verso destra o verso il basso. In Medio si aggiungono due diagonali. In Difficile compaiono in tutte e otto le direzioni, anche al contrario.',
    size: '{size}×{size}',
    summary: 'Da {minWords} a {maxWords} parole, da {minLetters} a {maxLetters} lettere',
    easy: {
      name: 'Facile',
      directions: 'Destra e basso',
    },
    medium: {
      name: 'Medio',
      directions: 'Destra, basso e due diagonali',
    },
    hard: {
      name: 'Difficile',
      directions: 'Tutte e otto le direzioni',
    },
    more: 'Scopri come si gioca',
  },
  categoryList: {
    title: 'Dieci categorie tra cui scegliere',
    intro:
      'Ognuna ha 50 parole per lingua. Possono tornare in un’altra partita, sempre su una griglia nuova.',
  },
  progress: {
    title: 'Ogni vittoria conta',
    intro: 'Ottieni XP per salire di livello e monete da scambiare con indizi.',
    example:
      'Esempio: una vittoria in Facile, la prima del giorno, senza indizi e senza tratti non validi, vale {xp} XP e {coins} monete.',
    titles: 'Ci sono sette titoli del giocatore, da Principiante a Immortale.',
    statistics:
      'Le statistiche mostrano partite, miglior tempo e serie di vittorie, oltre ai numeri per categoria e per livello.',
  },
  privacy: {
    title: 'Nessuna registrazione, e sugli annunci decidi tu',
    device: 'I tuoi progressi restano sul dispositivo; il backup di Android può includerli.',
    ads: 'L’app chiede degli annunci alla prima apertura. Se rifiuti, non ci sono annunci.',
    internet: 'Il gioco funziona senza internet; solo gli annunci usano la connessione.',
    link: 'Leggi l’informativa sulla privacy',
  },
  gallery: {
    title: 'L’app vista da dentro',
    region: 'Schermate dell’app, a scorrimento orizzontale',
    screens: {
      newGame: {
        caption: 'Scelta del livello e della categoria',
        alt:
          'Schermata di nuova partita con i livelli Facile, Medio e Difficile e le prime categorie',
      },
      categories: {
        caption: 'Altre categorie, con Sport selezionata',
        alt:
          'Schermata di nuova partita con le categorie Paesi, Sport, Natura, Scienza, Oggetti e Film',
      },
      mediumGame: {
        caption: 'Partita al livello Medio',
        alt: 'Partita al livello Medio, categoria Sport, con quattro delle nove parole trovate',
      },
      easyGame: {
        caption: 'Partita al livello Facile',
        alt: 'Partita al livello Facile, categoria Oggetti, con cinque delle sei parole trovate',
      },
      victory: {
        caption: 'Il risultato di una vittoria',
        alt: 'Messaggio di vittoria con 1759 punti, 90 XP e 90 monete',
      },
      statistics: {
        caption: 'Statistiche per categoria e per livello',
        alt:
          'Schermata delle statistiche con il numero di partite in ogni categoria e in ogni livello',
      },
      lightTheme: {
        caption: 'Lo stesso gioco con il tema chiaro',
        alt: 'Partita con il tema chiaro, livello Medio, con otto delle nove parole trovate',
      },
    },
  },
  video: {
    title: 'Il gioco in movimento',
    name: 'Video di presentazione di Word Evolution, di 1 minuto e 10 secondi',
    download: 'Scarica il video',
    transcript: 'Trascrizione del video',
    note:
      'Il video è in portoghese, con musica ed effetti, senza narrazione. Questi sono i testi e le scene, tradotti:',
    lines: [
      '0:00 · «Hai mai giocato due volte allo stesso crucipuzzle? Qui ogni partita è una griglia nuova.» Tre griglie diverse si alternano.',
      '0:04 · «Una griglia nuova a ogni partita. Griglie generate al momento.» Compaiono il logo e la schermata iniziale.',
      '0:10 · «3 livelli di difficoltà: Facile 10×10, Medio 12×12, Difficile 15×15. 10 categorie tra cui scegliere.»',
      '0:18 · «A ogni partita, una griglia nuova. Generata al momento, da zero.» Inizia una partita in Medio.',
      '0:21 · «Trascina e trova. Fai scorrere il dito sulle lettere.»',
      '0:26 · «Bloccato? Usa un indizio. Ogni indizio costa 30 monete.»',
      '0:31 · «Parola per parola, fino alla vittoria.»',
      '0:38 · «Fino a 15×15. Per veri maestri. 11–15 parole per griglia.» Una partita in Difficile, accelerata.',
      '0:46 · «Vittoria! +170 XP, +65 monete. Gioca, migliora e guadagna monete.»',
      '0:50 · «Segui i tuoi progressi. Livello e monete, statistiche per categoria, miglior tempo e serie di vittorie.»',
      '0:56 · «5 lingue. Scegli la tua.» La lingua dell’app cambia nella schermata delle impostazioni.',
      '1:00 · «Scarica gratis da Google Play. Sito ufficiale: leankar.dev.» Un codice QR porta alla pagina dell’app.',
    ],
  },
  requirements: {
    title: 'Cosa serve',
    system: {
      term: 'Dispositivo',
      value: 'Android 7.0 o versioni successive',
    },
    price: {
      term: 'Prezzo',
      value: 'Gratuito, con annunci per chi li accetta. Nessun acquisto in-app.',
    },
    languages: {
      term: 'Lingue',
      value: 'Portoghese, inglese, spagnolo, francese e italiano',
    },
  },
  about: {
    title: 'Chi lo realizza',
    story:
      'Sono Leankar.dev, sviluppatore mobile. Creo app Android con Flutter e le pubblico su Google Play. Con Word Evolution, l’idea è aprire, scegliere un argomento e iniziare a cercare.',
    invite: 'Hai trovato un errore, hai un’idea o vuoi suggerire una categoria? Scrivimi.',
  },
  faq: {
    quickTitle: 'Domande rapide',
    more: 'Vedi tutte le domande',
    items: {
      free: {
        question: 'È gratuito?',
        answer:
          'Sì. Non ci sono acquisti in-app. Chi li accetta vede annunci nella schermata iniziale, in Statistiche e tra una partita e l’altra.',
      },
      repeat: {
        question: 'Le parole si ripetono?',
        answer:
          'Sì. Ogni categoria ha 50 parole per lingua, quindi tornano. A cambiare è la griglia, generata al momento a ogni partita.',
      },
      decline: {
        question: 'E se rifiuto gli annunci?',
        answer:
          'Il gioco funziona allo stesso modo e non ci sono annunci. Per cambiare scelta in seguito, oggi bisogna cancellare i dati dell’app, e così si perdono i progressi.',
      },
      offline: {
        question: 'Funziona senza internet?',
        answer: 'Sì, puoi giocare senza internet. Solo gli annunci usano la connessione.',
      },
    },
  },
  download: {
    title: 'Scegli una categoria e inizia',
    text: 'Gratuito, per Android 7.0 o versioni successive.',
  },
};
