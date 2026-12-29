// Mô hình của môn Lịch sử tăng trưởng: hàm thuần, dùng cho đồ thị kéo thử và đáp số. check.ts đối chiếu bằng cách tính khác.
import { CROSS, CY, MPD } from './data';

// ---- Tốc độ tăng
/** Tốc độ tăng đều mỗi năm (%) để đi từ a tới b sau n năm. */
export const rate = (a: number, b: number, n: number) => 100 * ((b / a) ** (1 / n) - 1);
export const grow = (a: number, g: number, n: number) => a * (1 + g / 100) ** n;
/** Số năm để gấp k lần khi tăng g % mỗi năm. */
export const yearsTo = (k: number, g: number) => Math.log(k) / Math.log(1 + g / 100);
/** Số năm để nước sau (bằng `r` % nước trước) đuổi kịp. */
export const catchYears = (r: number, gf: number, gl: number) => (gf <= gl ? Infinity : Math.log(100 / r) / Math.log((1 + gf / 100) / (1 + gl / 100)));

// ---- Dữ liệu Maddison
export type C = keyof typeof MPD;
export const span = (c: C): [number, number] => [MPD[c][0][0], MPD[c][MPD[c].length - 1][0]];
/** GDP mỗi người ở năm t. Giữa hai năm có số thì nối bằng tốc độ tăng đều. Ngoài khoảng có số: null. */
export function gdp(c: C, t: number): number | null {
  const s = MPD[c] as readonly (readonly [number, number])[], [a, b] = span(c);
  if (t < a || t > b) return null;
  const j = s.findIndex(([y]) => y >= t), [y1, v1] = s[j];
  if (y1 === t) return v1;
  const [y0, v0] = s[j - 1];
  return v0 * (v1 / v0) ** ((t - y0) / (y1 - y0));
}

// ---- Malthus: y = A/√N bao lúa mỗi người; sinh 20 + 2y, tử 50 + e − y (phần nghìn mỗi năm)
export const income = (A: number, N: number) => A / Math.sqrt(N);
export const birth = (y: number, lift = 0) => 20 + lift + 2 * y;
export const death = (y: number, e = 0) => 50 + e - y;
export function malthus(A: number, e = 0, lift = 0) { const y = (30 + e - lift) / 3; return { y, n: (A / y) ** 2, rate: birth(y, lift) }; }
/** Chạy T năm. Bắt đầu cân bằng ở N = 4 triệu, y = 10. `kill`: % dân chết ở năm 20. `jump`: % công nghệ tăng một lần ở năm 20. `g`: % công nghệ tăng mỗi năm từ năm 20. */
export function history(o: { kill?: number; jump?: number; g?: number }, T = 300) {
  let N = 4, A = 20; const out: { t: number; N: number; y: number }[] = [];
  for (let t = 0; t <= T; t++) {
    if (t === 20) { N *= 1 - (o.kill ?? 0) / 100; A *= 1 + (o.jump ?? 0) / 100; }
    if (t > 20) A *= 1 + (o.g ?? 0) / 100;
    const y = income(A, N); out.push({ t, N, y }); N *= 1 + (birth(y) - death(y)) / 1000;
  }
  return out;
}

// ---- Cách mạng công nghiệp: cả nước = trung bình có trọng số của ngành mới và phần còn lại
export const aggregate = (share: number, gm: number, gr: number) => (share * gm + (100 - share) * gr) / 100;

// ---- Chọn kỹ thuật (Allen): [ngày công, tấn than] cho 100 mét vải. Số giả định.
export const HAND = [10, 1] as const, MACHINE = [4, 10] as const;
export const unitCost = (t: readonly [number, number], w: number, p: number) => t[0] * w + t[1] * p;

// ---- Crafts (2020), bảng 2: 1770 = 100
export const CRAFTS: [number, number, number][] = [[1770, 100, 100], [1780, 104, 105.2], [1790, 104.2, 109.3], [1800, 113.8, 109.3], [1810, 118.7, 109.6], [1820, 115.9, 111.6], [1830, 124.7, 114.3], [1840, 143.9, 127.1], [1850, 154.3, 148.9], [1860, 164.1, 154.7]];

// ---- Hai miền nước Anh (số giả định): ban đầu miền bắc 80, miền nam 100, mỗi bên nửa số thợ
export function regions(up: number, down: number, north: number) { const n = 80 * (1 + up / 100), s = 100 * (1 - down / 100); return { n, s, avg: (n * north + s * (100 - north)) / 100 }; }

// ---- Quá độ dân số: sinh, tử đi từ 40 xuống 10 phần nghìn trong D năm; sinh chậm hơn L năm; tử bắt đầu giảm ở năm 20
const ramp = (t: number, from: number, D: number) => 40 - 30 * Math.min(1, Math.max(0, (t - from) / D));
export const deathAt = (t: number, D: number) => ramp(t, 20, D);
export const birthAt = (t: number, D: number, L: number) => ramp(t, 20 + L, D);
/** Dân số cuối cùng gấp mấy lần ban đầu. Khoảng hở luôn có diện tích 30 × L phần nghìn, D không ảnh hưởng. */
export const popTimes = (L: number) => Math.exp((30 * L) / 1000);

// ---- Số con và học hành: ngân sách 60 = n × (c + e); cha mẹ muốn n × (1 + θ√e) lớn nhất
export function family(theta: number, c = 10) { const e = theta <= 0 ? 0 : ((Math.sqrt(1 + c * theta * theta) - 1) / theta) ** 2, n = 60 / (c + e); return { e, n, skill: 1 + theta * Math.sqrt(e), total: n * (1 + theta * Math.sqrt(e)) }; }

// ---- Phần mất đi nếu bỏ một ngành: phần ngành × (1 − việc khác thay được) + phần lan toả
export const lossWithout = (share: number, alt: number, spill: number) => share * (1 - alt / 100 + spill);

// ---- Số ngẫu nhiên có hạt giống
export function rng(seed: number) { let a = seed * 7919 + 17; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const gauss = (r: () => number) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
export const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;
export const slope = (x: number[], y: number[]) => { const mx = mean(x), my = mean(y); return x.reduce((s, v, i) => s + (v - mx) * (y[i] - my), 0) / x.reduce((s, v) => s + (v - mx) ** 2, 0); };

// ---- Biến công cụ kiểu Acemoglu–Johnson–Robinson, 64 nước giả định. Tác động thật của thể chế: 0,5.
export const TRUE = 0.5;
export function colonies(hidden: number, direct: number, wrong: number, seed = 3) {
  const r = rng(seed), n = 64, z: number[] = [], inst: number[] = [], inc: number[] = [], rec: number[] = [];
  for (let i = 0; i < n; i++) {
    const m = 1 + 6 * r(), u = gauss(r), v = gauss(r), w = gauss(r);
    z.push(m); inst.push(10 - 0.8 * (m - 1) + 0.9 * u + 0.4 * v); inc.push(5 + TRUE * (10 - 0.8 * (m - 1) + 0.9 * u + 0.4 * v) + hidden * u - direct * (m - 1) + 0.35 * w);
  }
  for (let i = 0; i < n; i++) rec.push(i < wrong ? 1 + 6 * r() : z[i]); // nước không có số riêng, gán số lấy bừa ở nơi khác
  const first = slope(rec, inst), a = mean(inst) - first * mean(rec), sse = inst.reduce((s, v, i) => s + (v - a - first * rec[i]) ** 2, 0), mz = mean(rec);
  const F = (first * first) / (sse / (n - 2) / rec.reduce((s, v) => s + (v - mz) ** 2, 0));
  return { z: rec, inst, inc, first, F, ols: slope(inst, inc), iv: slope(rec, inc) / first };
}

// ---- Hồi quy gián đoạn kiểu Dell: tiêu dùng theo khoảng cách tới ranh giới (âm = trong vùng mita). Bước nhảy thật −25.
export const JUMP = -25;
export function border(tilt: number, seed = 1) { const r = rng(seed + 40); return Array.from({ length: 240 }, () => { const x = -100 + 200 * r(); return { x, y: 100 + tilt * x + (x < 0 ? JUMP : 0) + 9 * gauss(r) }; }); }
export function estimate(pts: { x: number; y: number }[], h: number, lines: boolean) {
  const side = (f: (x: number) => boolean) => { const a = pts.filter((q) => Math.abs(q.x) <= h && f(q.x)), xs = a.map((q) => q.x), ys = a.map((q) => q.y), b = lines ? slope(xs, ys) : 0; return { at0: mean(ys) - b * (lines ? mean(xs) : 0), b, n: a.length }; };
  const inn = side((x) => x < 0), out = side((x) => x >= 0);
  return { inn, out, gap: inn.at0 - out.at0 };
}

// ---- Tăng nhờ tích luỹ hay nhờ công nghệ (Solow, α = 1/3, khấu hao 5 %, xuất phát đứng yên ở mức đầu tư 10 %)
export function miracle(s: number, a: number, T = 60) {
  const al = 1 / 3; let k = (0.1 / 0.05) ** 1.5, A = 1; const y: number[] = [];
  for (let t = 0; t <= T; t++) { const q = A * k ** al; y.push(q); k = k * 0.95 + (s / 100) * q; A *= 1 + a / 100; }
  return { y, first: rate(y[0], y[10], 10), last: rate(y[T - 10], y[T], 10) };
}

// ---- Hội tụ: mỗi chấm là một nước thật
export function converge(from: number, to: number) {
  const i = CY.indexOf(from as (typeof CY)[number]), j = CY.indexOf(to as (typeof CY)[number]), n = to - from;
  const pts = CROSS.map((v) => ({ x: Math.log2(v[i]), y: rate(v[i], v[j], n) })), b = slope(pts.map((q) => q.x), pts.map((q) => q.y));
  return { pts, b, a: mean(pts.map((q) => q.y)) - b * mean(pts.map((q) => q.x)) };
}

// ---- Thế giới bốn nhóm: hai nước, mỗi nước nửa giàu nửa nghèo. Phương sai của log thu nhập cộng được.
export function world(between: number, within: number) {
  const B = Math.log(between) / 2, W = Math.log(within) / 2, vb = B * B, vw = W * W;
  return { groups: [-B - W, -B + W, B - W, B + W].map((v) => 100 * Math.exp(v)), top: between * within, total: vb + vw, share: vb + vw ? (100 * vb) / (vb + vw) : 0 };
}

// ---- Đường học hỏi: mỗi lần sản lượng cộng dồn gấp đôi, giá giảm lr %
export const learn = (p0: number, lr: number, doublings: number) => p0 * (1 - lr / 100) ** doublings;
