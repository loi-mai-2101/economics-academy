// Hàm thuần dùng chung cho đồ thị, câu hỏi và check.ts của môn Toán nền tảng.
export const round = (x: number, d = 0) => Math.round(x * 10 ** d + 1e-9) / 10 ** d;

/** Ước chung lớn nhất, dùng để rút gọn phân số. */
export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
export const lcm = (a: number, b: number) => (a * b) / gcd(a, b);
export type Frac = [number, number];
export const reduce = ([a, b]: Frac): Frac => { const g = gcd(a, b); return [a / g, b / g]; };
export const addFrac = ([a, b]: Frac, [c, d]: Frac): Frac => reduce([a * d + c * b, b * d]);

/** Số tiền sau một chuỗi thay đổi phần trăm. */
export const chain = (start: number, ...pct: number[]) => pct.reduce((v, p) => v * (1 + p / 100), start);
/** Đi ngược: biết số sau khi đổi p %, tìm số ban đầu. */
export const undo = (after: number, p: number) => after / (1 + p / 100);
export const pctChange = (from: number, to: number) => ((to - from) / from) * 100;

/** Nghiệm của ax + b = cx + d. */
export const solveLine = (a: number, b: number, c: number, d: number) => (d - b) / (a - c);
export const slope = (x1: number, y1: number, x2: number, y2: number) => (y2 - y1) / (x2 - x1);
/** Nghiệm của hệ a1x + b1y = c1, a2x + b2y = c2. */
export function solve2(a1: number, b1: number, c1: number, a2: number, b2: number, c2: number): [number, number] {
  const D = a1 * b2 - a2 * b1;
  return [(c1 * b2 - c2 * b1) / D, (a1 * c2 - a2 * c1) / D];
}

export const quad = (a: number, b: number, c: number) => (x: number) => a * x * x + b * x + c;
/** Các nghiệm từ nhỏ tới lớn; không có nghiệm thì mảng rỗng. */
export function roots(a: number, b: number, c: number): number[] {
  const D = b * b - 4 * a * c;
  if (D < 0) return [];
  return [...new Set([(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)])].sort((u, v) => u - v);
}
export const vertex = (a: number, b: number, c: number): [number, number] => { const h = -b / (2 * a); return [h, quad(a, b, c)(h)]; };

export const compound = (A0: number, r: number, t: number) => A0 * (1 + r) ** t;
/** Số năm để tiền gấp k lần với lãi r. */
export const yearsTo = (k: number, r: number) => Math.log(k) / Math.log(1 + r);
export const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
/** Tổng f(i) với i chạy từ a tới b. */
export const sigma = (a: number, b: number, f: (i: number) => number) => { let s = 0; for (let i = a; i <= b; i++) s += f(i); return s; };
