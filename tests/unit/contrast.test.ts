import { describe, expect, it } from 'vitest';
import { themeCss, themes, type ThemeColors } from '@/styles/tokens';

type Pair = [keyof ThemeColors, keyof ThemeColors];

const texts: Pair[] = [
  ['ink', 'bg'],
  ['ink', 'paper'],
  ['soft', 'bg'],
  ['soft', 'paper'],
  ['link', 'bg'],
  ['link', 'paper'],
  ['inverse', 'button'],
  ['inverse', 'buttonHover'],
  ['inverse', 'band'],
  ['letter', 'paper'],
  ['on', 'found'],
  ['onTile', 'live'],
  ['onTile', 'tile'],
  ['easy', 'paper'],
  ['medium', 'paper'],
  ['hard', 'paper'],
];

const outlines: Pair[] = [
  ['ring', 'paper'],
  ['liveRing', 'paper'],
  ['hint', 'paper'],
  ['lineStrong', 'paper'],
  ['lineStrong', 'bg'],
  ['button', 'paper'],
  ['focus', 'bg'],
  ['focus', 'paper'],
  ['bandFocus', 'band'],
];

function luminance(hex: string): number {
  const [red, green, blue] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(first: string, second: string): number {
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a) as [number, number];
  return (light + 0.05) / (dark + 0.05);
}

describe.each(Object.entries(themes))('%s theme', (_, theme) => {
  it.each(texts)('keeps %s readable on %s', (foreground, background) => {
    expect(contrast(theme[foreground], theme[background])).toBeGreaterThanOrEqual(4.5);
  });

  it.each(outlines)('keeps %s visible on %s', (foreground, background) => {
    expect(contrast(theme[foreground], theme[background])).toBeGreaterThanOrEqual(3);
  });
});

describe('theme variables', () => {
  it('follows the system unless a theme was chosen', () => {
    const css = themeCss();

    expect(css).toContain(`:root{color-scheme:light;--tok-bg:${themes.light.bg}`);
    expect(css).toContain("@media (prefers-color-scheme:dark){:root:not([data-theme='light'])");
    expect(css).toContain(`:root[data-theme='dark']{color-scheme:dark;--tok-bg:${themes.dark.bg}`);
    expect(css).toContain(`--tok-button-hover:${themes.light.buttonHover}`);
  });
});
