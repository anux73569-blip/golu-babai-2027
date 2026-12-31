import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

const ROOT_DIR = import.meta.dirname;
const ACTIVE_IMAGES = [
  'Adorable_Baby_Hanuman_Sticker_83539e1f.png',
  'image_2a5e9b6e.png',
  'image_2aaa3907.png',
  'image_d7b3026b.png',
  'image_dc2431a9.png',
  'Kawaii_Panda_and_Bear_Hug_Sticker_7b567db7.png',
];

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Builds app.html into compiled static root index.html + ./assets/*
      // so GitHub Pages deployed from main branch / (root) works directly with zero Actions.
      {
        name: 'sync-github-pages-root',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(ROOT_DIR, 'dist');
          const builtHtmlPath = path.resolve(distDir, 'app.html');
          const distIndexPath = path.resolve(distDir, 'index.html');
          const rootIndexPath = path.resolve(ROOT_DIR, 'index.html');
          const distAssetsDir = path.resolve(distDir, 'assets');
          const rootAssetsDir = path.resolve(ROOT_DIR, 'assets');
          const rootImagesDir = path.resolve(rootAssetsDir, 'aistudio');
          const publicImagesDir = path.resolve(ROOT_DIR, 'public/assets/aistudio');

          // Ensure dist/index.html exists from app.html
          if (fs.existsSync(builtHtmlPath)) {
            fs.copyFileSync(builtHtmlPath, distIndexPath);
            // Sync compiled static HTML to repo root for GitHub Pages (main -> / root)
            fs.copyFileSync(builtHtmlPath, rootIndexPath);
          }

          // Clean and sync compiled JS/CSS into root assets/
          if (fs.existsSync(distAssetsDir)) {
            fs.rmSync(rootAssetsDir, { recursive: true, force: true });
            fs.mkdirSync(rootImagesDir, { recursive: true });
            for (const entry of fs.readdirSync(distAssetsDir)) {
              const src = path.join(distAssetsDir, entry);
              if (fs.statSync(src).isFile()) {
                fs.copyFileSync(src, path.join(rootAssetsDir, entry));
              }
            }
          }

          // Copy only the 6 active sticker PNGs into root assets/aistudio/
          if (fs.existsSync(publicImagesDir)) {
            fs.mkdirSync(rootImagesDir, { recursive: true });
            for (const fileName of ACTIVE_IMAGES) {
              const src = path.join(publicImagesDir, fileName);
              if (fs.existsSync(src)) {
                fs.copyFileSync(src, path.join(rootImagesDir, fileName));
              }
            }
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: path.resolve(ROOT_DIR, 'app.html'),
        output: {
          entryFileNames: 'assets/app.js',
          chunkFileNames: 'assets/[name].js',
          assetFileNames: (assetInfo) => {
            const name = assetInfo.names?.[0] ?? '';
            if (name.endsWith('.css')) {
              return 'assets/app.css';
            }
            return 'assets/[name][extname]';
          },
        },
      },
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(ROOT_DIR, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
