import { defineConfig } from 'vite';

export default defineConfig({
  // Keep local dev at /; Pages supplies its project-specific base path.
  base: process.env.PAGES_BASE_PATH || '/',
  build: {
    rolldownOptions: {
      input: ['index.html', 'src/lessons/08/index.html'],
    },
  },
});
