// Hàm thuần cho đồ thị và đáp số của môn Tư duy và lập luận kinh tế.

/** Bộ sinh số có hạt giống (mulberry32): cùng hạt thì cùng dãy số. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const normal = (r: () => number) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
export const poisson = (r: () => number, mean: number) => { const L = Math.exp(-mean); let k = 0, p = 1; do { k++; p *= r(); } while (p > L); return k - 1; };

// Chương 1. Tăng lương sàn cho 100 người: ai còn việc thêm $2.000/năm, ai mất việc thiệt $20.000.
export const RAISE = 2000, LOSS = 20000;
/** Điểm ủng hộ ($): `lost` người mất việc trong 100, mỗi đồng thiệt của họ được coi nặng gấp `w` lần. */
export const support = (lost: number, w: number) => (100 - lost) * RAISE - w * lost * LOSS;
/** Trọng số làm hai bên hoà nhau. */
export const breakEvenW = (lost: number) => ((100 - lost) * RAISE) / (lost * LOSS);

// Chương 2. Lao động (trăm người, $/giờ): giá trị một người nữa làm ra 30 − L, lương cần trả 6 + L.
export type Hiring = 'many' | 'one';
export const VMP = (l: number) => 30 - l, WAGE = (l: number) => 6 + l;
/** Việc làm và lương khi có mức lương tối thiểu `min` (0 là không có). */
export function hiring(kind: Hiring, min: number) {
  const free = kind === 'many' ? { l: 12, w: 18 } : { l: 8, w: 14 };
  if (min <= free.w) return free;
  return { l: Math.max(0, Math.min(30 - min, min - 6)), w: min };
}

// Chương 4. 60 nút giao, số tai nạn hai năm liền là may rủi quanh mức nguy hiểm riêng của từng nút.
export type Pick = 'worst' | 'draw';
export function cameras(seed: number, n: number, effect: number, pick: Pick) {
  const r = rng(seed), all = Array.from({ length: 60 }, () => { const mean = 6 + 8 * r(); return { mean, y1: poisson(r, mean), u: r(), draw: r() }; });
  const order = all.map((_, i) => i).sort((a, b) => (pick === 'worst' ? all[b].y1 - all[a].y1 : all[a].draw - all[b].draw) || a - b), chosen = new Set(order.slice(0, n));
  const pts = all.map((x, i) => { const on = chosen.has(i), mu = x.mean * (on ? 1 - effect : 1); let k = 0, p = Math.exp(-mu), c = p; while (x.u > c && k < 80) { k++; p *= mu / k; c += p; } return { y1: x.y1, y2: k, on }; });
  const avg = (k: 'y1' | 'y2', on: boolean) => { const s = pts.filter((q) => q.on === on); return s.length ? s.reduce((a, q) => a + q[k], 0) / s.length : 0; };
  const before = avg('y1', true), after = avg('y2', true);
  return { pts, before, after, change: after / before - 1, otherBefore: avg('y1', false), otherAfter: avg('y2', false) };
}

// Chương 5. Nhà cho thuê: cầu 100 − 2P, cung 60 + e(P − 20); P tính bằng trăm đô/tháng, nhà tính bằng nghìn căn.
export function rentCap(cap: number, years: number) {
  const e = 0.3 * years, d = (p: number) => 100 - 2 * p, s = (p: number) => 60 + e * (p - 20), p = Math.min(cap, 20);
  return { p, homes: s(p), wanted: d(p), gap: d(p) - s(p), lost: 60 - s(p), e };
}
/** 10 nghìn người chọn đường bộ hay tàu. Đường: 20 phút + 4 phút mỗi nghìn xe, chia cho độ rộng k. */
export const N = 10;
export const roadTime = (x: number, k: number) => 20 + (4 * x) / k;
export function commute(k: number, train: number) {
  const x = Math.max(0, Math.min(N, ((train - 20) * k) / 4));
  return { cars: x, road: roadTime(x, k), riders: N - x };
}

// Chương 6. Card và Krueger (1994), bảng 3: số người làm trung bình mỗi quán (quy đổi toàn thời gian).
export const CK = { nj0: 20.44, nj1: 21.03, pa0: 23.33, pa1: 21.17, did: 2.76, se: 1.36 };
export const didOf = (t0: number, t1: number, c0: number, c1: number) => t1 - t0 - (c1 - c0);

// Chương 7. GDP Mỹ 1960–2024 (World Bank, tải 28/12/2026): danh nghĩa, thực theo giá 2015 (tỉ $), dân số (triệu).
export const US0 = 1960;
export const NOMINAL = [542, 561.9, 603.6, 637.1, 684.1, 741.9, 813, 859.6, 940.2, 1017.4, 1073.3, 1164.8, 1279.1, 1425.4, 1545.2, 1684.9, 1873.4, 2081.8, 2351.6, 2627.3, 2857.3, 3207, 3343.8, 3634, 4037.6, 4339, 4579.6, 4855.2, 5236.4, 5641.6, 5963.1, 6158.1, 6520.3, 6858.6, 7287.2, 7639.7, 8073.1, 8577.6, 9062.8, 9631.2, 10251, 10581.9, 10929.1, 11456.5, 12217.2, 13039.2, 13815.6, 14474.2, 14769.9, 14478.1, 15049, 15599.7, 16254, 16880.7, 17608.1, 18295, 18804.9, 19612.1, 20656.5, 21540, 21375.3, 23725.6, 26054.6, 27811.5, 29298];
export const REAL = [3431.2, 3510.1, 3724.3, 3888.1, 4113.6, 4376.9, 4661.4, 4777.9, 5007.3, 5162.5, 5173.7, 5344, 5624.9, 5942.5, 5910.3, 5898.2, 6216, 6503.4, 6863.4, 7080.7, 7062.5, 7241.7, 7111.2, 7437.1, 7975.3, 8307.9, 8595.5, 8892.5, 9263.9, 9604.1, 9785.2, 9774.6, 10119, 10397.4, 10816.3, 11106.7, 11525.7, 12038.3, 12578, 13180.2, 13717.7, 13848.8, 14084.2, 14478, 15035.1, 15558.8, 15992.1, 16312.5, 16331.1, 15910.3, 16339.1, 16594.7, 16974.6, 17334.1, 17771.5, 18295, 18627.9, 19085.7, 19651.9, 20159.6, 19740, 20954.5, 21483.4, 22113.8, 22731.5];
export const POP = [180.7, 183.7, 186.5, 189.2, 191.9, 194.3, 196.6, 198.7, 200.7, 202.7, 205.1, 207.7, 209.9, 211.9, 213.9, 216, 218, 220.2, 222.6, 225.1, 227.2, 229.5, 231.7, 233.8, 235.8, 237.9, 240.1, 242.3, 244.5, 246.8, 249.6, 253, 256.5, 259.9, 263.1, 266.3, 269.4, 272.7, 275.9, 279, 282.2, 285, 287.6, 290.1, 292.8, 295.5, 298.4, 301.2, 304.1, 306.8, 309.4, 311.8, 314.3, 316.7, 319.3, 321.8, 324.4, 326.6, 328.5, 330.2, 331.6, 332.1, 334, 336.8, 340];
/** CPI-U trung bình năm, 1982–84 = 100 (BLS, qua Minneapolis Fed). */
export const CPI: Record<number, number> = { 1968: 34.8, 1990: 130.7, 2000: 172.2, 2009: 214.5, 2020: 258.8, 2025: 321.9 };
/** Đổi số tiền năm `from` sang sức mua năm `to`. */
export const inYear = (x: number, from: number, to: number) => (x * CPI[to]) / CPI[from];

/** Lọc hồ sơ gian lận: `n` hồ sơ, tỉ lệ gian lận `base`, bắt trúng `hit`, báo nhầm `alarm`. */
export function screen(n: number, base: number, hit: number, alarm: number) {
  const bad = n * base, caught = bad * hit, wrong = (n - bad) * alarm;
  return { bad, caught, missed: bad - caught, wrong, flagged: caught + wrong, share: caught + wrong > 0 ? caught / (caught + wrong) : 0 };
}

// Chương 8
export const pv = (x: number, r: number, t: number) => x / (1 + r) ** t;
/** Đê biển: tốn `cost` hôm nay, mỗi năm lợi `b` từ năm start + 1 tới năm `end`. */
export function project(cost: number, b: number, r: number, start: number, end = 60) {
  let total = 0; for (let t = start + 1; t <= end; t++) total += pv(b, r, t);
  return { benefit: total, net: total - cost, raw: b * Math.max(0, end - start) - cost };
}
/** Trọng số cho một đồng của nhóm thu nhập thấp hơn `ratio` lần, khi độ ghét chênh lệch là eta. */
export const poorWeight = (ratio: number, eta: number) => ratio ** eta;

// Chương 9. Cầu kéo thêm A (ngang), cung dốc s: phần nào thành sản lượng, phần nào thành giá.
export const stimulus = (a: number, s: number) => ({ dy: a / (1 + s), dp: (s * a) / (1 + s) });

// Chương 10. Nhiều nhóm cùng đo một tác động, mỗi nhóm `n` người mỗi bên, độ lệch chuẩn trong mỗi bên là 20.
export const SD = 20;
export const seOf = (n: number) => SD * Math.sqrt(2 / n);
export function studies(seed: number, truth: number, n: number, count = 20) {
  const r = rng(seed), se = seOf(n);
  return Array.from({ length: count }, () => { const e = truth + normal(r) * se, lo = e - 1.96 * se, hi = e + 1.96 * se; return { e, lo, hi, sig: lo > 0 || hi < 0 }; });
}

// Chương 12. Khớp với số thật của Philadelphia: thuế 1,5 xu/ounce, lượng bán trong thành phố giảm 51 %.
export const K = -Math.log(0.49) / 1.5, Q0 = 2475; // triệu ounce mỗi năm
export function soda(tax: number, leak: number) {
  const city = Q0 * Math.exp(-K * tax), lost = Q0 - city;
  return { city, lost, net: lost * (1 - leak), netShare: (lost / Q0) * (1 - leak), revenue: (tax / 100) * city };
}
