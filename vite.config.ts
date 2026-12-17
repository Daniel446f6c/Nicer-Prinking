import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      workbox: {
        cleanupOutdatedCaches: true,
      },
      includeAssets: ['favicon.ico', 'favicon-96x96.png', 'apple-touch-icon.png', 'logo.svg'],
      manifest: {
        name: 'Nicer Prinking',
        short_name: 'Nicer Prinking',
        description: 'Das knallige Party- und Trinkspiel für Erwachsene – direkt im Browser.',
        theme_color: '#140f1a',
        background_color: '#140f1a',
        display: 'standalone',
        lang: 'de-AT',
        icons: [
          {
            src: 'pwa-192x192-maskable.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'pwa-192x192-maskable.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'maskable',
          },
          {
            src: 'pwa-512x512-maskable.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'pwa-512x512-maskable.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
    }),
  ],
  base: '/Nicer-Prinking/', // Base URL for GitHub Pages
  server: {
    host: true, // Exposes on all network interfaces
    port: 3000,
  },
})
