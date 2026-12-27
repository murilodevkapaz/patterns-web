import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Para um repositório de projeto: https://usuario.github.io/meu-repositorio-java/
  // Para um repositório usuario.github.io, use '/'.
  base: '/design-patterns/',
})
