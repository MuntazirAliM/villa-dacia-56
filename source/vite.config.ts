import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `vite build` -> normal multi-file build in dist/ (for Cloudflare later).
// `vite build --mode single` -> one self-contained index.html (JS, CSS, fonts inlined) for private preview pages.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: mode === 'single' ? [viteSingleFile()] : [],
  build: {
    outDir: mode === 'single' ? 'dist-single' : 'dist',
    assetsInlineLimit: mode === 'single' ? 100000000 : 4096,
    emptyOutDir: true,
  },
}));
