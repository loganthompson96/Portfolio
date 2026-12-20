import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Changes with the resume, and goes on its address, so browsers never show a copy saved from an older one.
const resumeVersion = createHash('sha256').update(readFileSync(new URL('./public/Logan-Thompson-Resume.pdf', import.meta.url))).digest('hex').slice(0, 8);

export default defineConfig({
  plugins: [react()],
  // Relative asset paths, so the build works at username.github.io/<repo>/ and on a custom domain alike.
  base: './',
  define: { 'import.meta.env.RESUME_VERSION': JSON.stringify(resumeVersion) },
  // Two pages: the portfolio, and the resume with a way back to it.
  build: { rollupOptions: { input: { main: 'index.html', resume: 'resume.html' } } },
  server: { port: 5173, strictPort: true },
  test: { environment: 'jsdom', setupFiles: './src/test/setup.js' },
});
