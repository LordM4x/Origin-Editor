import path from 'path'
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import solid from 'vite-plugin-solid'

export default defineConfig({
  main: {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        '@classes': path.resolve(__dirname, './src/classes'),

      },
    },
    plugins: [externalizeDepsPlugin(), ],
  },
  
  preload: {
    plugins: [externalizeDepsPlugin()]
  },
  
  renderer: {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        '@classes': path.resolve(__dirname, './src/classes'),
        '@renderer': path.resolve(__dirname, './src/renderer/src'),
                "@assets": path.resolve("src/renderer/src/assets")
      },
    },
    plugins: [solid()],
    build: {
      rollupOptions: {
        input: {
          index: path.resolve(__dirname, "src/renderer/index.html"),
          editor: path.resolve(__dirname, "src/renderer/editor.html"),
        },
      }, 
      sourcemap: true,
      outDir: 'out/renderer'
    }
  },
})
