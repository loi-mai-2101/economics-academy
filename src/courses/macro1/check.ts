// Kiểm mô hình bằng cách tính khác: lặp từng vòng, dò lưới, mô phỏng dài. Chạy qua `npm run verify`.
import assert from 'node:assert/strict';
import * as M from './model';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, `${a} ≠ ${b}`);
const root = (f: (x: number) => number, lo: number, hi: number) => { for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (f(lo) * f(mid) <= 0) hi = mid; else lo = mid; } return (lo + hi) / 2; };

near(M.growPath(-2, 5, 1).nominal, 102.9); near(M.basket([50, 50], [10, 0]), 5);
near(root((u) => M.ws(u, 0) - M.ps(25), 0, 25), 5); for (const [m, z] of [[10, 0], [40, 3], [25, 4]]) near(root((u) => M.ws(u, z) - M.ps(m), 0, 30), M.naturalU(m, z), 1e-6);
// Số nhân: cộng từng vòng chi tiêu
for (const c1 of [0.3, 0.6, 0.8]) { let s = 0, r = 1; for (let i = 0; i < 500; i++) { s += r; r *= c1; } near(M.multiplier(c1), s); }
for (const m of [M.BASE, { c1: 0.75, G: 260, T: 150, I: 120 }]) { let Y = 0; for (let i = 0; i < 2000; i++) Y = M.demand(m, Y); near(M.crossY(m), Y, 1e-6); }
near(M.crossY(M.BASE), 1000);
for (const i of [1, 2, 5]) near(M.moneyRate(1000, M.moneyDemand(1000, i)), i);
{ const b = M.bank(150, 4); near(b.reserves + b.loans, b.deposits + b.equity); near(b.equity, 4); }
for (const r of [0, 2, 5]) near(M.isY(r, 20, 10, -5), root((Y) => 160 + 0.6 * (Y - 210) + 180 - 10 * r - 5 + 220 - Y, 0, 4000), 1e-6);
near(M.isY(2), 1000);
near(M.phillipsPath(4, true, 5)[5], 7); near(M.phillipsPath(4, false, 5)[5], 3);
// Quy tắc Taylor: phản ứng > 1 thì lạm phát quay về 2, < 1 thì chạy xa mãi
for (const shock of ['demand', 'supply'] as const) { near(M.loop({ shock, phi: 1.5, b: 0.5 }, 80)[80].pi, 2, 1e-3); assert.ok(M.loop({ shock, phi: 0.6, b: 0 }, 40)[40].pi > 50); }
{ const o = M.loop({ shock: 'supply', phi: 1.5, b: 0.5 }); for (let t = 1; t < o.length; t++) { near(1000 * (1 + o[t].gap / 100), M.isY(o[t].i - o[t - 1].pi), 1e-6); near(o[t].i, M.taylor(o[t - 1].pi, o[t].gap)); } }
{ const p = M.debtPath(60, 5, 3, 2, 400); assert.ok(p[400] > p[399]); near(M.debtPath(60, 2, 4, 1, 3000)[3000], 1 / (1 - 1.02 / 1.04), 1e-4); }
{ let k = 1; for (let t = 0; t < 5000; t++) k = k + 0.3 * Math.sqrt(k) - 0.1 * k; near(M.solow(0.3, 0.1).k, k, 1e-6); let best = 0, at = 0; for (let s = 0.01; s < 1; s += 0.01) { const c = M.solow(s, 0.1).c; if (c > best) { best = c; at = s; } } near(at, 0.5, 1e-6); }
{ const a = M.catchUp(0.2, 0); near(a[0].us, 20, 1e-6); near(a[60].us / a[60].lead, 0.2, 1e-9); const b = M.catchUp(0.2, 5, 600)[600]; near(b.us / b.lead, 1, 1e-3); }
// UIP: gửi hai nơi ra cùng số tiền; Mundell–Fleming: cộng đủ C + I + G + NX
{ const E = M.uip(5, 2); near(1.05, (E * 1.02) / 1); const { E: e, Y, nx } = M.mundell(3, 2, 20); near(160 + 0.6 * (Y - 200) + 180 - 30 + 220 + nx, Y); assert.ok(e > 1); const o = M.mundell(2, 2); near(o.Y, 1000); near(o.nx, 0); }
{ let v = 1000 / 1.04; v /= 1.04; near(M.bondPrice(1000, 4, 2), v); }
// Các thử thách có số cố định đều nằm trên bước nhảy
near(M.crisisY(0, 0, 0), 900); near(M.crisisY(0, 1, 30), 1000);
for (const [s, i, g] of [['panic', 2.8, 0], ['panic', 4, 12], ['boom', 6, 0]] as const) near(M.room(s, i, g).u, 5, 1e-6);
near(M.room('tech', 2, 0).u, 5, 1e-6);
near(M.room('oil', 6.4, 0).pi, 2, 1e-6);
near(M.crisisY(0, 2, 20), 1000); assert.ok(Math.abs(M.room('oil', 6.5, 0).pi - 2) < 0.25); near(M.room('oil', 4, 0).pi, 5);
assert.ok(Math.abs(M.room('panic', 2.75, 0).u - 5) < 0.3 && Math.abs(M.room('panic', 2.75, 0).pi - 2) < 0.3);
