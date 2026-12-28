import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import config from '../../playwright.config';

const specs = readdirSync(new URL('../e2e/', import.meta.url));

describe('playwright projects', () => {
  it.each(config.projects!)('$name has at least one test file to run', ({ testMatch }) => {
    expect(specs.filter((file) => !(testMatch instanceof RegExp) || testMatch.test(file))).not.toEqual([]);
  });

  it('all run on GitHub Actions, once each', () => {
    const workflow = readFileSync(new URL('../../.github/workflows/deploy.yml', import.meta.url), 'utf8');
    const listed = [...workflow.matchAll(/--project=(\w+)/g)].map(([, name]) => name);

    expect(listed.sort()).toEqual(config.projects!.map(({ name }) => name).sort());
  });

  it('includes the three mobile devices', () => {
    expect(config.projects!.map(({ name }) => name)).toEqual(expect.arrayContaining(['android', 'iphone', 'tablet']));
  });
});
