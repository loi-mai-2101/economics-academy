// Đồ thị chương 8–14: nhiều biến, ma trận, thời gian.
import { useState } from 'react';
import * as M from './model';
import { Plane } from './plane';
import { Area, Choice, Curve, Dot, Lab, Plot, Slider, fmt } from '../../labs/kit';

export function ContourLab() {
  const [l, setL] = useState(4), [k, setK] = useState(4);
  const q = M.cd.Q(l, k), lv = (v: number) => (x: number) => (v / 10) ** 2 / x, is = (v: number) => Math.abs(q - v) < 0.01;
  return (
    <Lab title="Bản đồ sản lượng của xưởng bánh" hint="Mỗi đường nối các cách ghép thợ và lò cho cùng một sản lượng, như đường đồng mức trên bản đồ núi."
      plot={<Plot title="Đường mức của Q = 10 căn LK" xMax={20} yMax={20} xLabel="Số thợ (L)" yLabel="Số lò (K)" probe={(x) => (x < 0.5 ? null : [['thợ', fmt(x)], [`lò, để vẫn được ${fmt(q, 0)}`, fmt(lv(q)(x))]])}>
        {[60, 120, 180].map((v) => <Curve key={v} fn={lv(v)} from={0.3} tone="c1" label={`${v}`} />)}
        <Curve fn={lv(q)} from={0.1} tone="c2" dash /><Dot x={l} y={k} label={`${fmt(q)} bánh`} />
      </Plot>}
      controls={<><Slider label="Thợ" value={l} set={setL} min={1} max={18} /><Slider label="Lò" value={k} set={setK} min={1} max={18} /></>}
      stats={[['Sản lượng', `${fmt(q)} bánh/giờ`], ['Thêm 1 thợ được khoảng', fmt(M.cd.MPL(l, k), 2)], ['Thêm 1 lò được khoảng', fmt(M.cd.MPK(l, k), 2)]]}
      goals={[['Làm đúng 60 bánh với ít hơn 5 thợ', is(60) && l < 5], ['Vẫn 60 bánh, nhưng nhiều hơn 5 thợ', is(60) && l > 5], ['Tìm chỗ một lò nữa có ích gấp ít nhất 4 lần một thợ nữa', M.cd.MPK(l, k) >= 4 * M.cd.MPL(l, k) - 1e-9]]} />
  );
}

export function HessianLab() {
  const [c, setC] = useState(0), [deg, setD] = useState(20);
  const t = (deg * Math.PI) / 180, u = Math.cos(t), v = Math.sin(t), dir = -1 + c * u * v, D = 4 - c * c, R = 3;
  const contour = (val: number): [number, number][][] => { const out: [number, number][][] = []; let cur: [number, number][] = []; for (let i = 0; i <= 720; i++) { const a = (i * Math.PI) / 360, s = -1 + c * Math.cos(a) * Math.sin(a), r2 = val / s; if (r2 > 0 && r2 < 60) cur.push([Math.sqrt(r2) * Math.cos(a), Math.sqrt(r2) * Math.sin(a)]); else if (cur.length) { out.push(cur); cur = []; } } if (cur.length) out.push(cur); return out; };
  return (
    <Lab title="Đỉnh núi hay yên ngựa?" hint="Bạn đứng ở tâm, nơi mọi độ dốc bằng 0. Đường xanh thấp hơn chỗ bạn, đường đỏ cao hơn. Xoay hướng đi rồi tăng tác động chéo c."
      plot={<Plane title="Đường mức quanh điểm dừng" x={[-4, 4]} y={[-3, 3]} sx={1} sy={1} h={432} xLabel="Lệch theo x" yLabel="Lệch theo y">{(g) => <>
        {[-1, -3, -6].flatMap((a) => contour(a).map((s, i) => <g key={`${a}${i}`}>{g.line(s, 'c1')}</g>))}{[1, 3, 6].flatMap((a) => contour(a).map((s, i) => <g key={`${a}${i}`}>{g.line(s, 'bad')}</g>))}
        {g.line([[-R * u, -R * v], [R * u, R * v]], 'mute')}{g.dot(0, 0, 'mute')}{g.text(R * u * 1.08, R * v * 1.08, 'hướng đi', true, u < -0.3 ? 'end' : 'start')}</>}</Plane>}
      controls={<><Slider label="Tác động chéo c" value={c} set={setC} min={-4} max={4} step={0.5} /><Slider label="Hướng đi" value={deg} set={setD} min={0} max={180} step={5} unit="độ" /></>}
      stats={[['Đi theo hướng này', Math.abs(dir) < 1e-9 ? 'phẳng' : dir < 0 ? 'đi xuống' : 'đi lên'], ['Kết luận', D > 0 ? 'Đỉnh' : D < 0 ? 'Yên ngựa' : 'Chưa kết luận được']]}
      goals={[['Với c = 3, tìm một hướng đi lên', c === 3 && dir > 1e-9], ['Tìm c dương làm một hướng trở nên phẳng, rồi chỉ ra hướng đó', c > 0 && Math.abs(dir) < 1e-9], ['Với c khác 0 mà vẫn là đỉnh', c !== 0 && D > 0]]} />
  );
}

export function OlsLab() {
  const [a, setA] = useState(1), [b, setB] = useState(0);
  const s = M.sse(M.PTS, a, b), k = 0.47; // tỉ lệ trục để ô vẽ ra đúng hình vuông
  return (
    <Lab title="Kẻ đường khớp nhất" hint="Mỗi ô vuông có cạnh bằng khoảng lệch của một điểm. Chỉnh đường để tổng diện tích các ô nhỏ nhất."
      plot={<Plot title="Bình phương nhỏ nhất" xMax={4} yMax={6} xLabel="Tiền quảng cáo (nghìn $)" yLabel="Doanh số (nghìn món)" probe={(x) => [['quảng cáo', fmt(x)], ['đường đoán', fmt(a + b * x, 2)]]}>
        {M.PTS.map(([x, y]) => { const e = a + b * x, d = Math.abs(y - e) * k; return <Area key={x} tone="bad" pts={[[x, y], [x, e], [x + d, e], [x + d, y]]} />; })}
        <Curve fn={(x) => a + b * x} tone="c1" label="a + bx" />{M.PTS.map(([x, y]) => <Dot key={x} x={x} y={y} tone="c2" guide={false} />)}
      </Plot>}
      controls={<><Slider label="Điểm bắt đầu a" value={a} set={setA} min={0} max={4} step={0.25} /><Slider label="Độ dốc b" value={b} set={setB} min={-1} max={2} step={0.25} /></>}
      stats={[['Tổng diện tích các ô', fmt(s, 2), 'bad']]}
      goals={[['Hạ tổng diện tích xuống dưới 3', s < 3], ['Tìm đường khớp nhất: tổng bằng 1,5', Math.abs(s - 1.5) < 1e-9], ['Đặt b = 0 rồi tìm đường nằm ngang tốt nhất', b === 0 && a === 3]]} />
  );
}

export function TangencyLab() {
  const [x, setX] = useState(4), [px, setP] = useState(2), [inc, setM] = useState(40);
  const y = inc - px * x, u = x * y, best = inc / (2 * px), ok = y > 0, mrs = ok ? y / x : 0;
  return (
    <Lab title="Chiếc giỏ vui nhất trong túi tiền" hint="Chấm luôn nằm trên đường ngân sách. Kéo tới khi đường mức cam chỉ còn chạm ngân sách tại một điểm."
      plot={<Plot title="Ngân sách và đường mức hữu dụng" xMax={32} yMax={60} xLabel="Số vé xem phim (x)" yLabel="Số ly cà phê (y)" probe={(v) => (v < 0.5 ? null : [['vé', fmt(v)], ['ly mua nổi', fmt(Math.max(0, inc - px * v))]])}>
        <Area tone="c1" pts={[[0, 0], [0, inc], [inc / px, 0]]} /><Curve fn={(v) => inc - px * v} to={inc / px} tone="c1" label="Ngân sách" dy={-12} />
        {ok && <Curve fn={(v) => u / v} from={0.4} tone="c2" label={`U = ${fmt(u, 0)}`} dy={-14} />}<Dot x={x} y={Math.max(0, y)} />
      </Plot>}
      controls={<><Slider label="Số vé" value={x} set={setX} min={0.5} max={19} step={0.5} /><Slider label="Giá vé (cà phê giá $1)" value={px} set={setP} min={1} max={4} unit="$" /><Slider label="Ngân sách" value={inc} set={setM} min={20} max={60} step={10} unit="$" /></>}
      stats={[['Hữu dụng U = xy', ok ? fmt(u) : 'vượt túi tiền', 'c2'], ['Trong lòng, 1 vé đáng', ok ? `${fmt(mrs, 2)} ly` : '—'], ['Ngoài chợ, 1 vé đổi', `${px} ly`, 'c1']]}
      goals={[['Vé $2, có $40: tìm giỏ vui nhất', px === 2 && inc === 40 && x === best], ['Vé tăng lên $4: tìm lại giỏ vui nhất', px === 4 && inc === 40 && x === best], ['Có $60, vé $2: tìm giỏ vui nhất', px === 2 && inc === 60 && x === best]]} />
  );
}

export function TransformLab() {
  const [a, setA] = useState(1), [b, setB] = useState(0), [c, setC] = useState(0), [d, setD] = useState(1);
  const A: M.Mat = [[a, b], [c, d]], D = M.det(A), t = (x: number, y: number) => M.mv(A, [x, y]), n = [-3, -2, -1, 0, 1, 2, 3];
  return (
    <Lab title="Ma trận kéo mặt phẳng đi đâu?" hint="Cột 1 cho biết mũi tên xanh tới đâu, cột 2 cho mũi tên cam. Ô vuông 1×1 biến thành hình tô màu."
      plot={<Plane title="Phép biến đổi tuyến tính" x={[-4.5, 4.5]} y={[-3.5, 3.5]} sx={1} sy={1} h={446} xLabel="x" yLabel="y">{(g) => <>
        {n.map((i) => <g key={i} opacity={0.35}>{g.line([t(i, -3), t(i, 3)], 'mute')}{g.line([t(-3, i), t(3, i)], 'mute')}</g>)}
        {g.area([t(0, 0), t(1, 0), t(1, 1), t(0, 1)], D >= 0 ? 'c3' : 'bad')}{g.arrow(a, c, 'c1')}{g.arrow(b, d, 'c2')}</>}</Plane>}
      controls={<><Slider label="Cột 1, dòng 1 (a)" value={a} set={setA} min={-2} max={2} step={0.5} /><Slider label="Cột 1, dòng 2 (c)" value={c} set={setC} min={-2} max={2} step={0.5} /><Slider label="Cột 2, dòng 1 (b)" value={b} set={setB} min={-2} max={2} step={0.5} /><Slider label="Cột 2, dòng 2 (d)" value={d} set={setD} min={-2} max={2} step={0.5} /></>}
      stats={[['Mũi tên xanh tới', `(${fmt(a)}; ${fmt(c)})`, 'c1'], ['Mũi tên cam tới', `(${fmt(b)}; ${fmt(d)})`, 'c2'], ['Diện tích có dấu (ad − bc)', fmt(D, 2), D >= 0 ? 'c3' : 'bad']]}
      goals={[['Phóng ô vuông thành diện tích 4', D === 4], ['Ép cả mặt phẳng dẹp thành một đường thẳng', D === 0 && (a !== 0 || b !== 0 || c !== 0 || d !== 0)], ['Lật mặt phẳng: diện tích có dấu âm', D < 0]]} />
  );
}

export function IsLmLab() {
  const [G, setG] = useState(250), [m, setM] = useState(300);
  const { Y, i } = M.islm(G, m);
  return (
    <Lab title="Hai chính sách, một hệ phương trình" hint="Đổi vế phải của hệ: chi tiêu chính phủ G hoặc lượng tiền M. Ma trận bên trái không đổi. Nét đứt là vị trí ban đầu."
      plot={<Plot title="IS và LM" xMax={2000} yMax={14} xLabel="Sản lượng Y (tỉ $)" yLabel="Lãi suất i (%)" probe={(y) => [['tỉ $', fmt(y, 0)], ['i trên IS', fmt((350 + G - 0.4 * y) / 20)], ['i trên LM', fmt((0.5 * y - m) / 50)]]}>
        <Curve fn={(y) => (600 - 0.4 * y) / 20} tone="c1" dash /><Curve fn={(y) => (0.5 * y - 300) / 50} tone="c2" dash />
        <Curve fn={(y) => (350 + G - 0.4 * y) / 20} tone="c1" label="IS" dy={-14} /><Curve fn={(y) => (0.5 * y - m) / 50} tone="c2" label="LM" /><Dot x={Y} y={i} label={`Y ${fmt(Y, 0)} · i ${fmt(i)}%`} />
      </Plot>}
      controls={<><Slider label="Chi tiêu chính phủ G" value={G} set={setG} min={150} max={350} step={10} unit="tỉ $" /><Slider label="Lượng tiền M" value={m} set={setM} min={200} max={400} step={10} unit="tỉ $" /></>}
      stats={[['Sản lượng Y', fmt(Y, 0)], ['Lãi suất i', `${fmt(i, 2)}%`]]}
      goals={[['Chỉ đổi G, đưa Y từ 1.200 lên 1.300', m === 300 && Math.abs(Y - 1300) < 0.5], ['Đưa Y lên 1.300 mà lãi suất vẫn 6%', Math.abs(Y - 1300) < 0.5 && Math.abs(i - 6) < 0.01], ['Tăng G mà Y vẫn 1.200', G > 250 && Math.abs(Y - 1200) < 0.5]]} />
  );
}

export function PathLab() {
  const [a, setA] = useState(0.8), [y0, setY] = useState(20);
  const y = M.path(a, 100 * (1 - a), y0, 15), gap = Math.abs(y[15] - 100);
  const kind = y0 === 100 ? 'đứng yên' : a === 1 ? 'kẹt tại chỗ' : a === -1 ? 'nhảy mãi, không tắt' : Math.abs(a) > 1 ? 'chạy xa dần' : a < 0 ? 'dao động, tắt dần' : a === 0 ? 'tới đích ngay' : 'tiến đều về đích';
  return (
    <Lab title="Về đích, lắc lư hay nổ tung?" hint="Mỗi năm, khoảng cách tới mức 100 được nhân với a. Chỉ một con số quyết định cả đường đi."
      plot={<Plane title="Đường đi theo thời gian" x={[0, 15]} y={[0, 200]} sx={3} sy={50} xLabel="Năm" yLabel="Mức vốn y">{(g) => <>
        {g.line([[0, 100], [15, 100]], 'c3', true)}{g.line(y.map((v, t): [number, number] => [t, v]), 'c1')}{y.map((v, t) => <g key={t}>{g.dot(t, v, 'c1')}</g>)}{g.text(15, 104, 'mức dừng 100', false, 'end')}</>}</Plane>}
      controls={<><Slider label="Hệ số a" value={a} set={setA} min={-1.2} max={1.2} step={0.1} /><Slider label="Mức ban đầu" value={y0} set={setY} min={0} max={200} step={10} /></>}
      stats={[['Đường đi', kind], ['Khoảng cách còn lại sau 3 năm', fmt(Math.abs(y[3] - 100), 1)], ['Sau 15 năm', gap > 9999 ? 'rất xa' : fmt(gap, 1)]]}
      goals={[['Cho nó nhảy qua nhảy lại nhưng vẫn về đích', a < 0 && a > -1 && y0 !== 100], ['Từ mức 20, về cách đích dưới 1 chỉ sau 3 năm mà không nhảy qua lại', y0 === 20 && a >= 0 && Math.abs(y[3] - 100) < 1], ['Bắt đầu chỉ lệch 10 mà vẫn chạy ra xa mãi', Math.abs(y0 - 100) === 10 && Math.abs(a) > 1]]} />
  );
}

export function CobwebLab() {
  const [b, setB] = useState(0.6), [d, setD] = useState(1);
  const { q, star } = M.cobweb(b, d, 25, 14), pts: [number, number][] = [[q[0], 0]], r = b / d;
  for (let k = 0; k < 14; k++) { const p = 100 - b * q[k]; pts.push([q[k], p], [q[k + 1], p]); if (Math.abs(q[k + 1]) > 400) break; }
  return (
    <Lab title="Mạng nhện giá heo" hint="Nông dân nuôi theo giá năm trước. Đi theo đường tím: giá → lượng năm sau → giá năm sau."
      plot={<Plane title="Mạng nhện cung cầu" x={[0, 120]} y={[0, 120]} sx={20} sy={20} xLabel="Lượng heo (nghìn con)" yLabel="Giá ($)">{(g) => <>
        {g.curve((v) => 100 - b * v, 'c1', 0, 120)}{g.curve((v) => 20 + d * v, 'c2', 0, 120)}{g.line(pts, 'c4')}{g.dot(star, 100 - b * star, 'mute')}
        {g.text(3, 104, 'Cầu')}{g.text(3, 12, 'Cung')}</>}</Plane>}
      controls={<><Slider label="Độ dốc của cầu" value={b} set={setB} min={0.4} max={1.6} step={0.1} /><Slider label="Độ dốc của cung" value={d} set={setD} min={0.4} max={1.6} step={0.1} /></>}
      stats={[['Hệ số a = −dốc cầu ÷ dốc cung', fmt(-r, 2), 'c4'], ['Đường đi', Math.abs(r - 1) < 1e-9 ? 'chạy vòng mãi' : r < 1 ? 'xoắn vào cân bằng' : 'văng ra xa']]}
      goals={[['Làm cho mạng nhện văng ra xa', r > 1.0001], ['Làm cho giá chạy vòng tròn mãi', Math.abs(r - 1) < 1e-9], ['Về cân bằng nhanh: mỗi năm độ lệch còn một nửa hoặc ít hơn', r <= 0.5 + 1e-9]]} />
  );
}

export function EigenLab() {
  const [deg, setD] = useState(60), [show, setS] = useState<'một' | 'năm'>('một');
  const t = (deg * Math.PI) / 180, v: M.Vec = [Math.cos(t), Math.sin(t)]; let w = M.mv(M.JOBS, v); if (show === 'năm') for (let i = 0; i < 4; i++) w = M.mv(M.JOBS, w);
  const one = M.mv(M.JOBS, v), len = Math.hypot(one[0], one[1]), off = (Math.acos(Math.min(1, Math.abs(v[0] * one[0] + v[1] * one[1]) / len)) * 180) / Math.PI;
  return (
    <Lab title="Hướng nào không bị bẻ?" hint="Mũi tên xanh là v, mũi tên cam là v sau khi nhân ma trận việc làm ở bài trước. Xoay v tới khi hai mũi nằm trên cùng một đường."
      plot={<Plane title="Vectơ riêng" x={[-1.4, 1.4]} y={[-0.35, 1.15]} sx={0.5} sy={0.5} h={328} xLabel="Có việc" yLabel="Thất nghiệp">{(g) => <>
        {g.line([[-1.6, -0.4], [1.6, 0.4]], 'mute', true)}{g.line([[-1.4, 1.4], [0.4, -0.4]], 'mute', true)}{g.arrow(v[0], v[1], 'c1')}{g.arrow(w[0], w[1], 'c2')}{g.text(v[0] * 1.08, v[1] * 1.08 + 0.02, 'v', true)}</>}</Plane>}
      controls={<><Slider label="Hướng của v" value={deg} set={setD} min={0} max={180} unit="độ" /><Choice label="Số lần nhân" value={show} set={setS} options={[['một', 'Nhân 1 lần'], ['năm', 'Nhân 5 lần']]} /></>}
      stats={[['Bị bẻ khỏi hướng cũ (1 lần)', `${fmt(off)} độ`], ['Dài ra gấp (1 lần)', fmt(len, 2)]]}
      goals={[['Tìm hướng giữ nguyên cả hướng lẫn độ dài', off < 1 && len > 0.95], ['Tìm hướng chỉ bị co còn một nửa', off < 0.5 && len < 0.6], ['Nhân 5 lần với hướng 60 độ: mũi cam ngả về đâu?', show === 'năm' && deg === 60]]} />
  );
}
