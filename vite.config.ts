import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Custom domain hk.myanmardev.com (public/CNAME) is served from the root.
export default defineConfig({
  base: "/",
  plugins: [react()],
  server: { port: 5173 },
});
