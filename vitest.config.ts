import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config.ts';

// La zona de PRODUCT.md, fija para que ninguna prueba dependa de la máquina.
process.env.TZ = 'America/Mexico_City';

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      include: ['src/**/*.test.{ts,tsx}'],
      setupFiles: ['src/test/setup.ts'],
      // Ninguna prueba lee la carpeta de catálogo que alguien tenga en .env.local.
      env: { VITE_CATALOG_URL: 'https://catalogo.test/web' },
    },
  }),
);
