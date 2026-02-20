import { defineConfig } from 'vite'

// Configuration minimale pour Vite + Netlify
export default defineConfig({
  base: './', // permet d'utiliser des chemins relatifs (important pour Netlify)
  build: {
    outDir: 'dist', // dossier de sortie du build
  }
})
