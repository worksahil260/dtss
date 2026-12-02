import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from "path";

// `base` is the ONE place the deployment path is set. It drives the asset urls in
// index.html and, via import.meta.env.BASE_URL, the react-router basename too.
//   "/dtss/demo/" -> https://kcom.work/dtss/demo/   (current staging)
//   "/demo/"      -> https://dtss.in/demo/
//   "/"           -> https://dtss.in/                 (live root)
// The .htaccess shipped in public/ is path-independent and needs no change.
//
// KEEP THE TRAILING SLASH. `vite build` quietly adds one, but the dev server
// hands import.meta.env.BASE_URL over exactly as written — so "/dtss/demo"
// makes siteImage() emit "/dtss/demoimages/..." and every bundled image 404s
// locally while the deployed build still works. A silent, dev-only break.
// https://vite.dev/config/
export default defineConfig({
  base: "/dtss/demo/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    allowedHosts: [
      "blemish-herbicide-fled.ngrok-free.dev",
      // Or use `true` during local tunnel testing if your ngrok URL changes:
      // true,
    ],
  },
})
