import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Economics Academy chạy 100% offline. Port riêng của khoá: 5190 / 4190.
// `build:single` ra một file index.html mở được bằng double-click.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), ...(mode === 'single' ? [viteSingleFile({ removeViteModuleLoader: true })] : [])],
  server: { port: 5190, strictPort: true },
  preview: { port: 4190, strictPort: true },
  build: { chunkSizeWarningLimit: 2000 },
}));
