import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import eslint from "vite-plugin-eslint";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    eslint({
      // 👇 This allows dev server to continue even if ESLint errors exist
      failOnError: false,
      failOnWarning: false,
      emitWarning: true,
      emitError: false,
    }),
  ],
});
