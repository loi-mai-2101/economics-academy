// Đối chiếu mô hình bằng cách tính khác: mô phỏng từng năm, dò lưới, đếm tay.
import assert from 'node:assert/strict';
import { CROSS, CY, MPD } from './data';
import * as M from './model';
const near = (a: number, b: number, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`);

// Tốc độ tăng: cộng dồn từng năm
{ let v = 1151; const g = M.rate(1151, 3306, 820); for (let i = 0; i < 820; i++) v *= 1 + g / 100; near(v, 3306, 1e-3); }
{ let v = 1, n = 0; while (v < 2) { v *= 1.02; n++; } near(n, Math.ceil(M.yearsTo(2, 2))); }
{ let f = 8.6, l = 100, n = 0; while (f < l) { f *= 1.057; l *= 1.02; n++; } near(n, Math.ceil(M.catchYears(8.6, 5.7, 2))); }
near(M.grow(100, 3, 2), 106.09);

// Dữ liệu: năm tăng dần, số dương, nối giữa hai năm nằm giữa hai đầu; vài số đọc tay từ bảng gốc
for (const c of Object.keys(MPD) as M.C[]) MPD[c].forEach(([y, v], i) => { assert.ok(v > 300 && v < 1e5); if (i) assert.ok(y > MPD[c][i - 1][0]); near(M.gdp(c, y)!, v); });
near(M.gdp('GBR', 1820)!, 3306); near(M.gdp('CHN', 1978)!, 1744); near(M.gdp('KOR', 2022)!, 41321); near(M.gdp('USA', 2022)!, 58487);
{ const v = M.gdp('GBR', 1000 + 126)!; near(v, Math.sqrt(1151 * 1320), 1e-6); } assert.equal(M.gdp('NLD', 1200), null);
assert.ok(CROSS.length > 130 && CROSS.every((r) => r.length === CY.length));

// Malthus: dò lưới dân số tới khi sinh = tử; mô phỏng về lại điểm đứng yên
for (const [A, e, l] of [[20, 0, 0], [30, 0, 0], [20, 6, 0], [26, 9, -6]]) {
  let best = 0, gap = 1e9; for (let n = 0.1; n < 60; n += 0.001) { const y = M.income(A, n), d = Math.abs(M.birth(y, l) - M.death(y, e)); if (d < gap) { gap = d; best = n; } }
  near(best, M.malthus(A, e, l).n, 0.01);
}
near(M.malthus(20).n, 4); near(M.malthus(20).y, 10); near(M.income(20, 16), 5);
{ const h = M.history({ jump: 50 }, 1500), z = h[1500]; near(z.y, 10, 0.02); near(z.N, 9, 0.05); }
{ const h = M.history({ kill: 50 }); near(h[20].y, 10 * Math.SQRT2, 1e-9); assert.ok(h[300].N > 3.9 && h[300].y < 10.3); }
{ const h = M.history({ g: 0.1 }, 1500); near(h[1500].y, 10 + 2 / 3, 0.03); } // công nghệ tăng 1 ‰ thì dân tăng khoảng 2 ‰

// Ngành mới và cả nước: đếm 100 người
near(M.aggregate(10, 4, 0), Array.from({ length: 100 }, (_, i) => (i < 10 ? 4 : 0)).reduce((a: number, b) => a + b, 0) / 100);
// Chọn kỹ thuật: hoà nhau đúng khi lương = 1,5 lần giá than
near(M.unitCost(M.HAND, 6, 4), M.unitCost(M.MACHINE, 6, 4)); assert.ok(M.unitCost(M.HAND, 12, 4) > M.unitCost(M.MACHINE, 12, 4) && M.unitCost(M.HAND, 4, 12) < M.unitCost(M.MACHINE, 4, 12));
near(M.regions(25, 15, 50).avg, (100 + 85) / 2);

// Quá độ dân số: cộng dồn từng ngày
for (const [D, L] of [[60, 50], [100, 20], [30, 90]]) { let p = 1; const dt = 0.01; for (let t = 0; t < 400; t += dt) p *= 1 + ((M.birthAt(t, D, L) - M.deathAt(t, D)) / 1000) * dt; near(p / M.popTimes(L), 1, 2e-3); }

// Gia đình: dò lưới tiền học
for (const th of [0.2, 0.5, 1]) for (const c of [10, 20]) { let e0 = 0, b = -1; for (let e = 0; e < 40; e += 0.001) { const v = (60 / (c + e)) * (1 + th * Math.sqrt(e)); if (v > b) { b = v; e0 = e; } } near(e0, M.family(th, c).e, 0.01); near(b, M.family(th, c).total, 1e-4); }
near(M.lossWithout(2.5, 100, 0), 0); near(M.lossWithout(2.5, 0, 0), 2.5);

// Biến công cụ: điều kiện đẹp thì IV gần 0,5 dù OLS lệch; có đường tắt thì IV lệch; nhiều hạt giống
{ const av = (f: (s: number) => number) => M.mean(Array.from({ length: 200 }, (_, s) => f(s))); near(av((s) => M.colonies(0.8, 0, 0, s).iv), 0.5, 0.03); assert.ok(av((s) => M.colonies(0.8, 0, 0, s).ols) > 0.62); near(av((s) => M.colonies(0.8, 0.2, 0, s).iv), 0.5 + 0.2 / 0.8, 0.04); }
// Ranh giới: nhiều mẫu, hai đường thẳng cho −25; so trung bình cả dải lệch thêm tilt × 100
{ const av = (f: (s: number) => number) => M.mean(Array.from({ length: 200 }, (_, s) => f(s))); near(av((s) => M.estimate(M.border(0.25, s), 100, true).gap), -25, 0.6); near(av((s) => M.estimate(M.border(0.25, s), 100, false).gap), -50, 0.6); }

// Solow: không công nghệ thì cuối cùng gần như đứng; có công nghệ a thì tăng a/(1 − α)
assert.ok(M.miracle(40, 0).first > 3 && M.miracle(40, 0).last < 0.6); near(M.miracle(10, 2, 400).last, 100 * (1.02 ** 1.5 - 1), 0.02); near(M.miracle(10, 0).first, 0, 1e-9);
// Hội tụ: phân kỳ 1980–2000, hội tụ 2000–2019
assert.ok(M.converge(1980, 2000).b > 0.2 && M.converge(2000, 2019).b < -0.1);
// Bốn nhóm: phương sai tính thẳng
{ const w = M.world(9, 4), l = w.groups.map(Math.log), m = M.mean(l); near(M.mean(l.map((v) => (v - m) ** 2)), w.total); near(w.groups[3] / w.groups[0], 36, 1e-9); }
{ let p = 106; for (let i = 0; i < 25; i++) p *= 0.8; near(p, M.learn(106, 20, 25)); }
