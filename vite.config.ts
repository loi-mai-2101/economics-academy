import { defineConfig, type Plugin } from 'vite';
import { ROADMAP } from './src/roadmap';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Economics Academy chạy 100% offline. Port riêng của khoá: 5190 / 4190.
// `build:single` ra một file index.html mở được bằng double-click.
// VITE_YEAR=2 → chỉ đóng gói các môn năm 2 (trang riêng, đặt trong thư mục nam-2 cạnh trang năm 1).
const year = Number(process.env.VITE_YEAR) || 0;
const onlyYear: Plugin = { name: 'only-one-year', enforce: 'pre', transform: (s, f) => {
  if (!year || !f.split('?')[0].endsWith('/src/courses/index.ts')) return null;
  const out = s.replace("'./*/index.ts'", JSON.stringify(ROADMAP[year - 1].courses.map((c) => `./${c.id}/index.ts`)));
  if (out === s) throw new Error('Không thấy glob nạp môn để lọc theo năm');
  return out;
} };
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [onlyYear, react(), ...(mode === 'single' ? [viteSingleFile({ removeViteModuleLoader: true })] : [])],
  server: { port: 5190, strictPort: true },
  preview: { port: 4190, strictPort: true },
  build: { chunkSizeWarningLimit: 2000 },
}));
