// Kiểm nội dung, mô hình và engine.
//   npm run verify            → mọi môn
//   npm run verify -- macro1  → một môn (dùng khi đang soạn)
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import temml from 'temml';
import { grade, parseNum, shuffle } from '../src/engine/grade';
import { addDays, coerce, nextAnswer, streak } from '../src/engine/progress';
import { ICONS } from '../src/components/icons';
import { ROADMAP } from '../src/roadmap';
import type { Course, Question } from '../src/types';

const root = new URL('../src/courses/', import.meta.url);
const only = process.argv.slice(2);
const ids = (only.length ? only : readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory() && existsSync(new URL(`${d.name}/index.ts`, root))).map((d) => d.name));
const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, `${a} ≠ ${b}`);
let failed = false;

for (const id of ids) {
  const c = (await import(new URL(`${id}/index.ts`, root).href)).default as Course;
  const errs: string[] = [], bad = (at: string, m: string) => errs.push(`  ${at}: ${m}`);
  const check = (at: string, s: string) => {
    if (typeof s !== 'string') return bad(at, 'chữ bị thiếu (undefined)');
    if (s.split('**').length % 2 === 0) bad(at, `dấu ** lẻ: ${s.slice(0, 50)}`);
    const parts = s.split('`');
    if (parts.length % 2 === 0) bad(at, `dấu \` lẻ: ${s.slice(0, 50)}`);
    parts.forEach((x, i) => { if (i % 2) math(at, x); else if (/\\(frac|sum|sqrt|beta|bar|hat)/.test(x)) bad(at, `LaTeX nằm ngoài dấu \`: ${x.slice(0, 50)}`); });
  };
  const math = (at: string, t: string) => { try { temml.renderToString(t, { throwOnError: true }); } catch (e) { bad(at, `LaTeX hỏng: ${t} → ${(e as Error).message.slice(0, 80)}`); } };
  if (c.id !== id || !ROADMAP.some((s) => s.courses.some((x) => x.id === id))) bad('index', 'id phải trùng tên thư mục và có trong roadmap.ts');
  const inParts = c.parts.flatMap((x) => x.modules);
  if (inParts.join() !== c.modules.map((m) => m.id).join()) bad('index', 'parts phải liệt kê đủ chương, đúng thứ tự');
  if (!c.covers[c.face]) bad('index', 'thiếu covers[face]');
  for (const s of c.sources) if (!/^https:/.test(s.url)) bad('index', `nguồn không phải https: ${s.name}`);
  if (c.sources.length < 2) bad('index', 'cần ít nhất 2 nguồn');

  const labs = new Set<string>(), pics = new Set<string>(); let visuals = 0, bare = 0, lessons = 0;
  c.modules.forEach((m, i) => {
    const at = `m${m.id}`;
    if (m.id !== i + 1) bad(at, 'sai thứ tự');
    if (!c.covers[m.id]) bad(at, 'thiếu hình bìa');
    if (m.lessons.length < 3 || m.lessons.length > 7 || m.quiz.length < 8 || m.study.steps.length < 4 || m.terms.length < 4) bad(at, 'cần 3–7 bài, ≥ 8 câu, ≥ 4 bước tình huống, ≥ 4 thuật ngữ');
    check(at, m.study.story); check(at, m.goal);
    m.terms.forEach((t) => check(at, t.def));
    m.lessons.forEach((l, j) => {
      const la = `m${m.id} bài ${j + 1}`; lessons++; check(la, l.idea);
      if (l.idea.length > 130) bad(la, 'ý chính quá dài (> 130 chữ)');
      if (l.blocks.length < 2) bad(la, 'bài quá mỏng');
      let vis = false;
      for (const b of l.blocks) {
        if (b.t === 'lab') { vis = true; if (!c.labs[b.id]) bad(la, `không có lab ${b.id}`); if (labs.has(b.id)) bad(la, `lab lặp ${b.id}`); labs.add(b.id); }
        else if (b.t === 'pic') { vis = true; if (!c.pics[b.id]) bad(la, `không có hình ${b.id}`); pics.add(b.id); }
        else if (b.t === 'table') { vis = true; b.rows.forEach((r) => r.length !== b.head.length && bad(la, 'bảng lệch cột')); [...b.head, ...b.rows.flat()].forEach((x) => check(la, x)); }
        else if (b.t === 'flow') { vis = true; if (b.steps.length < 2 || b.steps.length > 5) bad(la, 'sơ đồ cần 2–5 bước'); b.steps.forEach((s) => ICONS[s[0]] || bad(la, `biểu tượng lạ ${s[0]}`)); }
        else if (b.t === 'bars') { vis = true; if (b.rows.some(([, v]) => !(v > 0))) bad(la, 'cột phải dương'); }
        else if (b.t === 'list') b.items.forEach((x) => check(la, x));
        else if (b.t === 'steps') { vis = true; if (b.items.length < 2) bad(la, 'steps cần ≥ 2 bước'); b.items.forEach((x) => check(la, x)); }
        else if (b.t === 'm') { math(la, b.tex); if (b.note) check(la, b.note); }
        else if (b.t === 'code') vis = true;
        else { if (b.t === 'f') { if (b.note) check(la, b.note); if (/[\\`]|\*\*/.test(b.text)) bad(la, 'f() chỉ nhận chữ thường, công thức LaTeX dùng m()'); } else check(la, b.text); if (b.text.length > 330) bad(la, `đoạn quá dài (${b.text.length} > 330)`); }
      }
      if (vis) visuals++; else bare++;
    });
  });
  if (bare > lessons * 0.3) bad('trực quan', `${bare}/${lessons} bài chỉ có chữ (tối đa 30 %)`);
  Object.keys(c.labs).forEach((x) => labs.has(x) || bad('labs', `${x} không dùng ở bài nào`));
  Object.keys(c.pics).forEach((x) => pics.has(x) || bad('pics', `${x} không dùng ở bài nào`));
  Object.keys(c.symbolsIn).forEach((x) => c.labs[x] || c.pics[x] || bad('symbolsIn', `${x} không phải lab hay pic`));
  c.symbols.forEach(([k, v]) => { check('symbols', k); check('symbols', v); });
  if (labs.size < c.modules.length * 0.6 && id !== 'research' && id !== 'reasoning') bad('labs', `mới có ${labs.size} đồ thị kéo thử cho ${c.modules.length} chương (cần ≥ 60 %)`);

  const all = c.modules.flatMap((m) => [...m.quiz, ...m.study.steps]), kinds: Record<string, number> = {}, pos = [0, 0, 0, 0]; let longest = 0;
  if (new Set(all.map((q) => q.id)).size !== all.length) bad('câu hỏi', 'trùng mã');
  const right = (q: Question) => (q.kind === 'mcq' ? q.right : q.kind === 'multi' ? [...q.right].reverse() : q.kind === 'num' ? String(q.answer) : q.rows.map(([, d]) => d));
  for (const q of all) {
    kinds[q.kind] = (kinds[q.kind] ?? 0) + 1; check(q.id, q.q); check(q.id, q.why);
    if (!grade(q, right(q))) bad(q.id, 'đáp án đúng bị chấm sai');
    if (q.why.length < 5) bad(q.id, 'thiếu giải thích');
    if (q.kind === 'mcq' || q.kind === 'multi') {
      const opts = [...(q.kind === 'mcq' ? [q.right] : q.right), ...q.wrong]; opts.forEach((o) => check(q.id, o));
      if (opts.length !== 4 || new Set(opts).size !== 4) bad(q.id, 'cần đúng 4 phương án khác nhau');
      if (q.kind === 'mcq') { pos[shuffle([q.right, ...q.wrong], q.id + 0).indexOf(q.right)]++; if (q.wrong.every((w) => w.length < q.right.length)) longest++; }
    }
    if (q.kind === 'num') {
      if (!Number.isFinite(q.answer)) bad(q.id, 'đáp số không phải số');
      else if (q.tol >= Math.max(Math.abs(q.answer) * 0.2, 0.011)) bad(q.id, `dung sai ${q.tol} quá rộng so với ${q.answer}`);
      const shown = Number(q.answer.toFixed(Math.abs(q.answer) < 1 ? 5 : 3)); // đúng số app hiện
      if (!grade(q, String(shown))) bad(q.id, `gõ đúng số app hiện (${shown}) vẫn bị chấm sai, cần nới tol`);
    }
  }
  const mcq = kinds.mcq ?? 0;
  if (longest > mcq * 0.4) bad('mcq', `đáp án đúng dài nhất ở ${longest}/${mcq} câu (tối đa 40 %): viết phương án sai dài và cụ thể hơn`);
  if (Object.keys(kinds).length < 3) bad('câu hỏi', 'cần ít nhất 3 kiểu câu');

  for (const f of readdirSync(new URL(`${id}/`, root)) as string[]) if (/\.(ts|tsx)$/.test(f) && /fetch\(|XMLHttpRequest/.test(readFileSync(new URL(`${id}/${f}`, root), 'utf8'))) bad(f, 'gọi mạng');
  if (!existsSync(new URL(`${id}/check.ts`, root))) bad('check.ts', 'thiếu file kiểm mô hình');
  else try { await import(new URL(`${id}/check.ts`, root).href); } catch (e) { bad('check.ts', (e as Error).message.split('\n').slice(0, 6).join(' | ')); }

  console.log(`${errs.length ? '✕' : '✓'} ${id}: ${c.modules.length} chương · ${lessons} bài · ${all.length} câu ${JSON.stringify(kinds)} · ${labs.size} lab · ${pics.size} hình · ${c.modules.reduce((n, m) => n + m.terms.length, 0)} thuật ngữ · đúng-dài-nhất ${longest}/${mcq} · vị trí ${pos}`);
  if (errs.length) { console.error(errs.join('\n')); failed = true; }
}

// Engine chung
for (const [s, v] of [['12,5', 12.5], ['12.5', 12.5], ['1.250', 1250], ['1.250,5', 1250.5], ['1,250.5', 1250.5], ['-0,4', -0.4], ['65 000', 65000], ['0.125', 0.125]] as const) near(parseNum(s), v);
{ const n = (answer: number, typed: string) => grade({ id: 'x', q: '', why: '', kind: 'num', answer, unit: '', tol: 0.01 }, typed); assert.ok(n(1250, '1,250') && n(1250, '1.250') && n(1.25, '1,25') && n(66.667, '66.667') && n(66667, '66.667') && !n(1250, '1,25') && !n(125, '1,250')); }
assert.ok(Number.isNaN(parseNum('abc')) && Number.isNaN(parseNum('')));
assert.deepEqual(shuffle([1, 2, 3, 4], 'x'), shuffle([1, 2, 3, 4], 'x'));
let a = nextAnswer(undefined, true, '2026-12-28'); assert.equal(a.due, '2026-12-29');
assert.equal(nextAnswer(a, true, '2026-12-28').due, '2026-12-29'); // làm lại trong ngày không đẩy lịch
a = nextAnswer(a, true, '2026-12-29'); assert.equal(a.due, '2027-01-01'); assert.equal(nextAnswer(a, false, '2027-01-01').due, '2027-01-01');
assert.equal(addDays('2026-12-31', 1), '2027-01-01'); assert.equal(streak(['2026-12-26', '2026-12-27'], '2026-12-28'), 2); assert.equal(streak(['2026-12-25'], '2026-12-28'), 0);
assert.deepEqual(coerce('hỏng'), { answers: {}, lessons: {}, days: [], exams: {} });


console.log(failed ? 'CHƯA ĐẠT' : 'ĐẠT');
if (failed) process.exit(1);
