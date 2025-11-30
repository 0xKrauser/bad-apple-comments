import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "./",
  resolve: {
    alias: {
      three: "three",
    },
  },
  build: {
    outDir: "dist",
    sourcemap: "inline",
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom"],
          "wagmi-vendor": ["wagmi", "viem"],
          "three-vendor": ["three"],
        },
      },
    },
  },
});
