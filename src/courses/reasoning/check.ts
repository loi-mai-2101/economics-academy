// Kiểm mô hình của môn bằng cách tính khác: dò lưới, mô phỏng, số đã công bố. Chạy qua `npm run verify`.
import assert from 'node:assert/strict';
import * as M from './model';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, `${a} ≠ ${b}`);

// Chương 1: cộng từng người một; đường hoà nằm đúng chỗ điểm ủng hộ đổi dấu
{ let s = 0; for (let i = 0; i < 100; i++) s += i < 7 ? -2 * 20000 : 2000; near(M.support(7, 2), s); }
for (const l of [2, 5, 10, 16]) { const w = M.breakEvenW(l); assert.ok(M.support(l, w - 0.01) > 0 && M.support(l, w + 0.01) < 0); }

// Chương 2: hãng tự dò số người làm cho lãi lớn nhất
{ const made = (l: number) => 30 * l - (l * l) / 2;
  const one = (min: number) => { let best = -1, at = 0; for (let l = 0; l <= 30; l += 0.01) { const pay = Math.max(min, M.WAGE(l)) * l, v = made(l) - pay; if (v > best) { best = v; at = l; } } return at; };
  for (const w of [0, 14, 16, 18, 22, 26]) near(M.hiring('one', w).l, one(w), 0.02);
  for (const w of [0, 18, 20, 25]) { let l = 0; const pay = M.hiring('many', w).w; while (M.VMP(l) > pay + 1e-9 && l < 30) l += 0.01; near(M.hiring('many', w).l, l, 0.02); } }

// Chương 4: hồi quy về trung bình. Camera vô dụng: chọn nút tệ nhất thì giảm mạnh, bốc thăm thì không (tính trung bình nhiều hạt giống)
{ const mean = (pick: M.Pick, eff: number, n: number) => { let s = 0; for (let i = 1; i <= 400; i++) s += M.cameras(i, n, eff, pick).change; return s / 400; };
  assert.ok(mean('worst', 0, 10) < -0.2); near(mean('draw', 0, 30), 0, 0.03); near(mean('draw', 0.3, 30), -0.3, 0.03); assert.ok(mean('worst', 0.3, 10) < -0.42); }

// Chương 5: hai điểm cân bằng tìm bằng cách cho từng nhóm nhỏ đổi ý tới khi không ai muốn đổi nữa
for (const [k, train] of [[1, 40], [1.5, 40], [2.5, 40], [1, 30], [2, 35]]) { let x = 0; while (x < M.N - 1e-9 && M.roadTime(x, k) < train) x += 0.001; near(M.commute(k, train).cars, x, 0.003); }
near(M.commute(1, 40).road, 40); near(M.commute(1.8, 40).road, 40); assert.ok(M.commute(2.5, 40).road < 40); near(M.commute(1, 30).road, 30);
{ const r = M.rentCap(15, 0); near(r.homes, 60); near(r.gap, 10); const s = M.rentCap(15, 10); near(s.lost, 15); near(s.gap, 25); near(M.rentCap(24, 10).gap, 0); }

// Chương 6: khớp số công bố trong bảng 3 (lệch tối đa 0,01 do bài báo làm tròn)
near(M.didOf(M.CK.nj0, M.CK.nj1, M.CK.pa0, M.CK.pa1), M.CK.did, 0.011);

// Chương 7: chuỗi GDP đủ 65 năm; giá năm 2015 nên danh nghĩa bằng thực ở 2015
assert.ok([M.NOMINAL, M.REAL, M.POP].every((x) => x.length === 65)); near(M.NOMINAL[55], M.REAL[55]);
near((M.REAL[64] * 1000) / M.POP[64], 66856.5, 30); // đối chiếu với chuỗi thực đầu người riêng của World Bank
near(M.inYear(M.inYear(1.6, 1968, 2009), 2009, 2025), M.inYear(1.6, 1968, 2025)); near(M.inYear(1.6, 1968, 2025), 14.8, 0.01);
{ const r = M.rng(5); let caught = 0, flagged = 0; for (let i = 0; i < 400000; i++) { const bad = r() < 0.02, f = r() < (bad ? 0.9 : 0.1); if (f) { flagged++; if (bad) caught++; } } near(M.screen(1000, 0.02, 0.9, 0.1).share, caught / flagged, 0.01); }

// Chương 8: chuỗi chiết khấu đối chiếu công thức niên kim đóng; trọng số thu nhập đối chiếu đạo hàm hữu dụng
for (const [r, s] of [[0.03, 0], [0.07, 0], [0.03, 20]]) near(M.project(100, 6, r, s).benefit, ((6 / r) * (1 - (1 + r) ** -(60 - s))) / (1 + r) ** s, 1e-6);
near(M.project(100, 6, 0, 0).net, 260);
{ const mu = (c: number) => (Math.log(c + 1e-3) - Math.log(c - 1e-3)) / 2e-3; near(M.poorWeight(3, 1), mu(30) / mu(90), 1e-4); }

// Chương 9: giải giao điểm bằng dò lưới
for (const s of [0, 0.25, 1, 4]) { let y = 0; while (10 - y > s * y + 1e-9) y += 0.0005; near(M.stimulus(10, s).dy, y, 0.002); near(M.stimulus(10, s).dp, s * y, 0.01); }

// Chương 10: sai số chuẩn và tỉ lệ phát hiện đối chiếu mô phỏng từng người
{ const r = M.rng(9), es: number[] = []; for (let i = 0; i < 1500; i++) { let a = 0, b = 0; for (let j = 0; j < 50; j++) { a += M.normal(r) * M.SD; b += M.normal(r) * M.SD; } es.push((a - b) / 50); } const m = es.reduce((x, y) => x + y, 0) / es.length, sd = Math.sqrt(es.reduce((x, y) => x + (y - m) ** 2, 0) / es.length); near(M.seOf(50), sd, 0.15); }
{ let hit = 0; for (let s = 1; s <= 300; s++) hit += M.studies(s, 0, 100).filter((x) => x.sig).length; near(hit / 6000, 0.05, 0.012); }

// Chương 12: khớp số thật ở mức thuế 1,5 xu; doanh thu lớn nhất dò bằng lưới
near(M.soda(1.5, 0.244).netShare, 0.51 * (1 - 0.244), 1e-9); near(M.soda(1.5, 0).city, 1214, 2);
{ let best = 0, at = 0; for (let t = 0; t <= 4; t += 0.001) { const v = M.soda(t, 0).revenue; if (v > best) { best = v; at = t; } } near(at, 1 / M.K, 0.002); near(Math.round(at * 10) / 10, 2.1); }
