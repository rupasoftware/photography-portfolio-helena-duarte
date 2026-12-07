import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import vueDevTools from 'vite-plugin-vue-devtools'

export default defineConfig(({ mode }) => {
  const { VITE_SITE_URL } = loadEnv(mode, process.cwd())
  const origin = URL.parse(VITE_SITE_URL?.trim() || '')
  const socialImage = origin?.protocol === 'https:'
    ? new URL('/images/site/hero.webp', origin.origin).href
    : '/images/site/hero.webp'

  return {
    plugins: [
      {
        name: 'local-social-image',
        transformIndexHtml: (html) => html.replaceAll('%SITE_SOCIAL_IMAGE%', socialImage),
      },
      vue(),
      tailwindcss(),
      vueDevTools(),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
