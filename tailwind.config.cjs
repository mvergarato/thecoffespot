import { defineConfig } from 'tailwindcss'

export default defineConfig({
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6B3E26',
        'primary-foreground': '#FFF8F0',
        background: '#F8F5F0',
        muted: '#EDE7DD',
        foreground: '#2E1C12',
        border: '#DDD6D0',
        accent: '#A67C52',
        'accent-foreground': '#FFF8F0'
      }
    }
  },
  plugins: []
})
