// Kiểm mô hình bằng cách tính khác: kết quả NumPy / statsmodels độc lập, bảng tra, mô phỏng, dò lưới, đồng nhất thức. Chạy qua `npm run verify`.
import assert from 'node:assert/strict';
import * as M from './model';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, `${a} ≠ ${b}`);

// OLS ma trận: bốn quán (giải tay), Frisch–Waugh, phần dư vuông góc
{ const y = [2, 4, 6, 10], a = [0, 1, 0, 1], b = [0, 0, 1, 1], f = M.ols(y, [a, b]); f.b.forEach((v, i) => near(v, [1.5, 3, 5][i], 1e-9)); near(f.ssr, 1, 1e-9); near(f.sst, 35, 1e-9); near(M.sum(f.resid.map((e, i) => e * a[i])), 0, 1e-9); }
{ const x1 = [0, 2, 2, 4], x2 = [0, 0, 1, 1], y = [1, 5, 6, 12]; near(M.ols(y, [x1, x2]).b[1], 2.5, 1e-9); near(M.line(M.ols(x1, [x2]).resid, y).b, 2.5, 1e-9); near(M.line(x1, y).b, 2.75, 1e-9); }
// Phân phối chuẩn: bảng tra, và tích phân số của mật độ
near(M.Phi(1.96), 0.975, 5e-5); near(M.Phi(-1), 0.158655, 1e-6); { let s = 0; for (let x = -8; x < 0.7; x += 0.001) s += M.normPdf(x + 0.0005) * 0.001; near(M.Phi(0.7), s, 1e-5); }

// Sơ đồ nhân quả: đúng khi chỉ giữ W; chỉ đường thẳng khi giữ W và M; công thức lệch khi quên W: 1,5 × 0,8 / (0,64 + 0,36)
near(M.dag(true, false, false), 2, 0.06); near(M.dag(true, true, false), 1, 0.06); near(M.dag(false, false, false), 2 + 1.5 * 0.8, 0.08); assert.ok(M.dag(true, false, true) < 0.2);
// Mẫu lớn dần: dao động đúng cỡ 2/√n, tâm ở 1 + conf
for (const [n, c] of [[100, 0], [2000, 0.5]] as const) { const b = M.plim(n, c); near(M.mean(b), 1 + c, 0.03); near(M.sd(b) / (2 / Math.sqrt(n)), 1, 0.12); }
// Trọng số: tính IPW từng người một (tách nhau) phải trùng trung bình các ô
{ const s = M.ipw(0.8), hi = (d: 1 | 0) => { let t = 0, w = 0; s.cells.forEach((c) => { const n = d ? c.n1 : c.n0, p = d ? c.e : 1 - c.e, y = d ? c.y1 : c.y0; t += (n * y) / p; w += n / p; }); return t / w; }; near(hi(1) - hi(0), s.ate, 1e-9); }

// IV: ví dụ tay, và so hai cách (tỉ số hai hiệu / hồi quy hai bước)
{ const z = [0, 0, 1, 1], x = [1, 3, 4, 6], y = [2, 10, 9, 15], f = M.iv(z, x, y); near(f.b, 2, 1e-9); near(f.ols, 32 / 13, 1e-9); const b1 = M.line(z, x); near(M.line(z.map((v) => b1.a + b1.b * v), y).b, f.b, 1e-9); near(f.F, (b1.b / b1.se) ** 2, 1e-9); }
{ const s = M.market(0, 20); near(s.ols.b, -8, 1e-6); near(M.market(10, 40).iv.b, -8, 1.2); assert.ok(M.market(10, 0).ols.b > 1); }
// LATE: mô phỏng từng người
{ const r = M.rng(9), n = 200000; let y1 = 0, y0 = 0, d1 = 0, d0 = 0; for (let i = 0; i < n; i++) { const u = r(), z = i % 2, [a, b, e] = u < 0.25 ? [1, 1, 10] : u < 0.65 ? [0, 1, 6] : u < 0.75 ? [1, 0, 12] : [0, 0, 2], d = z ? b : a; if (z) { y1 += d * e; d1 += d; } else { y0 += d * e; d0 += d; } } near((y1 - y0) / (d1 - d0), M.late(0.25, 0.4, 0.1, 10, 6, 12).iv, 0.12); near(M.late(0.25, 0.4, 0.1, 10, 6, 12).iv, 4, 1e-9); }
{ const w = M.weak(0), s = M.weak(1); near(w.median, w.ols, 0.1); near(s.median, 1, 0.03); near(w.F, 1, 0.15); near(s.ols, 1 + 0.8 / 2, 0.03); }

// Bảng: trừ trung bình = biến giả
{ const p = M.panel(2, -2), g = [1, 2, 3].map((k) => p.d.map((v) => +(v.g === k))); near(M.ols(p.d.map((v) => v.y), [p.d.map((v) => v.x), ...g]).b[1], p.within.b, 1e-9); }
near(M.line([1, 2, 3, 4, 5, 6], [20, 22, 24, 10, 12, 14]).b, -37 / 17.5, 1e-9);
// Khác biệt kép: TWFE hai nhóm hai kỳ = trừ hai lần; bảng ba nhóm khớp NumPy (2,0 và 0,0); tác dụng đều thì TWFE đúng
near(M.twfe([[20, 21], [30, 38]], [99, 1]), 7, 1e-9); near(M.twfe([[10, 13, 18], [20, 21, 24], [30, 31, 32]], [1, 2, 9]), 2, 1e-9); near(M.twfe([[10, 13, 18], [20, 21, 24]], [1, 2]), 0, 1e-9);
for (const nv of [true, false]) { const s = M.stagger(3, 0, nv); near(s.twfe, 3, 1e-9); near(s.truth, 3, 1e-9); }

// Ngắt quãng: bậc 1 hai bên = kẻ hai đường riêng rồi trừ tại ngưỡng
{ const d = M.rdData(1), L = d.filter((v) => v.x < 80 && v.x >= 72), R = d.filter((v) => v.x >= 80 && v.x <= 88), l = M.line(L.map((v) => v.x), L.map((v) => v.y)), r = M.line(R.map((v) => v.x), R.map((v) => v.y)); near(M.rdFit(d, 8, 1).jump, r.a + 80 * r.b - l.a - 80 * l.b, 1e-6); }
for (const [e, s] of [[40, 40], [41, 20.5], [80, 40], [81, 27], [121, 30.25]] as const) near(M.maimonides(e), s);
// Đối chứng tổng hợp: dò lưới 5 % tìm trọng số khớp nhất, phải gần 0,5–0,3–0,2
{ let best = [9, 0, 0, 0]; for (let a = 0; a <= 20; a++) for (let b = 0; a + b <= 20; b++) { const s = M.synth([a, b, 20 - a - b]); if (s.pre < best[0]) best = [s.pre, a / 20, b / 20, 1 - (a + b) / 20]; } near(best[1], 0.5, 0.051); near(best[2], 0.3, 0.051); }

// Logit: dò lưới quanh nghiệm Newton không tìm được chỗ cao hơn; điều kiện đỉnh
{ const { x, y } = M.EXAM, f = M.logit(x, y); for (let i = -20; i <= 20; i++) for (let j = -20; j <= 20; j++) assert.ok(M.logLik(f.a + i / 20, f.b + j / 80) <= f.ll + 1e-12); near(M.sum(x.map((v, i) => y[i] - M.logistic(f.a + f.b * v))), 0, 1e-8); near(M.logLik(0, 0), 14 * Math.log(0.5), 1e-9); }
{ const h = 1e-5, z = 0.7, p = M.logistic(z); near((M.logistic(z + h) - M.logistic(z - h)) / (2 * h), p * (1 - p), 1e-8); }

// Chuỗi thời gian: độ tản dài hạn của AR(1), hồi quy giả, Newey–West với ρ giảm dần tiến tới (1 + φ)/(1 − φ)
near(M.sd(M.ar(0.8, 60000, M.rng(3))), 1 / Math.sqrt(1 - 0.64), 0.05); assert.ok(M.spuriousRate(1, false) > 0.6 && M.spuriousRate(1, true) < 0.1 && M.spuriousRate(0, false) < 0.08);
near(M.nw([0.5, 0.2]), 1.8, 1e-9); near(M.nw(M.times(3000, (j) => 0.6 ** (j + 1))), 4, 0.02);

// Lasso: kéo về 0 là nghiệm của bài toán phạt, dò lưới một biến
for (const [b, l] of [[1.9, 0.5], [-2.2, 0.8], [0.4, 0.6]] as const) { let best = [1e9, 0]; for (let v = -4; v <= 4; v += 0.001) { const c = 0.5 * (v - b) ** 2 + l * Math.abs(v); if (c < best[0]) best = [c, v]; } near(best[1], M.soft(b, l), 2e-3); }
{ const e = M.times(9, (i) => M.overfit(i + 1)); for (let i = 1; i < 9; i++) assert.ok(e[i].train <= e[i - 1].train + 1e-9); assert.ok(e[2].test < e[0].test && e[2].test < e[8].test); }

// Năng lực: mô phỏng trực tiếp ước lượng ~ N(δ, SE²)
{ const r = M.rng(77), d = 0.2, n = 100, s = M.power(d, n), z = M.times(200000, () => d + s.se * M.randn(r)), sig = z.filter((v) => Math.abs(v) > 1.96 * s.se); near(sig.length / z.length, s.power, 0.005); near(M.mean(sig.map(Math.abs)) / d, s.exag, 0.03); }
near(M.power(0.2, Math.round(M.perGroup(0.2))).power, 0.8, 0.003);
