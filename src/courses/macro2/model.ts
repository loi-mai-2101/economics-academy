// Mô hình của Vĩ mô 2. Số trong các ví dụ là giả định; Norland vẫn là nước dùng xuyên suốt.
export const round = (x: number, digits = 1) => Math.round(x * 10 ** digits) / 10 ** digits;
/** Tìm nghiệm bằng chia đôi. */
export const bisect = (f: (x: number) => number, lo: number, hi: number) => { const up = f(hi) > 0; for (let i = 0; i < 90; i++) { const m = (lo + hi) / 2; if (f(m) > 0 === up) hi = m; else lo = m; } return (lo + hi) / 2; };

/* Chương 1: y = A·k^α */
export const cd = (k: number, a = 1 / 3, A = 1) => A * k ** a;
export const mpk = (k: number, a = 1 / 3, A = 1) => a * A * k ** (a - 1);
export const wage = (k: number, a = 1 / 3, A = 1) => (1 - a) * A * k ** a;
export const residual = (gY: number, gK: number, gL: number, a = 1 / 3) => gY - a * gK - (1 - a) * gL;

/* Chương 2: Solow, y = √k */
export const kNext = (k: number, s: number, dep = 0.1, a = 0.5) => s * k ** a + (1 - dep) * k;
export const kStar = (s: number, dep = 0.1, a = 0.5, A = 1) => ((s * A) / dep) ** (1 / (1 - a));
export const solowPath = (k0: number, s: number, years: number, dep = 0.1, a = 0.5) => { const out = [k0]; for (let t = 0; t < years; t++) out.push(kNext(out[t], s, dep, a)); return out; };
/** Đang dừng ở tỉ lệ s0, tới năm `at` đổi sang s1. Trả về tiêu dùng mỗi người từng năm. */
export function savingShift(s0: number, s1: number, years = 80, at = 5) {
  const out: { k: number; y: number; c: number }[] = []; let k = kStar(s0);
  for (let t = 0; t <= years; t++) { const s = t < at ? s0 : s1, y = Math.sqrt(k); out.push({ k, y, c: (1 - s) * y }); k = kNext(k, s); }
  return out;
}

/* Chương 3 */
export const effStar = (s: number, need: number, a = 1 / 3) => (s / need) ** (1 / (1 - a));
export const speed = (a: number, need: number) => (1 - a) * need;
/** Thu nhập so với mức dừng (100), bắt đầu từ `from`, khoảng cách theo log khép lại với tốc độ v mỗi năm. */
export const catching = (from: number, v: number, t: number) => 100 * Math.exp(Math.log(from / 100) * Math.exp(-v * t));
export const levels = (ky: number, h: number, a = 1 / 3) => ky ** (a / (1 - a)) * h;

/* Chương 4 */
export const akGrowth = (s: number, A: number, dep: number) => s * A - dep;
/** Kinh tế ý tưởng. Trước năm 0: 5 % người làm nghiên cứu, thu nhập tăng 2 %/năm. Từ năm 0: tỉ lệ `share`.
 *  phi = 1: ý tưởng dễ như cũ, dân số đứng yên. phi = 0,5: ý tưởng khó dần, dân số tăng 1 %/năm. */
export function ideas(share: number, harder: boolean, years = 120) {
  const phi = harder ? 0.5 : 1, n = harder ? 0.01 : 0; let A = 1, N = 1; const out: { y: number; g: number }[] = [];
  for (let t = 0; t <= years; t++) { const g = 0.02 * (share / 0.05) * N * A ** (phi - 1); out.push({ y: (A * (1 - share)) / 0.95, g }); A *= 1 + g; N *= 1 + n; }
  return out;
}

/* Chương 5: hữu dụng CRRA, sig = 1 là ln */
export function twoPeriod(y1: number, y2: number, r: number, beta = 1 / 1.05, sig = 1, noBorrow = false) {
  const R = 1 + r, G = (beta * R) ** (1 / sig), W = y1 + y2 / R; let c1 = W / (1 + G / R); const stuck = noBorrow && c1 > y1; if (stuck) c1 = y1;
  return { c1, c2: (y1 - c1) * R + y2, s: y1 - c1, W, stuck };
}
/** Thêm 20 mỗi năm trong `d` năm đầu, sống 40 năm, không lãi. `stuck`: phần dân kẹt tiền, có bao nhiêu tiêu bấy nhiêu. */
export const windfall = (d: number, stuck: number, t: number) => stuck * (t < d ? 20 : 0) + (1 - stuck) * ((20 * d) / 40);

/* Chương 6: Ramsey y = √k, δ = 10 %, hữu dụng ln */
export const RHO = 0.025, DEP = 0.1;
export const ramseyStar = (rho = RHO, tax = 0) => { const y = (1 - tax) / (2 * (rho + DEP)), k = y * y; return { k, y, c: y - DEP * k, s: (DEP * k) / y }; };
export function ramseyPath(k0: number, c0: number, years = 60, rho = RHO) {
  const out: [number, number][] = [[k0, c0]]; let k = k0, c = c0;
  for (let t = 0; t < years; t++) { k = Math.sqrt(k) + (1 - DEP) * k - c; if (k <= 0) return { out, end: 'broke' as const, year: t + 1 }; c = (c * (1 + 1 / (2 * Math.sqrt(k)) - DEP)) / (1 + rho); if (c > 6) return { out, end: 'broke' as const, year: t + 1 }; out.push([k, c]); if (k > 45) return { out, end: 'glut' as const, year: t + 1 }; }
  return { out, end: 'on' as const, year: years };
}
export const saddle = (k0: number, rho = RHO) => bisect((c) => (ramseyPath(k0, c, 400, rho).end === 'broke' ? 1 : -1), 0.01, Math.sqrt(k0) + 0.9 * k0);
/** OLG: ln, khấu hao hết sau một thế hệ. Lãi cộng gốc của một thế hệ và vốn dừng. */
export const olg = (a: number, beta: number, n: number) => ({ k: (((1 - a) * beta) / ((1 + beta) * (1 + n))) ** (1 / (1 - a)), R: (a * (1 + beta) * (1 + n)) / ((1 - a) * beta) });
/** Số người làm trên một người nghỉ hưu: đi làm từ 20 tuổi, sống tới tuổi D, dân số tăng n. */
export function support(retire: number, death: number, n: number) { const I = (a: number, b: number) => (Math.abs(n) < 1e-9 ? b - a : (Math.exp(-n * a) - Math.exp(-n * b)) / n); return I(20, retire) / I(retire, death); }

/* Chương 7: doanh thu 6√K (triệu $) → mỗi $ vốn thêm làm ra 3/√K */
export const usercost = (r: number, dep = 0.1, credit = 0, gain = 0) => (1 - credit) * (r + dep - gain);
export const firmK = (uc: number) => (3 / uc) ** 2;
export const investRate = (q: number, phi: number, dep = 0.1) => dep + (q - 1) / phi;

/* Chương 8: mỗi tháng d = tỉ lệ mất việc; tìm được việc h = m·√θ, θ = việc trống / người thất nghiệp */
export const uFlow = (d: number, h: number) => d / (d + h);
const M0 = 0.285, D0 = 0.015, RM = 0.005, Z = 0.7, KAPPA = 0.15 / (0.5 + (RM + D0) / M0), W0 = 1 - ((RM + D0) * KAPPA) / M0;
export function market({ p = 1, d = D0, m = M0, z = Z, rigid = false }: { p?: number; d?: number; m?: number; z?: number; rigid?: boolean }) {
  const cost = ((RM + d) * KAPPA) / m; // chi phí tuyển quy ra mỗi tháng, nhân √θ
  let x: number; if (rigid) x = Math.max(0.02, (p - W0) / cost); else { const A = 0.5 * KAPPA, C = -0.5 * (p - z); x = (-cost + Math.sqrt(cost * cost - 4 * A * C)) / (2 * A); }
  const theta = x * x, h = Math.min(1, m * x), u = uFlow(d, h); return { theta, h, u: 100 * u, v: 100 * u * theta, w: rigid ? W0 : 0.5 * z + 0.5 * (p + KAPPA * theta) };
}
/** Đường Beveridge: tỉ lệ việc trống (%) ứng với thất nghiệp u (%). */
export const beveridge = (u: number, d = D0, m = M0) => { const x = u / 100; return (100 * ((d * (1 - x)) / m) ** 2) / x; };
/** Giờ làm mỗi ngày: hữu dụng ln c + ln nghỉ, 16 giờ thức, a là thu nhập không do làm. */
export const hours = (w: number, a: number) => Math.max(0, 8 - a / (2 * w));

/* Chương 9: RBC tuyến tính hoá, theo quý. Trả về % lệch khỏi xu hướng sau cú sốc năng suất 1 %. */
export function rbc(rho: number, eps: number, n = 40) {
  const al = 1 / 3, be = 0.99, de = 0.025, rk = 1 / be - 1 + de, KY = al / rk, iy = de * KY, cy = 1 - iy, q = 1 / eps + al;
  // giờ làm n = (a + αk − c)/q ; sản lượng y = a + αk + (1−α)n
  const nk = al / q, na = 1 / q, nc = -1 / q, yk = al + (1 - al) * nk, ya = 1 + (1 - al) * na, yc = (1 - al) * nc;
  // k' = pk·k + pa·a + pc·c
  const pk = 1 - de + yk / KY, pa = ya / KY, pc = (yc - cy) / KY, b = be * rk;
  // Euler: c'(1 − b·yc) = c + b(yk − 1)k' + b·ya·a' ; thử c = hk·k + ha·a
  const E = 1 - b * yc, F = b * (yk - 1);
  const A2 = E * pc, A1 = E * pk - 1 - F * pc, A0 = -F * pk, disc = Math.sqrt(A1 * A1 - 4 * A2 * A0);
  const hk = [(-A1 + disc) / (2 * A2), (-A1 - disc) / (2 * A2)].find((x) => Math.abs(pk + pc * x) < 1)!;
  // hệ số của a: (E·hk − F)(pa + pc·ha) + E·ha·ρ = ha + b·ya·ρ
  const X = E * hk - F, ha = (b * ya * rho - X * pa) / (X * pc + E * rho - 1);
  let k = 0, a = 1; const out: { y: number; c: number; i: number; n: number; k: number; a: number }[] = [];
  for (let t = 0; t <= n; t++) { const c = hk * k + ha * a, h = nk * k + na * a + nc * c, y = yk * k + ya * a + yc * c; out.push({ y, c, i: (y - cy * c) / iy, n: h, k, a }); k = pk * k + pa * a + pc * c; a *= rho; }
  return out;
}

/* Chương 10: New Keynes, cú sốc tắt dần với tốc độ RHO_S. Mục tiêu lạm phát 2 %, lãi suất thực trung lập 2 %. */
export type NkShock = 'demand' | 'cost' | 'money';
export const NK = { sig: 1, beta: 0.99, rho: 0.7 };
export function nk(shock: NkShock, phiPi: number, phiY: number, kappa: number, size = shock === 'demand' ? 2 : 1) {
  const { sig, beta, rho } = NK, e = shock === 'demand' ? size : 0, u = shock === 'cost' ? size : 0, v = shock === 'money' ? size : 0, B = 1 - beta * rho;
  const y = (e - v - ((phiPi - rho) * u) / B) / (sig * (1 - rho) + phiY + ((phiPi - rho) * kappa) / B), pi = (kappa * y + u) / B;
  return { y, pi, i: phiPi * pi + phiY * y + v };
}
/** Một kỳ, dân tin kỳ sau mọi thứ về bình thường. Số đo lệch khỏi mức bình thường (điểm %). */
export const nkOnce = (rn: number, u: number, phi: number, kappa: number) => { const y = (rn - phi * u) / (1 + phi * kappa); return { y, pi: kappa * y + u, i: phi * (kappa * y + u) }; };

/* Chương 11: thiệt hại = π² + ω(ỹ − ȳ)², ỹ = π − πᵉ */
export const tempt = (pe: number, om: number, goal: number) => (om * (pe + goal)) / (1 + om);
export const lossOf = (pi: number, pe: number, om: number, goal: number) => pi ** 2 + om * (pi - pe - goal) ** 2;
export const tradeoff = (u: number, om: number, kappa: number) => { const pi = (om * u) / (om + kappa ** 2); return { pi, y: -(kappa / om) * pi }; };
/** Bẫy lãi suất 0: T năm lãi suất trung lập thực −4 %, sau đó +2 %. Hứa giữ lãi 0 % thêm `more` năm. */
export function trap(T: number, more: number, years = 9) {
  const y = Array(years + 2).fill(0), pi = Array(years + 2).fill(2), i = Array(years + 2).fill(4);
  for (let t = years; t >= 1; t--) { const zero = t <= T + more, rn = t <= T ? -4 : 2; if (zero) { i[t] = 0; y[t] = y[t + 1] - 0.5 * (0 - pi[t + 1] - rn); pi[t] = pi[t + 1] + 0.2 * y[t]; } }
  return { y: y.slice(1, years + 1), pi: pi.slice(1, years + 1), i: i.slice(1, years + 1) };
}

/* Chương 12 */
/** Thặng dư (chưa kể lãi, % GDP) vừa đủ giữ nợ/GDP đứng yên. Trên 90 % GDP, thị trường đòi thêm 0,04 điểm lãi cho mỗi điểm nợ. */
export const debtRate = (b: number, r0: number) => r0 + 0.04 * Math.max(0, b - 90);
export const needSurplus = (b: number, r0: number, g: number) => ((debtRate(b, r0) - g) / (100 + g)) * b;
export const debtNext = (b: number, r0: number, g: number, surplus: number) => b * ((100 + debtRate(b, r0)) / (100 + g)) - surplus;
/** Ngưỡng nợ mà vượt qua là phình mãi; null nếu trong khoảng 0–250 không có. */
export function tipping(r0: number, g: number, surplus: number) { for (let b = 250; b > 0; b -= 0.5) if (needSurplus(b, r0, g) <= surplus) return b >= 250 ? null : b; return 0; }
export const multiplier = (stuck: number, brake: number) => 1 / (1 - stuck + brake);

/* Chương 13 */
export const saving = (r: number, dS = 0) => 16 + r + dS;
export const investing = (r: number, dI = 0) => 26 - 1.5 * r + dI;
export const homeRate = (dS = 0, dI = 0) => (10 + dI - dS) / 2.5;
/** Tỷ giá lệch bao nhiêu %, năm t. Cuối cùng yếu đi M %; lãi trong nước thấp hơn D điểm lúc đầu, mỗi năm còn giữ `stick` phần. */
export const overshoot = (M: number, D: number, stick: number, t: number) => -M - (D * stick ** t) / (1 - stick);
/** Dự trữ (% lượng tiền), tín dụng tăng mu mỗi năm, cầu tiền nhạy a với lãi suất: dân tấn công khi dự trữ còn a·mu. */
export const attack = (R0: number, mu: number, a: number) => ({ naive: R0 / mu, at: Math.max(0, R0 / mu - a), jump: Math.min(R0, a * mu) });

/* Chương 14 */
/** 100 người gửi, ai rút sớm nhận c1; để lại sinh lời R. Trả về phần người chờ nhận khi f % rút sớm. */
export const waitPay = (f: number, c1: number, R: number) => (f >= 100 ? 0 : Math.max(0, ((100 - c1 * f) * R) / (100 - f)));
export const runPoint = (c1: number, R: number) => (100 * (R - c1)) / (c1 * (R - 1));
/** Giá rơi `shock` %, mọi ngân hàng bán để giữ đòn bẩy; bán 1 % tài sản làm giá rơi thêm `impact` %. */
export function fireSale(shock: number, lev: number, impact: number, rounds = 12) {
  let price = 100, drop = shock; const out = [100];
  for (let i = 0; i < rounds; i++) { price = Math.max(0, price - drop); out.push(price); drop *= impact * (lev - 1); }
  const lost = 100 - price, equity = 100 / lev - lost; return { path: out, lost, equity };
}
