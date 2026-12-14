import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://evanget.fit',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] }
})
