// Hàm thuần dùng chung cho đồ thị và đáp số của môn Toán.
export type Mat = [[number, number], [number, number]];
export type Vec = [number, number];

/** Xưởng bàn gỗ của Ben: giá bán được P = 200 − 10Q, chi phí C = 100 + 40Q + 10Q² ($/tuần). */
export const ben = {
  P: (q: number) => 200 - 10 * q,
  R: (q: number) => 200 * q - 10 * q * q,
  MR: (q: number) => 200 - 20 * q,
  C: (q: number, c = 40) => 100 + c * q + 10 * q * q,
  MC: (q: number, c = 40) => c + 20 * q,
  AC: (q: number) => 100 / q + 40 + 10 * q,
  profit: (q: number, c = 40) => 200 * q - 10 * q * q - (100 + c * q + 10 * q * q),
  best: (c = 40) => (200 - c) / 40,
};
/** Xưởng có chi phí bậc ba, bán giá cố định: hai chỗ dốc bằng 0. */
export const cubic = {
  C: (q: number) => q ** 3 - 9 * q * q + 30 * q,
  profit: (p: number, q: number) => p * q - (q ** 3 - 9 * q * q + 30 * q),
  slope: (p: number, q: number) => p - (3 * q * q - 18 * q + 30),
};
export const compound = (a: number, r: number, n: number) => a * (1 + r) ** n;
export const yearsTo = (times: number, r: number) => Math.log(times) / Math.log(1 + r);
/** 1 + a + … + a^(n−1) */
export const geo = (a: number, n: number) => (a === 1 ? n : (1 - a ** n) / (1 - a));
export const annuity = (pay: number, r: number, n: number) => (pay * (1 - (1 + r) ** -n)) / r;
export const loanPay = (loan: number, r: number, n: number) => (loan * r) / (1 - (1 + r) ** -n);
/** Tổng n hình chữ nhật, chiều cao lấy ở mép trái. */
export const leftSum = (f: (x: number) => number, b: number, n: number) => { let s = 0; for (let i = 0; i < n; i++) s += f((i * b) / n); return (s * b) / n; };
/** Cầu cong P = 100 − Q². */
export const curvedCS = (p: number) => { const q = Math.sqrt(100 - p); return { q, cs: (2 / 3) * q ** 3, triangle: q ** 3 / 2 }; };
/** Sản lượng Q = 10√(LK). */
export const cd = { Q: (l: number, k: number) => 10 * Math.sqrt(l * k), MPL: (l: number, k: number) => 5 * Math.sqrt(k / l), MPK: (l: number, k: number) => 5 * Math.sqrt(l / k) };
/** Hai loại quán: lãi = 14x + 16y − x² − y² − xy. */
export const twoShops = (x: number, y: number) => 14 * x + 16 * y - x * x - y * y - x * y;
export const sse = (pts: Vec[], a: number, b: number) => pts.reduce((s, [x, y]) => s + (y - a - b * x) ** 2, 0);
export const PTS: Vec[] = [[1, 2], [2, 4], [3, 3]];
export const det = ([[a, b], [c, d]]: Mat) => a * d - b * c;
export const mv = ([[a, b], [c, d]]: Mat, [x, y]: Vec): Vec => [a * x + b * y, c * x + d * y];
export const mm = (A: Mat, B: Mat): Mat => { const p = mv(A, [B[0][0], B[1][0]]), q = mv(A, [B[0][1], B[1][1]]); return [[p[0], q[0]], [p[1], q[1]]]; };
export const inv = (A: Mat): Mat => { const D = det(A), [[a, b], [c, d]] = A; return [[d / D, -b / D], [-c / D, a / D]]; };
export const solve = (A: Mat, b: Vec): Vec => mv(inv(A), b);
/** Hàng hoá: 0,4Y + 20i = 350 + G. Tiền: 0,5Y − 50i = M. */
export const ISLM: Mat = [[0.4, 20], [0.5, -50]];
export const islm = (G: number, M: number) => { const [Y, i] = solve(ISLM, [350 + G, M]); return { Y, i }; };
/** y(t+1) = a·y(t) + b */
export const path = (a: number, b: number, y0: number, n: number) => { const out = [y0]; for (let k = 0; k < n; k++) out.push(a * out[k] + b); return out; };
/** Cầu P = 100 − bq, cung P = 20 + dq. Nông dân chọn lượng theo giá năm trước. */
export const cobweb = (b: number, d: number, q0: number, n: number) => { const q = [q0]; for (let k = 0; k < n; k++) q.push((100 - b * q[k] - 20) / d); return { q, star: 80 / (b + d) }; };
export const JOBS: Mat = [[0.9, 0.4], [0.1, 0.6]];
/** Trị riêng thực của ma trận 2×2, lớn trước. */
export const eig = (A: Mat): Vec => { const t = A[0][0] + A[1][1], s = Math.sqrt(t * t - 4 * det(A)); return [(t + s) / 2, (t - s) / 2]; };
/** Làm tròn đáp số về đúng số chữ số lẻ mà đề yêu cầu. */
export const round = (x: number, d = 0) => Math.round(x * 10 ** d) / 10 ** d;
