import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// base './' = caminhos relativos, funciona em pancake1120.github.io/Tccs/
export default defineConfig({ plugins: [react()], base: './' })
