// Kiểm các hàm trong model.ts và những con số nêu trong bài bằng cách tính khác. Chạy qua `npm run verify`.
import assert from 'node:assert/strict';
import * as M from './model';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, `${a} ≠ ${b}`);
/** Tìm nghiệm của f trên [a, b] bằng chia đôi. */
const bisect = (f: (x: number) => number, a: number, b: number) => { for (let i = 0; i < 200; i++) { const c = (a + b) / 2; if (f(a) * f(c) <= 0) b = c; else a = c; } return (a + b) / 2; };
const argbest = (f: (x: number) => number, a: number, b: number, st: number) => { let k = a; for (let x = a; x <= b + 1e-9; x += st) if (f(x) > f(k)) k = x; return k; };

// Phân số: so với số thập phân; ước chung bằng cách thử mọi số
for (let a = 1; a < 9; a++) for (let b = 2; b < 9; b++) for (let c = 1; c < 5; c++) for (let d = 2; d < 9; d++) {
  const [u, v] = M.addFrac([a, b], [c, d]); near(u / v, a / b + c / d);
  for (let k = 2; k <= Math.min(u, v); k++) assert.ok(u % k || v % k, 'chưa tối giản');
  let l = Math.max(b, d); while (l % b || l % d) l++; assert.equal(M.lcm(b, d), l);
}
// Phần trăm: cộng dần từng phần thay vì nhân hệ số
{ let v = 12000; v -= v * 0.15; v += v * 0.06; near(M.chain(12000, -15, 6), v); near(M.chain(M.undo(72, -20), -20), 72); near(M.undo(54, 8), 50); near(M.pctChange(800, 920), 15); }
near(M.chain(100, 25, -20), 100); near(M.chain(100, 20, 20), 144); near(M.chain(100, -50, 100), 100);
// Phương trình và hệ: chia đôi, và thay ngược
near(M.solveLine(7, -4, 3, 12), bisect((x) => 7 * x - 4 - 3 * x - 12, -50, 50)); near(M.solveLine(2, -6, 5, -21), 5); near(M.solveLine(4, 30, 7, 6), 8);
for (const [a, b, c, d, e, g] of [[2, 3, 16, 4, -1, 4], [5, 2, 24, 3, 4, 20], [6, 2, 60, 3, 2, 42], [3, 2, 19, 2, 5, 20]]) { const [x, y] = M.solve2(a, b, c, d, e, g); near(a * x + b * y, c); near(d * x + e * y, g); }
near(bisect((p) => 90 - 2 * p - (p + 15), 0, 45), 25); near(bisect((p) => 140 - 3 * p - (p + 20), 0, 46), 30); near(bisect((x) => 30 + 0.2 * x - 50 - 0.1 * x, 0, 999), 200);
// Bậc hai: nghiệm thay ngược, đỉnh dò lưới
for (const [a, b, c] of [[1, -9, 20], [1, 2, -15], [3, 7, 2], [2, -5, -3], [1, -7, 10]]) { const r = M.roots(a, b, c); assert.equal(r.length, 2); r.forEach((x) => near(M.quad(a, b, c)(x), 0)); near((r[0] + r[1]) / 2, M.vertex(a, b, c)[0]); }
assert.equal(M.roots(1, 2, 5).length, 0); assert.equal(M.roots(1, -4, 4).length, 1);
near(argbest((x) => x * (40 - 2 * x), 0, 20, 0.01), 10, 0.006); near(argbest((x) => 60 * x - 3 * x * x, 0, 20, 0.01), M.vertex(-3, 60, 0)[0], 0.006); near(argbest((x) => -x * x + 14 * x - 33, 0, 14, 0.01), 7, 0.006);
near(argbest((p) => (p - 20) * Math.min(80, 120 - p), 20, 120, 0.1), 70, 0.06);
// Mũ và logarit: lặp từng năm, và đếm năm
{ let v = 500; for (let i = 0; i < 10; i++) v *= 1.06; near(M.compound(500, 0.06, 10), v, 1e-6); near(v, 895.42, 0.01); }
for (const [k, r] of [[2, 0.06], [1.5, 0.04], [4, 0.07], [3, 0.06]]) near(M.yearsTo(k, r), bisect((t) => Math.exp(t * Math.log1p(r)) - k, 0, 100));
near(M.yearsTo(4, 0.07), 2 * M.yearsTo(2, 0.07)); assert.ok(1.08 ** 7 > 1.7 && 1.08 ** 6 < 1.6); near(8 ** (2 / 3), 4); near(27 ** (2 / 3), 9); near(4 ** 0.1, 1.149, 1e-3);
assert.equal(M.round(M.compound(10000, 0.05, 15)), 20789); assert.equal(M.round(M.compound(16000, 0.02, 15)), 21534);
// Tổng: công thức n(n+1)/2 và n(n+1)(2n+1)/6
near(M.sigma(1, 100, (i) => i), 5050); near(M.sigma(1, 20, (i) => i * i), (20 * 21 * 41) / 6); assert.equal(M.sigma(1, 4, (i) => 2 * i + 1), 24); assert.equal(M.sum([12, 15, 9, 20, 14]), 70); assert.equal(M.sigma(5, 3, (i) => i), 0);
