import { defineConfig } from "vite";
import { paginas } from "./scripts/gera.mjs";
export default defineConfig({ appType: "mpa", build: { rollupOptions: { input: paginas.map((p) => p.arquivo) } } });
