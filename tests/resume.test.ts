import assert from 'node:assert/strict';
import { test } from 'node:test';
import { QUESTIONS } from './courses';
import { blank, coerceResume, draftOf, dropStale, inputOf, KEEP_DAYS, sigOf, slotOf, type Resume } from '../src/engine/resume';

const now = 1e12, day = 864e5, q = QUESTIONS.get('m01-q1')!;
const d = { ...blank(q), sel: ['x'], at: now };

test('dữ liệu hỏng không làm sập, phần còn tốt vẫn giữ', () => {
  for (const bad of [null, 'hỏng', [], { drafts: 3, scroll: [], exams: { a: 1 }, review: 'x', kept: { a: [{}, now] } }]) assert.deepEqual(coerceResume(bad, now), { drafts: {}, scroll: {}, kept: {}, exams: {} });
  const r = coerceResume({ drafts: { 's:a': { sig: 1 }, 's:b': d }, scroll: { 'c/math/1/1': [50, now], x: ['a', now] } }, now);
  assert.deepEqual(r, { drafts: { 's:b': d }, scroll: { 'c/math/1/1': [50, now] }, kept: {}, exams: {} });
});
test('đọc lại đúng những gì đã ghi', () => {
  const r: Resume = { drafts: { 's:b': d, 'x:1:b': d, 'r:2:b': d }, scroll: { '': [9, now] }, kept: { a: [2, now], b: ['x', now] }, exams: { math: { seed: '1', ids: ['b'], wrong: [], at: now } }, review: { batch: '2', ids: ['b'], day: '2026-12-28', at: now }, last: 'c/math/exam' };
  assert.deepEqual(coerceResume(JSON.parse(JSON.stringify(r)), now), r);
});
test(`quá ${KEEP_DAYS} ngày thì bỏ`, () => {
  const raw = { drafts: { 's:b': d }, scroll: { a: [5, now] }, kept: { a: [1, now] }, exams: { math: { seed: '1', ids: [], at: now } } };
  assert.ok(coerceResume(raw, now + (KEEP_DAYS - 1) * day).exams.math);
  assert.deepEqual(coerceResume(raw, now + (KEEP_DAYS + 1) * day), { drafts: {}, scroll: {}, kept: {}, exams: {} });
});
test('dữ liệu của bản một môn chuyển sang địa chỉ và đề thi của Vi mô 1', () => {
  const r = coerceResume({ drafts: { 'x:1:b': d }, scroll: { 'm/3/quiz': [7, now] }, exam: { seed: '1', ids: ['b'], at: now }, last: 'exam' }, now);
  assert.deepEqual(r, { drafts: { 'x:1:b': d }, scroll: { 'c/micro1/3/quiz': [7, now] }, kept: {}, exams: { micro1: { seed: '1', ids: ['b'], at: now } }, last: 'c/micro1/exam' });
});
test('đề thi mới thì bỏ nháp của đề cũ, giữ nháp ở chương', () => {
  const r = dropStale({ drafts: { [slotOf.study('b')]: d, [slotOf.exam('1', 'b')]: d, [slotOf.exam('12', 'b')]: d, [slotOf.exam('2', 'b')]: d }, scroll: {}, kept: {}, exams: { math: { seed: '1', ids: ['b'], at: now }, stats: { seed: '2', ids: ['b'], at: now } } });
  assert.deepEqual(Object.keys(r.drafts), ['s:b', 'x:1:b', 'x:2:b']);
});
test('câu hỏi đổi nội dung thì nháp cũ không hiện lại', () => {
  const r: Resume = { drafts: { s: d }, scroll: {}, kept: {}, exams: {} }, edited = { ...q, q: q.q + '?' };
  assert.notEqual(sigOf(q), sigOf(edited));
  assert.deepEqual(draftOf(r, 's', q).sel, ['x']); assert.deepEqual(draftOf(r, 's', edited).sel, []);
});
test('câu trống hoặc gõ dở chưa tính là đã trả lời', () => {
  for (const q of QUESTIONS.values()) assert.equal(inputOf(q, blank(q)), null);
  const n = [...QUESTIONS.values()].find((e) => e.kind === 'num')!;
  assert.equal(inputOf(n, { ...blank(n), text: 'abc' }), null); assert.equal(inputOf(n, { ...blank(n), text: '12,5' }), '12,5');
});
