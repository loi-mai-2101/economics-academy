// Kiểm mô hình bằng cách tính khác: tích phân số, bảng tra kinh điển, mô phỏng. Chạy qua `npm run verify`.
import assert from 'node:assert/strict';
import * as M from './model';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, `${a} ≠ ${b}`);
const integ = (f: (x: number) => number, a: number, b: number, n = 20000) => { let s = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h); return s * h; };

// Mô tả dữ liệu
near(M.median([5, 1, 3]), 3); near(M.median([4, 1, 3, 2]), 2.5); near(M.variance([2, 4, 6]), 4);
near(M.corr([1, 2, 3], [2, 4, 6]), 1); near(M.corr([1, 2, 3], [3, 2, 1]), -1); near(M.corr([1, 2, 3], [1, 0, 1]), 0);
{ const x = [1, 2, 3, 5], y = [2, 3, 5, 4], { a, b } = M.fit(x, y), sse = (p: number, q: number) => M.sum(x.map((v, i) => (y[i] - p - q * v) ** 2)); for (const d of [-0.01, 0.01]) { assert.ok(sse(a, b) < sse(a + d, b)); assert.ok(sse(a, b) < sse(a, b + d)); } }
near(M.sum(M.histogram([0, 9, 10, 19, 29.9], 0, 30, 10).map((h) => h.n)), 5); near(M.histogram([10], 0, 30, 10)[1].n, 1);

// Bảng tra: chuẩn, t, chi bình phương, F
for (const [z, p] of [[0, 0.5], [1, 0.8413], [1.645, 0.95], [1.96, 0.975], [-1.28, 0.1003], [2.33, 0.9901]] as const) near(M.normCdf(z), p, 6e-5);
for (const [p, z] of [[0.95, 1.6449], [0.975, 1.96], [0.995, 2.5758]] as const) near(M.normInv(p), z, 6e-5);
for (const [p, df, t] of [[0.975, 1, 12.706], [0.975, 4, 2.776], [0.975, 9, 2.262], [0.95, 9, 1.833], [0.975, 24, 2.064], [0.975, 30, 2.042], [0.995, 10, 3.169]] as const) near(M.tInv(p, df), t, 6e-4);
for (const [p, df, c] of [[0.95, 1, 3.841], [0.95, 2, 5.991], [0.95, 5, 11.070], [0.99, 1, 6.635], [0.95, 10, 18.307]] as const) near(M.chi2Inv(p, df), c, 6e-4);
near(M.fCdf(3.89, 2, 12), 0.95, 5e-4); near(M.fCdf(4.96, 1, 10), 0.95, 5e-4);
// Hàm phân phối khớp diện tích dưới hàm mật độ
for (const x of [-2.2, -0.4, 0.9, 2.7]) { near(M.normCdf(x), integ((u) => M.normPdf(u), -10, x), 1e-6); near(M.tCdf(x, 7) - 0.5, integ((u) => M.tPdf(u, 7), 0, x), 1e-6); }
near(M.chi2Cdf(4, 2), 1 - Math.exp(-2)); near(integ((u) => M.normPdf(u, 30, 5), 20, 40), M.normCdf(2) - M.normCdf(-2));

// Rời rạc
near(M.comb(5, 2), 10); near(M.comb(52, 5), 2598960, 1e-3); near(M.binomPmf(4, 0.5, 2), 6 / 16); near(M.binomPmf(3, 0.2, 1), 3 * 0.2 * 0.64);
near(M.sum(M.times(21, (k) => k * M.binomPmf(20, 0.3, k))), 6); near(M.sum(M.times(60, (k) => (k - 4) ** 2 * M.poisPmf(4, k))), 4); near(M.poisPmf(3, 0), Math.exp(-3)); near(M.poisCdf(4, 7), 0.9489, 6e-5);
assert.ok(M.birthday(22) < 0.5 && M.birthday(23) > 0.5); near(M.birthday(23), 0.5073, 6e-5);
near(M.coinP(10, 9), 22 / 1024); near(M.coinP(10, 5), 1); near(M.coinP(100, 60), 0.0569, 6e-5);

// Bayes: đếm từng người trong mô phỏng
{ const r = M.rng(1); let pos = 0, hit = 0; for (let i = 0; i < 400000; i++) { const sick = r() < 0.05, plus = r() < (sick ? 0.9 : 0.1); if (plus) { pos++; hit += +sick; } } near(hit / pos, M.screen(1000, 0.05, 0.9, 0.1).post, 0.01); }
// Danh mục: mô phỏng hai lợi suất tương quan
{ const r = M.rng(2), A = { m: 8, s: 20 }, B = { m: 4, s: 10 }, v = M.times(200000, () => { const u = M.randn(r), w = -0.4 * u + Math.sqrt(1 - 0.16) * M.randn(r); return 0.3 * (8 + 20 * u) + 0.7 * (4 + 10 * w); }), f = M.folio(0.3, A, B, -0.4); near(M.mean(v), f.m, 0.06); near(M.sd(v), f.s, 0.06); }
// Năng lực kiểm định: mô phỏng trung bình mẫu
{ const r = M.rng(3), P = M.power(25, 5, 10, 0.05); let hit = 0; for (let i = 0; i < 20000; i++) hit += +(M.mean(M.times(25, () => 5 + 10 * M.randn(r))) > P.cut); near(hit / 20000, P.power, 0.01); near(P.power + P.beta, 1); near(1 - M.normCdf(P.cut, 0, P.se), 0.05); }
// Khoảng tin cậy t: phủ đúng khoảng 95 %
{ const r = M.rng(4), k = M.tInv(0.975, 4); let ok = 0; for (let i = 0; i < 20000; i++) { const a = M.times(5, () => M.randn(r)); ok += +(Math.abs(M.mean(a)) < (k * M.sd(a)) / Math.sqrt(5)); } near(ok / 20000, 0.95, 0.006); }
// Chi bình phương 2×2 bằng công thức tắt N(ad − bc)²/(tích các tổng)
near(M.chi2Stat([[30, 70], [50, 50]]), (200 * (30 * 50 - 70 * 50) ** 2) / (100 * 100 * 80 * 120));
// ANOVA hai nhóm bằng bình phương của thống kê t gộp
{ const a = [3, 5, 7, 9], b = [6, 8, 11, 11], t = (M.mean(a) - M.mean(b)) / Math.sqrt(((M.variance(a) + M.variance(b)) / 2) * 0.5); near(M.anova([a, b]).F, t * t); }
// Bộ sinh số: đều và chuẩn
{ const r = M.rng(5), u = M.times(100000, () => r()), g = M.times(100000, () => M.randn(r)); near(M.mean(u), 0.5, 0.005); near(M.mean(g), 0, 0.012); near(M.sd(g), 1, 0.012); }
