import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'rss-lang-filter',
    compatibilityDate: '2025-03-04',
    entrypoint: 'src/index.ts',
  },
});
