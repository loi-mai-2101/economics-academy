// Tiến độ lưu trong localStorage. Ôn tập ngắt quãng: đúng thì giãn 1 → 3 → 7 → 21 ngày, sai thì ôn lại ngay.
import { useSyncExternalStore } from 'react';
import { YEAR } from '../roadmap';

// Trang tách riêng từng năm dùng ngăn nhớ riêng: hai trang mở cùng lúc không ghi đè tiến độ của nhau.
// Trang chính (năm 1) và bản đủ dùng chung ngăn của bản đầu, để tiến độ đã có không mất.
const KEY = YEAR > 1 ? `economics_academy_nam${YEAR}_v1` : 'economics_academy_v1';
const GAPS = [1, 3, 7, 21];

export interface Answer { ok: boolean; tries: number; box: number; due: string }
export interface Progress {
  answers: Record<string, Answer>;
  lessons: Record<string, true>; // "3-1" = Vi mô 1 chương 3 bài 1; môn khác có tiền tố "macro1/3-1"
  days: string[];
  exams: Record<string, { score: number; total: number; date: string }>; // theo mã môn
  last?: string; // địa chỉ bài đang học dở
}

export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export function addDays(key: string, n: number) {
  const [y, m, d] = key.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n));
}

export function nextAnswer(old: Answer | undefined, ok: boolean, today: string): Answer {
  // Trả lời lại trước hạn không đẩy lịch ôn đi xa hơn.
  const early = old?.ok && today < old.due;
  const box = !ok ? 0 : early ? old.box : Math.min((old?.ok ? old.box : 0) + 1, GAPS.length);
  return { ok, tries: (old?.tries ?? 0) + 1, box, due: !ok ? today : early ? old.due : addDays(today, GAPS[box - 1]) };
}

export function streak(days: string[], today: string) {
  const set = new Set(days);
  let cur = set.has(today) ? today : addDays(today, -1), n = 0;
  while (set.has(cur)) { n++; cur = addDays(cur, -1); }
  return n;
}

const empty = (): Progress => ({ answers: {}, lessons: {}, days: [], exams: {} });
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Đọc phòng thủ: dữ liệu hỏng thì vá, không làm sập app. */
export function coerce(raw: unknown): Progress {
  const out = empty();
  if (!isObj(raw)) return out;
  if (isObj(raw.answers)) for (const [k, v] of Object.entries(raw.answers))
    if (isObj(v) && typeof v.ok === 'boolean' && typeof v.due === 'string')
      out.answers[k] = { ok: v.ok, due: v.due, tries: Number(v.tries) || 1, box: Number(v.box) || 0 };
  if (isObj(raw.lessons)) for (const k of Object.keys(raw.lessons)) out.lessons[k] = true;
  if (Array.isArray(raw.days)) out.days = raw.days.filter((d): d is string => typeof d === 'string');
  // Bản đầu chỉ có một môn, lưu ở `exam`.
  for (const [k, v] of Object.entries({ ...(isObj(raw.exam) ? { micro1: raw.exam } : {}), ...(isObj(raw.exams) ? raw.exams : {}) }))
    if (isObj(v) && typeof v.score === 'number' && typeof v.total === 'number') out.exams[k] = { score: v.score, total: v.total, date: String(v.date ?? '') };
  if (typeof raw.last === 'string') out.last = raw.last;
  return out;
}

let state: Progress | null = null;
const subs = new Set<() => void>();
function get(): Progress {
  if (!state) {
    try { state = coerce(JSON.parse(localStorage.getItem(KEY) ?? 'null')); } catch { state = empty(); }
  }
  return state;
}
function set(next: Progress) {
  const t = dayKey();
  state = next.days.includes(t) ? next : { ...next, days: [...next.days, t] };
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* bộ nhớ đầy hoặc bị chặn: vẫn học tiếp được */ }
  subs.forEach((s) => s());
}
export const useProgress = () => useSyncExternalStore((s) => { subs.add(s); return () => subs.delete(s); }, get);
export const recordAnswer = (id: string, ok: boolean) =>
  set({ ...get(), answers: { ...get().answers, [id]: nextAnswer(get().answers[id], ok, dayKey()) } });
export const finishLesson = (id: string) => set({ ...get(), lessons: { ...get().lessons, [id]: true } });
export const recordExam = (course: string, score: number, total: number) => set({ ...get(), exams: { ...get().exams, [course]: { score, total, date: dayKey() } } });
/** Ghi nhớ chỗ đang học; mở xem không tính là một ngày học. */
export function visit(path: string) {
  if (get().last === path) return;
  state = { ...get(), last: path };
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* bỏ qua */ }
  subs.forEach((s) => s());
}
