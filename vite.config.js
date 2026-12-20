import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  // Relative asset paths, so the build works at username.github.io/<repo>/ and on a custom domain alike.
  base: './',
  // Two pages: the portfolio, and the resume with a way back to it.
  build: { rollupOptions: { input: { main: 'index.html', resume: 'resume.html' } } },
  server: { port: 5173, strictPort: true },
  test: { environment: 'jsdom', setupFiles: './src/test/setup.js' },
});
