import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      manifestFilename: 'manifest.json',
      includeAssets: ['favicon.svg', 'profile.png', 'cv.pdf'],
      manifest: {
        name: 'Anas Elmadiouni | Portfolio Developer',
        short_name: 'AnasPort',
        description: 'Portfolio PWA de Anas Elmadiouni, développeur Fullstack.',
        theme_color: '#ff6464',
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          {
            src: 'profile.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'profile.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,pdf}'],
        cleanupOutdatedCaches: true,
      }
    })
  ],
})
