// vite.config.js
import { cloudflare } from "@cloudflare/vite-plugin";

export default {
    root: "src",
    base: "./",
    clearScreen: false,
    server: {https: false},
    plugins: [cloudflare()],
    build:
        {
         outDir: "../dist/Scale",
         manifest: true
        }
  }