// Toàn bộ phép tính kinh tế nằm ở đây (hàm thuần) để đồ thị và script kiểm tra dùng chung.
// Cầu: P = a − bQ. Cung: P = c + dQ.
export interface Market { a: number; b: number; c: number; d: number }

export const demandP = (m: Market, q: number) => m.a - m.b * q;
export const supplyP = (m: Market, q: number) => m.c + m.d * q;
export const demandQ = (m: Market, price: number) => Math.max(0, (m.a - price) / m.b);
export const supplyQ = (m: Market, price: number) => Math.max(0, (price - m.c) / m.d);

export function equilibrium(m: Market) {
  const q = Math.max(0, (m.a - m.c) / (m.b + m.d));
  return { q, p: demandP(m, q) };
}

/** Tổn thất vô ích khi chỉ giao dịch q thay vì lượng cân bằng. */
export function deadweight(m: Market, q: number) {
  const e = equilibrium(m);
  return Math.max(0, ((demandP(m, q) - supplyP(m, q)) * (e.q - q)) / 2);
}

/** Thặng dư khi giao dịch q đơn vị ở mức giá p (người trả cao nhất mua trước). */
export function surplus(m: Market, q: number, price: number) {
  return {
    cs: (m.a - price) * q - (m.b * q * q) / 2,
    ps: (price - m.c) * q - (m.d * q * q) / 2,
  };
}

/** Giá trần / giá sàn: giao dịch theo bên ngắn hơn. */
export function priceControl(m: Market, kind: 'ceiling' | 'floor', price: number) {
  const e = equilibrium(m);
  const binding = kind === 'ceiling' ? price < e.p : price > e.p;
  const pp = binding ? price : e.p;
  const qd = demandQ(m, pp), qs = supplyQ(m, pp);
  const q = binding ? Math.min(qd, qs) : e.q;
  return { binding, p: pp, qd, qs, q, gap: binding ? Math.abs(qd - qs) : 0, ...surplus(m, q, pp), dwl: deadweight(m, q) };
}

export function tax(m: Market, t: number) {
  const e = equilibrium(m);
  const q = Math.max(0, (m.a - m.c - t) / (m.b + m.d));
  const pb = demandP(m, q), ps = pb - t;
  return { q, pb, ps, revenue: t * q, dwl: deadweight(m, q), buyerShare: t ? (pb - e.p) / t : 0, cs: surplus(m, q, pb).cs, psur: surplus(m, q, ps).ps };
}

/** Nước nhỏ nhập khẩu: giá thế giới pw, thuế nhập khẩu t. */
export function tariff(m: Market, pw: number, t: number) {
  const e = equilibrium(m);
  const price = Math.min(pw + t, e.p);
  const at = (x: number) => ({ qd: demandQ(m, x), qs: supplyQ(m, x) });
  const free = at(pw), now = at(price);
  const imports = now.qd - now.qs;
  const revenue = pw + t < e.p ? t * imports : 0;
  const rise = price - pw;
  return { price, ...now, free, imports, revenue, dwl: (rise * (now.qs - free.qs)) / 2 + (rise * (free.qd - now.qd)) / 2 };
}

/** Ngoại ứng tiêu cực: mỗi đơn vị gây thiệt hại e cho người ngoài; t là thuế mỗi đơn vị. */
export function externality(m: Market, e: number, t: number) {
  const q = Math.max(0, (m.a - m.c - t) / (m.b + m.d));
  const best = Math.max(0, (m.a - m.c - e) / (m.b + m.d));
  return { q, best, dwl: ((m.b + m.d) * (q - best) ** 2) / 2 };
}

/** Độ co giãn điểm của cầu tuyến tính (giá trị tuyệt đối). */
export const pointElasticity = (m: Market, price: number) => (price >= m.a ? Infinity : price / (m.a - price));
/** Co giãn theo phương pháp trung điểm (có dấu). */
export const midpoint = (q1: number, q2: number, p1: number, p2: number) =>
  (q2 - q1) / ((q1 + q2) / 2) / ((p2 - p1) / ((p1 + p2) / 2));

// Xưởng xay bột mì: q tấn/ngày, chi phí tính bằng trăm đô.
export const FC = 40;
export const cost = {
  vc: (q: number) => 12 * q - 1.2 * q * q + 0.06 * q ** 3,
  tc: (q: number, fc = FC) => fc + cost.vc(q),
  avc: (q: number) => 12 - 1.2 * q + 0.06 * q * q,
  atc: (q: number, fc = FC) => fc / q + cost.avc(q),
  mc: (q: number) => 12 - 2.4 * q + 0.18 * q * q,
};
export const MIN_AVC = 6; // tại q = 10

export function firmChoice(price: number, fc = FC) {
  if (price < MIN_AVC) return { q: 0, profit: -fc, state: 'shut' as const };
  const q = (2.4 + Math.sqrt(5.76 - 0.72 * (12 - price))) / 0.36;
  const profit = price * q - cost.tc(q, fc);
  return { q, profit, state: profit > 1 ? ('profit' as const) : profit < -1 ? ('loss' as const) : ('even' as const) };
}

/** Độc quyền với chi phí biên không đổi mc. */
export function monopoly(a: number, b: number, mc: number) {
  const q = Math.max(0, (a - mc) / (2 * b)), price = a - b * q, qc = Math.max(0, (a - mc) / b);
  return { q, p: price, qc, profit: (price - mc) * q, cs: ((a - price) * q) / 2, dwl: ((price - mc) * (qc - q)) / 2 };
}

/** Cobb–Douglas U = x^s · y^(1−s): chi s phần thu nhập cho x. */
export function consumer(income: number, px: number, py: number, s: number) {
  const x = (s * income) / px, y = ((1 - s) * income) / py;
  return { x, y, u: x ** s * y ** (1 - s) };
}

/** Cân bằng Nash thuần của trò chơi 2×2. g[hàng][cột] = [A, B]. */
export type Game = [[[number, number], [number, number]], [[number, number], [number, number]]];
export function nash(g: Game): [number, number][] {
  const out: [number, number][] = [];
  for (const r of [0, 1]) for (const c of [0, 1])
    if (g[r][c][0] >= g[1 - r][c][0] && g[r][c][1] >= g[r][1 - c][1]) out.push([r, c]);
  return out;
}

/** Lao động: sản phẩm biên MPL = 20 − 2L, giá sản phẩm p, lương w. */
export const mpl = (l: number) => 20 - 2 * l;
export const hire = (price: number, w: number) => Math.max(0, (20 - w / price) / 2);

/** Gini từ các nhóm dân số bằng nhau (tự sắp xếp nghèo → giàu). */
export function gini(incomes: number[]) {
  const s = [...incomes].sort((x, y) => x - y), total = s.reduce((x, y) => x + y, 0), n = s.length;
  const cum = [0];
  s.forEach((v, i) => cum.push(cum[i] + v / total));
  let area = 0;
  for (let i = 0; i < n; i++) area += (cum[i] + cum[i + 1]) / 2 / n;
  return { cum, gini: 1 - 2 * area };
}

/** Chợ xe cũ: chất lượng trải đều 0–max. Người bán giữ xe ở giá v, người mua trả tối đa k·v. */
export function lemons(max: number, k: number, price: number) {
  const top = Math.min(max, price);      // chỉ xe có v ≤ giá được rao bán
  const avg = top / 2;                   // chất lượng trung bình của xe rao bán
  return { top, avg, worth: k * avg, trade: k * avg >= price && price > 0 };
}
