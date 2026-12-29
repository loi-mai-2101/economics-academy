// Kiểm mô hình bằng cách tính khác: đạo hàm số, dò lưới, lặp dài, thay ngược vào phương trình gốc.
import assert from 'node:assert/strict';
import * as M from './model';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, `${a} ≠ ${b}`);
const grid = (f: (x: number) => number, lo: number, hi: number, n = 200000) => { let best = -Infinity, at = lo; for (let i = 0; i <= n; i++) { const x = lo + ((hi - lo) * i) / n, v = f(x); if (v > best) { best = v; at = x; } } return at; };

// Ch.1: năng suất biên là độ dốc; lương + tiền thuê vốn = cả chiếc bánh
for (const k of [1, 8, 20]) for (const a of [0.25, 1 / 3, 0.5]) { near(M.mpk(k, a), (M.cd(k + 1e-5, a) - M.cd(k - 1e-5, a)) / 2e-5, 1e-5); near(M.wage(k, a) + k * M.mpk(k, a), M.cd(k, a), 1e-9); }
{ const Y = (A: number, K: number, L: number) => A * K ** (1 / 3) * L ** (2 / 3); const g = Math.log(Y(1.01, 1.03, 1.02) / Y(1, 1, 1)); near(M.residual(g, Math.log(1.03), Math.log(1.02)), Math.log(1.01), 1e-9); }
// Ch.2: lặp dài tới trạng thái dừng; mức vàng bằng dò lưới
for (const s of [0.2, 0.3, 0.5]) near(M.solowPath(1, s, 3000)[3000], M.kStar(s), 1e-6);
near(grid((s) => (1 - s) * Math.sqrt(M.kStar(s)), 0.01, 0.99, 98), 0.5, 1e-9); near(grid((s) => (1 - s) * M.kStar(s, 0.1, 1 / 3) ** (1 / 3), 0.01, 0.99, 9800), 1 / 3, 2e-4);
{ const o = M.savingShift(0.2, 0.3); near(o[0].c, 1.6); assert.ok(o[5].c < 1.6 && o[80].c > 2.05); const z = M.savingShift(0.7, 0.5); assert.ok(z.slice(5).every((x) => x.c > z[0].c)); }
// Ch.3: tốc độ hội tụ đo từ mô hình đầy đủ (bước thời gian nhỏ)
for (const a of [1 / 3, 2 / 3]) { const need = 0.06, s = 0.2, dt = 0.01, ks = M.effStar(s, need, a); let k = ks * 0.99; const y0 = Math.log(k / ks); for (let i = 0; i < 1000; i++) k += dt * (s * k ** a - need * k); near(-Math.log(Math.log(k / ks) / y0) / 10, M.speed(a, need), 3e-4); }
near(M.catching(25, 0.04, 0), 25); near(Math.log(M.catching(25, 0.04, Math.log(2) / 0.04) / 100), Math.log(0.25) / 2, 1e-9);
// Ch.4
{ let K = 100; const g = M.akGrowth(0.2, 0.4, 0.05); for (let t = 0; t < 10; t++) K = K + 0.2 * 0.4 * K - 0.05 * K; near(K, 100 * (1 + g) ** 10, 1e-6); }
{ const a = M.ideas(0.1, false), b = M.ideas(0.1, true, 1500), o = M.ideas(0.05, true); near(a[50].g, 0.04, 1e-9); near(b[0].g, 0.04, 1e-9); near(b[1500].g, 1.01 ** 2 - 1, 1e-3); near(o[60].y / o[59].y - 1, 0.02, 3e-4); }
// Ch.5: dò lưới mọi cách chia tiêu dùng
for (const [y1, y2, r, sig] of [[100, 110, 0.1, 1], [60, 150, 0.05, 2], [120, 40, 0.2, 0.5]] as const) { const u = (c: number) => (sig === 1 ? Math.log(c) : c ** (1 - sig) / (1 - sig)), W = y1 + y2 / (1 + r), o = M.twoPeriod(y1, y2, r, 0.95, sig); near(grid((c) => u(c) + 0.95 * u((W - c) * (1 + r)), 0.5, W - 0.5), o.c1, 2e-3); near(o.c1 + o.c2 / (1 + r), W); }
{ const o = M.twoPeriod(50, 150, 0.05, 1 / 1.05, 1, true); near(o.c1, 50); near(o.c2, 150); assert.ok(o.stuck); }
for (const d of [1, 10, 40]) { let c = 0; for (let t = 0; t < 40; t++) c += M.windfall(d, 0.3, t); near(c, 20 * d, 1e-9); }
// Ch.6: trạng thái dừng thoả phương trình Euler; đường yên ngựa tốt hơn các cách chia khác
{ const o = M.ramseyStar(); near(1 / (2 * Math.sqrt(o.k)) - 0.1, 0.025); near(o.k, 16); near(o.c, 2.4); near(M.ramseyStar(M.RHO, 0.2).k, 10.24); const c0 = M.saddle(4); const p = M.ramseyPath(4, c0, 60).out; const [k, c] = p[45]; assert.ok(Math.abs(k - 16) < 0.8 && Math.abs(c - 2.4) < 0.08, `${k} ${c}`); }
{ // Tối ưu trực tiếp bằng quy hoạch động thô rồi so tiêu dùng ban đầu
  const n = 500, K = Array.from({ length: n }, (_, i) => 0.5 + (i * 25) / n); let V = K.map(() => 0); const b = 1 / 1.025; let pick = 0;
  for (let it = 0; it < 260; it++) V = K.map((k, i) => { const res = Math.sqrt(k) + 0.9 * k; let best = -1e9; for (let j = Math.max(0, i - 12); j < Math.min(n, i + 26); j++) { const c = res - K[j]; if (c <= 0) break; const v = Math.log(c) + b * V[j]; if (v > best) { best = v; if (i === 70) pick = c; } } return best; });
  near(pick, M.saddle(K[70]), 0.06); }
{ const { k, R } = M.olg(0.25, 1, 0); let x = 0.5; for (let t = 0; t < 200; t++) x = 0.5 * 0.75 * x ** 0.25; near(x, k); near(0.25 * k ** -0.75, R); assert.ok(R < 1); near(M.olg(1 / 3, 1, 0).R, 1); }
{ let w = 0, o = 0; for (let a = 20; a < 80; a += 0.001) { const m = Math.exp(-0.01 * (a + 0.0005)); if (a < 65 - 1e-9) w += m; else o += m; } near(M.support(65, 80, 0.01), w / o, 1e-3); near(M.support(65, 80, 0), 3); }
// Ch.7: vốn chọn ra lãi nhiều nhất
for (const uc of [0.12, 0.15, 0.2]) near(grid((K) => 6 * Math.sqrt(K) - uc * K, 1, 1500, 299800), M.firmK(uc), 0.02);
for (const [q, phi] of [[1.2, 2], [0.9, 4]]) near(grid((x) => q * x - x - (phi / 2) * (x - 0.1) ** 2, -0.5, 1, 150000), M.investRate(q, phi), 1e-4);
// Ch.8: mô phỏng dòng người; mức gốc
{ let u = 0.2; for (let t = 0; t < 3000; t++) u = u + 0.015 * (1 - u) - 0.285 * u; near(u, M.uFlow(0.015, 0.285)); near(u, 0.05); }
for (const rigid of [false, true]) { const o = M.market({ rigid }); near(o.theta, 1); near(o.u, 5); near(o.v, 5); near(M.beveridge(o.u), o.v); const z = M.market({ p: 0.995, rigid }); near(M.beveridge(z.u), z.v, 1e-6); near((z.w * 1 - 0.995) * -1 / 0.02, (0.15 / (0.5 + 0.02 / 0.285)) * Math.sqrt(z.theta) / 0.285, 1e-6); }
for (const [w, a] of [[10, 0], [10, 40], [20, 40]]) near(grid((h) => Math.log(w * h + a) + Math.log(16 - h), 0.01, 15.9), M.hours(w, a), 1e-3);
// Ch.9: thay đường đi vào các phương trình gốc (đã lấy log quanh trạng thái dừng)
for (const [rho, eps] of [[0.95, 1], [0.5, 3], [0, 0.5]]) { const o = M.rbc(rho, eps, 200), al = 1 / 3, rk = 1 / 0.99 - 1 + 0.025, iy = (0.025 * al) / rk; for (let t = 0; t < 60; t++) { const x = o[t], z = o[t + 1]; near(x.y, x.a + al * x.k + (1 - al) * x.n, 1e-9); near(x.y, (1 - iy) * x.c + iy * x.i, 1e-9); near(x.c + x.n / eps, x.y - x.n, 1e-9); near(z.k, 0.975 * x.k + 0.025 * x.i, 1e-9); near(z.c - x.c, 0.99 * rk * (z.y - z.k), 1e-9); } assert.ok(Math.abs(o[200].k) < 0.2); }
// Ch.10: thay vào IS, Phillips và quy tắc lãi suất
for (const s of ['demand', 'cost', 'money'] as const) for (const [f, y, k] of [[1.5, 0.125, 0.1], [2.5, 0.5, 0.3]]) { const o = M.nk(s, f, y, k), r = 0.7, e = s === 'demand' ? 2 : 0, u = s === 'cost' ? 1 : 0, v = s === 'money' ? 1 : 0; near(o.y, r * o.y - (o.i - r * o.pi - e)); near(o.pi, 0.99 * r * o.pi + k * o.y + u); near(o.i, f * o.pi + y * o.y + v); }
{ const o = M.nkOnce(-3, 0, 1.5, 0.5); near(o.y, -(o.i - 0) - 3); near(o.pi, 0.5 * o.y); }
// Ch.11: chỗ dân đoán đúng; dò lưới lạm phát tốt nhất
for (const [pe, om, g] of [[0, 1, 4], [2, 0.5, 3]]) near(grid((p) => -M.lossOf(p, pe, om, g), -5, 15), M.tempt(pe, om, g), 1e-3);
{ let pe = 0; for (let t = 0; t < 200; t++) pe = M.tempt(pe, 1, 4); near(pe, 4); near(M.lossOf(4, 4, 1, 4), 32); near(M.lossOf(0, 0, 1, 4), 16); near(M.lossOf(2, 0, 1, 4), 8); }
near(grid((p) => -(p ** 2 + 0.25 * ((p - 2) / 0.5) ** 2), -2, 4), M.tradeoff(2, 0.25, 0.5).pi, 1e-3);
{ const o = M.trap(3, 0); near(o.y[2], -1); near(o.pi[2], 1.8); near(o.y[1], -1 - 0.5 * (4 - 1.8)); assert.ok(M.trap(3, 1).y[0] > o.y[0]); }
// Ch.12: đúng ở mức thặng dư cần thiết thì nợ đứng yên; quanh ngưỡng thì tách hai ngả
for (const b of [60, 120, 180]) near(M.debtNext(b, 2, 3, M.needSurplus(b, 2, 3)), b, 1e-9);
{ const tip = M.tipping(2, 3, 2)!; const go = (b: number) => { for (let t = 0; t < 400 && b > 0 && b < 400; t++) b = M.debtNext(b, 2, 3, 2); return b; }; assert.ok(go(tip - 3) < 1 && go(tip + 3) > 399); }
{ let y = 0; for (let t = 0; t < 4000; t++) y = 0.5 * y + 0.5 * (1 + 0.4 * y - 0.2 * y); near(y, M.multiplier(0.4, 0.2), 1e-6); }
// Ch.13
near(M.saving(M.homeRate(2, 5), 2), M.investing(M.homeRate(2, 5), 5));
for (const t of [0, 1, 5]) near(M.overshoot(5, 2, 0.7, t + 1) - M.overshoot(5, 2, 0.7, t), 2 * 0.7 ** t); // lãi thấp hơn bao nhiêu thì đồng tiền phải lên bấy nhiêu
{ const { at, jump } = M.attack(40, 5, 2); near(at, 6); near(40 - 5 * at, jump); }
// Ch.14
{ const f = M.runPoint(1.2, 1.5); near(f, 50); near(M.waitPay(f, 1.2, 1.5), 1.2); near(M.waitPay(25, 1.2, 1.5), 1.4); }
{ const o = M.fireSale(1, 10, 0.05, 200); near(o.lost, 1 / (1 - 0.45), 1e-6); }
