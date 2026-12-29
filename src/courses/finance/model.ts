// Hàm thuần của môn Nguyên lý tài chính: dùng chung cho đồ thị và đáp số. Lãi suất viết dạng số thập phân (0.05 = 5%).
export const times = <T,>(n: number, f: (i: number) => T): T[] => Array.from({ length: n }, (_, i) => f(i));
export const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
export const round = (v: number, d = 2) => Math.round(v * 10 ** d) / 10 ** d;

// ── Giá trị theo thời gian ──
/** Giá trị hôm nay của dòng tiền; phần tử đầu tiên nhận ngay hôm nay (t = 0). */
export const npv = (flows: number[], r: number) => flows.reduce((a, c, t) => a + c / (1 + r) ** t, 0);
/** $1 mỗi kỳ trong n kỳ, lần đầu sau một kỳ. */
export const annuity = (r: number, n: number) => (r === 0 ? n : (1 - (1 + r) ** -n) / r);
/** Dòng tiền đầu c nhận sau một kỳ, tăng g mỗi kỳ, n kỳ. */
export const growing = (c: number, r: number, g: number, n: number) => (Math.abs(r - g) < 1e-12 ? (n * c) / (1 + r) : (c / (r - g)) * (1 - ((1 + g) / (1 + r)) ** n));
export const ear = (apr: number, m: number) => (1 + apr / m) ** m - 1;
/** Khoản vay trả đều n kỳ: tiền trả mỗi kỳ và số nợ còn lại sau k kỳ. */
export const payment = (loan: number, r: number, n: number) => loan / annuity(r, n);
export const balance = (loan: number, r: number, n: number, k: number) => payment(loan, r, n) * annuity(r, n - k);
/** Suất sinh lợi nội bộ trong khoảng [lo, hi], chia đôi. NPV phải đổi dấu trong khoảng. */
export function irr(flows: number[], lo = -0.9, hi = 5) {
  let a = lo, b = hi; const s = Math.sign(npv(flows, a));
  for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(npv(flows, m)) === s) a = m; else b = m; }
  return (a + b) / 2;
}

// ── Trái phiếu ──
export const bond = (face: number, coupon: number, y: number, n: number) => face * coupon * annuity(y, n) + face / (1 + y) ** n;
/** Kỳ hạn bình quân Macaulay (năm). */
export const duration = (face: number, coupon: number, y: number, n: number) => sum(times(n, (i) => ((i + 1) * (face * coupon + (i === n - 1 ? face : 0))) / (1 + y) ** (i + 1))) / bond(face, coupon, y, n);
export const forwardRate = (s1: number, s2: number) => (1 + s2) ** 2 / (1 + s1) - 1;

// ── Cổ phiếu ──
export const gordon = (d1: number, r: number, g: number) => d1 / (r - g);

// ── Danh mục (đơn vị %) ──
export interface Asset { m: number; s: number }
export const A: Asset = { m: 10, s: 20 }, B: Asset = { m: 6, s: 12 }, RF = 3;
export const mix = (w: number, rho: number, a = A, b = B): Asset => ({ m: w * a.m + (1 - w) * b.m, s: Math.sqrt(Math.max(0, w * w * a.s ** 2 + (1 - w) ** 2 * b.s ** 2 + 2 * w * (1 - w) * rho * a.s * b.s)) });
export const sharpe = (x: Asset, rf = RF) => (x.s > 1e-9 ? (x.m - rf) / x.s : 0);
export const minVar = (rho: number, a = A, b = B) => { const c = rho * a.s * b.s; return (b.s ** 2 - c) / (a.s ** 2 + b.s ** 2 - 2 * c); };
export const tangent = (rho: number, rf = RF, a = A, b = B) => { const c = rho * a.s * b.s, x = a.m - rf, y = b.m - rf, p = x * b.s ** 2 - y * c, q = y * a.s ** 2 - x * c; return p / (p + q); };
/** Độ lệch chuẩn của danh mục chia đều n cổ phiếu giống nhau. */
export const equal = (n: number, s: number, rho: number) => s * Math.sqrt(1 / n + (1 - 1 / n) * rho);
export const capm = (beta: number, rf: number, rm: number) => rf + beta * (rm - rf);

// ── Phái sinh ──
export function ncdf(x: number) { // Abramowitz–Stegun 26.2.17
  const t = 1 / (1 + 0.2316419 * Math.abs(x)), d = Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
  const p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return x >= 0 ? 1 - p : p;
}
/** Black–Scholes, lãi ghép liên tục. */
export function bs(S: number, K: number, r: number, v: number, T: number) {
  if (S <= 0) return { call: 0, put: K * Math.exp(-r * T), delta: 0 };
  if (T <= 0 || v <= 0) { const f = S - K * Math.exp(-r * T); return { call: Math.max(0, f), put: Math.max(0, -f), delta: f > 0 ? 1 : 0 }; }
  const d1 = (Math.log(S / K) + (r + v * v / 2) * T) / (v * Math.sqrt(T)), d2 = d1 - v * Math.sqrt(T), call = S * ncdf(d1) - K * Math.exp(-r * T) * ncdf(d2);
  return { call, put: call - S + K * Math.exp(-r * T), delta: ncdf(d1) };
}
/** Cây một bước: số cổ phiếu cần mua, số tiền vay, giá quyền, xác suất định giá q. */
export function tree1(S: number, up: number, dn: number, K: number, r: number, kind: 'call' | 'put' = 'call') {
  const pay = (x: number) => Math.max(0, kind === 'call' ? x - K : K - x), fu = pay(up), fd = pay(dn), delta = (fu - fd) / (up - dn), loan = (delta * dn - fd) / (1 + r);
  return { fu, fd, delta, loan, price: delta * S - loan, q: ((1 + r) * S - dn) / (up - dn) };
}
/** Cây n bước kiểu Cox–Ross–Rubinstein, quyền mua kiểu Âu. */
export function crr(S: number, K: number, r: number, v: number, T: number, n: number) {
  const dt = T / n, u = Math.exp(v * Math.sqrt(dt)), d = 1 / u, g = Math.exp(r * dt), q = (g - d) / (u - d);
  let f = times(n + 1, (j) => Math.max(0, S * u ** j * d ** (n - j) - K));
  for (let k = n; k > 0; k--) f = times(k, (j) => (q * f[j + 1] + (1 - q) * f[j]) / g);
  return f[0];
}

// ── Cơ cấu vốn ──
/** Lợi suất vốn chủ theo Modigliani–Miller 2 (không thuế, nợ an toàn). x = D/V. */
export const mm2 = (ra: number, rd: number, x: number) => ra + (x / (1 - x)) * (ra - rd);
/** Mô hình đánh đổi: giá trị doanh nghiệp khi vay d, chi phí khốn đốn 0,6·(d/1000)³·1000. */
export const tradeoff = (d: number, tax: number, k: number) => { const shield = tax * d, cost = k * 1000 * (d / 1000) ** 3; return { shield, cost, v: 1000 + shield - cost }; };
/** Ngân hàng giữ đòn bẩy: tài sản mất loss (%), phải bán bao nhiêu để tài sản/vốn về lại mức cũ. */
export function delever(lev: number, loss: number) { const e0 = 100 / lev, a = 100 - loss, e = e0 - loss; return { e0, a, e, sell: e > 0 ? Math.max(0, a - lev * e) : a, drop: Math.min(100, (loss / e0) * 100) }; }

// ── Số giả ngẫu nhiên có hạt giống ──
export function rng(seed: number) { let s = (seed * 2654435761) >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/** Đường giá tung đồng xu: 60 ngày, mỗi ngày +2% hoặc −2%. */
export function coinPath(seed: number) {
  const r = rng(seed), moves = times(60, () => (r() < 0.5 ? -1 : 1)); let p = 100, follow = 100, run = 0, best = 0;
  const path = [100];
  moves.forEach((m, i) => { p *= 1 + 0.02 * m; path.push(p); if (i && moves[i - 1] === 1) follow *= 1 + 0.02 * m; run = i && moves[i - 1] === m ? run + 1 : 1; best = Math.max(best, run); });
  return { path, streak: best, hold: p - 100, follow: follow - 100 };
}

/** Lợi suất cả năm của S&P 500 (gồm cổ tức), 1928–2025, %. Nguồn: Aswath Damodaran, NYU Stern, cập nhật 5/1/2026. */
export const SP = '43.81 -8.30 -25.12 -43.84 -8.64 49.98 -1.19 46.74 31.94 -35.34 29.28 -1.10 -10.67 -12.77 19.17 25.06 19.03 35.82 -8.43 5.20 5.70 18.30 30.81 23.68 18.15 -1.21 52.56 32.60 7.44 -10.46 43.72 12.06 0.34 26.64 -8.81 22.61 16.42 12.40 -9.97 23.80 10.81 -8.24 3.56 14.22 18.76 -14.31 -25.90 37.00 23.83 -6.98 6.51 18.52 31.74 -4.70 20.42 22.34 6.15 31.24 18.49 5.81 16.54 31.48 -3.06 30.23 7.49 9.97 1.33 37.20 22.68 33.10 28.34 20.89 -9.03 -11.85 -21.97 28.36 10.74 4.83 15.61 5.48 -36.55 25.94 14.82 2.10 15.89 32.15 13.52 1.38 11.77 21.61 -4.23 31.21 18.02 28.47 -18.04 26.06 24.88 17.78'.split(' ').map(Number);
export const SP_BINS = times(11, (i) => SP.filter((v) => v >= -50 + 10 * i && v < -40 + 10 * i).length);
