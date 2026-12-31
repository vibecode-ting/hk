import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Custom domain (public/CNAME) serves the site from the root, so base is "/".
export default defineConfig({
  base: "/",
  plugins: [react()],
  server: { port: 5173 },
});
