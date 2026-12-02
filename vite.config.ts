import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages publica el sitio en https://<usuario>.github.io/pagina_lubricentro/
// Si más adelante se usa un dominio propio, cambiar base a '/'.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/pagina_lubricentro/' : '/',
  plugins: [react(), tailwindcss()],
}))
