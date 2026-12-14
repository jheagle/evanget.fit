import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://evanget.fit',
  trailingSlash: 'always',
  // The default ('jsx') drops the space when a line breaks before a link; true keeps it, as HTML does
  compressHTML: true,
  vite: { plugins: [tailwindcss()] }
})
