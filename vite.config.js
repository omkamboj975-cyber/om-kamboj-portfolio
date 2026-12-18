import process from "node:process";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  // Some local shells and CI images export NODE_ENV=development globally.
  // Force React's production build during `vite build` so bundles are never
  // accidentally shipped with development-only code.
  if (command === "build") process.env.NODE_ENV = "production";

  return {
    plugins: [react(), tailwindcss()],
    build: {
      // Three.js (~260 kB gzip) is isolated in the lazy HeroScene chunk and is
      // only downloaded when the WebGL hero actually renders. The default
      // 500 kB warning is aimed at initial bundles, so raise it for that chunk.
      chunkSizeWarningLimit: 1100,
    },
  };
});
