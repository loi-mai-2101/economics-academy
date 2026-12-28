import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ALL_QUESTIONS } from '../src/content';
import { blank, coerceResume, draftOf, dropStale, inputOf, KEEP_DAYS, sigOf, slotOf, type Resume } from '../src/engine/resume';

const now = 1e12, day = 864e5, { q } = ALL_QUESTIONS.get('m01-q1')!;
const d = { ...blank(q), sel: ['x'], at: now };

test('dữ liệu hỏng không làm sập, phần còn tốt vẫn giữ', () => {
  for (const bad of [null, 'hỏng', [], { drafts: 3, scroll: [], exam: {}, review: 'x' }]) assert.deepEqual(coerceResume(bad, now), { drafts: {}, scroll: {} });
  const r = coerceResume({ drafts: { 's:a': { sig: 1 }, 's:b': d }, scroll: { 'm/1/1': [50, now], x: ['a', now] } }, now);
  assert.deepEqual(r, { drafts: { 's:b': d }, scroll: { 'm/1/1': [50, now] } });
});
test('đọc lại đúng những gì đã ghi', () => {
  const r: Resume = { drafts: { 's:b': d, 'x:1:b': d, 'r:2:b': d }, scroll: { '': [9, now] }, exam: { seed: '1', ids: ['b'], wrong: [], at: now }, review: { batch: '2', ids: ['b'], day: '2026-12-28', at: now }, last: 'exam' };
  assert.deepEqual(coerceResume(JSON.parse(JSON.stringify(r)), now), r);
});
test(`quá ${KEEP_DAYS} ngày thì bỏ`, () => {
  const raw = { drafts: { 's:b': d }, scroll: { a: [5, now] }, exam: { seed: '1', ids: [], at: now } };
  assert.ok(coerceResume(raw, now + (KEEP_DAYS - 1) * day).exam);
  assert.deepEqual(coerceResume(raw, now + (KEEP_DAYS + 1) * day), { drafts: {}, scroll: {} });
});
test('đề thi mới thì bỏ nháp của đề cũ, giữ nháp ở chương', () => {
  const r = dropStale({ drafts: { [slotOf.study('b')]: d, [slotOf.exam('1', 'b')]: d, [slotOf.exam('12', 'b')]: d }, scroll: {}, exam: { seed: '1', ids: ['b'], at: now } });
  assert.deepEqual(Object.keys(r.drafts), ['s:b', 'x:1:b']);
});
test('câu hỏi đổi nội dung thì nháp cũ không hiện lại', () => {
  const r: Resume = { drafts: { s: d }, scroll: {} }, edited = { ...q, q: q.q + '?' };
  assert.notEqual(sigOf(q), sigOf(edited));
  assert.deepEqual(draftOf(r, 's', q).sel, ['x']); assert.deepEqual(draftOf(r, 's', edited).sel, []);
});
test('câu trống hoặc gõ dở chưa tính là đã trả lời', () => {
  for (const { q } of ALL_QUESTIONS.values()) assert.equal(inputOf(q, blank(q)), null);
  const n = [...ALL_QUESTIONS.values()].find((e) => e.q.kind === 'num')!.q;
  assert.equal(inputOf(n, { ...blank(n), text: 'abc' }), null); assert.equal(inputOf(n, { ...blank(n), text: '12,5' }), '12,5');
});
