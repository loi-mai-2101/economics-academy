// Kiểm nội dung + engine. Chạy: npm run verify
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { ALL_QUESTIONS, MODULES } from '../src/content';
import * as E from '../src/engine/econ';
import { grade, parseNum, shuffle } from '../src/engine/grade';
import { addDays, coerce, nextAnswer, streak } from '../src/engine/progress';
import type { LabId, Question } from '../src/types';

const errs: string[] = [];
const bad = (id: string, m: string) => errs.push(`${id}: ${m}`);
const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, `${a} ≠ ${b}`);

// 1) Nội dung
const labs = new Set<LabId>(), pics = new Set<string>(); let longest = 0, mcqs = 0;
const bold = (id: string, s: string) => { if (s.split('**').length % 2 === 0) bad(id, `dấu ** lẻ: ${s.slice(0, 50)}`); };
MODULES.forEach((m, i) => {
  const id = `m${m.id}`;
  if (m.id !== i + 1) bad(id, 'sai thứ tự');
  if (m.lessons.length < 3 || m.quiz.length < 8 || m.study.steps.length < 4 || m.terms.length < 5) bad(id, 'thiếu nội dung');
  for (const l of m.lessons) {
    if (l.idea.length > 130) bad(id, `ý chính quá dài: ${l.title}`);
    for (const b of l.blocks) {
      if (b.t === 'lab') { if (labs.has(b.id)) bad(id, `đồ thị lặp ${b.id}`); labs.add(b.id); }
      else if (b.t === 'table') { b.rows.forEach((r) => r.length !== b.head.length && bad(id, `bảng lệch cột: ${l.title}`)); b.rows.flat().forEach((c) => bold(id, c)); }
      else if (b.t === 'list') b.items.forEach((c) => bold(id, c));
      else if (b.t === 'flow') { if (b.steps.length < 3) bad(id, 'sơ đồ quá ngắn'); }
      else if (b.t === 'bars') { if (b.rows.some(([, v]) => !(v > 0))) bad(id, 'cột phải dương'); }
      else if (b.t === 'pic') pics.add(b.id);
      else { bold(id, b.text); if (b.text.length > 330) bad(id, `đoạn quá dài (${b.text.length}): ${l.title}`); }
    }
  }
});
const right = (q: Question) => (q.kind === 'mcq' ? q.right : q.kind === 'multi' ? [...q.right].reverse() : q.kind === 'num' ? String(q.answer) : q.rows.map(([, d]) => d));
for (const [id, { q }] of ALL_QUESTIONS) {
  if (!grade(q, right(q))) bad(id, 'đáp án đúng bị chấm sai');
  if (q.why.length < 5) bad(id, 'thiếu giải thích');
  if (q.kind === 'mcq' || q.kind === 'multi') {
    const all = [...(q.kind === 'mcq' ? [q.right] : q.right), ...q.wrong];
    if (all.length !== 4 || new Set(all).size !== 4) bad(id, 'cần đúng 4 phương án khác nhau');
    for (const w of q.wrong) if (grade(q, q.kind === 'mcq' ? w : [...q.right, w])) bad(id, 'phương án sai được chấm đúng');
    if (q.kind === 'mcq') { mcqs++; if (q.wrong.every((w) => w.length < q.right.length)) longest++; }
  }
  if (q.kind === 'num' && (!Number.isFinite(q.answer) || grade(q, String(q.answer + 1)))) bad(id, 'số không hợp lệ');
}
const labFile = readFileSync(new URL('../src/labs/index.tsx', import.meta.url), 'utf8');
const declared = [...labFile.matchAll(/(\w+): [MF]\./g)].map((x) => x[1]);
declared.forEach((l) => labs.has(l as LabId) || bad(l, 'đồ thị không dùng ở bài nào'));
// không gọi mạng trong app
for (const f of readdirSync(new URL('../src', import.meta.url), { recursive: true }) as string[])
  if (/\.(ts|tsx|css)$/.test(f) && /fetch\(|XMLHttpRequest|@import|url\(["']?http/.test(readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf8'))) bad(f, 'gọi mạng');

// 2) Phép tính kinh tế: đối chiếu với tích phân số / dò lưới, không dùng lại công thức đóng
const M = { a: 100, b: 1, c: 20, d: 1 };
const integ = (f: (x: number) => number, a: number, b: number, n = 20000) => { let s = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h); return s * h; };
near(E.equilibrium(M).p, 60); near(E.equilibrium(M).q, 40);
for (const price of [30, 45, 50]) { const r = E.priceControl(M, 'ceiling', price); near(r.cs, integ((q) => E.demandP(M, q) - price, 0, r.q), 1e-3); near(r.ps, integ((q) => price - E.supplyP(M, q), 0, r.q), 1e-3); near(r.dwl, integ((q) => E.demandP(M, q) - E.supplyP(M, q), r.q, 40), 1e-3); near(r.cs + r.ps + r.dwl, 1600, 1e-6); }
for (const b of [0.25, 1, 2]) for (const t of [10, 20, 40]) { const m = { a: 60 + 40 * b, b, c: 20, d: 1 }, r = E.tax(m, t), e = E.equilibrium(m), tot = E.surplus(m, e.q, e.p); near(r.pb - r.ps, t); near(r.cs + r.psur + r.revenue + r.dwl, tot.cs + tot.ps, 1e-6); near(r.buyerShare, b / (b + 1)); }
{ const r = E.tariff(M, 40, 10), cs = (p: number) => integ((q) => E.demandP(M, q) - p, 0, E.demandQ(M, p)), ps = (p: number) => integ((q) => p - E.supplyP(M, q), 0, E.supplyQ(M, p)); near(cs(40) + ps(40) - cs(50) - ps(50) - r.revenue, r.dwl, 1e-2); near(E.tariff(M, 40, 30).imports, 0); }
{ const r = E.externality(M, 20, 0); near(r.dwl, integ((q) => E.supplyP(M, q) + 20 - E.demandP(M, q), r.best, r.q), 1e-3); near(E.externality(M, 20, 20).dwl, 0); }
for (const q of [3, 8, 15]) near(E.cost.mc(q), (E.cost.tc(q + 1e-4) - E.cost.tc(q - 1e-4)) / 2e-4, 1e-4);
near(E.cost.avc(10), E.MIN_AVC); near(E.cost.mc(10), E.MIN_AVC);
for (const p of [7, 9.5, 12, 16.5, 22]) { let best = -E.FC; for (let q = 0.01; q < 30; q += 0.01) best = Math.max(best, p * q - E.cost.tc(q)); near(E.firmChoice(p).profit, best, 1e-3); }
{ const m = E.monopoly(100, 1, 20); let best = 0; for (let q = 0; q <= 100; q += 0.01) best = Math.max(best, (100 - q - 20) * q); near(m.profit, best, 1e-3); near(m.dwl, 800); }
{ const r = E.consumer(400, 20, 40, 0.5); let best = 0; for (let x = 0; x <= 20; x += 0.001) best = Math.max(best, Math.sqrt(x * (400 - 20 * x) / 40)); near(r.u, best, 1e-4); }
assert.deepEqual(E.nash([[[8, 8], [2, 12]], [[12, 2], [4, 4]]]), [[1, 1]]);
near(E.gini([1, 1, 1]).gini, 0); near(E.gini([25, 75]).gini, 0.25);
near(E.hire(20, 160), 6);
assert.equal(E.lemons(100, 1.5, 40).trade, false); assert.equal(E.lemons(100, 2.2, 40).trade, true);
// Đáp số gõ cách khác trong chương 9: Cournot bằng lặp phản ứng tốt nhất
{ let a = 0, b = 0; for (let i = 0; i < 200; i++) { a = (90 - b) / 2; b = (90 - a) / 2; } near(a, 30); }
// Mỗi thử thách có số cố định phải đạt được trên thanh trượt
{ let bestT = 0, r = 0; for (let t = 0; t <= 50; t++) { const v = E.tax({ a: 100, b: 1, c: 20, d: 1 }, t).revenue; if (v > r) { r = v; bestT = t; } } assert.equal(bestT, 40); }
{ const st = new Set<string>(); for (let p = 4; p <= 24; p += 0.5) st.add(E.firmChoice(p).state); assert.deepEqual([...st].sort(), ['even', 'loss', 'profit', 'shut']); }

// 3) Đọc số, xáo, tiến độ
for (const [s, v] of [['12,5', 12.5], ['12.5', 12.5], ['1.250', 1250], ['1.250,5', 1250.5], ['1,250.5', 1250.5], ['-0,4', -0.4], ['65 000', 65000], ['0.125', 0.125]] as const) near(parseNum(s), v);
assert.ok(Number.isNaN(parseNum('abc')) && Number.isNaN(parseNum('')));
assert.deepEqual(shuffle([1, 2, 3, 4], 'x'), shuffle([1, 2, 3, 4], 'x'));
const pos = [0, 0, 0, 0]; for (const [id, { q }] of ALL_QUESTIONS) if (q.kind === 'mcq') pos[shuffle([q.right, ...q.wrong], id + 0).indexOf(q.right)]++;
if (Math.max(...pos) > mcqs * 0.4) bad('xáo', `vị trí đáp án lệch ${pos}`);
let a = nextAnswer(undefined, true, '2026-12-28'); assert.equal(a.due, '2026-12-29');
assert.equal(nextAnswer(a, true, '2026-12-28').due, '2026-12-29'); // làm lại trong ngày không đẩy lịch
a = nextAnswer(a, true, '2026-12-29'); assert.equal(a.due, '2027-01-01'); assert.equal(nextAnswer(a, false, '2027-01-01').due, '2027-01-01');
assert.equal(addDays('2026-12-31', 1), '2027-01-01'); assert.equal(streak(['2026-12-26', '2026-12-27'], '2026-12-28'), 2); assert.equal(streak(['2026-12-25'], '2026-12-28'), 0);
assert.deepEqual(coerce('hỏng'), { answers: {}, lessons: {}, days: [] });

if (longest > mcqs * 0.45) bad('mcq', `đáp án đúng dài nhất ở ${longest}/${mcqs} câu: dễ đoán mò`);
const kinds: Record<string, number> = {}; for (const { q } of ALL_QUESTIONS.values()) kinds[q.kind] = (kinds[q.kind] ?? 0) + 1;
console.log(`${MODULES.length} chương · ${MODULES.reduce((n, m) => n + m.lessons.length, 0)} bài · ${ALL_QUESTIONS.size} câu`, kinds, `· ${labs.size} đồ thị · ${pics.size} hình · ${MODULES.reduce((n, m) => n + m.terms.length, 0)} thuật ngữ · vị trí đáp án ${pos} · đúng-dài-nhất ${longest}/${mcqs}`);
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log('ĐẠT');
