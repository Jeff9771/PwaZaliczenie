// Konfiguracja Vite - bundler i dev server
import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'


function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

export default defineConfig({
  plugins: [
    figmaAssetResolver(),
    // React plugin - obsluguje JSX i Fast Refresh
    react(),

    // Tailwind CSS v4 - nowa wersja z natywnym pluginem Vite
    tailwindcss(),

    // PWA plugin - generuje service worker i manifest
    VitePWA({
      registerType: 'autoUpdate', // automatyczna aktualizacja SW
      injectRegister: 'inline', // wstrzykuje rejestracje SW inline
      includeAssets: ['icon-192.png', 'icon-512.png', 'icon.svg'], // assety do cache
      devOptions: {
        enabled: true, // wlacz PWA w trybie dev (normalnie tylko w prod)
        type: 'module'
      },
      manifest: {
        // Dane manifestu PWA - nazwa, ikony, kolory itp
        name: 'DuoRealm Craft - Drukarnia 3D',
        short_name: 'DuoRealm',
        description: 'Sklep z drukami 3D - figurki, gaming i dodatki do wnętrz',
        theme_color: '#f59e0b',
        background_color: '#fef3c7',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        lang: 'pl-PL',
        icons: [
          {
            src: '/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: '/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'maskable'
          },
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      },
      workbox: {
        // Wzorce plikow do cache'owania
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2}'],
        cleanupOutdatedCaches: true, // usuwaj stare cache przy update
        skipWaiting: true, // aktywuj nowy SW od razu
        clientsClaim: true, // przejmij kontrole nad klientami
        runtimeCaching: [
          // Cache dla fontow Google - strategia CacheFirst
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          }
        ]
      }
    })
  ],
  resolve: {
    alias: {
      // Alias @ -> src/ (mozna importowac przez @/components/...)
      '@': path.resolve(__dirname, './src'),
    },
  },

  // Typy plikow ktore maja byc importowane jako raw assets (nie przetwarzane)
  // UWAGA: nie dodawaj tutaj .css, .tsx, .ts!
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
