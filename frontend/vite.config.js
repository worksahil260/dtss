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
