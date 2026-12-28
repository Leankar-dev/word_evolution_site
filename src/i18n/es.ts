import type { Dictionary } from './pt-br';

export const es: Dictionary = {
  meta: {
    home: {
      title: 'Word Evolution: sopa de letras para Android',
      description:
        'Sopa de letras gratis para Android, con un tablero nuevo en cada partida, diez categorías y tres niveles. Pruébala en el navegador.',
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
    intro: 'Ganas XP para subir de nivel y monedas para cambiar por pistas.',
    example:
      'Ejemplo: una victoria en Fácil, la primera del día, sin pistas y sin trazos inválidos, vale {xp} XP y {coins} monedas.',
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
      '0:00 · «¿Ya jugaste la misma sopa de letras dos veces? Aquí, cada partida es un tablero nuevo». Se alternan tres tableros distintos.',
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
    title: 'Quién la hace',
    story:
      'Soy Leankar.dev, desarrollador móvil. Hago apps para Android con Flutter y las publico en Google Play. En Word Evolution, la idea es abrir, elegir un tema y empezar a buscar.',
    invite: '¿Encontraste un error, tienes una idea o quieres sugerir una categoría? Escríbeme.',
  },
  faq: {
    quickTitle: 'Preguntas rápidas',
    more: 'Ver todas las preguntas',
    items: {
      free: {
        question: '¿Es gratis?',
        answer:
          'Sí. No hay compras en la app. Quien los acepta ve anuncios en la pantalla de inicio, en Estadísticas y entre partidas.',
      },
      repeat: {
        question: '¿Se repiten las palabras?',
        answer:
          'Sí. Cada categoría tiene 50 palabras por idioma, así que vuelven. Lo que cambia es el tablero, generado al momento en cada partida.',
      },
      decline: {
        question: '¿Y si rechazo los anuncios?',
        answer:
          'El juego funciona igual, y no hay anuncios. Para cambiar tu elección después, hoy hay que borrar los datos de la app, lo que elimina el progreso.',
      },
      offline: {
        question: '¿Funciona sin internet?',
        answer: 'Sí, puedes jugar sin internet. Solo los anuncios usan conexión.',
      },
    },
  },
  download: {
    title: 'Elige una categoría y empieza',
    text: 'Gratis, para Android 7.0 o superior.',
  },
};
