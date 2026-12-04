import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    minify: false,
    lib: {
      entry: resolve(import.meta.dirname, './src/index.ts'),
      formats: ['es', 'cjs'],
    },
    rollupOptions: {},
  },
})
