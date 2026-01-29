/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // Brauzer mühitini imitasiya edir
    globals: true, // "describe", "it", "expect" kimi sözləri import etmədən işlətmək üçün
    setupFiles: './src/setupTests.ts', // <--- BU SƏTRİ ƏLAVƏ ET
  },
})