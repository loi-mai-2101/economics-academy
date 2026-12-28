// Hàm thuần cho môn Thống kê: mô tả dữ liệu, xác suất, phân phối, ước lượng, kiểm định, mô phỏng có hạt giống.

/* ---- Số ngẫu nhiên có hạt giống (mulberry32) ---- */
export type Rng = () => number;
export function rng(seed: number): Rng {
  let a = (seed * 2654435761) >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/** Một số ngẫu nhiên theo phân phối chuẩn tắc (Box–Muller). */
export const randn = (r: Rng) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
export const times = <T,>(n: number, f: (i: number) => T): T[] => Array.from({ length: n }, (_, i) => f(i));

/* ---- Mô tả dữ liệu ---- */
export const sum = (a: number[]) => a.reduce((s, v) => s + v, 0);
export const mean = (a: number[]) => sum(a) / a.length;
export const median = (a: number[]) => { const b = [...a].sort((x, y) => x - y), k = b.length >> 1; return b.length % 2 ? b[k] : (b[k - 1] + b[k]) / 2; };
/** Phương sai mẫu, chia cho n − 1. */
export const variance = (a: number[]) => { const m = mean(a); return sum(a.map((v) => (v - m) ** 2)) / (a.length - 1); };
export const sd = (a: number[]) => Math.sqrt(variance(a));
export const cov = (x: number[], y: number[]) => { const a = mean(x), b = mean(y); return sum(x.map((v, i) => (v - a) * (y[i] - b))) / (x.length - 1); };
export const corr = (x: number[], y: number[]) => cov(x, y) / (sd(x) * sd(y));
/** Đường thẳng khớp nhất: độ dốc và điểm cắt. */
export const fit = (x: number[], y: number[]) => { const b = cov(x, y) / variance(x); return { b, a: mean(y) - b * mean(x) }; };
export const histogram = (a: number[], from: number, to: number, width: number) => {
  const out = times(Math.ceil((to - from) / width - 1e-9), (i) => ({ x: from + i * width, n: 0 }));
  for (const v of a) { const i = Math.floor((v - from) / width + 1e-9); if (out[i]) out[i].n++; }
  return out;
};

/* ---- Đếm và phân phối rời rạc ---- */
export const comb = (n: number, k: number) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= Math.min(k, n - k); i++) r = (r * (n - Math.min(k, n - k) + i)) / i; return r; };
export const lgamma = (x: number): number => {
  if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - lgamma(1 - x);
  const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  const z = x - 1, t = z + 7.5; let s = c[0]; for (let i = 1; i < 9; i++) s += c[i] / (z + i);
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(s);
};
export const binomPmf = (n: number, p: number, k: number) => (k < 0 || k > n ? 0 : p <= 0 ? +(k === 0) : p >= 1 ? +(k === n) : Math.exp(lgamma(n + 1) - lgamma(k + 1) - lgamma(n - k + 1) + k * Math.log(p) + (n - k) * Math.log(1 - p)));
export const binomCdf = (n: number, p: number, k: number) => Math.min(1, sum(times(Math.max(0, Math.floor(k) + 1), (i) => binomPmf(n, p, i))));
export const poisPmf = (l: number, k: number) => Math.exp(k * Math.log(l) - l - lgamma(k + 1));
export const poisCdf = (l: number, k: number) => sum(times(k + 1, (i) => poisPmf(l, i)));
/** Xác suất có ít nhất hai người trùng ngày sinh trong nhóm n người. */
export const birthday = (n: number) => { let q = 1; for (let i = 0; i < n; i++) q *= (365 - i) / 365; return 1 - q; };

/* ---- Phân phối liên tục ---- */
/** Hàm gamma không đầy đủ chuẩn hoá P(a, x). */
export function gammaP(a: number, x: number): number {
  if (x <= 0) return 0;
  const front = Math.exp(-x + a * Math.log(x) - lgamma(a));
  if (x < a + 1) { let t = 1 / a, s = t; for (let n = 1; n < 1000 && Math.abs(t) > 1e-16 * Math.abs(s); n++) { t *= x / (a + n); s += t; } return s * front; }
  let b = x + 1 - a, c = 1e300, d = 1 / b, h = d;
  for (let i = 1; i < 1000; i++) { const an = -i * (i - a); b += 2; d = 1 / (an * d + b); c = b + an / c; const e = d * c; h *= e; if (Math.abs(e - 1) < 1e-15) break; }
  return 1 - front * h;
}
/** Hàm beta không đầy đủ chuẩn hoá I_x(a, b). */
export function betaI(x: number, a: number, b: number): number {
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
export const normPdf = (x: number, mu = 0, sg = 1) => Math.exp(-0.5 * ((x - mu) / sg) ** 2) / (sg * Math.sqrt(2 * Math.PI));
export const normCdf = (x: number, mu = 0, sg = 1) => { const z = (x - mu) / sg, g = gammaP(0.5, (z * z) / 2) / 2; return z < 0 ? 0.5 - g : 0.5 + g; };
export const tPdf = (t: number, df: number) => Math.exp(lgamma((df + 1) / 2) - lgamma(df / 2)) / Math.sqrt(df * Math.PI) * (1 + (t * t) / df) ** (-(df + 1) / 2);
export const tCdf = (t: number, df: number) => { const q = betaI(df / (df + t * t), df / 2, 0.5) / 2; return t > 0 ? 1 - q : q; };
export const chi2Cdf = (x: number, df: number) => gammaP(df / 2, x / 2);
export const fCdf = (x: number, d1: number, d2: number) => betaI((d1 * x) / (d1 * x + d2), d1 / 2, d2 / 2);
/** Đi ngược một hàm phân phối tích luỹ bằng chia đôi. */
export const invert = (cdf: (x: number) => number, p: number, lo: number, hi: number) => { for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (cdf(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
export const normInv = (p: number) => invert((x) => normCdf(x), p, -10, 10);
export const tInv = (p: number, df: number) => invert((x) => tCdf(x, df), p, -1000, 1000);
export const chi2Inv = (p: number, df: number) => invert((x) => chi2Cdf(x, df), p, 0, 1000);

/* ---- Bayes, danh mục, năng lực kiểm định ---- */
/** Trong N người: có bệnh và dương tính, có bệnh sót, không bệnh mà dương tính, không bệnh âm tính. */
export const screen = (N: number, base: number, sens: number, fp: number) => { const sick = N * base, tp = sick * sens, fpN = (N - sick) * fp; return { sick, tp, fn: sick - tp, fp: fpN, tn: N - sick - fpN, post: tp / (tp + fpN) }; };
/** Lợi suất và độ lệch chuẩn khi bỏ phần w vào tài sản A, 1 − w vào tài sản B. */
export const folio = (w: number, a: { m: number; s: number }, b: { m: number; s: number }, rho: number) => ({ m: w * a.m + (1 - w) * b.m, s: Math.sqrt(Math.max(0, (w * a.s) ** 2 + ((1 - w) * b.s) ** 2 + 2 * w * (1 - w) * rho * a.s * b.s)) });
/** Kiểm định một phía, σ đã biết: ngưỡng của trung bình mẫu và xác suất phát hiện hiệu ứng d. */
export const power = (n: number, d: number, sg: number, alpha: number) => { const se = sg / Math.sqrt(n), cut = normInv(1 - alpha) * se; return { se, cut, beta: normCdf(cut, d, se), power: 1 - normCdf(cut, d, se) }; };
/** P-value hai phía của số lần ngửa k trong n lần, nếu đồng xu công bằng. */
export const coinP = (n: number, k: number) => { const d = Math.abs(k - n / 2); return Math.min(1, sum(times(n + 1, (i) => (Math.abs(i - n / 2) >= d - 1e-9 ? binomPmf(n, 0.5, i) : 0)))); };
/** Chi bình phương của một bảng đếm. */
export const chi2Stat = (t: number[][]) => { const R = t.map(sum), C = t[0].map((_, j) => sum(t.map((r) => r[j]))), N = sum(R); return sum(t.flatMap((r, i) => r.map((o, j) => { const e = (R[i] * C[j]) / N; return (o - e) ** 2 / e; }))); };
/** Tỉ số F của phân tích phương sai một nhân tố. */
export const anova = (g: number[][]) => { const all = g.flat(), m = mean(all), k = g.length, between = sum(g.map((x) => x.length * (mean(x) - m) ** 2)) / (k - 1), within = sum(g.map((x) => sum(x.map((v) => (v - mean(x)) ** 2)))) / (all.length - k); return { between, within, F: between / within, d1: k - 1, d2: all.length - k }; };
export const round = (v: number, d = 2) => Math.round(v * 10 ** d) / 10 ** d;
