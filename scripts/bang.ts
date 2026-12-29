// Bảng tổng kết các môn đã mở, chèn vào README của gói GitHub Pages.
import { existsSync } from 'node:fs';
import { ROADMAP } from '../src/roadmap';
import type { Course } from '../src/types';
const rows: string[] = []; let L = 0, Q = 0, G = 0;
const year = Number(process.argv[2]) || 0; // npx tsx scripts/bang.ts 2 → chỉ năm 2
for (const x of ROADMAP.filter((_, i) => !year || i + 1 === year).flatMap((s) => s.courses)) {
  const u = new URL(`../src/courses/${x.id}/index.ts`, import.meta.url); if (!existsSync(u)) continue;
  const c = (await import(u.href)).default as Course, l = c.modules.reduce((a, m) => a + m.lessons.length, 0), q = c.modules.reduce((a, m) => a + m.quiz.length + m.study.steps.length, 0), g = Object.keys(c.labs).length;
  L += l; Q += q; G += g; rows.push(`| ${c.title} | ${c.modules.length} | ${l} | ${q} | ${g} |`);
}
console.log(['| Môn | Chương | Bài | Câu hỏi | Đồ thị kéo thử |', '|---|---|---|---|---|', ...rows, `| **Tổng** | | **${L}** | **${Q}** | **${G}** |`].join('\n'));
