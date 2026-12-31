import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// With the custom domain (public/CNAME → hk.myanmardev.com) the site is served from the root: base "/".
// While it is only reachable at https://<user>.github.io/<repo>/, the deploy workflow sets VITE_BASE
// to "/<repo>/" automatically (see .github/workflows/deploy.yml).
export default defineConfig({
  base: process.env.VITE_BASE || "/",
  plugins: [react()],
  server: { port: 5173 },
});
