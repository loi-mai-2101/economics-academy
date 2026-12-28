// Mô hình của Vĩ mô 1. "Norland" là nền kinh tế giả định dùng xuyên suốt: sản lượng tiềm năng 1.000 tỷ $, thất nghiệp tự nhiên 5 %.
export const YN = 1000, UN = 5, TARGET = 2, RN = 2;

/* Chương 1–2 */
export const growPath = (g: number, p: number, t: number) => ({ nominal: 100 * ((1 + g / 100) * (1 + p / 100)) ** t, real: 100 * (1 + g / 100) ** t });
/** Lạm phát của một giỏ = trung bình mức tăng giá, có trọng số là tỉ trọng chi tiêu. */
export const basket = (weights: number[], rises: number[]) => weights.reduce((a, w, i) => a + (w * rises[i]) / 100, 0);

/* Chương 3: WS: W/P = 1 + 0,02·z − 0,04·u · PS: W/P = 1/(1 + m) */
export const ws = (u: number, z: number) => 1 + 0.02 * z - 0.04 * u;
export const ps = (markup: number) => 1 / (1 + markup / 100);
export const naturalU = (markup: number, z: number) => (1 + 0.02 * z - ps(markup)) / 0.04;

/* Chương 4: C = 160 + c₁(Y − T), I = 160 */
export interface Goods { c1: number; G: number; T: number; I: number }
export const BASE: Goods = { c1: 0.6, G: 200, T: 200, I: 160 };
export const demand = (m: Goods, Y: number) => 160 + m.c1 * (Y - m.T) + m.I + m.G;
export const multiplier = (c1: number) => 1 / (1 - c1);
export const crossY = (m: Goods) => (160 - m.c1 * m.T + m.I + m.G) * multiplier(m.c1);

/* Chương 5 */
export const moneyDemand = (Y: number, i: number) => Y * (0.6 - 0.05 * i);
export const moneyRate = (Y: number, M: number) => (0.6 - M / Y) / 0.05;
/** Ngân hàng: vốn chủ 10, dự trữ 20. Cho vay tạo ra tiền gửi. */
export const bank = (loans: number, lossPct: number) => { const loss = (loans * lossPct) / 100, good = loans - loss, deposits = loans + 20 - 10; return { reserves: 20, loans: good, deposits, equity: 10 - loss, loss }; };

/* Chương 6, 13: I = 180 − 10·r, r = i − πᵉ + phần bù rủi ro */
export const isY = (r: number, dG = 0, dT = 0, mood = 0) => (160 - 0.6 * (200 + dT) + 180 - 10 * r + mood + 200 + dG) / 0.4;
export const gapOf = (Y: number, Yn = YN) => (Y / Yn - 1) * 100;

/* Chương 7–8: thất nghiệp thêm 1 điểm ⇔ sản lượng hụt 2 % ⇒ lạm phát giảm 1 điểm so với kỳ vọng */
export const phillipsPath = (u: number, adaptive: boolean, years: number) => { const out = [TARGET]; for (let t = 1; t <= years; t++) out.push((adaptive ? out[t - 1] : TARGET) - (u - UN)); return out; };
export interface Loop { shock: 'demand' | 'supply'; phi: number; b: number }
/** Mỗi năm: NHTW đặt i theo lạm phát năm trước và sản lượng hiện tại; kỳ vọng = lạm phát năm trước. Cú sốc ở năm 2. */
export function loop({ shock, phi, b }: Loop, years = 10) {
  const a = phi - 1, out = [{ t: 0, pi: TARGET, gap: 0, u: UN, i: RN + TARGET }];
  for (let t = 1; t <= years; t++) {
    const last = out[t - 1].pi, dem = shock === 'demand' && (t === 2 || t === 3) ? 5 : 0, sup = shock === 'supply' && t === 2 ? 3 : 0;
    const gap = (dem - 2.5 * a * (last - TARGET)) / (1 + 2.5 * b), pi = last + 0.5 * gap + sup;
    out.push({ t, pi, gap, u: UN - gap / 2, i: RN + last + a * (last - TARGET) + b * gap });
  }
  return out;
}
export const taylor = (pi: number, gap: number) => pi + 2 + 0.5 * (pi - 2) + 0.5 * gap;

/* Chương 9 */
export const debtPath = (b0: number, r: number, g: number, d: number, years: number) => { const out = [b0]; for (let t = 1; t <= years; t++) out.push((out[t - 1] * (1 + r / 100)) / (1 + g / 100) + d); return out; };

/* Chương 10–11: y = √k */
export const solow = (s: number, dep: number) => { const k = (s / dep) ** 2, y = Math.sqrt(k); return { k, y, c: (1 - s) * y, i: s * y }; };
/** Nước dẫn đầu: thu nhập 100 lúc đầu, tăng 2 %/năm. Nước theo sau: công nghệ bằng 20 % nước dẫn đầu, mỗi năm thu hẹp lam % khoảng cách. */
export function catchUp(s: number, lam: number, years = 60) {
  const dep = 0.06, unit = Math.sqrt((0.2 / (0.06 + 0.02)) ** 2); let Af = 1, A = 0.2, k = (0.2 / 0.08) ** 2 * A; const out: { lead: number; us: number }[] = [];
  for (let t = 0; t <= years; t++) {
    const y = Math.sqrt(k * A); out.push({ lead: 100 * Af, us: (100 * y) / unit });
    k = k * (1 - dep) + s * y; A = A * 1.02 + (lam / 100) * (Af - A); Af *= 1.02;
  }
  return out;
}

/* Chương 12: E = số euro đổi được 1 $ (giả định bình thường là 1). NX = 100 − 0,1·Y − 1.000·(E − 1) */
export const uip = (i: number, iStar: number, expected = 1) => (expected * (1 + i / 100)) / (1 + iStar / 100);
export const openY = (i: number, E: number, dG = 0) => (160 - 120 + 180 - 10 * i + 200 + dG + 100 - 1000 * (E - 1)) / 0.5;
export const openNX = (Y: number, E: number) => 100 - 0.1 * Y - 1000 * (E - 1);
export const mundell = (i: number, iStar: number, dG = 0) => { const E = uip(i, iStar), Y = openY(i, E, dG); return { E, Y, nx: openNX(Y, E) }; };

/* Chương 13 */
export const bondPrice = (face: number, r: number, years: number) => face / (1 + r / 100) ** years;
/** Khủng hoảng: người dân và hãng cắt 80 tỷ $ chi tiêu ở mỗi mức lãi. QE kéo lãi dài hạn xuống. */
export const crisisY = (i: number, qe: number, dG: number) => isY(i - TARGET - qe, dG, 0, -80);

/* Chương 14 */
export type Shock = 'panic' | 'oil' | 'boom' | 'tech';
export function room(shock: Shock, i: number, dG: number) {
  const mood = shock === 'panic' ? -12 : shock === 'boom' ? 20 : 0, push = shock === 'oil' ? 3 : 0, Yn = shock === 'tech' ? 1050 : YN;
  const Y = isY(i - TARGET, dG, 0, mood), gap = gapOf(Y, Yn);
  return { Y, gap, u: UN - gap / 2, pi: TARGET + gap / 2 + push };
}

/** Làm tròn đáp số lẻ, để số app hiện ra không bị đọc nhầm thành hàng nghìn (66.667). */
export const round = (x: number, digits = 1) => Math.round(x * 10 ** digits) / 10 ** digits;
