// Hàm thuần của Vi mô 2: dùng chung cho đồ thị, đáp số và check.ts.

export const round = (x: number, d = 2) => Math.round(x * 10 ** d) / 10 ** d;

// ---- Người tiêu dùng ----
/** U = x^a · y^(1−a). */
export const cobb = {
  u: (x: number, y: number, a = 0.5) => x ** a * y ** (1 - a),
  mrs: (x: number, y: number, a = 0.5) => (a * y) / ((1 - a) * x),
  x: (px: number, M: number, a = 0.5) => (a * M) / px,
  y: (py: number, M: number, a = 0.5) => ((1 - a) * M) / py,
  v: (px: number, py: number, M: number, a = 0.5) => M * (a / px) ** a * ((1 - a) / py) ** (1 - a),
  e: (px: number, py: number, u: number, a = 0.5) => u * (px / a) ** a * (py / (1 - a)) ** (1 - a),
  xh: (px: number, py: number, u: number, a = 0.5) => u * ((a * py) / ((1 - a) * px)) ** (1 - a),
};
/** Tựa tuyến tính U = k·ln x + y, giá y bằng 1. */
export function quasi(k: number, px: number, M: number) {
  const x = Math.min(k / px, M / px), y = M - px * x;
  return { x, y, corner: k > M + 1e-9, mrs: k / x };
}
/** Tách tác động của giá x đổi từ p0 sang p1. method: giữ mức vui cũ (Hicks) hay giữ giỏ cũ (Slutsky). */
export function slutsky(p0: number, p1: number, py: number, M: number, a: number, method: 'hicks' | 'slutsky') {
  const x0 = cobb.x(p0, M, a), y0 = cobb.y(py, M, a), x1 = cobb.x(p1, M, a), y1 = cobb.y(py, M, a), u0 = cobb.u(x0, y0, a);
  const m = method === 'hicks' ? cobb.e(p1, py, u0, a) : p1 * x0 + py * y0;
  const xc = cobb.x(p1, m, a), yc = cobb.y(py, m, a);
  return { x0, y0, x1, y1, xc, yc, m, sub: xc - x0, inc: x1 - xc, u0, u1: cobb.u(x1, y1, a) };
}
export function welfare(p0: number, p1: number, py: number, M: number, a = 0.5) {
  const u0 = cobb.v(p0, py, M, a), u1 = cobb.v(p1, py, M, a);
  return { u0, u1, cv: M - cobb.e(p1, py, u0, a), ev: cobb.e(p0, py, u1, a) - M, cs: a * M * Math.log(p0 / p1) };
}
/** Cung lao động, quỹ giờ T, thu nhập khác V. s là độ dễ đổi giữa tiền và giờ nghỉ; tại lương 20 mọi s cho cùng tỉ lệ. */
export function labour(w: number, V: number, s: number, T = 16) {
  const ratio = 20 * (w / 20) ** s, rest = Math.min(T, (w * T + V) / (w + ratio)), work = T - rest;
  return { rest, work, c: w * work + V };
}
/** Hai thời kỳ, U = ln c1 + b·ln c2. */
export function twoPeriod(m1: number, m2: number, r: number, b: number) {
  const W = m1 + m2 / (1 + r), c1 = W / (1 + b);
  return { W, c1, c2: (W - c1) * (1 + r), save: m1 - c1 };
}

// ---- Bất định ----
/** Hữu dụng CRRA với hệ số g. */
export const crra = (w: number, g: number) => (Math.abs(g - 1) < 1e-9 ? Math.log(w) : (w ** (1 - g) - (g > 1 ? 1 : 0)) / (1 - g));
export const crraInv = (u: number, g: number) => (Math.abs(g - 1) < 1e-9 ? Math.exp(u) : ((1 - g) * u + (g > 1 ? 1 : 0)) ** (1 / (1 - g)));
export function risk(lo: number, hi: number, pHi: number, g: number) {
  const ev = pHi * hi + (1 - pHi) * lo, eu = pHi * crra(hi, g) + (1 - pHi) * crra(lo, g), ce = crraInv(eu, g);
  return { ev, eu, ce, premium: ev - ce };
}
/** Mua bảo hiểm với u = ln: tài sản W, có thể mất L với xác suất p, mỗi đô bồi thường giá q. */
export function insure(W: number, L: number, p: number, q: number) {
  // p(1−q)(W − qK) = (1−p)q(W − L + (1−q)K)
  const K = (p * (1 - q) * W - (1 - p) * q * (W - L)) / (q * (1 - q));
  const k = Math.max(0, Math.min(L, K));
  return { K: k, bad: W - L + (1 - q) * k, good: W - q * k };
}
/** Hợp đồng sàng lọc: phần bồi thường lớn nhất cho người ít rủi ro mà người nhiều rủi ro không muốn nhận (u = căn). */
export function screen(W: number, L: number, pL: number, pH: number) {
  const target = Math.sqrt(W - pH * L), eu = (K: number) => (1 - pH) * Math.sqrt(W - pL * K) + pH * Math.sqrt(W - L + (1 - pL) * K);
  let a = 0, b = L; for (let i = 0; i < 60; i++) { const c = (a + b) / 2; if (eu(c) < target) a = c; else b = c; }
  return a;
}

// ---- Hãng ----
/** Q = căn(LK): cách ghép rẻ nhất. */
export const prod = {
  L: (Q: number, w: number, r: number) => Q * Math.sqrt(r / w), K: (Q: number, w: number, r: number) => Q * Math.sqrt(w / r),
  C: (Q: number, w: number, r: number) => 2 * Q * Math.sqrt(w * r), SC: (Q: number, K: number, w: number, r: number) => r * K + (w * Q * Q) / K,
};
/** n hãng cùng TC = 100 + q², cầu Q = A − 10P, thuế t mỗi đơn vị. */
export function industry(n: number, A: number, t = 0) {
  const p = (A + (n / 2) * t) / (10 + n / 2), q = Math.max(0, (p - t) / 2);
  return { p, q, Q: n * q, profit: (p - t) * q - 100 - q * q };
}

// ---- Cân bằng tổng thể: hộp 10×10, U = xy, Anna có (8, 4), Ben có (2, 6), giá y = 1 ----
export const BOX = { X: 10, Y: 10, ax: 8, ay: 4 };
export function demands(p: number, B = BOX) {
  const mA = p * B.ax + B.ay, mB = p * (B.X - B.ax) + (B.Y - B.ay);
  const xa = mA / (2 * p), xb = mB / (2 * p), ya = mA / 2, yb = mB / 2;
  return { xa, ya, xb, yb, zx: xa + xb - B.X, zy: ya + yb - B.Y };
}

// ---- Độc quyền ----
/** Hai loại khách: loại chuộng ít có lợi ích biên 8 − q, chuộng nhiều 12 − q, chi phí 0. ratio = số khách nhiều / số khách ít. */
export function menu(qL: number, ratio: number) {
  const feeL = 8 * qL - (qL * qL) / 2, rent = 4 * qL, feeH = 72 - rent;
  return { feeL, feeH, rent, profit: feeL + ratio * feeH, best: Math.max(0, 8 - 4 * ratio) };
}

// ---- Trò chơi, độc quyền nhóm ----
/** Phạt đền: xác suất ghi bàn [sút trái/phải][đổ trái/phải]. p, q là xác suất chọn trái. */
export const KICK = [[50, 90], [80, 40]];
export const kick = (p: number, q: number) => p * q * KICK[0][0] + p * (1 - q) * KICK[0][1] + (1 - p) * q * KICK[1][0] + (1 - p) * (1 - q) * KICK[1][1];
/** Cournot hai hãng, cầu P = A − Q. */
export function cournot(A: number, c1: number, c2: number) {
  let q1 = (A - 2 * c1 + c2) / 3, q2 = (A - 2 * c2 + c1) / 3;
  if (q1 < 0) { q1 = 0; q2 = Math.max(0, (A - c2) / 2); } else if (q2 < 0) { q2 = 0; q1 = Math.max(0, (A - c1) / 2); }
  const P = A - q1 - q2; return { q1, q2, P, pi1: (P - c1) * q1, pi2: (P - c2) * q2 };
}
/** Đua giá, hàng khác biệt: q1 = 100 − 2p1 + p2, MC = 10. */
export const price = { q: (p1: number, p2: number) => Math.max(0, 100 - 2 * p1 + p2), br: (p2: number) => (120 + p2) / 4, pi: (p1: number, p2: number) => (p1 - 10) * Math.max(0, 100 - 2 * p1 + p2) };

// ---- Thông tin ----
/** Tín hiệu Spence: năng suất 50/30, mỗi năm học tốn 4 (giỏi) hoặc 8 (thường). */
export function signal(e: number, wage: { high: number; low: number } = { high: 50, low: 30 }) {
  const H = wage.high - 4 * e, L = wage.high - 8 * e;
  return { H, L, hSend: H >= wage.low - 1e-9, lSend: L > wage.low + 1e-9 };
}
/** Người làm thuê: hữu dụng căn(lương) − 2 nếu chăm; chăm thì 80% thành công, lười 40%; việc khác cho 8. */
export function contract(ws: number, wf: number, R = 500) {
  const s = Math.sqrt(ws), f = Math.sqrt(wf), hi = 0.8 * s + 0.2 * f - 2, lo = 0.4 * s + 0.6 * f, eps = 1e-9;
  const work = hi >= lo - eps, u = work ? hi : lo, accept = u >= 8 - eps, pr = work ? 0.8 : 0.4, pay = pr * ws + (1 - pr) * wf;
  return { hi, lo, work, accept, u, pay, profit: accept ? pr * R - pay : 0 };
}

// ---- Đấu giá: hai người, giá trị đều trên 0–100 ----
/** Lãi trung bình khi mình định giá v, trả b, đối thủ trả nửa giá trị của họ (giá nhất) hoặc đúng giá trị (giá nhì). */
export function auction(v: number, b: number, kind: 'first' | 'second') {
  if (kind === 'first') { const win = Math.min(1, (2 * b) / 100); return { win, gain: win * (v - b) }; }
  const win = Math.min(1, b / 100); return { win, gain: (v * Math.min(b, 100) - Math.min(b, 100) ** 2 / 2) / 100 };
}
