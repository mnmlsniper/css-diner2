import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

export default defineConfig({
  plugins: [svelte()],
  base: process.env.GITHUB_ACTIONS ? '/css-diner2/' : '/',
  server: { port: 5173 },
})
