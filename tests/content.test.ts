// Nội dung mới có được nối đủ vào app không, và có khớp sổ đã duyệt không.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { COURSES, QUESTIONS, YEARS, yearOf } from './courses';
import { PUBLISHED } from '../src/roadmap';
import { buildLock, diffLock, report } from './lock';

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('nội dung khớp sổ đã duyệt', () => {
  const r = report(diffLock(JSON.parse(read('tests/content.lock.json')), buildLock()));
  assert.equal(r, '', `Nội dung đã đổi so với sổ:\n${r}\n\nSoát lại câu hỏi và đáp án ở trên, rồi chạy: npm run test:update\n`);
});
test('mọi tệp mNN.ts đều được nối vào môn', () => {
  for (const c of COURSES) {
    const files = readdirSync(new URL(`../src/courses/${c.id}`, import.meta.url)).filter((f) => /^m\d+\.ts$/.test(f)).sort();
    assert.deepEqual(files, c.modules.map((m) => `m${String(m.id).padStart(2, '0')}.ts`), c.id);
  }
});
test('môn nào cũng nằm ở một trang đã đưa lên web, năm đã đưa lên thì đủ môn', () => {
  for (const c of COURSES) assert.ok(PUBLISHED.includes(yearOf(c.id)), `${c.id}: thêm năm ${yearOf(c.id)} vào PUBLISHED trong src/roadmap.ts`);
  for (const y of YEARS) assert.ok(y.courses.every(Boolean), `năm ${y.year} thiếu môn`);
});
test('mã câu hỏi không trùng giữa các môn, và không có hai câu trùng đề trong một chương', () => {
  const all = COURSES.flatMap((c) => c.modules.flatMap((m) => [...m.quiz, ...m.study.steps]));
  assert.equal(QUESTIONS.size, all.length);
  for (const c of COURSES) for (const m of c.modules) { const t = [...m.quiz, ...m.study.steps].map((q) => q.q); assert.equal(new Set(t).size, t.length, `${c.id} chương ${m.id}`); }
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
