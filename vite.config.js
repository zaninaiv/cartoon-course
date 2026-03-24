import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/cartoon-course/',  // ← Имя репозитория на GitHub
  plugins: [react()],        // ← Обязательно для React!
})