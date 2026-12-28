// Kiểm mô hình của môn: đối chiếu công thức với tích phân số / dò lưới. Chạy qua `npm run verify`.
import assert from 'node:assert/strict';
import * as E from './econ';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, `${a} ≠ ${b}`);
const M = { a: 100, b: 1, c: 20, d: 1 };
const integ = (f: (x: number) => number, a: number, b: number, n = 20000) => { let s = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h); return s * h; };
near(E.equilibrium(M).p, 60); near(E.equilibrium(M).q, 40);
for (const price of [30, 45, 50]) { const r = E.priceControl(M, 'ceiling', price); near(r.cs, integ((q) => E.demandP(M, q) - price, 0, r.q), 1e-3); near(r.ps, integ((q) => price - E.supplyP(M, q), 0, r.q), 1e-3); near(r.dwl, integ((q) => E.demandP(M, q) - E.supplyP(M, q), r.q, 40), 1e-3); near(r.cs + r.ps + r.dwl, 1600, 1e-6); }
for (const b of [0.25, 1, 2]) for (const t of [10, 20, 40]) { const m = { a: 60 + 40 * b, b, c: 20, d: 1 }, r = E.tax(m, t), e = E.equilibrium(m), tot = E.surplus(m, e.q, e.p); near(r.pb - r.ps, t); near(r.cs + r.psur + r.revenue + r.dwl, tot.cs + tot.ps, 1e-6); near(r.buyerShare, b / (b + 1)); }
{ const r = E.tariff(M, 40, 10), cs = (p: number) => integ((q) => E.demandP(M, q) - p, 0, E.demandQ(M, p)), ps = (p: number) => integ((q) => p - E.supplyP(M, q), 0, E.supplyQ(M, p)); near(cs(40) + ps(40) - cs(50) - ps(50) - r.revenue, r.dwl, 1e-2); near(E.tariff(M, 40, 30).imports, 0); }
{ const r = E.externality(M, 20, 0); near(r.dwl, integ((q) => E.supplyP(M, q) + 20 - E.demandP(M, q), r.best, r.q), 1e-3); near(E.externality(M, 20, 20).dwl, 0); }
for (const q of [3, 8, 15]) near(E.cost.mc(q), (E.cost.tc(q + 1e-4) - E.cost.tc(q - 1e-4)) / 2e-4, 1e-4);
near(E.cost.avc(10), E.MIN_AVC); near(E.cost.mc(10), E.MIN_AVC);
for (const p of [7, 9.5, 12, 16.5, 22]) { let best = -E.FC; for (let q = 0.01; q < 30; q += 0.01) best = Math.max(best, p * q - E.cost.tc(q)); near(E.firmChoice(p).profit, best, 1e-3); }
{ const m = E.monopoly(100, 1, 20); let best = 0; for (let q = 0; q <= 100; q += 0.01) best = Math.max(best, (100 - q - 20) * q); near(m.profit, best, 1e-3); near(m.dwl, 800); }
{ const r = E.consumer(400, 20, 40, 0.5); let best = 0; for (let x = 0; x <= 20; x += 0.001) best = Math.max(best, Math.sqrt(x * (400 - 20 * x) / 40)); near(r.u, best, 1e-4); }
assert.deepEqual(E.nash([[[8, 8], [2, 12]], [[12, 2], [4, 4]]]), [[1, 1]]);
near(E.gini([1, 1, 1]).gini, 0); near(E.gini([25, 75]).gini, 0.25);
near(E.hire(20, 160), 6);
assert.equal(E.lemons(100, 1.5, 40).trade, false); assert.equal(E.lemons(100, 2.2, 40).trade, true);
// Đáp số gõ cách khác trong chương 9: Cournot bằng lặp phản ứng tốt nhất
{ let a = 0, b = 0; for (let i = 0; i < 200; i++) { a = (90 - b) / 2; b = (90 - a) / 2; } near(a, 30); }
// Mỗi thử thách có số cố định phải đạt được trên thanh trượt
{ let bestT = 0, r = 0; for (let t = 0; t <= 50; t++) { const v = E.tax({ a: 100, b: 1, c: 20, d: 1 }, t).revenue; if (v > r) { r = v; bestT = t; } } assert.equal(bestT, 40); }
{ const st = new Set<string>(); for (let p = 4; p <= 24; p += 0.5) st.add(E.firmChoice(p).state); assert.deepEqual([...st].sort(), ['even', 'loss', 'profit', 'shut']); }

