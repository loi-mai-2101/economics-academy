// Nhớ chỗ đang học: vị trí cuộn từng trang, câu trả lời dở, đề thi và lượt ôn đang làm.
// Tách khỏi progress.ts: đây là dữ liệu tạm, quá KEEP_DAYS ngày thì tự bỏ.
import { useState, useSyncExternalStore } from 'react';
import type { Dir, Question } from '../types';
import { YEAR } from '../roadmap';
import { parseNum, type Input } from './grade';

const KEY = YEAR > 1 ? `economics_academy_nam${YEAR}_resume_v1` : 'economics_academy_resume_v1'; // mỗi trang một ngăn, như tiến độ
export const KEEP_DAYS = 7;
const KEEP = KEEP_DAYS * 864e5;

/** `sig` đổi khi nội dung câu đổi: bản nháp của câu cũ bị bỏ thay vì hiện sai. `seen`: đã từng nộp trong lượt này. */
export interface Draft { sig: string; round: number; sel: string[]; text: string; dirs: (Dir | null)[]; ok: boolean | null; seen: boolean; at: number }
export interface Exam { seed: string; ids: string[]; wrong?: string[]; at: number } // có `wrong` = đã nộp
export interface Resume {
  drafts: Record<string, Draft>;
  scroll: Record<string, [y: number, at: number]>;
  kept: Record<string, [v: number | string, at: number]>; // thanh trượt, nút chọn, ô tìm kiếm
  exams: Record<string, Exam>; // theo mã môn
  review?: { batch: string; ids: string[]; day: string; at: number };
  last?: string; // trang bài tập rời đi khi chưa xong
}

/** Ô lưu của một câu: cùng một câu nhưng ở chương, ở lượt ôn và ở đề thi thì độc lập nhau. */
export const slotOf = {
  study: (id: string) => `s:${id}`,
  review: (batch: string, id: string) => `r:${batch}:${id}`,
  exam: (seed: string, id: string) => `x:${seed}:${id}`,
};

/** Đường dẫn của bản đầu (một môn) → đường dẫn nhiều môn. */
export const canon = (route: string) => (route === 'exam' ? 'c/micro1/exam' : /^m\//.test(route) ? `c/micro1/${route.slice(2)}` : route);

const sigs = new WeakMap<Question, string>();
export function sigOf(q: Question): string {
  const hit = sigs.get(q); if (hit) return hit;
  let h = 2166136261;
  for (const ch of JSON.stringify(q)) h = Math.imul(h ^ ch.codePointAt(0)!, 16777619);
  const sig = (h >>> 0).toString(36); sigs.set(q, sig); return sig;
}
export const blank = (q: Question, round = 0): Draft => ({ sig: sigOf(q), round, sel: [], text: '', dirs: q.kind === 'dir' ? q.rows.map(() => null) : [], ok: null, seen: false, at: 0 });
/** Bản nháp còn khớp với câu hỏi hiện tại, hoặc bản trắng. */
export const draftOf = (r: Resume, slot: string, q: Question): Draft => { const d = r.drafts[slot]; return d && d.sig === sigOf(q) ? d : blank(q); };
/** Câu trả lời đủ để chấm, hoặc null nếu còn trống. */
export function inputOf(q: Question, d: Draft): Input | null {
  switch (q.kind) {
    case 'mcq': return d.sel[0] ?? null;
    case 'multi': return d.sel.length ? d.sel : null;
    case 'num': return Number.isNaN(parseNum(d.text)) ? null : d.text;
    case 'dir': return d.dirs.every(Boolean) ? d.dirs : null;
  }
}

const empty = (): Resume => ({ drafts: {}, scroll: {}, kept: {}, exams: {} });
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const strs = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === 'string');

/** Đọc phòng thủ: bỏ phần hỏng, phần quá hạn, và nháp của đề thi hay lượt ôn đã thay. */
export function coerceResume(raw: unknown, now: number): Resume {
  const out = empty(), fresh = (at: unknown): at is number => typeof at === 'number' && now - at < KEEP;
  if (!isObj(raw)) return out;
  const r = raw.review;
  // Bản đầu chỉ có một môn, lưu ở `exam`.
  for (const [id, x] of Object.entries({ ...(isObj(raw.exam) && { micro1: raw.exam }), ...(isObj(raw.exams) && raw.exams) })) if (isObj(x) && typeof x.seed === 'string' && strs(x.ids) && fresh(x.at)) out.exams[id] = { seed: x.seed, ids: x.ids, at: x.at, ...(strs(x.wrong) && { wrong: x.wrong }) };
  if (isObj(r) && typeof r.batch === 'string' && strs(r.ids) && typeof r.day === 'string' && fresh(r.at)) out.review = { batch: r.batch, ids: r.ids, day: r.day, at: r.at };
  if (isObj(raw.scroll)) for (const [k, v] of Object.entries(raw.scroll)) if (Array.isArray(v) && typeof v[0] === 'number' && fresh(v[1])) out.scroll[canon(k)] = [v[0], v[1]];
  if (isObj(raw.kept)) for (const [k, v] of Object.entries(raw.kept)) if (Array.isArray(v) && (typeof v[0] === 'number' || typeof v[0] === 'string') && fresh(v[1])) out.kept[k] = [v[0], v[1]];
  if (isObj(raw.drafts)) for (const [k, d] of Object.entries(raw.drafts))
    if (isObj(d) && fresh(d.at) && typeof d.sig === 'string' && typeof d.round === 'number' && strs(d.sel) && typeof d.text === 'string' && Array.isArray(d.dirs) && (d.ok === null || typeof d.ok === 'boolean'))
      out.drafts[k] = { sig: d.sig, round: d.round, sel: d.sel, text: d.text, dirs: d.dirs as (Dir | null)[], ok: d.ok, seen: d.seen === true, at: d.at };
  if (typeof raw.last === 'string') out.last = canon(raw.last);
  return dropStale(out);
}
/** Chỉ giữ nháp của đề thi và lượt ôn hiện tại. */
export function dropStale(r: Resume): Resume {
  const keep = ([k]: [string, Draft]) => k.startsWith('s:') || Object.values(r.exams).some((x) => k.startsWith(slotOf.exam(x.seed, ''))) || (!!r.review && k.startsWith(slotOf.review(r.review.batch, '')));
  return { ...r, drafts: Object.fromEntries(Object.entries(r.drafts).filter(keep)) };
}

let state: Resume | null = null, timer = 0;
const subs = new Set<() => void>();
export function getResume(): Resume {
  if (!state) { try { state = coerceResume(JSON.parse(localStorage.getItem(KEY) ?? 'null'), Date.now()); } catch { state = empty(); } }
  return state;
}
export function flush() {
  clearTimeout(timer); timer = 0;
  try { localStorage.setItem(KEY, JSON.stringify(getResume())); } catch { /* bộ nhớ đầy hoặc bị chặn: vẫn nhớ tới khi đóng trang */ }
}
export function patchResume(p: Partial<Resume>) { state = { ...getResume(), ...p }; if (p.exams || p.review) state = dropStale(state); flush(); subs.forEach((s) => s()); }
export const useResume = () => useSyncExternalStore((s) => { subs.add(s); return () => subs.delete(s); }, getResume);
export const saveDrafts = (ds: Record<string, Draft>) => { const at = Date.now(); patchResume({ drafts: { ...getResume().drafts, ...Object.fromEntries(Object.entries(ds).map(([k, d]) => [k, { ...d, at }])) } }); };

const later = () => { if (!timer) timer = window.setTimeout(flush, 300); };
// Cuộn trang và kéo thanh trượt bắn liên tục: ghi vào bộ nhớ ngay, ghi xuống đĩa sau, và không vẽ lại app.
export const scrollOf = (route: string) => getResume().scroll[route]?.[0] ?? 0;
export function saveScroll(route: string, y: number) { getResume().scroll[route] = [Math.round(y), Date.now()]; later(); }
export function forgetScroll(route: string) { delete getResume().scroll[route]; flush(); }

export const keptOf = (key: string) => getResume().kept[key]?.[0];
export function keep(key: string, v: number | string) { getResume().kept[key] = [v, Date.now()]; later(); }
/** Như useState nhưng rời trang rồi quay lại vẫn còn. Chỉ dùng cho số và chữ. */
export function useKept<T extends number | string>(key: string, init: T): [T, (v: T) => void] {
  const [v, setV] = useState<T>(() => { const k = keptOf(key); return typeof k === typeof init ? (k as T) : init; });
  return [v, (x) => { keep(key, x); setV(x); }];
}
