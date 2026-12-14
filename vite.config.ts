import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// On GitHub Pages the site is served from /Jeff-portfolio/; locally it is served from /.
export default defineConfig(({ command }) => ({
  base: command === "build" && process.env.GITHUB_PAGES ? "/Jeff-portfolio/" : "/",
  plugins: [react()],
}));
