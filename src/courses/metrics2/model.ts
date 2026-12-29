// Hàm thuần cho Kinh tế lượng 2: số ngẫu nhiên có hạt giống, OLS, biến công cụ, trọng số, khác biệt kép, ngắt quãng, logit, chuỗi thời gian, lasso, năng lực. Phần đầu chép từ Kinh tế lượng 1.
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

/* ---- Chuẩn, chi bình phương ---- */
export function Phi(x: number): number {
  if (x < -8) return 0; if (x > 8) return 1;
  let s = x, t = x; for (let i = 3; i < 400; i += 2) { t *= (x * x) / i; s += t; if (Math.abs(t) < 1e-17) break; }
  return 0.5 + s * normPdf(x);
}
export const logistic = (z: number) => 1 / (1 + Math.exp(-z));

/* ---- Chương 1: sơ đồ nhân quả ---- */
/** W → X, W → Y, X → M → Y, X → Y, và X → C ← Y. Tác động trực tiếp 1, qua M thêm 1, tổng 2. Trả về hệ số của X khi đưa thêm các biến đã chọn. */
export function dag(w: boolean, m: boolean, c: boolean) {
  const r = rng(101), n = 4000, W = times(n, () => randn(r)), X = W.map((v) => 0.8 * v + 0.6 * randn(r)), M = X.map((v) => v + randn(r));
  const Y = X.map((v, i) => v + M[i] + 1.5 * W[i] + randn(r)), C = Y.map((v, i) => v + X[i] + randn(r));
  return ols(Y, [X, ...(w ? [W] : []), ...(m ? [M] : []), ...(c ? [C] : [])]).b[1];
}

/* ---- Chương 2: mẫu lớn dần ---- */
/** 400 độ dốc ước lượng, sự thật là 1; W bị bỏ quên kéo hệ số lên đúng conf. */
export function plim(n: number, conf: number, reps = 400) {
  const r = rng(103); return times(reps, () => { const x = times(n, () => randn(r)); return line(x, x.map((v) => v + conf * v + 2 * randn(r))).b; });
}

/* ---- Chương 3: trọng số nghịch xác suất ---- */
export const AGES = [25, 35, 45, 55, 65];
/** Mỗi nhóm tuổi 100 người. gap: mức người lớn tuổi hay tham gia hơn. Tác dụng thật là 5. */
export function ipw(gap: number) {
  const r = rng(107), cells = AGES.map((a) => { const e = logistic((gap * (a - 45)) / 10), n1 = Math.min(99, Math.max(1, Math.round(100 * e))), n0 = 100 - n1, y0 = 10 + 0.4 * (a - 25); return { a, n1, n0, e: n1 / 100, y1: y0 + 5 + (6 * randn(r)) / Math.sqrt(n1), y0: y0 + (6 * randn(r)) / Math.sqrt(n0) }; });
  const N1 = sum(cells.map((c) => c.n1)), N0 = sum(cells.map((c) => c.n0)), raw = sum(cells.map((c) => c.n1 * c.y1)) / N1 - sum(cells.map((c) => c.n0 * c.y0)) / N0;
  const att = sum(cells.map((c) => c.n1 * (c.y1 - c.y0))) / N1;
  return { cells, raw, ate: mean(cells.map((c) => c.y1 - c.y0)), att, maxW: Math.max(...cells.flatMap((c) => [1 / c.e, 1 / (1 - c.e)])) };
}

/* ---- Chương 4–5: biến công cụ ---- */
/** Một X, một Z, có hằng số: hệ số IV, SE thường, F bước một, hệ số OLS. */
export function iv(z: number[], x: number[], y: number[]) {
  const n = z.length, mz = mean(z), mx = mean(x), my = mean(y); let zz = 0, zx = 0, zy = 0;
  for (let i = 0; i < n; i++) { const d = z[i] - mz; zz += d * d; zx += d * (x[i] - mx); zy += d * (y[i] - my); }
  const b = zy / zx, a = my - b * mx; let s = 0; for (let i = 0; i < n; i++) s += (y[i] - a - b * x[i]) ** 2;
  const fs = line(z, x); return { a, b, se: (Math.sqrt(s / (n - 2)) * Math.sqrt(zz)) / Math.abs(zx), F: (fs.b / fs.se) ** 2, first: fs.b, reduced: zy / zz, ols: line(x, y).b };
}
/** Chợ cá: cầu Q = 100 − 8P + cú sốc cầu, cung Q = 20 + 8P − bão × mức giảm + nhiễu. */
export function market(demandSd: number, storm: number, n = 80) {
  const r = rng(109), d = times(n, (i) => { const z = i % 2, ud = demandSd * randn(r), us = 16 - storm * z + 3 * randn(r); return { z, P: (80 + ud - us) / 16, Q: 60 + (ud + us) / 2 }; });
  const f = iv(d.map((v) => v.z), d.map((v) => v.P), d.map((v) => v.Q)), o = line(d.map((v) => v.P), d.map((v) => v.Q));
  return { d, iv: f, ols: o };
}
/** Bốn kiểu người: tỉ lệ (0–1) và tác dụng của từng kiểu. */
export function late(always: number, comply: number, defy: number, eA: number, eC: number, eD: number, eN = 4) {
  const never = 1 - always - comply - defy, first = comply - defy, itt = comply * eC - defy * eD;
  return { never, first, itt, iv: itt / first, ate: always * eA + comply * eC + defy * eD + never * eN };
}
/** 500 mẫu cỡ n; X = pi·Z + v, Y = 1·X + u, tương quan (u, v) = 0,8. Sự thật là 1. */
export function weak(pi: number, n = 200, reps = 500, rho = 0.8) {
  const r = rng(113), f = times(reps, () => { const z = times(n, () => randn(r)), v = times(n, () => randn(r)), u = v.map((e) => rho * e + Math.sqrt(1 - rho * rho) * randn(r)), x = z.map((e, i) => pi * e + v[i]); return iv(z, x, x.map((e, i) => e + u[i])); });
  const s = [...f.map((v) => v.b)].sort((a, b) => a - b);
  return { b: f.map((v) => v.b), median: (s[reps / 2 - 1] + s[reps / 2]) / 2, ols: mean(f.map((v) => v.ols)), F: mean(f.map((v) => v.F)), wrong: mean(f.map((v) => +(Math.abs((v.b - 1) / v.se) > 1.96))) };
}

/* ---- Chương 6: dữ liệu bảng ---- */
/** Bốn quán, mỗi quán 6 tháng. link: quán chi nhiều quảng cáo vốn bán được nhiều (dương) hay ít (âm) hơn. */
export function panel(slope: number, link: number) {
  const r = rng(127), d = times(24, (i) => { const g = Math.floor(i / 6), x = 2 + 2.2 * g + 0.5 * (i % 6) + 0.25 * randn(r); return { g, x, y: 30 + link * (g - 1.5) * 4 + slope * x + 0.9 * randn(r) }; });
  const mx = times(4, (g) => mean(d.filter((v) => v.g === g).map((v) => v.x))), my = times(4, (g) => mean(d.filter((v) => v.g === g).map((v) => v.y)));
  const wx = d.map((v) => v.x - mx[v.g]), wy = d.map((v) => v.y - my[v.g]);
  return { d, mx, my, wx, wy, pooled: line(d.map((v) => v.x), d.map((v) => v.y)), within: line(wx, wy) };
}

/* ---- Chương 7: khác biệt kép ---- */
const EV = [0.35, -0.7, 0.5, 0, 0.4, -0.55, 0.2, -0.3, 0.6];
/** Nghiên cứu sự kiện: hệ số từ −4 tới +4, mốc là −1. eff: tác dụng ngay; grow: thêm mỗi kỳ; pre: hai nhóm vốn tách dần mỗi kỳ. */
export const eventStudy = (eff: number, grow: number, pre: number, se: number) => times(9, (j) => { const k = j - 4, truth = k >= 0 ? eff + grow * k : 0; return { k, truth, b: k === -1 ? 0 : truth + pre * (k + 1) + EV[j] * se, se: k === -1 ? 0 : se }; });
/** TWFE trên các ô nhóm × kỳ: hồi quy Y theo D, biến giả nhóm và biến giả kỳ. */
export function twfe(Y: number[][], start: number[]) {
  const G = Y.length, T = Y[0].length, cell = times(G * T, (i) => [Math.floor(i / T), i % T]);
  return ols(cell.map(([g, t]) => Y[g][t]), [cell.map(([g, t]) => +(t >= start[g])), ...times(G - 1, (k) => cell.map(([g]) => +(g === k + 1))), ...times(T - 1, (k) => cell.map(([, t]) => +(t === k + 1)))]).b[1];
}
/** Hai (hoặc ba) nhóm bang, sáu kỳ. Nhóm sớm đổi luật ở kỳ 2, nhóm muộn ở kỳ 5. */
export function stagger(first: number, grow: number, never: boolean) {
  const start = [1, 4, ...(never ? [99] : [])], T = 6, eff = (g: number, t: number) => (t >= start[g] ? first + grow * (t - start[g]) : 0);
  const Y = start.map((_, g) => times(T, (t) => 16 - 6 * g + 0.5 * t + eff(g, t))), on = start.flatMap((s, g) => times(T, (t) => (t >= s ? eff(g, t) : NaN))).filter((v) => !Number.isNaN(v));
  return { Y, start, twfe: twfe(Y, start), truth: mean(on) };
}

/* ---- Chương 8: ngắt quãng ---- */
/** Điểm 60–100, ngưỡng 80, bước nhảy thật là 5. curve: độ cong của quan hệ nền. */
export function rdData(curve: number) {
  const r = rng(152); return times(320, () => { const x = 60 + 40 * r(), z = (x - 80) / 20; return { x, y: 40 + 6 * z + curve * z * z * z * 10 + (x >= 80 ? 5 : 0) + 2.6 * randn(r) }; });
}
export function rdFit(d: { x: number; y: number }[], h: number, deg: number) {
  const s = d.filter((v) => Math.abs(v.x - 80) <= h), z = s.map((v) => (v.x - 80) / h), D = s.map((v) => +(v.x >= 80));
  const f = ols(s.map((v) => v.y), [D, ...times(deg, (k) => z.map((v) => v ** (k + 1))), ...times(deg, (k) => z.map((v, i) => D[i] * v ** (k + 1)))]);
  const at = (x: number, right: boolean) => { const u = (x - 80) / h; return f.b[0] + (right ? f.b[1] : 0) + sum(times(deg, (k) => (f.b[2 + k] + (right ? f.b[2 + deg + k] : 0)) * u ** (k + 1))); };
  return { jump: f.b[1], se: f.robust[1], n: s.length, at };
}
/** Quy tắc Maimonides: sĩ số khi một khối e học sinh bị chia thành các lớp tối đa cap bạn. */
export const maimonides = (e: number, cap = 40) => e / (Math.floor((e - 1) / cap) + 1);

/* ---- Chương 9: đối chứng tổng hợp ---- */
export const SYN = (() => {
  const T = 14, A = times(T, (t) => 124 - 1.2 * t + 2 * Math.sin(t * 1.1)), B = times(T, (t) => 96 - 3.1 * t + 1.6 * Math.cos(t)), C = times(T, (t) => 70 + 0.8 * t + 2.2 * Math.sin(t * 0.8 + 1));
  const e = [0.5, -0.6, 0.3, 0.7, -0.4, -0.5, 0.6, -0.3, 0.2, 0.4, -0.5, 0.3, -0.2, 0.1], cut = 8;
  return { T, cut, donors: [A, B, C], y: times(T, (t) => 0.5 * A[t] + 0.3 * B[t] + 0.2 * C[t] + e[t] + (t >= cut ? -2.5 * (t - cut + 1) : 0)) };
})();
export function synth(raw: number[]) {
  const s = sum(raw) || 1, w = raw.map((v) => v / s), y = times(SYN.T, (t) => sum(w.map((v, j) => v * SYN.donors[j][t]))), gap = SYN.y.map((v, t) => v - y[t]);
  const rm = (a: number[]) => Math.sqrt(mean(a.map((v) => v * v)));
  return { w, y, gap, pre: rm(gap.slice(0, SYN.cut)), post: rm(gap.slice(SYN.cut)), effect: mean(gap.slice(SYN.cut)) };
}

/* ---- Chương 10: có hoặc không ---- */
/** 14 học viên: số giờ ôn và đậu (1) hay rớt (0). Giả định. */
export const EXAM = { x: [1, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 8, 9], y: [0, 0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1, 1] };
export const logLik = (a: number, b: number, d = EXAM) => sum(d.x.map((x, i) => { const p = logistic(a + b * x); return Math.log(d.y[i] ? p : 1 - p); }));
/** Logit một biến bằng Newton. */
export function logit(x: number[], y: number[]) {
  let a = 0, b = 0; for (let k = 0; k < 60; k++) { let g0 = 0, g1 = 0, h0 = 0, h1 = 0, h2 = 0; x.forEach((v, i) => { const p = logistic(a + b * v), w = p * (1 - p), e = y[i] - p; g0 += e; g1 += e * v; h0 += w; h1 += w * v; h2 += w * v * v; }); const D = h0 * h2 - h1 * h1; a += (h2 * g0 - h1 * g1) / D; b += (h0 * g1 - h1 * g0) / D; }
  return { a, b, ll: logLik(a, b, { x, y }) };
}

/* ---- Chương 11: chuỗi thời gian ---- */
export const ar = (phi: number, n: number, r: Rng) => { let v = phi < 1 ? randn(r) / Math.sqrt(1 - phi * phi) : 0; return times(n, () => (v = phi * v + randn(r))); };
export const diff = (a: number[]) => a.slice(1).map((v, i) => v - a[i]);
/** Hai chuỗi không liên quan gì nhau; hồi quy chuỗi này theo chuỗi kia. */
export function spurious(phi: number, seed: number, d: boolean, n = 60) {
  const r = rng(seed * 31 + 7), x = ar(phi, n, r), y = ar(phi, n, r), f = d ? line(diff(x), diff(y)) : line(x, y); return { x, y, t: f.b / f.se, r2: f.r2 };
}
export const spuriousRate = (phi: number, d: boolean, reps = 400, n = 60) => mean(times(reps, (i) => +(Math.abs(spurious(phi, i + 1000, d, n).t) > 2.0)));
/** Hệ số nhân của phương sai trung bình mẫu khi có tự tương quan rho (cộng dồn kiểu Newey–West với L trễ). */
export const nw = (rhos: number[]) => 1 + 2 * sum(rhos.map((v, j) => (1 - (j + 1) / (rhos.length + 1)) * v));

/* ---- Chương 12: dự đoán ---- */
const cheb = (x: number, deg: number) => { const T = [1, x]; for (let k = 2; k <= deg; k++) T.push(2 * x * T[k - 1] - T[k - 2]); return T.slice(1, deg + 1); };
const hidden = (x: number) => 5 + 3 * Math.sin(2.8 * x) + 1.5 * x;
/** 14 điểm để học, 300 điểm để thi, cùng sinh từ một quan hệ thật cộng nhiễu. */
export const OVER = (() => { const r = rng(138), mk = (n: number, even: boolean) => times(n, (i) => { const x = even ? -0.97 + (1.94 * i) / (n - 1) : -1 + 2 * r(); return { x, y: hidden(x) + 1.2 * randn(r) }; }); return { train: mk(14, true), test: mk(300, false), hidden }; })();
export function overfit(deg: number) {
  const f = ols(OVER.train.map((p) => p.y), times(deg, (k) => OVER.train.map((p) => cheb(p.x, deg)[k]))), at = (x: number) => f.b[0] + sum(cheb(x, deg).map((v, k) => v * f.b[k + 1]));
  const rm = (a: { x: number; y: number }[]) => Math.sqrt(mean(a.map((p) => (p.y - at(p.x)) ** 2))); return { at, train: rm(OVER.train), test: rm(OVER.test) };
}
export const LASSO = { truth: [4, -2.5, 1.5, 0, 0, 0, 0, 0], ols: [4.3, -2.2, 1.9, 0.7, -0.5, 0.3, -0.8, 0.4] };
export const soft = (b: number, lam: number) => Math.sign(b) * Math.max(0, Math.abs(b) - lam);
export const lassoErr = (lam: number) => sum(LASSO.ols.map((b, i) => (soft(b, lam) - LASSO.truth[i]) ** 2));

/* ---- Chương 13: năng lực ---- */
/** delta: tác dụng thật tính bằng độ lệch chuẩn; n: số người mỗi nhóm. exag: trong các lần "có ý nghĩa", con số bị phóng lên mấy lần. */
export function power(delta: number, n: number) {
  const se = Math.sqrt(2 / n), z = delta / se, hi = 1 - Phi(1.96 - z), lo = Phi(-1.96 - z), pw = hi + lo;
  const eHi = z * hi + normPdf(1.96 - z), eLo = z * lo - normPdf(-1.96 - z); // E[t; t > 1,96] và E[t; t < −1,96]
  return { se, power: pw, mde: 2.8 * se, exag: z > 0 ? (eHi - eLo) / pw / z : Infinity };
}
export const perGroup = (delta: number) => (2 * (1.96 + 0.8416) ** 2) / delta ** 2;
