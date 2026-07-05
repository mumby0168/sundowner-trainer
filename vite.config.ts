import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// base is set for GitHub Pages project sites: https://<user>.github.io/<repo>/
// Override with VITE_BASE at build time, or edit the fallback to match your repo name.
const env = (globalThis as any).process?.env;

export default defineConfig({
  base: env?.VITE_BASE ?? "/sundowner-trainer/",
  server: env?.PORT ? { port: Number(env.PORT), strictPort: true } : undefined,
  preview: env?.PORT ? { port: Number(env.PORT), strictPort: true } : undefined,
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "auto",
      includeAssets: ["favicon.ico", "favicon.svg", "apple-touch-icon-180x180.png"],
      manifest: {
        name: "Sundowner Sprint Triathlon Trainer",
        short_name: "Sundowner",
        description: "10-week training plan for the Sundowner Sprint Triathlon.",
        theme_color: "#0a0f1c",
        background_color: "#0a0f1c",
        display: "standalone",
        orientation: "portrait",
        icons: [
          { src: "pwa-64x64.png", sizes: "64x64", type: "image/png" },
          { src: "pwa-192x192.png", sizes: "192x192", type: "image/png" },
          { src: "pwa-512x512.png", sizes: "512x512", type: "image/png" },
          {
            src: "maskable-icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,ico,woff2}"],
        // Cache the Google Fonts stylesheet and font files so the app renders offline.
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.origin === "https://fonts.googleapis.com",
            handler: "StaleWhileRevalidate",
            options: { cacheName: "google-fonts-stylesheets" },
          },
          {
            urlPattern: ({ url }) => url.origin === "https://fonts.gstatic.com",
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts-webfonts",
              expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
      devOptions: { enabled: true },
    }),
  ],
});
