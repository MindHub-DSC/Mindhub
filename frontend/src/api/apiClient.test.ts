import { afterEach, vi } from 'vitest';

describe('apiClient', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it('CA09: API_BASE_URL vem de VITE_API_BASE_URL', async () => {
    vi.stubEnv('VITE_API_BASE_URL', 'http://api.exemplo.test:4000');
    vi.resetModules();

    const { API_BASE_URL } = await import('./apiClient');

    expect(API_BASE_URL).toBe('http://api.exemplo.test:4000');
  });
});
