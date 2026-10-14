import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Standalone site for miapp.moodi.org. The host must serve dist/index.html for
// /privacy and /delete-account (SPA fallback) — see README.md.
export default defineConfig({
  plugins: [react()],
});
