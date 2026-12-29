// Đối chiếu model.ts bằng dò lưới, sai phân và mô phỏng. Chạy qua `npm run verify`.
import assert from 'node:assert/strict';
import * as M from './model';

const near = (a: number, b: number, eps = 1e-6, msg = '') => assert.ok(Math.abs(a - b) <= eps, `${msg} ${a} ≠ ${b}`);
/** Dò lưới tìm chỗ lớn nhất. */
const argmax = (f: (x: number) => number, lo: number, hi: number, n = 40000) => { let bx = lo, by = -Infinity; for (let i = 0; i <= n; i++) { const x = lo + ((hi - lo) * i) / n, y = f(x); if (y > by) { by = y; bx = x; } } return { x: bx, y: by }; };

// Cầu Marshall, V: dò theo ngân sách. Cầu Hicks, e: dò theo đường bàng quan.
for (const [px, py, m, a] of [[4, 1, 80, 0.5], [1, 1, 80, 0.5], [2, 4, 60, 1 / 3], [3, 2, 50, 0.7]]) {
  const r = argmax((x) => M.cobb.u(x, (m - px * x) / py, a), 1e-6, m / px); near(r.x, M.cobb.x(px, m, a), 2e-3); near(r.y, M.cobb.v(px, py, m, a), 1e-4);
  const u = r.y, y = (x: number) => (u / x ** a) ** (1 / (1 - a)), c = argmax((x) => -(px * x + py * y(x)), 0.05, 100, 200000); near(-c.y, M.cobb.e(px, py, u, a), 1e-2); near(c.x, M.cobb.xh(px, py, u, a), 1e-2);
  const h = 1e-4; near((M.cobb.e(px + h, py, u, a) - M.cobb.e(px - h, py, u, a)) / (2 * h), M.cobb.xh(px, py, u, a), 1e-4, 'Shephard');
  near(-(M.cobb.v(px + h, py, m, a) - M.cobb.v(px - h, py, m, a)) / (M.cobb.v(px, py, m + h, a) - M.cobb.v(px, py, m - h, a)), M.cobb.x(px, m, a), 1e-3, 'Roy');
}
for (const [k, px, m] of [[8, 2, 10], [8, 2, 6], [12, 3, 20], [12, 3, 9]]) near(argmax((x) => k * Math.log(x) + m - px * x, 1e-6, m / px).x, M.quasi(k, px, m).x, 1e-3);
{ const s = M.slutsky(4, 1, 1, 80, 0.5, 'hicks'), t = M.slutsky(4, 1, 1, 80, 0.5, 'slutsky'); near(s.sub, 10); near(s.inc, 20); near(t.sub, 15); near(t.inc, 15); near(t.xc + t.yc, 50); near(Math.sqrt(s.xc * s.yc), 20); }
// CV, EV, CS bằng tích phân số dưới từng đường cầu
for (const [p1, a] of [[1, 0.5], [2, 0.3], [6, 0.5]]) { const w = M.welfare(4, p1, 1, 80, a), I = (q: (p: number) => number) => { let s = 0; const n = 20000, d = (4 - p1) / n; for (let i = 0; i < n; i++) s += q(p1 + (i + 0.5) * d) * d; return s; }; near(I((p) => M.cobb.x(p, 80, a)), w.cs, 1e-4); near(I((p) => M.cobb.xh(p, 1, w.u0, a)), w.cv, 1e-4); near(I((p) => M.cobb.xh(p, 1, w.u1, a)), w.ev, 1e-4); assert.ok(w.cv < w.cs && w.cs < w.ev); }
// Lao động: CES với trọng số để tại lương 20 mọi người như nhau
near(argmax((n) => (20 * (16 - n) + 80) * n, 0, 16).x, M.labour(20, 80, 1).rest, 1e-3); near(argmax((n) => (100 + 10 * (16 - n)) * n, 0, 16).x, 13, 1e-3);
for (const s of [0.3, 2]) for (const w of [10, 40]) { const rho = 1 - 1 / s, B = 20 * 20 ** (-1 / s); near(argmax((n) => ((w * (16 - n) + 40) ** rho + B * n ** rho) / rho, 0.01, 16).x, M.labour(w, 40, s).rest, 1e-2); }
{ const t = M.twoPeriod(60, 55, 0.1, 1), r = argmax((c) => Math.log(c) + Math.log((60 - c) * 1.1 + 55), 1, 109); near(t.c1, 55, 1e-9); near(t.c2, 60.5, 1e-9); near(r.x, t.c1, 5e-3); near(argmax((c) => Math.log(c) + 0.9 * Math.log((60 - c) * 1.1 + 55), 1, 109).x, M.twoPeriod(60, 55, 0.1, 0.9).c1, 5e-3); }
// Rủi ro
near(M.risk(64, 144, 0.5, 0.5).ce, 100, 1e-9); near(M.risk(50, 200, 0.5, 1).ce, 100, 1e-9); near(M.risk(50, 200, 0.5, 2).ce, 80, 1e-9); near(M.risk(50, 200, 0.5, 0).premium, 0, 1e-9);
for (const [W, L, p, q] of [[100, 70, 0.2, 0.2], [100, 70, 0.2, 0.25], [120, 90, 0.25, 0.4], [100, 70, 0.2, 0.48]]) near(argmax((K) => (1 - p) * Math.log(W - q * K) + p * Math.log(W - L + (1 - q) * K), 0, L).x, M.insure(W, L, p, q).K, 5e-3);
{ const K = M.screen(100, 75, 0.1, 0.4); assert.ok(K > 12 && K < 12.5); }
// Hãng và ngành
for (const [Q, w, r] of [[60, 9, 4], [60, 16, 4], [40, 4, 25]]) { const c = argmax((L) => -(w * L + (r * Q * Q) / L), 1, 400, 400000); near(-c.y, M.prod.C(Q, w, r), 1e-3); near(c.x, M.prod.L(Q, w, r), 0.1); near(M.prod.SC(Q, M.prod.K(Q, w, r), w, r), M.prod.C(Q, w, r), 1e-9); }
for (const [n, A, t] of [[50, 1400, 0], [120, 1400, 10], [120, 2100, 0]]) { const e = M.industry(n, A, t); near(e.Q, A - 10 * e.p, 1e-6); near(argmax((q) => (e.p - t) * q - 100 - q * q, 0, 100).y, e.profit, 1e-4); }
near(M.industry(120, 1400).profit, 0, 1e-9); near(M.industry(110, 1400, 10).p, 30, 1e-9);
// Cân bằng tổng thể: Walras đúng ở mọi giá, p = 1 làm sạch chợ, và cả hai vui hơn
for (let p = 0.5; p <= 3; p += 0.1) { const d = M.demands(p); near(p * d.zx + d.zy, 0, 1e-9); near(argmax((x) => x * (p * 8 + 4 - p * x), 0, 8 + 4 / p).x, d.xa, 1e-3); }
near(M.demands(1).zx, 0); near(M.demands(1).xa, 6);
{ const c = argmax((x) => 4 * x + 3 * Math.sqrt(100 - x * x), 0, 10); near(c.x, 8, 1e-2); near(c.y, 50, 1e-4); near(argmax((x) => x * Math.sqrt(100 - x * x), 0, 10).y, 50, 1e-3); }
// Độc quyền: giá theo nhóm, một giá, phí hai phần, thực đơn
near(argmax((p) => (p - 20) * (Math.max(0, 100 - p) + Math.max(0, 60 - p)), 20, 100).y, 1800, 1e-3); near(argmax((p) => (p - 4) * (20 - p), 4, 20).y, 64, 1e-3);
for (const r of [0.5, 1, 1.5, 3]) { const o = argmax((q) => { const need = 72 - (12 * q - q * q / 2 - (8 * q - q * q / 2)); return 8 * q - (q * q) / 2 + r * need; }, 0, 8); near(o.x, M.menu(0, r).best, 1e-3); near(o.y, M.menu(M.menu(0, r).best, r).profit, 1e-4); }
near(argmax((L) => 50 * L - (10 + L) * L, 0, 60).x, 20, 1e-3);
// Trò chơi: giá trị max–min = min–max = 65
{ let mm = 0; for (let p = 0; p <= 1.0001; p += 0.01) mm = Math.max(mm, Math.min(M.kick(p, 0), M.kick(p, 1))); let nn = 100; for (let q = 0; q <= 1.0001; q += 0.005) nn = Math.min(nn, Math.max(M.kick(0, q), M.kick(1, q))); near(mm, 65, 1e-9); near(nn, 65, 1e-9); }
{ let x = 0.5; for (let i = 0; i < 200; i++) x = 1 - 0.8 * x; near(x, 1 / 1.8, 1e-9); }
{ const v = (d: number, stream: (t: number) => number) => { let s = 0; for (let t = 0; t < 4000; t++) s += d ** t * stream(t); return s; }; const keep = () => 8, brk = (t: number) => (t ? 4 : 12); near(v(0.5, keep), v(0.5, brk), 1e-9); assert.ok(v(0.45, keep) < v(0.45, brk) && v(0.55, keep) > v(0.55, brk)); }
// Độc quyền nhóm: lặp phản ứng tốt nhất bằng dò lưới
for (const [A, a, b] of [[130, 10, 10], [130, 10, 40], [100, 10, 25], [130, 10, 75]]) { let x = 0, y = 0; for (let i = 0; i < 40; i++) { const x1 = argmax((q) => (A - q - y - a) * q, 0, A, 13000).x; y = argmax((q) => (A - q - x1 - b) * q, 0, A, 13000).x; x = x1; } const c = M.cournot(A, a, b); near(x, c.q1, 0.05); near(y, c.q2, 0.05); }
near(argmax((q) => (130 - q - (120 - q) / 2 - 10) * q, 0, 120).x, 60, 1e-2); near(argmax((q) => (130 - 30 - q - 10) * q, 0, 100).y, 2025, 1e-3);
near(argmax((p) => M.price.pi(p, 60), 10, 80).x, M.price.br(60), 1e-2); near(M.price.br(40), 40); near(argmax((p) => M.price.pi(p, p), 10, 100).x, 55, 1e-2); near(M.price.pi(55, 55), 2025);
// Hợp đồng: rẻ nhất trong mọi hợp đồng khiến anh nhận và chăm
{ let best = Infinity; for (let s = 0; s <= 20; s += 0.05) for (let f = 0; f <= 20; f += 0.05) { const c = M.contract(s * s, f * f); if (c.accept && c.work) best = Math.min(best, c.pay); } near(best, 104, 0.6); const c = M.contract(121, 36); assert.ok(c.accept && c.work); near(c.pay, 104, 1e-9); near(c.profit, 296, 1e-9); }
{ let best = Infinity; for (let s = 0; s <= 12; s += 0.02) for (let f = 0; f <= 12; f += 0.02) if (0.7 * s + 0.3 * f - 1 >= 6 - 1e-9 && 0.5 * (s - f) >= 1 - 1e-9) best = Math.min(best, 0.7 * s * s + 0.3 * f * f); near(best, 0.7 * 7.6 ** 2 + 0.3 * 5.6 ** 2, 0.1); }
assert.ok(M.signal(2.25).lSend && !M.signal(2.5).lSend && M.signal(5).hSend && !M.signal(5.25).hSend);
// Đấu giá: mô phỏng có hạt giống
{ let s = 7; const rnd = () => ((s = (s * 48271) % 2147483647) / 2147483647) * 100; let f = 0, g = 0; const n = 200000; for (let i = 0; i < n; i++) { const o = rnd(); if (40 > o / 2) f += 80 - 40; if (70 > o) g += 80 - o; } near(f / n, M.auction(80, 40, 'first').gain, 0.3); near(g / n, M.auction(80, 70, 'second').gain, 0.3); near(argmax((b) => M.auction(80, b, 'first').gain, 0, 100).x, 40, 1e-2); near(argmax((b) => M.auction(80, b, 'second').gain, 0, 100).x, 80, 1e-2); }
// Chia tiền theo hai hàm phúc lợi (chương 9), giá Hotelling (chương 12), phần bù gấp bốn (chương 6), cung lao động bẻ ngược (chương 5)
near(argmax((a) => 2 * Math.sqrt(a) + Math.sqrt(100 - a), 0, 100).x, 80, 1e-2); near(argmax((a) => Math.min(2 * Math.sqrt(a), Math.sqrt(100 - a)), 0, 100).x, 20, 1e-2); near(argmax((a) => 3 * Math.sqrt(a) + Math.sqrt(100 - a), 0, 100).x, 90, 1e-2);
{ const gain = (p: number) => (p - 2) * (0.5 + (3 - p) / 2); near(argmax(gain, 2, 4).x, 3, 1e-3); near(gain(3.2), 0.48, 1e-9); near(gain(2.8), 0.48, 1e-9); }
near(M.risk(84, 124, 0.5, 0.5).premium, 0.97, 1e-2); near(M.labour(40, 80, 1).work, 7, 1e-9);
{ const h = [10, 15, 20, 25, 60].map((w) => M.labour(w, 160, 0.3).work); assert.ok(h[0] < h[1] && h[1] <= h[2] + 0.01 && h[2] > h[3] && h[3] > h[4]); }
