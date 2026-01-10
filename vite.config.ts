import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';
import viteCompression from 'vite-plugin-compression';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      modulePreload: { polyfill: false },
      base: mode === 'production' ? '/planos-de-aula/' : '/',
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [
        react(),
        // Compress images (even the new WebPs if needed, or remaining SVGs)
        ViteImageOptimizer({
          png: {
            quality: 70,
          },
          jpeg: {
            quality: 70,
          },
          jpg: {
            quality: 70,
          },
          webp: {
            lossless: true,
          },
        }),
        // Gzip compression
        viteCompression({
          algorithm: 'gzip',
          ext: '.gz',
        }),
        // Brotli compression (optional, usually better than gzip)
        viteCompression({
          algorithm: 'brotliCompress',
          ext: '.br',
        }),
      ],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      build: {
        outDir: 'dist',
        emptyOutDir: true,
        minify: 'esbuild',
        assetsInlineLimit: 0,
        esbuild: {
          drop: ['console', 'debugger']
        },
        rollupOptions: {
          output: {
             manualChunks: {
               vendor: ['react', 'react-dom'],
               icons: ['lucide-react']
             },
             entryFileNames: 'js/[name]-[hash].js',
             chunkFileNames: 'js/[name]-[hash].js',
             assetFileNames: (assetInfo) => {
               const info = assetInfo.name ? assetInfo.name : '';
               if (/\.css$/.test(info)) {
                 return 'css/[name]-[hash][extname]';
               }
               if (/\.(png|jpe?g|gif|svg|webp|avif)$/.test(info)) {
                 return 'img/[name]-[hash][extname]';
               }
               if (/\.(woff|woff2|eot|ttf|otf)$/.test(info)) {
                 return 'fonts/[name]-[hash][extname]';
               }
               return 'assets/[name]-[hash][extname]';
             },
          }
        }
      }
    };
});
