// Xuất toàn bộ nội dung ra chữ thường để đọc soát: npx tsx scripts/export.ts > noi-dung.txt
import { MODULES } from '../src/content';
import type { Question } from '../src/types';
const q = (x: Question) => `[${x.id}] ${x.q}\n   ĐÚNG: ${x.kind === 'mcq' ? x.right : x.kind === 'multi' ? x.right.join(' | ') : x.kind === 'num' ? `${x.answer} ${x.unit}` : x.rows.map((r) => r.join('=')).join(' | ')}${'wrong' in x ? `\n   SAI: ${x.wrong.join(' | ')}` : ''}\n   VÌ: ${x.why}`;
for (const m of MODULES) {
  console.log(`\n######## CHƯƠNG ${m.id}: ${m.title} (${m.refs})\nMục tiêu: ${m.goal}`);
  m.lessons.forEach((l, i) => {
    console.log(`\n== Bài ${m.id}.${i + 1} ${l.title}\nÝ CHÍNH: ${l.idea}`);
    for (const b of l.blocks) console.log(b.t === 'table' ? `BẢNG: ${[b.head, ...b.rows].map((r) => r.join(' ; ')).join('\n      ')}` : b.t === 'list' ? b.items.map((s) => `• ${s}`).join('\n') : b.t === 'lab' ? `[ĐỒ THỊ KÉO THỬ: ${b.id}]` : b.t === 'pic' ? `[HÌNH: ${b.id}]` : b.t === 'flow' ? `[SƠ ĐỒ] ${b.steps.map((s) => s.slice(1).join(': ')).join(' → ')}` : b.t === 'bars' ? `[CỘT] ${b.title}: ${b.rows.map((r) => r.join(' = ')).join(', ')} ${b.unit}` : `${{ p: '', ex: 'VÍ DỤ: ', warn: 'HAY NHẦM: ', f: 'CÔNG THỨC: ' }[b.t]}${b.text}${b.t === 'f' && b.note ? ` (${b.note})` : ''}`);
  });
  console.log(`\n-- Kiểm tra\n${m.quiz.map(q).join('\n')}\n-- Tình huống: ${m.study.title}\n${m.study.story}\n${m.study.steps.map(q).join('\n')}\n-- Thuật ngữ: ${m.terms.map((t) => `${t.vi} (${t.en}): ${t.def}`).join(' / ')}`);
}
