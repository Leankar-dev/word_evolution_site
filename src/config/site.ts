import type { Locale } from '@/i18n/config';

export const site = {
  name: 'Word Evolution',
  developer: 'Leankar.dev',
  minimumAndroid: '7.0',
  developerUrl: 'https://leankar.dev',
  supportEmail: 'leankar.dev@gmail.com',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=leankar.dev.word_evolution',
  privacyUrl: 'https://leankar-dev.github.io/word_evolution_privacy_policy/',
  video: {
    source: '/video/word-evolution.mp4',
    poster: '/video/word-evolution-poster.jpg',
    youtubeUrl: 'https://youtu.be/SXVWTWwbxHg',
    uploadDate: '2026-12-31',
    duration: 'PT57S',
  },
} as const;

export const mainSitePaths: Record<Locale, string> = {
  'pt-br': '/',
  en: '/en/',
  es: '/es/',
  fr: '/en/',
  it: '/en/',
};

export const privacyAnchors: Record<Locale, string> = {
  'pt-br': 'política-de-privacidade--word-evolution',
  en: 'privacy-policy--word-evolution',
  es: 'política-de-privacidad--word-evolution',
  fr: 'politique-de-confidentialité--word-evolution',
  it: 'informativa-sulla-privacy--word-evolution',
};
