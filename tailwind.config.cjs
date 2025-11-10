import { defineConfig } from 'tailwindcss'
import forms from '@tailwindcss/forms'

export default defineConfig({
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6B3E26',               // marrón principal
        'primary-foreground': '#FFF8F0',  // texto sobre primary
        background: '#F8F5F0',            // fondo general
        foreground: '#2E1C12',            // texto general
        muted: '#EDE7DD',                  // fondo secundario
        'muted-foreground': '#7A6B5F',    // texto sobre muted
        border: '#DDD6D0',                 // bordes
        accent: '#A67C52',                 // color destacado
        'accent-foreground': '#FFF8F0',    // texto sobre accent
      },
      borderRadius: {
        DEFAULT: '0.5rem',                 // radio de bordes general
      },
    },
  },
  plugins: [
    forms,  // 🔹 agrega estilos para inputs, selects, textareas
  ],
})
