/*
 * vite.config.mjs · servidor local, build do site e testes (Vitest).
 * O build sai em build/, com caminhos relativos, como a Netlify já publica.
 * O servidor local só atende este computador: é o padrão do Vite.
 */
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  base: "./",
  plugins: [react()],
  server: { port: 3000 },
  build: { outDir: "build", assetsDir: "static", sourcemap: true },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.js",
    include: ["src/**/*.test.{js,jsx}"],
  },
});
/* fim de vite.config.mjs */
