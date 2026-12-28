// Hàm thuần cho Kinh tế lượng 1: số ngẫu nhiên có hạt giống, OLS bằng ma trận, sai số chuẩn thường / vững / theo cụm, kiểm định F, và dữ liệu mô phỏng cho đồ thị.
import { W } from './data';

/* ---- Số ngẫu nhiên có hạt giống ---- */
export type Rng = () => number;
export function rng(seed: number): Rng {
  let a = (seed * 2654435761) >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const randn = (r: Rng) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
export const times = <T,>(n: number, f: (i: number) => T): T[] => Array.from({ length: n }, (_, i) => f(i));
export const sum = (a: number[]) => a.reduce((s, v) => s + v, 0);
export const mean = (a: number[]) => sum(a) / a.length;
export const sd = (a: number[]) => { const m = mean(a); return Math.sqrt(sum(a.map((v) => (v - m) ** 2)) / (a.length - 1)); };
export const round = (v: number, d = 2) => Math.round(v * 10 ** d) / 10 ** d;

/* ---- Phân phối: chuẩn, t, F ---- */
const lgamma = (x: number): number => {
  if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - lgamma(1 - x);
  const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  const z = x - 1, t = z + 7.5; let s = c[0]; for (let i = 1; i < 9; i++) s += c[i] / (z + i);
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(s);
};
function betaI(x: number, a: number, b: number): number {
  if (x <= 0) return 0; if (x >= 1) return 1;
  if (x > (a + 1) / (a + b + 2)) return 1 - betaI(1 - x, b, a);
  const front = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x)) / a, tiny = 1e-300;
  let c = 1, d = 1 - ((a + b) * x) / (a + 1); d = 1 / (Math.abs(d) < tiny ? tiny : d); let h = d;
  for (let m = 1; m < 1000; m++) {
    let k = (m * (b - m) * x) / ((a + 2 * m - 1) * (a + 2 * m)); d = 1 / (1 + k * d); c = 1 + k / c; h *= d * c;
    k = (-(a + m) * (a + b + m) * x) / ((a + 2 * m) * (a + 2 * m + 1)); d = 1 / (1 + k * d); c = 1 + k / c; const e = d * c; h *= e; if (Math.abs(e - 1) < 1e-15) break;
  }
  return front * h;
}
export const tCdf = (t: number, df: number) => { const q = betaI(df / (df + t * t), df / 2, 0.5) / 2; return t > 0 ? 1 - q : q; };
export const fCdf = (x: number, d1: number, d2: number) => betaI((d1 * x) / (d1 * x + d2), d1 / 2, d2 / 2);
const invert = (cdf: (x: number) => number, p: number, lo: number, hi: number) => { for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (cdf(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
export const tInv = (p: number, df: number) => invert((x) => tCdf(x, df), p, -1000, 1000);
export const fInv = (p: number, d1: number, d2: number) => invert((x) => fCdf(x, d1, d2), p, 0, 1000);
/** P-value hai phía của một thống kê t (mẫu lớn thì cho df lớn). */
export const pTwo = (t: number, df = 1e6) => 2 * (1 - tCdf(Math.abs(t), df));
export const normPdf = (x: number, mu = 0, sg = 1) => Math.exp(-0.5 * ((x - mu) / sg) ** 2) / (sg * Math.sqrt(2 * Math.PI));

/* ---- OLS ---- */
/** Nghịch đảo ma trận vuông bằng khử Gauss–Jordan. */
export function inv(A: number[][]): number[][] {
  const n = A.length, M = A.map((r, i) => [...r, ...times(n, (j) => +(i === j))]);
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    if (Math.abs(M[p][c]) < 1e-12) throw new Error('Đa cộng tuyến hoàn hảo');
    [M[c], M[p]] = [M[p], M[c]]; const d = M[c][c]; M[c] = M[c].map((v) => v / d);
    for (let r = 0; r < n; r++) if (r !== c) { const k = M[r][c]; if (k) M[r] = M[r].map((v, j) => v - k * M[c][j]); }
  }
  return M.map((r) => r.slice(n));
}
const mul = (A: number[][], B: number[][]) => A.map((r) => B[0].map((_, j) => sum(r.map((v, k) => v * B[k][j]))));
const diagSe = (V: number[][]) => V.map((r, i) => Math.sqrt(r[i]));
export interface Fit { b: number[]; se: number[]; robust: number[]; cluster?: number[]; V: number[][]; ssr: number; sst: number; r2: number; adj: number; ser: number; df: number; fitted: number[]; resid: number[] }
/** Hồi quy y theo các cột xs, luôn có hằng số đứng đầu. robust là HC1. ids: mã cụm nếu cần. */
export function ols(y: number[], xs: number[][], ids?: number[]): Fit {
  const n = y.length, X = times(n, (i) => [1, ...xs.map((c) => c[i])]), k = xs.length + 1;
  const A = times(k, (a) => times(k, (b) => { let s = 0; for (const r of X) s += r[a] * r[b]; return s; })), I = inv(A);
  const Xy = times(k, (a) => { let s = 0; for (let i = 0; i < n; i++) s += X[i][a] * y[i]; return s; }), b = I.map((r) => sum(r.map((v, j) => v * Xy[j])));
  const fitted = X.map((r) => sum(r.map((v, j) => v * b[j]))), resid = y.map((v, i) => v - fitted[i]);
  const ssr = sum(resid.map((e) => e * e)), m = mean(y), sst = sum(y.map((v) => (v - m) ** 2)), df = n - k, s2 = ssr / df;
  const V = I.map((r) => r.map((v) => v * s2));
  const meat = times(k, (a) => times(k, (c) => { let s = 0; for (let i = 0; i < n; i++) s += X[i][a] * X[i][c] * resid[i] ** 2; return s; }));
  const robust = diagSe(mul(mul(I, meat), I).map((r) => r.map((v) => (v * n) / df)));
  let cluster: number[] | undefined;
  if (ids) {
    const g = new Map<number, number[]>();
    ids.forEach((id, i) => { const u = g.get(id) ?? times(k, () => 0); X[i].forEach((v, a) => (u[a] += v * resid[i])); g.set(id, u); });
    const U = [...g.values()], G = U.length, mt = times(k, (a) => times(k, (c) => sum(U.map((u) => u[a] * u[c])))), adj = (G / (G - 1)) * ((n - 1) / df);
    cluster = diagSe(mul(mul(I, mt), I).map((r) => r.map((v) => v * adj)));
  }
  return { b, se: diagSe(V), robust, cluster, V, ssr, sst, r2: 1 - ssr / sst, adj: 1 - s2 / (sst / (n - 1)), ser: Math.sqrt(s2), df, fitted, resid };
}
/** Hồi quy một biến, viết gọn cho mô phỏng chạy nhiều lần: độ dốc, điểm cắt, SE thường và SE vững. */
export function line(x: number[], y: number[]) {
  const n = x.length, mx = mean(x), my = mean(y); let sxx = 0, sxy = 0;
  for (let i = 0; i < n; i++) { sxx += (x[i] - mx) ** 2; sxy += (x[i] - mx) * (y[i] - my); }
  const b = sxy / sxx, a = my - b * mx; let ssr = 0, mt = 0, sst = 0;
  for (let i = 0; i < n; i++) { const e = y[i] - a - b * x[i]; ssr += e * e; mt += ((x[i] - mx) * e) ** 2; sst += (y[i] - my) ** 2; }
  return { a, b, ssr, r2: 1 - ssr / sst, se: Math.sqrt(ssr / (n - 2) / sxx), robust: Math.sqrt((mt * n) / (n - 2)) / sxx };
}
/** Thống kê F so mô hình bị ràng buộc (r) với mô hình đầy đủ (u), q ràng buộc. */
export const fStat = (ssrR: number, ssrU: number, q: number, dfU: number) => (ssrR - ssrU) / q / (ssrU / dfU);

/* ---- Số liệu nhỏ dùng trong bài ---- */
/** Năm nhân viên quán của Anna: số năm kinh nghiệm và lương giờ ($). */
export const STAFF = { x: [0, 1, 2, 3, 4], y: [14, 16, 19, 18, 23] };
const inter = W.nu.map((v, i) => v * W.kn[i]), kn2 = W.kn.map((v) => v * v), ln = W.luong.map(Math.log);
/** Các hồi quy trên bộ số liệu lương 400 người, dùng cho bảng và câu hỏi. */
export const REG = {
  c1: ols(W.luong, [W.hoc]), c2: ols(W.luong, [W.hoc, W.kn]), c3: ols(W.luong, [W.hoc, W.kn, W.diem]), c4: ols(W.luong, [W.hoc, W.kn, W.diem, W.nu, W.tp]),
  long: ols(W.luong, [W.hoc, W.diem]), aux: ols(W.diem, [W.hoc]), nu: ols(W.luong, [W.nu]), inter: ols(W.luong, [W.nu, W.kn, inter]),
  quad: ols(W.luong, [W.hoc, W.diem, W.kn, kn2]), ln1: ols(ln, [W.hoc]), ln: ols(ln, [W.hoc, W.diem, W.kn, kn2, W.nu, W.tp]),
};

/* ---- Mô phỏng cho đồ thị ---- */
/** Khoá học: 200 người có năng lực a. pick > 0: người giỏi hay đi học hơn; < 0: ngược lại; bốc thăm: không dính năng lực. */
export function selection(effect: number, pick: number, lottery: boolean) {
  const r = rng(17), people = times(200, () => ({ a: randn(r), e: randn(r), v: randn(r), u: randn(r) }));
  const score = people.map((p) => (lottery ? p.u : pick * p.a + Math.sqrt(1 - pick * pick) * p.v)), cut = [...score].sort((x, y) => y - x)[99];
  const pts = people.map((p, i) => { const y0 = 40 + 8 * p.a + 3 * p.e, d = score[i] >= cut; return { x: 60 + 12 * p.a, y0, d, y: y0 + (d ? effect : 0) }; });
  const T = pts.filter((p) => p.d), C = pts.filter((p) => !p.d), m1 = mean(T.map((p) => p.y)), m0 = mean(C.map((p) => p.y));
  return { pts, m1, m0, naive: m1 - m0, bias: mean(T.map((p) => p.y0)) - m0 };
}
/** Bốc thăm n người vào hai nhóm: chênh lệch của năm đặc điểm, tính bằng độ lệch chuẩn. */
export function balance(n: number, seed: number) {
  const r = rng(seed * 97 + 5), rows = times(n, () => times(5, () => randn(r))), key = times(n, () => r()), cut = [...key].sort((a, b) => a - b)[n / 2];
  return times(5, (j) => mean(rows.filter((_, i) => key[i] >= cut).map((v) => v[j])) - mean(rows.filter((_, i) => key[i] < cut).map((v) => v[j])));
}
/** 500 mẫu cỡ n từ Y = 10 + 2X + u: mọi độ dốc ước lượng được. */
export function slopes(n: number, noise: number, spread: number, reps = 500) {
  const r = rng(21); return times(reps, () => { const x = times(n, () => 5 + spread * randn(r)); return line(x, x.map((v) => 10 + 2 * v + noise * randn(r))).b; });
}
/** Biến W đi cùng X với hệ số delta, và ảnh hưởng tới Y với hệ số b2. Tác dụng thật của X là b1. */
export function omitted(b1: number, b2: number, delta: number, n = 160, seed = 31) {
  const r = rng(seed), x = times(n, () => randn(r)), w = x.map((v) => delta * v + 0.8 * randn(r)), y = x.map((v, i) => b1 * v + b2 * w[i] + 0.6 * randn(r));
  const short = ols(y, [x]).b, long = ols(y, [x, w]).b, aux = ols(w, [x]).b;
  return { x, w, y, short: short[1], a: short[0], long: long[1], w2: long[2], delta: aux[1] };
}
/** Tài năng và gia cảnh độc lập với nhau; trường nhận ai có tổng vượt ngưỡng. */
export function collider(cut: number) {
  const r = rng(41), p = times(300, () => ({ x: randn(r), y: randn(r) })), all = line(p.map((q) => q.x), p.map((q) => q.y)), into = p.filter((q) => q.x + q.y > cut);
  return { p, all, into: into.length, only: line(into.map((q) => q.x), into.map((q) => q.y)) };
}
/** Thu nhập lệch phải; độ tản của chi tiêu tăng theo thu nhập với mức fan (0: đều, 1: loe hẳn). */
export function fanData(fan: number, r: Rng, n = 200) {
  const x = times(n, () => 2 * Math.exp(0.45 * randn(r))), y = x.map((v) => 2 + 0.6 * v + ((1 - fan) * 0.8 + fan * 0.45 * v) * randn(r)); return { x, y };
}
export function fanSim(fan: number, reps = 400) {
  const r = rng(51), f = times(reps, () => { const d = fanData(fan, r); return line(d.x, d.y); });
  return { truth: sd(f.map((v) => v.b)), usual: mean(f.map((v) => v.se)), robust: mean(f.map((v) => v.robust)) };
}
/** SE phải nhân lên bao nhiêu khi can thiệp chia theo cụm: m người mỗi cụm, tương quan trong cụm rho. */
export const moulton = (m: number, rho: number) => Math.sqrt(1 + (m - 1) * rho);
/** Hai biến X tương quan r, tác dụng thật đều 0,4. Phần ngẫu nhiên giữ nguyên khi r đổi. */
export function collin(rho: number, n = 100) {
  const r = rng(63), a = times(n, () => randn(r)), z = times(n, () => randn(r)), e = times(n, () => randn(r)), x2 = a.map((v, i) => rho * v + Math.sqrt(1 - rho * rho) * z[i]);
  const f = ols(a.map((v, i) => 0.4 * v + 0.4 * x2[i] + 1.6 * e[i]), [a, x2]), F = fStat(f.sst, f.ssr, 2, f.df);
  return { ...f, F, sumB: f.b[1] + f.b[2], sumSe: Math.sqrt(f.V[1][1] + f.V[2][2] + 2 * f.V[1][2]) };
}
/** X đo có nhiễu: độ dốc bị kéo về 0. */
export function noisy(noise: number, n = 200) {
  const r = rng(71), p = times(n, () => { const x = 10 + 2 * randn(r); return { x, y: 4 + 2 * x + 2 * randn(r), v: randn(r) }; });
  const x = p.map((q) => q.x + noise * q.v), y = p.map((q) => q.y); return { x, y, ...line(x, y), limit: (2 * 4) / (4 + noise * noise) };
}
