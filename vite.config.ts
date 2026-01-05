/** @type {import('vite').UserConfig} */
// https://vitejs.dev/config/
import path from 'path'
import react from '@vitejs/plugin-react'
import { ConfigEnv, defineConfig, loadEnv, UserConfig } from 'vite'
import checker from 'vite-plugin-checker'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'
import { viteZip } from 'vite-plugin-zip-file'

function configFn({ mode }: ConfigEnv): UserConfig {
  const env = loadEnv(mode, process.cwd(), '')
  const isProduction = mode === 'production'

  return {
    plugins: [
      react({
        babel: {
          plugins: ['babel-plugin-react-compiler'],
        },
      }),
      ViteImageOptimizer({}),
      checker({}),
      viteZip({
        folderPath: path.resolve(__dirname, `dist`),
        outPath: path.resolve(__dirname),
        withoutMainFolder: true,
        zipName: 'deploy.zip',
        deleteFolder: false,
        enabled: true,
      }),
    ],
    server: {
      port: 3000,
      open: true,
    },
    resolve: {
      alias: {
        src: path.resolve(__dirname, './src'),
        '@': path.resolve(__dirname, './src'),
      },
    },
    build: {
      outDir: env.BUILD_OUT_DIR || 'dist',
      minify: isProduction,
      sourcemap: !isProduction,
      manifest: true,
      rollupOptions: {
        output: {
          entryFileNames: `[name].js`,
          chunkFileNames: `[name].js`,
          assetFileNames: `[name].[ext]`,
        },
      },
    },
    esbuild: {
      drop: isProduction ? ['console', 'debugger'] : [],
    },
    worker: {
      format: 'es',
      plugins: () => [react()],
    },
    optimizeDeps: {
      exclude: ['src/workers/logWorker.ts'],
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig(configFn)
