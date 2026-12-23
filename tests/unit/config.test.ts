import { afterEach, describe, expect, it, vi } from 'vitest';

async function loadConfig(variables: { GITHUB_ACTIONS: string; SITE_URL: string }) {
  vi.resetModules();
  Object.entries(variables).forEach(([name, value]) => vi.stubEnv(name, value));
  return (await import('../../astro.config.mjs')).default;
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('SITE_URL', () => {
  it('is required on GitHub Actions', async () => {
    await expect(loadConfig({ GITHUB_ACTIONS: 'true', SITE_URL: '' })).rejects.toThrow('SITE_URL');
  });

  it('becomes the published address', async () => {
    const config = await loadConfig({ GITHUB_ACTIONS: 'true', SITE_URL: 'https://example.com' });

    expect(config.site).toBe('https://example.com');
  });

  it('falls back to the local address outside GitHub Actions', async () => {
    const config = await loadConfig({ GITHUB_ACTIONS: '', SITE_URL: '' });

    expect(config.site).toBe('http://localhost:4321');
  });
});
