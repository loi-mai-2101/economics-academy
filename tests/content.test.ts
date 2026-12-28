// Nội dung mới có được nối đủ vào app không, và có khớp sổ đã duyệt không.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { ALL_QUESTIONS, MODULES, PARTS } from '../src/content';
import { buildLock, diffLock, report } from './lock';

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('nội dung khớp sổ đã duyệt', () => {
  const r = report(diffLock(JSON.parse(read('tests/content.lock.json')), buildLock()));
  assert.equal(r, '', `Nội dung đã đổi so với sổ:\n${r}\n\nSoát lại câu hỏi và đáp án ở trên, rồi chạy: npm run test:update\n`);
});
test('mọi tệp mNN.ts đều được nối vào khoá', () => {
  const files = readdirSync(new URL('../src/content', import.meta.url)).filter((f) => /^m\d+\.ts$/.test(f)).sort();
  assert.deepEqual(files, MODULES.map((m) => `m${String(m.id).padStart(2, '0')}.ts`));
});
test('mỗi chương nằm trong đúng một phần ở trang chính', () => {
  assert.deepEqual(PARTS.flatMap(([, , ids]) => ids).sort((a, b) => a - b), MODULES.map((m) => m.id));
});
test('không có hai câu hỏi trùng nhau trong một chương', () => {
  for (const m of MODULES) { const t = [...m.quiz, ...m.study.steps].map((q) => q.q); assert.equal(new Set(t).size, t.length, `chương ${m.id}`); }
});
test('số liệu giới thiệu trong README của trang còn đúng', () => {
  const labs = MODULES.flatMap((m) => m.lessons.flatMap((l) => l.blocks)).filter((b) => b.t === 'lab').length;
  const want = `${MODULES.length} chương, ${MODULES.reduce((n, m) => n + m.lessons.length, 0)} bài, ${ALL_QUESTIONS.size} câu hỏi, ${labs} đồ thị kéo thử`;
  assert.ok(read('scripts/pages/README.md').includes(want), `scripts/pages/README.md cần ghi: ${want}`);
});
test('sổ phân biệt thêm, sửa, bỏ và lệch mã', () => {
  const old = { q1: 'A', q2: 'B', q3: 'C' };
  assert.deepEqual(diffLock(old, old), { added: [], changed: [], removed: [], moved: [] });
  assert.equal(diffLock(old, { ...old, q4: 'D' }).added.length, 1);
  assert.equal(diffLock(old, { ...old, q2: 'B2' }).changed.length, 1);
  assert.equal(diffLock(old, { q1: 'A', q2: 'B' }).removed.length, 1);
  assert.equal(diffLock(old, { q1: 'A', q2: 'MỚI', q3: 'B', q4: 'C' }).moved.length, 2); // chèn vào giữa
  assert.equal(diffLock(old, { q1: 'A', q2: 'C' }).moved.length, 1); // xoá ở giữa
});
