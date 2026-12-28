// Kiểm mô hình bằng cách tính khác: kết quả NumPy độc lập, bảng tra, mô phỏng, đồng nhất thức. Chạy qua `npm run verify`.
import assert from 'node:assert/strict';
import { W } from './data';
import * as M from './model';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, `${a} ≠ ${b}`);
const all = (a: number[], b: number[], eps = 6e-5) => { assert.equal(a.length, b.length); a.forEach((v, i) => near(v, b[i], eps)); };

// Bộ số liệu lương: so với np.linalg (scratch gen.py, hạt giống 7), in ra 4 chữ số lẻ
assert.equal(W.luong.length, 400); near(M.mean(W.hoc), 13.72, 6e-3); near(M.mean(W.luong), 21.634, 6e-4); near(M.sd(W.kn), 9.076, 6e-4);
all(M.REG.c1.b, [-2.0377, 1.7253]); all(M.REG.c1.se, [2.1961, 0.1586]); all(M.REG.c1.robust, [2.3196, 0.1737]); near(M.REG.c1.r2, 0.2293, 6e-5);
all(M.REG.c2.b, [-5.4041, 1.6589, 0.2822]); all(M.REG.c2.robust, [2.1092, 0.1592, 0.0291]); near(M.REG.c2.r2, 0.3695, 6e-5);
all(M.REG.c3.b, [-9.5711, 1.3567, 0.2808, 0.1419]); all(M.REG.c3.se, [2.0868, 0.1488, 0.029, 0.0254]); all(M.REG.c3.robust, [2.1584, 0.1659, 0.0288, 0.025]); near(M.REG.c3.ssr, 10889.74, 6e-3);
all(M.REG.c4.b, [-7.9064, 1.2408, 0.2738, 0.1503, -2.5421, 2.4962]); all(M.REG.c4.robust, [2.0612, 0.1551, 0.0279, 0.0233, 0.4992, 0.5713]); near(M.REG.c4.ssr, 9690.5, 6e-3); near(M.REG.c4.ser, 4.959, 6e-4);
all(M.REG.inter.b, [17.2538, -0.1112, 0.3678, -0.148]); all(M.REG.quad.b, [-11.5152, 1.3449, 0.1442, 0.6833, -0.0132]); all(M.REG.ln1.b, [1.9157, 0.0809]); all(M.REG.ln.b.slice(1, 4), [0.058, 0.0072, 0.0376]);

// Năm nhân viên: đáp số tính tay
{ const f = M.ols(M.STAFF.y, [M.STAFF.x]), l = M.line(M.STAFF.x, M.STAFF.y); all(f.b, [14, 2], 1e-9); near(f.ssr, 6); near(f.sst, 46); near(f.se[1], Math.sqrt(2 / 10)); near(l.b, 2); near(l.se, f.se[1]); near(l.robust, f.robust[1]); }
// OLS cho SSR nhỏ nhất: nhích hệ số nào cũng làm SSR tăng; phần dư vuông góc với mọi X
{ const xs = [W.hoc, W.kn, W.diem], f = M.REG.c3, ssr = (b: number[]) => M.sum(W.luong.map((v, i) => (v - b[0] - M.sum(xs.map((c, j) => c[i] * b[j + 1]))) ** 2)); for (let j = 0; j < 4; j++) for (const d of [-1e-3, 1e-3]) assert.ok(ssr(f.b.map((v, k) => v + (k === j ? d : 0))) > f.ssr); near(M.sum(f.resid), 0, 1e-6); xs.forEach((c) => near(M.sum(c.map((v, i) => v * f.resid[i])), 0, 1e-5)); }
// Frisch–Waugh: lọc rồi hồi quy một biến ra đúng hệ số hồi quy bội
{ const rx = M.ols(W.hoc, [W.kn, W.diem]).resid, ry = M.ols(W.luong, [W.kn, W.diem]).resid; near(M.line(rx, W.luong).b, M.REG.c3.b[1], 1e-9); near(M.line(rx, ry).b, M.REG.c3.b[1], 1e-9); }
// Công thức lệch do bỏ sót biến là đồng nhất thức
near(M.REG.c1.b[1], M.REG.long.b[1] + M.REG.long.b[2] * M.REG.aux.b[1], 1e-9);
{ const o = M.omitted(1, -1.5, 0.7); near(o.short, o.long + o.w2 * o.delta, 1e-9); }
// F với một ràng buộc bằng t bình phương; F của biến giả bằng ANOVA hai nhóm
near(M.fStat(M.REG.c2.ssr, M.REG.c3.ssr, 1, M.REG.c3.df), (M.REG.c3.b[3] / M.REG.c3.se[3]) ** 2, 1e-6);
{ const g = (k: number) => W.luong.filter((_, i) => W.nu[i] === k); near(M.REG.nu.b[0], M.mean(g(0)), 1e-9); near(M.REG.nu.b[1], M.mean(g(1)) - M.mean(g(0)), 1e-9); }
// Bảng tra t và F
for (const [p, df, t] of [[0.975, 3, 3.182], [0.975, 9, 2.262], [0.975, 30, 2.042]] as const) near(M.tInv(p, df), t, 6e-4);
near(M.fInv(0.95, 2, 12), 3.885, 6e-4); near(M.fInv(0.95, 2, 1e6), 2.996, 6e-4); near(M.fInv(0.95, 3, 1e6), 2.605, 6e-4); near(M.pTwo(1.96), 0.05, 1e-4); near(M.pTwo(2.576), 0.01, 1e-4);
// Sai số chuẩn khớp dao động thật khi lặp lại lấy mẫu
near(M.sd(M.slopes(50, 5, 2, 4000)), 5 / (2 * Math.sqrt(50)), 0.02);
{ const s = M.fanSim(1), z = M.fanSim(0); assert.ok(s.usual < 0.6 * s.truth && s.robust > 1.3 * s.usual); near(z.usual / z.truth, 1, 0.08); }
// SE theo cụm: can thiệp chia theo lớp, mô phỏng dao động thật
{ const r = M.rng(81), G = 40, m = 20, rho = 0.2, id = M.times(G * m, (i) => Math.floor(i / m)), d = id.map((g) => g % 2), res = M.times(300, () => { const c = M.times(G, () => Math.sqrt(rho) * M.randn(r)), y = id.map((g) => c[g] + Math.sqrt(1 - rho) * M.randn(r)); return M.ols(y, [d], id); }), truth = M.sd(res.map((f) => f.b[1])); near(M.mean(res.map((f) => f.cluster![1])) / truth, 1, 0.1); near(truth / M.mean(res.map((f) => f.se[1])), M.moulton(m, rho), 0.25); }
// Đo X có nhiễu: độ dốc gần giới hạn lý thuyết
{ const r = M.rng(91), x = M.times(100000, () => 2 * M.randn(r)), y = x.map((v) => 2 * v + M.randn(r)); near(M.line(x.map((v) => v + 2 * M.randn(r)), y).b, 1, 0.02); near(M.noisy(2).limit, 1); near(M.noisy(0).b, 2, 0.15); }
// Chọn lọc: chênh lệch nhìn thấy = tác dụng + lệch
for (const [e, k, l] of [[5, 0.8, false], [0, -0.6, false], [8, 0, true]] as const) { const s = M.selection(e, k, l); near(s.naive, e + s.bias, 1e-9); }
{ const s = M.collider(1); assert.ok(Math.abs(s.all.b) < 0.12 && s.only.b < -0.4); }
