export interface ThemeColors {
  bg: string;
  paper: string;
  ink: string;
  soft: string;
  link: string;
  button: string;
  buttonHover: string;
  band: string;
  line: string;
  lineStrong: string;
  focus: string;
  bandFocus: string;
  letter: string;
  live: string;
  liveRing: string;
  found: string;
  ring: string;
  on: string;
  hint: string;
  easy: string;
  medium: string;
  hard: string;
  tile: string;
  inverse: string;
  onTile: string;
}

export const themes: Record<'light' | 'dark', ThemeColors> = {
  light: {
    bg: '#EDF2FC',
    paper: '#FFFFFF',
    ink: '#14213D',
    soft: '#52617F',
    link: '#1D4DD4',
    button: '#1D4DD4',
    buttonHover: '#173FB0',
    band: '#1D4DD4',
    line: '#DCE4F5',
    lineStrong: '#6F7F9F',
    focus: '#1D4DD4',
    bandFocus: '#FFC93C',
    letter: '#374151',
    live: '#FFC93C',
    liveRing: '#14213D',
    found: '#CFF3DC',
    ring: '#15803D',
    on: '#0B3B1E',
    hint: '#9A5B00',
    easy: '#15803D',
    medium: '#9A5B00',
    hard: '#C81E1E',
    tile: '#EDF2FC',
    inverse: '#FFFFFF',
    onTile: '#14213D',
  },
  dark: {
    bg: '#0A0E1F',
    paper: '#0B1736',
    ink: '#F6F8FF',
    soft: '#B9D6FA',
    link: '#8CC3FE',
    button: '#2F6FED',
    buttonHover: '#1D4DD4',
    band: '#0F1F49',
    line: '#1B2A52',
    lineStrong: '#6B7CA6',
    focus: '#8CC3FE',
    bandFocus: '#FFC93C',
    letter: '#B4C0D8',
    live: '#FFC93C',
    liveRing: '#FFC93C',
    found: '#14432A',
    ring: '#22C55E',
    on: '#F6F8FF',
    hint: '#FFC93C',
    easy: '#4ADE80',
    medium: '#FBBF24',
    hard: '#F98080',
    tile: '#EDF2FC',
    inverse: '#FFFFFF',
    onTile: '#14213D',
  },
};

function declarations(colors: ThemeColors): string {
  return Object.entries(colors)
    .map(([name, value]) => `--tok-${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}:${value}`)
    .join(';');
}

export function themeCss(): string {
  const light = `color-scheme:light;${declarations(themes.light)}`;
  const dark = `color-scheme:dark;${declarations(themes.dark)}`;
  return [
    `:root{${light}}`,
    `@media (prefers-color-scheme:dark){:root:not([data-theme='light']){${dark}}}`,
    `:root[data-theme='dark']{${dark}}`,
  ].join('');
}
