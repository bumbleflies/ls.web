import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://leaguesphere.eu',
  output: 'static',
  outDir: './dist',
  trailingSlash: 'always',
  build: { format: 'directory' },
  security: { checkOrigin: false },
});
