// Kiểm mô hình và các đạo hàm, tích phân nêu trong bài bằng cách tính khác. Chạy qua `npm run verify`.
import assert from 'node:assert/strict';
import * as M from './model';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, `${a} ≠ ${b}`);
const integ = (f: (x: number) => number, a: number, b: number, n = 20000) => { let s = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h); return s * h; };
const D = (f: (x: number) => number, x: number, h = 1e-4) => (f(x + h) - f(x - h)) / (2 * h);
const argmax = (f: (x: number) => number, a: number, b: number, st: number) => { let k = a; for (let x = a; x <= b + 1e-9; x += st) if (f(x) > f(k)) k = x; return k; };
const grid = (f: (x: number, y: number) => number, X: number, Y: number, st: number) => { let b = [0, 0]; for (let x = 0; x <= X; x += st) for (let y = 0; y <= Y; y += st) if (f(x, y) > f(b[0], b[1])) b = [x, y]; return b; };

// Ben: doanh thu là giá × lượng, đạo hàm khớp hiệu số, đỉnh lãi khớp dò lưới
for (const q of [1, 4, 7.5]) { near(M.ben.R(q), M.ben.P(q) * q); near(D(M.ben.R, q), M.ben.MR(q), 1e-5); near(D(M.ben.C, q), M.ben.MC(q), 1e-5); near(M.ben.profit(q), M.ben.R(q) - M.ben.C(q)); near(M.ben.AC(q), M.ben.C(q) / q); near(D(M.ben.AC, q), (M.ben.MC(q) - M.ben.AC(q)) / q, 1e-5); }
for (const c of [0, 40, 80, 120]) near(argmax((q) => M.ben.profit(q, c), 0, 12, 0.01), M.ben.best(c), 0.006);
near(M.ben.profit(4), 220); near(argmax((t) => t * (160 - t) / 40, 0, 160, 0.5), 80);
near(argmax((q) => -M.ben.AC(q), 0.5, 10, 0.001), Math.sqrt(10), 1e-3);
// Bậc ba
for (const p of [8, 15, 20]) for (const q of [1, 3, 5]) near(D((x) => M.cubic.profit(p, x), q), M.cubic.slope(p, q), 1e-5);
near(M.cubic.profit(15, 1), -7); near(M.cubic.profit(15, 5), 25); assert.ok(argmax((q) => M.cubic.profit(9, q), 0, 9, 0.01) === 0);
// Quy tắc đạo hàm và đáp số lẻ trong câu hỏi
near(D((x) => (3 * x + 1) ** 2, 2), 42, 1e-4); near(D((x) => Math.exp(0.05 * x), 10), 0.05 * Math.exp(0.5), 1e-6); near(D((x) => Math.log(x * x + 1), 3), 0.6, 1e-6);
near((D((p) => 1000 * p ** -1.5, 4) * 4) / (1000 * 4 ** -1.5), -1.5, 1e-5); near(D((x) => x ** 1.5, 9), 4.5, 1e-5);
// Lãi kép, tổng, khoản vay: lặp từng năm
{ let v = 1000; for (let i = 0; i < 12; i++) v *= 1.04; near(M.compound(1000, 0.04, 12), v, 1e-6); near(1.05 ** M.yearsTo(2, 0.05), 2); }
{ let s = 0; for (let i = 0; i < 9; i++) s += 0.8 ** i; near(M.geo(0.8, 9), s); }
{ let s = 0; for (let i = 1; i <= 5; i++) s += 100 / 1.06 ** i; near(M.annuity(100, 0.06, 5), s); let debt = 10000; const p = M.loanPay(10000, 0.05, 5); for (let i = 0; i < 5; i++) debt = debt * 1.05 - p; near(debt, 0, 1e-6); }
// Tích phân
near(integ(M.ben.MC, 0, 4), 320); near(M.leftSum(M.ben.MC, 4, 4000), 320, 0.1); near(M.leftSum(M.ben.MC, 4, 4), 280);
for (const p of [19, 36, 64]) near(M.curvedCS(p).cs, integ((q) => 100 - q * q - p, 0, M.curvedCS(p).q), 1e-4);
near(integ((t) => 1000 * Math.exp(-0.05 * t), 0, 10), 20000 * (1 - Math.exp(-0.5)), 1e-3);
near(integ((x) => (2 * x) / (x * x + 1), 0, 3), Math.log(10), 1e-6); near(integ((x) => x * Math.exp(-x), 0, 2), 1 - 3 * Math.exp(-2), 1e-6); near(integ((x) => 2 * x * Math.exp(x * x), 0, 1), Math.E - 1, 1e-6); near(integ((x) => 3 * x * x * Math.sqrt(x ** 3 + 1), 0, 2), 52 / 3, 1e-5); near(integ((x) => x * Math.exp(x), 0, 1), 1, 1e-6);
// Hai biến
near(D((l) => M.cd.Q(l, 9), 4), M.cd.MPL(4, 9), 1e-6); near(D((k) => M.cd.Q(4, k), 9), M.cd.MPK(4, 9), 1e-6); near(4 * M.cd.MPL(4, 9) + 9 * M.cd.MPK(4, 9), M.cd.Q(4, 9));
{ const [x, y] = grid(M.twoShops, 10, 10, 0.05); near(x, 4, 0.03); near(y, 6, 0.03); near(M.twoShops(4, 6), 76); }
{ let best = [9, 9, 99]; for (let a = 0; a <= 4; a += 0.05) for (let b = -1; b <= 2; b += 0.05) { const s = M.sse(M.PTS, a, b); if (s < best[2]) best = [a, b, s]; } near(best[0], 2, 0.03); near(best[1], 0.5, 0.03); near(M.sse(M.PTS, 2, 0.5), 1.5); }
// Ràng buộc: đi dọc ngân sách, dọc đường đẳng lượng
near(argmax((x) => x * (40 - 2 * x), 0, 20, 0.01), 10, 0.006); near(argmax((l) => -(20 * l + (5 * 100) / l), 1, 40, 0.01), 5, 0.006);
{ const v = (m: number) => { let b = 0; for (let x = 0; x <= m / 2; x += 0.001) b = Math.max(b, x * (m - 2 * x)); return b; }; near((v(40.5) - v(39.5)), 10, 0.01); }
// Ma trận
const A: M.Mat = [[2, 1], [1, 3]];
{ const I = M.mm(A, M.inv(A)); near(I[0][0], 1); near(I[0][1], 0); near(I[1][0], 0); near(I[1][1], 1); const s = M.solve(A, [8, 9]); near(2 * s[0] + s[1], 8); near(s[0] + 3 * s[1], 9); }
{ const p = [M.mv(A, [0, 0]), M.mv(A, [1, 0]), M.mv(A, [1, 1]), M.mv(A, [0, 1])]; let s = 0; p.forEach((u, i) => { const w = p[(i + 1) % 4]; s += u[0] * w[1] - u[1] * w[0]; }); near(s / 2, M.det(A)); } // định thức = diện tích
{ let Y = 0; const i = 6; for (let k = 0; k < 400; k++) Y = 100 + 0.6 * Y + 250 - 20 * i + 250; near(Y, 1200, 1e-6); near(0.5 * Y - 50 * i, 300, 1e-6); const r = M.islm(250, 300); near(r.Y, 1200); near(r.i, 6); near(M.islm(290, 350).Y, 1300); near(M.islm(290, 350).i, 6); near(M.islm(270, 250).Y, 1200); near(M.islm(310, 300).Y, 1300); }
{ let x = [0, 0]; for (let k = 0; k < 500; k++) x = [0.2 * x[0] + 0.3 * x[1] + 30, 0.4 * x[0] + 0.1 * x[1] + 90]; const s = M.solve([[0.8, -0.3], [-0.4, 0.9]], [30, 90]); near(s[0], x[0]); near(s[1], x[1]); near(s[0], 90); near(s[1], 140); } // Leontief bằng lặp từng vòng
// Theo thời gian
{ const y = M.path(0.5, 50, 20, 6); y.forEach((v, t) => near(v, 100 + 0.5 ** t * -80)); }
near(M.cobweb(0.5, 1, 20, 80).q[80], M.cobweb(0.5, 1, 20, 1).star); assert.ok(Math.abs(M.cobweb(1.2, 1, 30, 40).q[40]) > 1000);
{ let v: M.Vec = [1, 0]; for (let k = 0; k < 60; k++) v = M.mv(M.JOBS, v); near(v[0], 0.8); near(v[1], 0.2); near(M.eig(M.JOBS)[0], 1); near(M.eig(M.JOBS)[1], 0.5); const w = M.mv(M.JOBS, [1, -1]); near(w[0], 0.5); near(w[1], -0.5); }
{ let y = 20, dt = 1e-4; for (let t = 0; t < 5; t += dt) y += dt * 0.2 * (100 - y); near(y, 100 - 80 * Math.exp(-1), 0.01); }
near(M.geo(0.8, 11) * 0.2, 1 - 0.8 ** 11); assert.ok(0.8 ** 11 <= 0.1 && 0.8 ** 10 > 0.1); assert.ok(1.07 ** 11 >= 2 && 1.07 ** 10 < 2);
near(integ((t) => t * Math.exp(-0.1 * t), 0, 10), 100 - 200 / Math.E, 1e-5); near(integ((q) => 27 - 3 * q * q - 15, 0, 2), 16, 1e-6);
near(D((x) => x * Math.sqrt(x + 1), 3), 2.75, 1e-6); near(D((x) => (100 * x) / (x + 2), 8), 2, 1e-6); near(argmax((x) => -(14400 / x + x), 1, 400, 0.5), 120, 0.3);
// Thặng dư sản xuất, cổ tức tăng dần, giá bóng tại chỗ khác với nới hẳn một bàn
near(integ((q) => 64 - 10 - 1.5 * q * q, 0, 6), 216, 1e-4); near(integ((q) => 22 - 10 - 3 * q * q, 0, 2), 16, 1e-4);
{ let s = 0; for (let i = 0; i < 3000; i++) s += (3 * 1.02 ** i) / 1.08 ** (i + 1); near(s, 50, 1e-6); }
near(D((q) => M.ben.profit(q), 3), 40, 1e-5); near(M.ben.profit(4) - M.ben.profit(3), 20);
// Hạng 2: (1; −1; 1) nằm trong không gian nghiệm. Vectơ riêng: A(1; −2) = 2(1; −2)
for (const [a, b, c] of [[1, 2, 1], [2, 5, 3], [3, 7, 4]]) near(a - b + c, 0);
{ const w = M.mv([[4, 1], [2, 3]], [1, -2]); near(w[0], 2); near(w[1], -4); }
// Định thức 3 × 3 bằng công thức hoán vị (Sarrus), khác cách khai triển theo dòng trong bài
{ const sarrus = (m: number[][]) => [0, 1, 2].reduce((s, i) => s + m[0][i] * m[1][(i + 1) % 3] * m[2][(i + 2) % 3] - m[0][i] * m[1][(i + 2) % 3] * m[2][(i + 1) % 3], 0); near(sarrus([[1, 1, 1], [1, 2, 3], [2, 1, -1]]), -1); near(sarrus([[2, 1, 0], [0, 3, 1], [1, 0, 1]]), 7); }
