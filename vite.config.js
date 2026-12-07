import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Caminhos relativos permitem publicar também em repositórios GitHub Pages.
export default defineConfig({ plugins: [react()], base: './' })
