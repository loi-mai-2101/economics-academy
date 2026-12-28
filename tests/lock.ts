// Sổ nội dung (tests/content.lock.json): bản đã duyệt của tên bài, câu hỏi và đáp án.
// Nội dung khác sổ thì test hỏng, cho tới khi soát lại và chạy `npm run test:update`.
import { COURSES } from './courses';
import type { Question } from '../src/types';

export type Lock = Record<string, string>;
const answer = (q: Question) => (q.kind === 'mcq' ? q.right : q.kind === 'multi' ? q.right.join(' | ') : q.kind === 'num' ? `${+q.answer.toFixed(6)} ${q.unit}`.trim() : q.rows.map((r) => r.join('=')).join(' | '));
export const buildLock = (): Lock => Object.fromEntries(COURSES.flatMap((c) => c.modules.flatMap((m) => [
  ...m.lessons.map((l, i) => [`${c.id === 'micro1' ? '' : `${c.id}/`}${m.id}-${i + 1}`, l.title]), // cùng mã với tiến độ đã lưu
  ...[...m.quiz, ...m.study.steps].map((q) => [q.id, `${q.q} → ${answer(q)}`]),
])));

export interface Diff { added: string[]; changed: string[]; removed: string[]; moved: string[] }
/** `moved`: nội dung cũ nằm ở mã khác. Tiến độ người học lưu theo mã, nên đây là lỗi, không phải cập nhật. */
export function diffLock(old: Lock, now: Lock): Diff {
  const scope = (k: string) => k.replace(/\d+$/, ''); // cùng môn, chương và phần: hai môn có thể trùng tên bài
  const at = new Map(Object.entries(now).map(([k, v]) => [scope(k) + v, k])), d: Diff = { added: [], changed: [], removed: [], moved: [] };
  for (const [k, v] of Object.entries(old)) {
    if (now[k] === v) continue;
    const to = at.get(scope(k) + v);
    if (to && old[to] !== v) d.moved.push(`${k} → ${to}: ${v}`);
    else if (!(k in now)) d.removed.push(`${k}: ${v}`);
    else d.changed.push(`${k}: ${v}\n      thành: ${now[k]}`);
  }
  for (const k of Object.keys(now)) if (!(k in old)) d.added.push(`${k}: ${now[k]}`);
  return d;
}
export const report = (d: Diff) => ([['LỆCH MÃ', d.moved], ['Thêm', d.added], ['Sửa', d.changed], ['Bỏ', d.removed]] as const).filter(([, x]) => x.length).map(([n, x]) => `${n} (${x.length}):\n  ${x.join('\n  ')}`).join('\n');
