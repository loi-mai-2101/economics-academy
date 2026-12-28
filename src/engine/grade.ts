import type { Dir, Question } from '../types';

export type Input = string | string[] | (Dir | null)[];

/** Đọc số kiểu Việt lẫn Anh: "1.250,5" · "1250.5" · "12,5" · "-3". Trả NaN nếu không hiểu. */
export function parseNum(raw: string): number {
  let s = raw.trim().replace(/[\s%]/g, '').replace('−', '-');
  if (!/^-?[\d.,]+$/.test(s)) return NaN;
  if (s.includes(',') && s.includes('.')) s = s.lastIndexOf(',') > s.lastIndexOf('.') ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
  else if (s.includes(',')) s = s.replace(',', '.');
  else if (/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  return Number(s);
}

export function grade(q: Question, input: Input): boolean {
  switch (q.kind) {
    case 'mcq': return input === q.right;
    case 'multi': return Array.isArray(input) && input.length === q.right.length && q.right.every((r) => (input as string[]).includes(r));
    case 'num': {
      if (typeof input !== 'string') return false;
      // "66.667" có thể là 66667 (kiểu Việt) hoặc 66,667 (kiểu Anh): khớp cách nào cũng nhận.
      const plain = /^-?\d+\.\d+$/.test(input.trim()) ? Number(input.trim()) : NaN;
      // Ngược lại, "1,250" có thể là 1,25 (kiểu Việt) hoặc 1250 (kiểu Anh).
      const eng = /^-?[1-9]\d{0,2}(,\d{3})+$/.test(input.trim()) ? Number(input.trim().replace(/,/g, '')) : NaN;
      return [parseNum(input), plain, eng].some((v) => Math.abs(v - q.answer) <= q.tol + 1e-9);
    }
    case 'dir': return Array.isArray(input) && q.rows.every(([, d], i) => input[i] === d);
  }
}

/** Xáo có hạt giống: cùng câu, cùng lần thì thứ tự không nhảy. */
export function shuffle<T>(items: T[], seed: string): T[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const rnd = () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
