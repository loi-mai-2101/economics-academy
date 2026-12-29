// Đối chiếu mô hình bằng cách tính khác (cộng từng kỳ, dò lưới, mô phỏng, bất biến không chênh lệch giá).
import assert from 'node:assert/strict';
import * as M from './model';
const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, `${a} ≠ ${b}`);

// Dòng tiền: cộng từng kỳ
for (const [r, n] of [[0.05, 25], [0.005, 360]]) { let s = 0; for (let t = 1; t <= n; t++) s += 1 / (1 + r) ** t; near(M.annuity(r, n), s, 1e-8); }
for (const g of [0.02, 0.05, 0.08]) { let s = 0; for (let t = 1; t <= 30; t++) s += (100 * (1 + g) ** (t - 1)) / 1.05 ** t; near(M.growing(100, 0.05, g, 30), s, 1e-7); }
near(M.ear(0.12, 1e7), Math.exp(0.12) - 1, 1e-5);
// Trả góp: lăn sổ nợ từng tháng
{ const p = M.payment(300000, 0.005, 360); let d = 300000; for (let k = 1; k <= 360; k++) { d = d * 1.005 - p; if (k % 60 === 0) near(M.balance(300000, 0.005, 360, k), d, 1e-3); } near(d, 0, 1e-3); }
near(M.irr([-100, 230, -132], 0, 0.15), 0.1, 1e-9); near(M.irr([-100, 230, -132], 0.15, 1), 0.2, 1e-9);
// Trái phiếu: giá theo từng khoản, kỳ hạn bình quân theo đạo hàm số
near(M.bond(1000, 0.05, 0.05, 10), 1000);
for (const y of [0.02, 0.06, 0.1]) { let s = 0; for (let t = 1; t <= 10; t++) s += (50 + (t === 10 ? 1000 : 0)) / (1 + y) ** t; near(M.bond(1000, 0.05, y, 10), s, 1e-8); const dP = (M.bond(1000, 0.05, y + 1e-6, 10) - M.bond(1000, 0.05, y - 1e-6, 10)) / 2e-6; near(-dP * (1 + y) / s, M.duration(1000, 0.05, y, 10), 1e-4); }
near(1.03 * (1 + M.forwardRate(0.03, 0.04)), 1.04 ** 2, 1e-12);
{ let s = 0; for (let t = 1; t < 4000; t++) s += (2 * 1.04 ** (t - 1)) / 1.08 ** t; near(M.gordon(2, 0.08, 0.04), s, 1e-6); }
// Danh mục: dò lưới
for (const rho of [-0.5, 0.2, 0.6]) { let best = 9e9, bw = 0, top = -9, tw = 0; for (let w = -1; w <= 2; w += 0.0005) { const x = M.mix(w, rho); if (x.s < best) { best = x.s; bw = w; } if (M.sharpe(x) > top) { top = M.sharpe(x); tw = w; } } near(M.minVar(rho), bw, 1e-3); near(M.tangent(rho), tw, 2e-3); }
// Chia đều n cổ phiếu: cộng ma trận hiệp phương sai
for (const n of [1, 7, 40]) { let v = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) v += (i === j ? 1600 : 0.25 * 1600) / n / n; near(M.equal(n, 40, 0.25), Math.sqrt(v), 1e-9); }
// Quyền chọn: cân bằng quyền mua – quyền bán, danh mục sao chép, tích phân số
{ const c = M.tree1(100, 120, 90, 100, 0.05), p = M.tree1(100, 120, 90, 100, 0.05, 'put'); near(c.price - p.price, 100 - 100 / 1.05, 1e-9); for (const x of [120, 90]) near(c.delta * x - c.loan * 1.05, Math.max(0, x - 100), 1e-9); near(c.price, (c.q * c.fu + (1 - c.q) * c.fd) / 1.05, 1e-9); }
for (const [S, v, T] of [[100, 0.2, 1], [80, 0.4, 0.5]]) { let s = 0; const h = 0.001; for (let z = -8; z < 8; z += h) { const u = z + h / 2; s += Math.max(0, S * Math.exp((0.05 - v * v / 2) * T + v * Math.sqrt(T) * u) - 100) * Math.exp(-u * u / 2) * h; } near(M.bs(S, 100, 0.05, v, T).call, s * Math.exp(-0.05 * T) / Math.sqrt(2 * Math.PI), 1e-3); near(M.crr(S, 100, 0.05, v, T, 800), M.bs(S, 100, 0.05, v, T).call, 0.02); }
// Cơ cấu vốn: bình quân gia quyền luôn bằng lợi suất tài sản
for (const x of [0, 0.3, 0.7]) near((1 - x) * M.mm2(10, 5, x) + x * 5, 10, 1e-9);
{ let b = 0, bd = 0; for (let d = 0; d <= 1000; d++) { const v = M.tradeoff(d, 0.25, 0.6).v; if (v > b) { b = v; bd = d; } } near(bd, 1000 * Math.sqrt(0.25 / 1.8), 1); }
for (const [l, x] of [[20, 1], [10, 3]]) { const r = M.delever(l, x); near((r.a - r.sell) / r.e, l, 1e-9); }
// Số liệu thật: 98 năm, đầu tư $100 thành khoảng $1,16 triệu đúng như trang nguồn ghi
assert.equal(M.SP.length, 98); near(M.sum(M.SP_BINS), 98); near(M.SP.reduce((a, v) => a * (1 + v / 100), 100) / 1157598.95, 1, 1e-3);
// Đường tung đồng xu: tương quan hai ngày liền nhau gần 0 khi gộp nhiều đường
{ let s = 0, n = 0; for (let k = 1; k <= 400; k++) { const p = M.coinPath(k).path, m = p.slice(1).map((v, i) => Math.sign(v - p[i])); for (let i = 1; i < 60; i++) { s += m[i] * m[i - 1]; n++; } } near(s / n, 0, 0.03); }
