import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  // Debe coincidir con el nombre del repositorio en GitHub Pages
  base: "/mi-portafolio-digital-V1/",
  plugins: [vue()],
});
