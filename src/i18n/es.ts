import type { Dictionary } from './pt-br';

export const es: Dictionary = {
  meta: {
    home: {
      title: 'Word Evolution: sopa de letras para Android',
      description:
        'Sopa de letras gratis para Android, con un tablero nuevo en cada partida, diez categorías y tres niveles. Pruébala en el navegador.',
    },
    howToPlay: {
      title: 'Cómo jugar: niveles, pistas y monedas · Word Evolution',
      description:
        'Cómo marcar palabras, qué cambia entre Fácil, Medio y Difícil, cuánto cuesta una pista y cómo ganar monedas, XP y títulos.',
    },
    faq: {
      title: 'Preguntas frecuentes · Word Evolution',
      description:
        'Respuestas sobre instalación, niveles, pistas, idiomas, anuncios, privacidad y progreso en Word Evolution.',
    },
    support: {
      title: 'Soporte · Word Evolution',
      description:
        '¿Encontraste un problema en Word Evolution? Mira qué datos incluir y escribe al desarrollador.',
    },
  },
  a11y: {
    skipToContent: 'Saltar al contenido',
    appHome: 'Word Evolution, página de inicio',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    mainNav: 'Navegación principal',
    footerNav: 'Enlaces del pie de página',
    opensInNewTab: 'se abre en una pestaña nueva',
    pageIndex: 'En esta página',
  },
  nav: {
    play: 'Jugar',
    howToPlay: 'Cómo jugar',
    faq: 'FAQ',
    support: 'Soporte',
    privacy: 'Política de privacidad',
  },
  header: {
    download: 'Descargar',
    languageButton: 'ES, idioma: español',
    language: 'Idioma',
    theme: 'Tema',
    themeCurrent: 'Tema: {choice}',
    themeAuto: 'Automático',
    themeLight: 'Claro',
    themeDark: 'Oscuro',
  },
  footer: {
    contact: 'Correo de soporte:',
    trademark: 'Google Play y el logotipo de Google Play son marcas de Google LLC.',
  },
  common: {
    badgeAlt: 'Disponible en Google Play',
    screensInPortuguese:
      'Las pantallas están en portugués. La app también funciona en inglés, español, francés e italiano.',
  },
  hero: {
    title: 'Sopa de letras con un tablero nuevo en cada partida',
    lead: 'Elige entre diez categorías y tres niveles. Si te atascas, pide una pista.',
    tryDemo: 'Jugar aquí mismo',
    languageNotice: 'La app se abre en portugués. Para cambiarlo: menú ☰ > Configurações > Idioma.',
  },
  categories: {
    animals: 'Animales',
    foods: 'Comidas',
    professions: 'Profesiones',
    technology: 'Tecnología',
    countries: 'Países',
    sports: 'Deportes',
    nature: 'Naturaleza',
    science: 'Ciencia',
    objects: 'Objetos',
    movies: 'Películas',
  },
  demo: {
    title: 'Pruébalo',
    intro:
      'Arrastra sobre las letras, o toca la primera y la última. Es una demostración del nivel Fácil: las palabras van hacia la derecha o hacia abajo.',
    keyboard:
      'Con el teclado: las flechas mueven, Intro marca el inicio y el final, y Esc cancela.',
    noScript:
      'Para jugar aquí, activa JavaScript. Sin él, puedes imprimir este tablero y resolverlo en papel.',
    chooseCategory: 'Categoría de la demostración',
    board: 'Tablero de 10 filas y 10 columnas, categoría {category}',
    cell: '{letter}, fila {row}, columna {column}',
    words: 'Palabras',
    wordFound: 'encontrada',
    progress: '{found} de {total} encontradas',
    hint: 'Pista',
    hintNote:
      'Muestra la primera letra de una palabra. En la app, cada pista cuesta {cost} monedas.',
    newBoard: 'Nuevo tablero',
    newBoardReady: 'Nuevo tablero: {category}, {count} palabras.',
    started: 'Inicio marcado: {cell}.',
    cancelled: 'Selección cancelada.',
    missed: 'No es una palabra de la lista.',
    repeated: '{word} ya fue encontrada.',
    found: '{word} encontrada. Faltan {count}.',
    foundLeavingOne: '{word} encontrada. Falta {count}.',
    hintShown: 'Pista: {cell}.',
    finished: '¡Todas las palabras encontradas!',
    finishedText: 'En la app hay diez categorías y tableros más grandes.',
  },
  levels: {
    title: 'Del 10×10 al 15×15',
    intro:
      'En Fácil, las palabras van hacia la derecha o hacia abajo. En Medio se suman dos diagonales. En Difícil aparecen en las ocho direcciones, incluso al revés.',
    size: '{size}×{size}',
    summary: 'De {minWords} a {maxWords} palabras, de {minLetters} a {maxLetters} letras',
    easy: {
      name: 'Fácil',
      directions: 'Derecha y abajo',
    },
    medium: {
      name: 'Medio',
      directions: 'Derecha, abajo y dos diagonales',
    },
    hard: {
      name: 'Difícil',
      directions: 'Las ocho direcciones',
    },
    more: 'Ver cómo jugar',
  },
  categoryList: {
    title: 'Diez categorías para elegir',
    intro:
      'Cada una tiene 50 palabras por idioma. Pueden volver en otra partida, siempre en un tablero nuevo.',
  },
  progress: {
    title: 'Cada victoria cuenta',
    intro: 'Ganas XP para subir de nivel y monedas para canjear por pistas.',
    example:
      'Ejemplo: una victoria en Fácil, la primera del día, sin pistas y sin trazos no válidos, vale {xp} XP y {coins} monedas.',
    titles: 'Hay siete títulos de jugador, de Principiante a Inmortal.',
    statistics:
      'Las estadísticas muestran partidas, mejor tiempo y racha de victorias, además de los números por categoría y por nivel.',
  },
  privacy: {
    title: 'Sin registro, y tú decides sobre los anuncios',
    device:
      'Tu progreso se queda en el dispositivo; la copia de seguridad de Android puede incluirlo.',
    ads:
      'La app pregunta por los anuncios la primera vez que la abres. Si los rechazas, no hay anuncios.',
    internet: 'El juego funciona sin internet; solo los anuncios usan conexión.',
    link: 'Leer la política de privacidad',
  },
  gallery: {
    title: 'La app por dentro',
    region: 'Pantallas de la app, con desplazamiento horizontal',
    screens: {
      home: {
        caption: 'Pantalla de inicio, con tu progreso',
        alt: 'Pantalla de inicio con el botón Play, tres partidas, mejor tiempo de 34 segundos y 17 palabras',
      },
      newGame: {
        caption: 'Elección del nivel y la categoría',
        alt:
          'Pantalla de nueva partida con los niveles Fácil, Medio y Difícil y las primeras categorías',
      },
      categories: {
        caption: 'Más categorías, con Deportes seleccionada',
        alt:
          'Pantalla de nueva partida con las categorías Países, Deportes, Naturaleza, Ciencia, Objetos y Películas',
      },
      mediumGame: {
        caption: 'Partida en el nivel Medio',
        alt:
          'Partida en el nivel Medio, categoría Deportes, con cuatro de las nueve palabras encontradas',
      },
      easyGame: {
        caption: 'Partida en el nivel Fácil',
        alt:
          'Partida en el nivel Fácil, categoría Objetos, con cinco de las seis palabras encontradas',
      },
      victory: {
        caption: 'Resultado de una victoria',
        alt: 'Aviso de victoria con 1759 puntos, 90 XP y 90 monedas',
      },
      statistics: {
        caption: 'Estadísticas por categoría y por nivel',
        alt:
          'Pantalla de estadísticas con la cantidad de partidas en cada categoría y en cada nivel',
      },
      lightTheme: {
        caption: 'El mismo juego en el tema claro',
        alt: 'Partida en el tema claro, nivel Medio, con ocho de las nueve palabras encontradas',
      },
      lightStatistics: {
        caption: 'Resumen de las estadísticas, en el tema claro',
        alt: 'Pantalla de estadísticas en el tema claro con partidas completadas, palabras, mejor tiempo y racha de victorias',
      },
    },
  },
  video: {
    title: 'El juego en movimiento',
    name: 'Vídeo de presentación de Word Evolution, de 1 minuto y 10 segundos',
    download: 'Descargar el vídeo',
    transcript: 'Transcripción del vídeo',
    note:
      'El vídeo está en portugués, con música y efectos, sin narración. Estos son sus textos y escenas, traducidos:',
    lines: [
      '0:00 · «¿Has jugado dos veces a la misma sopa de letras? Aquí, cada partida es un tablero nuevo». Se alternan tres tableros distintos.',
      '0:04 · «Un tablero nuevo en cada partida. Tableros generados al momento». Aparecen el logo y la pantalla de inicio.',
      '0:10 · «3 niveles de dificultad: Fácil 10×10, Medio 12×12, Difícil 15×15. 10 categorías para elegir».',
      '0:18 · «En cada partida, un tablero nuevo. Generado al momento, desde cero». Empieza una partida en Medio.',
      '0:21 · «Arrastra y encuentra. Desliza el dedo sobre las letras».',
      '0:26 · «¿Te atascaste? Usa una pista. Cada pista cuesta 30 monedas».',
      '0:31 · «Palabra por palabra, hasta la victoria».',
      '0:38 · «Hasta 15×15. Para verdaderos maestros. 11–15 palabras por tablero». Una partida en Difícil, acelerada.',
      '0:46 · «¡Victoria! +170 XP, +65 monedas. Juega, avanza y gana monedas».',
      '0:50 · «Sigue tu evolución. Nivel y monedas, estadísticas por categoría, mejor tiempo y racha de victorias».',
      '0:56 · «5 idiomas. Elige el tuyo». El idioma de la app cambia en la pantalla de configuración.',
      '1:00 · «Descárgala gratis en Google Play. Sitio oficial: leankar.dev». Un código QR lleva a la página de la app.',
    ],
  },
  requirements: {
    title: 'Lo que necesitas',
    system: {
      term: 'Dispositivo',
      value: 'Android 7.0 o superior',
    },
    price: {
      term: 'Precio',
      value: 'Gratis, con anuncios para quien los acepta. Sin compras en la app.',
    },
    languages: {
      term: 'Idiomas',
      value: 'Portugués, inglés, español, francés e italiano',
    },
  },
  about: {
    title: 'Quién está detrás',
    story:
      'Soy Leankar.dev, desarrollador móvil. Hago apps para Android con Flutter y las publico en Google Play. En Word Evolution, la idea es abrir, elegir un tema y empezar a buscar.',
    invite: '¿Encontraste un error, tienes una idea o quieres sugerir una categoría? Escríbeme.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    intro: '¿No encontraste la respuesta?',
    support: 'Contactar con soporte',
    quickTitle: 'Preguntas rápidas',
    more: 'Ver todas las preguntas',
    groups: {
      install: {
        title: 'Instalación',
        items: {
          free: {
            question: '¿Es gratis?',
            answer:
              'Sí. No hay compras en la app. Quien los acepta ve anuncios en la pantalla de inicio, en Estadísticas y entre partidas.',
          },
          devices: {
            question: '¿En qué dispositivos funciona?',
            answer: 'En dispositivos con Android 7.0 o superior.',
          },
          iphone: {
            question: '¿Existe para iPhone?',
            answer:
              'Por ahora, solo para Android. El tablero de este sitio funciona en cualquier navegador actual, pero es solo una demostración.',
          },
          account: {
            question: '¿Hay que registrarse?',
            answer: 'No. Solo instala y juega.',
          },
        },
      },
      game: {
        title: 'Juego y niveles',
        items: {
          boards: {
            question: '¿Se repiten los tableros?',
            answer:
              'Cada partida elige al azar las palabras, las posiciones y las letras de alrededor. Ver el mismo tablero dos veces es muy improbable.',
          },
          repeat: {
            question: '¿Se repiten las palabras?',
            answer:
              'Sí. Cada categoría tiene 50 palabras por idioma, así que vuelven. Lo que cambia es el tablero, generado al momento en cada partida.',
          },
          levels: {
            question: '¿Qué diferencia hay entre los niveles?',
            answer:
              'El tamaño del tablero, la cantidad de palabras, su largo y las direcciones. Fácil es 10×10, Medio es 12×12 y Difícil es 15×15.',
          },
          accents: {
            question: '¿Por qué las palabras aparecen sin tilde?',
            answer:
              'Para que cada casilla tenga una letra simple, de la A a la Z. LEÓN, por ejemplo, aparece como LEON, y la Ñ aparece como N: PIÑA se ve como PINA.',
          },
          resume: {
            question: '¿Puedo parar y continuar después?',
            answer:
              'Sí. La partida se guarda al salir, y continúas desde la pantalla de inicio. Solo hay una partida a la vez.',
          },
        },
      },
      progress: {
        title: 'Pistas y progreso',
        items: {
          hint: {
            question: '¿Cómo funciona la pista?',
            answer:
              'Cuesta {hintCost} monedas y destaca, durante 2 segundos, la primera letra de la palabra más corta que falta.',
          },
          coins: {
            question: '¿Cómo gano monedas?',
            answer:
              'Ganando partidas: {easyCoins} en Fácil, {mediumCoins} en Medio y {hardCoins} en Difícil. La primera victoria del día suma {firstOfDayCoins}, y ganar sin trazos no válidos suma {noInvalidCoins}.',
          },
          giveUp: {
            question: '¿Qué pasa si abandono?',
            answer:
              'La partida cuenta como abandonada en las estadísticas, y la racha actual de victorias vuelve a cero. Tus monedas y tu XP no cambian.',
          },
        },
      },
      languages: {
        title: 'Idiomas',
        items: {
          which: {
            question: '¿Qué idiomas tiene la app?',
            answer:
              'Portugués de Brasil, inglés, español, francés e italiano, en los menús y en las palabras.',
          },
          change: {
            question: '¿Cómo cambio el idioma?',
            answer:
              'La app se abre en portugués. Toca el menú ☰, entra en Configurações y elige el idioma en Idioma. La pregunta sobre anuncios también puede aparecer en portugués: «Permitir» acepta y «Recusar» rechaza.',
          },
        },
      },
      ads: {
        title: 'Anuncios y privacidad',
        items: {
          has: {
            question: '¿Tiene anuncios?',
            answer:
              'Solo para quien los acepta: un banner en la pantalla de inicio y en Estadísticas, y un anuncio a pantalla completa entre algunas partidas.',
          },
          decline: {
            question: '¿Y si rechazo los anuncios?',
            answer:
              'El juego funciona igual, y no hay anuncios. Para cambiar tu elección después, hoy hay que borrar los datos de la app, lo que elimina el progreso.',
          },
          change: {
            question: '¿Cómo cambio mi elección sobre los anuncios?',
            answer:
              'Todavía no hay esa opción dentro de la app. Hay que borrar sus datos en los ajustes de Android, lo que también elimina el progreso. La próxima vez que se abra, la app vuelve a preguntar.',
          },
          offline: {
            question: '¿Funciona sin internet?',
            answer: 'Sí, puedes jugar sin internet. Solo los anuncios usan conexión.',
          },
          newPhone: {
            question: 'Si cambio de teléfono, ¿pierdo el progreso?',
            answer:
              'El progreso se queda en el dispositivo. La copia de seguridad de Android puede incluir los datos de la app, pero no garantizamos la recuperación.',
          },
        },
      },
      help: {
        title: 'Soporte',
        items: {
          contact: {
            question: '¿Cómo contacto con el soporte?',
            answer:
              'Por correo. La página de soporte muestra la dirección y qué datos conviene incluir.',
          },
        },
      },
    },
  },
  download: {
    title: 'Elige una categoría y empieza',
    text: 'Gratis, para Android 7.0 o superior.',
  },
  howToPlay: {
    title: 'Cómo jugar',
    intro:
      'Encuentra las palabras de la lista entre las letras. Aquí están las reglas, los niveles y cómo avanzas.',
    words: {
      title: 'Encontrar una palabra',
      diagram: '{word} marcada en una fila, con una flecha en cada sentido',
      items: [
        'Arrastra en línea recta, de la primera letra a la última o de la última a la primera.',
        'La palabra se reconoce en cuanto el trazo se completa.',
        'La lista y el tablero muestran las palabras sin tilde, y la Ñ aparece como N.',
        'Solo vale la palabra que la app colocó en el tablero. Si las mismas letras aparecen en otro lugar por casualidad, el trazo no cuenta.',
      ],
    },
    levels: {
      title: 'Los tres niveles de dificultad',
    },
    hints: {
      title: 'Pedir una pista',
      items: [
        'Cada pista cuesta {hintCost} monedas.',
        'Destaca, durante 2 segundos, la primera letra de la palabra más corta que falta.',
        'Con menos de {hintCost} monedas no puedes pedirla. Ganar sin pistas da XP adicional.',
      ],
    },
    rewards: {
      title: 'Ganar monedas y XP',
      intro: 'Los valores son por victoria, y las bonificaciones se suman.',
      caption: 'Monedas y XP por victoria',
      reason: 'Motivo',
      coins: 'Monedas',
      xp: 'XP',
      none: 'nada',
      victory: 'Victoria en {level}',
      firstOfDay: 'Primera victoria del día',
      noHints: 'Sin usar pistas',
      noInvalid: 'Sin trazos no válidos',
      invalid:
        'Un trazo no válido es el que cambia de dirección a mitad de camino o supera el largo de la palabra más larga. Marcar letras equivocadas en línea recta y soltar no quita la bonificación.',
    },
    titles: {
      title: 'Los siete títulos',
      intro:
        'El XP sube tu nivel de jugador, y algunos niveles traen un título nuevo. Los últimos son para quien juega durante mucho tiempo.',
      caption: 'Nivel de jugador en el que empieza cada título',
      name: 'Título',
      level: 'Desde el nivel',
      items: [
        'Principiante',
        'Explorador',
        'Cazador',
        'Especialista',
        'Maestro',
        'Legendario',
        'Inmortal',
      ],
    },
    saving: {
      title: 'Parar, continuar y abandonar',
      items: [
        'Al salir, la partida queda guardada. En la pantalla de inicio, el botón continúa donde la dejaste.',
        'Solo hay una partida a la vez: para empezar otra, termina o abandona la actual.',
        'Abandonar pide confirmación. La partida cuenta como abandonada, y la racha actual de victorias vuelve a cero.',
      ],
    },
    next: {
      title: 'Ahora te toca a ti',
      text: 'Juega un tablero del nivel Fácil aquí en el sitio o descarga la app.',
      demo: 'Jugar en el navegador',
    },
  },
  support: {
    title: 'Soporte',
    intro:
      '¿Encontraste un problema o tienes una sugerencia? Escríbeme. Antes, mira si la respuesta ya está en las preguntas frecuentes.',
    faqLink: 'Ver las preguntas frecuentes',
    includeTitle: 'Qué datos incluir',
    include: [
      'El modelo del dispositivo y la versión de Android.',
      'La versión de la app: aparece al final del menú ☰, en la pantalla de inicio.',
      'Qué hiciste, qué esperabas y qué ocurrió.',
      'Una captura de pantalla, si ayuda a mostrar el problema.',
    ],
    button: 'Escribir un correo',
    subject: 'Soporte de Word Evolution',
  },
  notFound: {
    title: 'Página no encontrada',
    text: 'La dirección puede haber cambiado o tener un error de escritura.',
    home: 'Ir al inicio',
    faq: 'Ver las preguntas frecuentes',
  },
};
