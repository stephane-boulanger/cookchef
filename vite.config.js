import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Relative asset paths: the same build works at the domain root and under /cookchef/ on GitHub Pages.
  base: "./",
  plugins: [react()],
  server: { port: 3000 },
});
