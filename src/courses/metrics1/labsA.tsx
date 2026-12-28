// Đồ thị kéo thử chương 1–7. Màu theo vai trò: c1 dữ liệu / nhóm không can thiệp, c2 nhóm can thiệp hoặc đường ước lượng, c3 sự thật / so sánh công bằng, c4 mốc tham chiếu, bad phần lệch.
import { useMemo, useRef, useState } from 'react';
import { Choice, Lab, Slider, fmt } from '../../labs/kit';
import { Frame } from './frame';
import * as M from './model';

const sg = (v: number, d = 1) => `${v > 0 ? '+' : ''}${fmt(v, d)}`;

export function SelectLab() {
  const [how, setHow] = useState<'self' | 'lot'>('self'), [eff, setE] = useState(5), [pick, setP] = useState(0.3);
  const s = useMemo(() => M.selection(eff, pick, how === 'lot'), [eff, pick, how]);
  return (
    <Lab title="Khoá học giúp, hay người học vốn đã giỏi?" hint="200 người, một nửa đi học. Bạn quyết định khoá học giúp thật bao nhiêu và ai hay đi học, rồi xem chênh lệch hiện ra."
      plot={<Frame title="Thu nhập theo năng lực, người học và người không học" x={[20, 100]} y={[10, 80]} sx={20} sy={20} xLabel="Năng lực có sẵn (ngoài đời không đo được)" yLabel="Thu nhập (nghìn $)">{(q) => <>
        {s.pts.map((p, i) => q.dot(i, p.x, p.y, p.d ? 'c2' : 'c1', 4, undefined, { faint: true }))}
        {q.line([[20, s.m1], [100, s.m1]], 'c2')}{q.line([[20, s.m0], [100, s.m0]], 'c1')}
        {q.text(21, s.m1 + (s.m1 >= s.m0 ? 1.6 : -5), `Đi học: trung bình ${fmt(s.m1, 1)}`, true)}{q.text(99, s.m0 + (s.m1 >= s.m0 ? -5 : 1.6), `Không học: ${fmt(s.m0, 1)}`, true, 'end')}</>}</Frame>}
      controls={<><Choice label="Ai đi học" options={[['self', 'Tự chọn'], ['lot', 'Bốc thăm']]} value={how} set={setHow} /><Slider label="Khoá học giúp thật" value={eff} set={setE} min={0} max={15} unit="nghìn $" />{how === 'self' && <Slider label="Người giỏi hay đi học hơn (số âm: người yếu hay đi hơn)" value={pick} set={setP} min={-1} max={1} step={0.1} />}</>}
      stats={[['Chênh lệch nhìn thấy', sg(s.naive)], ['Tác dụng thật', sg(eff), 'c3'], ['Lệch do chọn lọc', sg(s.bias), 'bad']]}
      goals={[['Khoá học vô dụng (0) mà nhìn vẫn như giúp hơn 8 nghìn $', eff === 0 && s.naive > 8], ['Khoá học giúp thật ít nhất 5 nghìn $ mà nhìn như có hại', eff >= 5 && s.naive < 0], ['Làm chênh lệch nhìn thấy khớp tác dụng thật (sai dưới 1) khi khoá giúp từ 5 trở lên', eff >= 5 && Math.abs(s.bias) < 1]]} />
  );
}

const TRAITS = ['Tuổi', 'Thu nhập cũ', 'Học vấn', 'Sức khoẻ', 'Động lực'];
export function BalanceLab() {
  const [n, setN] = useState(100), [seed, setS] = useState(1), d = useMemo(() => M.balance(n, seed), [n, seed]), worst = Math.max(...d.map(Math.abs)), typ = 2 / Math.sqrt(n);
  return (
    <Lab title="Bốc thăm có làm hai nhóm giống nhau?" hint="Mỗi chấm là chênh lệch giữa nhóm trúng và nhóm trượt ở một đặc điểm. Vạch giữa là giống hệt."
      plot={<Frame title="Chênh lệch năm đặc điểm giữa hai nhóm" x={[-2, 1.2]} y={[0, 6]} sx={0.4} noY h={300} xLabel="Chênh lệch (tính bằng độ lệch chuẩn)">{(q) => <>
        <rect className="area c3" x={q.X(Math.max(-1.2, -2 * typ))} width={q.X(Math.min(1.2, 2 * typ)) - q.X(Math.max(-1.2, -2 * typ))} y={q.Y(6)} height={q.Y(0) - q.Y(6)} />
        {q.vline(0, 'c4')}
        {d.map((v, j) => <g key={j}><text className="lbl" x={q.X(-1.98)} y={q.Y(5 - j) + 4}>{TRAITS[j]}</text>{q.line([[0, 5 - j], [Math.max(-1.2, Math.min(1.2, v)), 5 - j]], 'c1')}{q.dot(j, Math.max(-1.2, Math.min(1.2, v)), 5 - j, Math.abs(v) > 0.5 ? 'bad' : 'c1', 7)}</g>)}</>}</Frame>}
      controls={<><Slider label="Tổng số người (chia đôi)" value={n} set={setN} min={20} max={2000} step={20} /><Slider label="Lần bốc thăm thứ" value={seed} set={setS} min={1} max={40} /></>}
      stats={[['Mặt lệch nhiều nhất', `${fmt(worst, 2)} độ lệch chuẩn`], ['May rủi thường gây lệch cỡ', fmt(typ, 2), 'c3']]}
      goals={[['Với 20 người, tìm lần bốc có một mặt lệch quá 0,8', n === 20 && worst > 0.8], ['Chọn cỡ mẫu để may rủi thường chỉ gây lệch 0,1 trở xuống', typ <= 0.1001]]}>
      <p className="sr-only">Vùng tô là nơi chênh lệch thường rơi vào nếu chỉ do may rủi.</p>
    </Lab>
  );
}

export function FitLab() {
  const [a, setA] = useState(12), [b, setB] = useState(1), { x, y } = M.STAFF, f = (v: number) => a + b * v, e = y.map((v, i) => v - f(x[i])), ssr = M.sum(e.map((v) => v * v));
  return (
    <Lab title="Tự tìm đường thẳng tốt nhất" hint="Mỗi ô vuông có cạnh bằng khoảng cách dọc từ điểm tới đường. Kéo để tổng diện tích các ô nhỏ nhất."
      plot={<Frame title="Kinh nghiệm và lương giờ của năm nhân viên" x={[-0.4, 6]} y={[8, 28]} sx={1} sy={4} dy={0} h={360} xLabel="Số năm kinh nghiệm" yLabel="Lương giờ ($)">{(q) => { const k = (q.Y(0) - q.Y(1)); return <>
        {x.map((v, i) => { const s = Math.abs(e[i]) * k; return <rect key={i} clipPath={q.clip} className="area bad" x={q.X(v)} y={Math.min(q.Y(y[i]), q.Y(f(v)))} width={s} height={s} />; })}
        {q.curve(f, 'c2')}{q.text(5.9, Math.min(26, Math.max(9, f(5.9) + 0.8)), 'đường của bạn', true, 'end')}{x.map((v, i) => q.dot(i, v, y[i], 'c1', 6))}{q.dot('m', 2, 18, 'mute', 4)}</>; }}</Frame>}
      controls={<><Slider label="Điểm cắt (lương khi chưa có kinh nghiệm)" value={a} set={setA} min={10} max={22} step={0.5} unit="$" /><Slider label="Độ dốc (mỗi năm thêm)" value={b} set={setB} min={-1} max={5} step={0.25} unit="$" /></>}
      stats={[['Tổng bình phương (SSR)', fmt(ssr, 1), 'bad'], ['Tổng khoảng cách, có dấu', sg(M.sum(e))]]}
      goals={[['Đưa tổng bình phương xuống nhỏ nhất: 6', ssr < 6.01], ['Tìm một đường tệ (SSR trên 30) mà tổng khoảng cách có dấu vẫn bằng 0', ssr > 30 && Math.abs(M.sum(e)) < 0.01]]} />
  );
}

const CLOUD = [[2, 5.2], [3, 4.1], [4.5, 7], [6, 5.8], [7.5, 8.6], [9, 7.4], [10.5, 10.6], [12, 9.1], [13.5, 11.9]] as const;
export function DragLab() {
  const [pts, setPts] = useState<[number, number][]>(() => [...CLOUD.map(([x, y]): [number, number] => [x, y]), [15, 12]]), hold = useRef<number | null>(null), box = useRef<{ X: (v: number) => number; Y: (v: number) => number } | null>(null);
  const last = pts.length - 1, [ox, oy] = pts[last], base = M.line(pts.slice(0, last).map((p) => p[0]), pts.slice(0, last).map((p) => p[1])), l = M.line(pts.map((p) => p[0]), pts.map((p) => p[1]));
  const put = (i: number, x: number, y: number) => setPts((o) => o.map((p, j) => (j === i ? [M.round(Math.min(20, Math.max(0, x)), 1), M.round(Math.min(20, Math.max(0, y)), 1)] : p)));
  const at = (e: React.PointerEvent): [number, number] | null => { const svg = (e.currentTarget as HTMLElement).querySelector('svg'), q = box.current; if (!svg || !q) return null; const r = svg.getBoundingClientRect(), px = ((e.clientX - r.left) / r.width) * 560, py = ((e.clientY - r.top) / r.height) * 370; return [((px - q.X(0)) / (q.X(20) - q.X(0))) * 20, ((py - q.Y(0)) / (q.Y(20) - q.Y(0))) * 20]; };
  const down = (e: React.PointerEvent) => { const p = at(e); if (!p) return; let best = -1, d = 1.4; pts.forEach((v, i) => { const u = Math.hypot(v[0] - p[0], v[1] - p[1]); if (u < d) { d = u; best = i; } }); if (best >= 0) { hold.current = best; e.preventDefault(); try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* bỏ qua */ } } };
  const move = (e: React.PointerEvent) => { const p = hold.current !== null && at(e); if (p) put(hold.current!, p[0], p[1]); };
  return (
    <Lab title="Một điểm kéo được cả đường" hint="Nắm bất kỳ chấm nào mà kéo. Chấm cam cũng kéo được bằng hai thanh trượt."
      plot={<div onPointerDown={down} onPointerMove={move} onPointerUp={() => (hold.current = null)} onPointerCancel={() => (hold.current = null)} style={{ cursor: 'grab', touchAction: 'pan-y' }}>
        <Frame title="Mười điểm và đường bình phương nhỏ nhất" x={[0, 20]} y={[0, 20]} sx={5} sy={5} dx={0} dy={0} h={370} xLabel="X" yLabel="Y">{(q) => { box.current = q; return <>
          {q.curve((v) => base.a + base.b * v, 'mute', { dash: true })}{q.curve((v) => l.a + l.b * v, 'c2')}
          {pts.map((p, i) => q.dot(i, p[0], p[1], i === last ? 'c2' : 'c1', i === last ? 8 : 6))}{q.text(0.4, 18.6, 'Nét đứt: đường khi bỏ chấm cam')}</>; }}</Frame></div>}
      controls={<><Slider label="Chấm cam: X" value={ox} set={(v) => put(last, v, oy)} min={0} max={20} step={0.5} /><Slider label="Chấm cam: Y" value={oy} set={(v) => put(last, ox, v)} min={0} max={20} step={0.5} /></>}
      stats={[['Độ dốc', fmt(l.b, 2), 'c2'], ['R²', fmt(l.r2, 2)]]}
      goals={[['Chỉ dời chấm cam mà làm độ dốc thành âm', l.b < 0], ['Để chấm cam rất xa đường (Y từ 18 trở lên) mà độ dốc vẫn gần như cũ, lệch dưới 0,05', oy >= 18 && Math.abs(l.b - base.b) < 0.05]]} />
  );
}

export function SlopesLab() {
  const [n, setN] = useState(25), [noise, setU] = useState(6), [sp, setSp] = useState(1), b = useMemo(() => M.slopes(n, noise, sp), [n, noise, sp]), se = noise / (sp * Math.sqrt(n));
  const w = 0.2, bins = M.times(40, (i) => { const x = -2 + i * w; return { x, n: b.filter((v) => v >= x - 1e-9 && v < x + w - 1e-9).length / 5 }; }), top = Math.max(10, ...bins.map((v) => v.n)) * 1.15, neg = b.filter((v) => v < 0).length / 5;
  return (
    <Lab title="500 người cùng làm một nghiên cứu" hint="Độ dốc thật là 2. Mỗi người lấy một mẫu riêng và ra một độ dốc riêng. Đây là 500 đáp số của họ."
      plot={<Frame title="Phân phối của 500 độ dốc ước lượng" x={[-2, 6]} y={[0, top]} sx={1} sy={top > 60 ? 20 : top > 30 ? 10 : 5} dx={0} dy={0} xLabel="Độ dốc ước lượng được" yLabel="% số nghiên cứu">{(q) => <>
        {bins.map((v) => q.bar(v.x.toFixed(1), v.x, w, v.n, v.x < -1e-6 ? 'bad' : 'c1'))}{q.vline(2, 'c3', 'sự thật: 2')}</>}</Frame>}
      controls={<><Slider label="Số quan sát mỗi mẫu" value={n} set={setN} min={10} max={200} step={5} /><Slider label="Nhiễu (độ lệch chuẩn của u)" value={noise} set={setU} min={1} max={10} /><Slider label="Độ trải của X (độ lệch chuẩn)" value={sp} set={setSp} min={0.5} max={3} step={0.25} /></>}
      stats={[['Trung bình 500 độ dốc', fmt(M.mean(b), 2), 'c1'], ['Dao động thật (độ lệch chuẩn)', fmt(M.sd(b), 2)], ['Công thức SE nói', fmt(se, 2)], ['Ra số âm', `${fmt(neg, 1)}%`, 'bad']]}
      goals={[['Giữ 25 quan sát và nhiễu 6, đưa SE từ 1,2 xuống 0,6 hoặc thấp hơn', n === 25 && noise === 6 && se <= 0.601], ['Làm cho hơn 15% số nghiên cứu ra độ dốc âm, dù sự thật là +2', neg > 15], ['Làm cho mọi nghiên cứu đều ra gần 2 (SE dưới 0,15)', se < 0.15]]} />
  );
}

export function SigLab() {
  const [b, setB] = useState(2), [se, setSe] = useState(0.8), t = b / se, p = M.pTwo(t), star = p < 0.01 ? '∗∗∗' : p < 0.05 ? '∗∗' : p < 0.1 ? '∗' : 'không có', lo = b - 1.96 * se, hi = b + 1.96 * se;
  return (
    <Lab title="Từ hai con số ra mọi con số khác" hint="Bảng kết quả chỉ cho hệ số và sai số chuẩn. Kéo hai số đó, xem khoảng tin cậy, t và số sao đổi theo."
      plot={<Frame title="Ước lượng và khoảng tin cậy" x={[-6, 10]} y={[0, 1.15]} sx={2} noY h={270} xLabel="Hệ số">{(q) => <>
        {q.vline(0, 'c4', 'số 0', { left: true })}{q.under((v) => Math.exp(-0.5 * ((v - b) / se) ** 2) * 0.8, lo, hi, 'c1')}{q.curve((v) => Math.exp(-0.5 * ((v - b) / se) ** 2) * 0.8, 'c1')}
        <line className="curve c2" x1={q.X(Math.max(-6, lo))} x2={q.X(Math.min(10, hi))} y1={q.Y(0.06)} y2={q.Y(0.06)} style={{ strokeWidth: 6 }} />{q.dot('b', b, 0.06, 'c2', 7)}
        {q.text(b, 0.9, `${fmt(b, 1)}${star === 'không có' ? '' : star}  (${fmt(se, 2)})`, true, 'middle')}</>}</Frame>}
      controls={<><Slider label="Hệ số" value={b} set={setB} min={-2} max={6} step={0.1} /><Slider label="Sai số chuẩn" value={se} set={setSe} min={0.1} max={3} step={0.05} /></>}
      stats={[['t = hệ số ÷ SE', fmt(t, 2)], ['Khoảng 95%', `${fmt(lo, 2)} tới ${fmt(hi, 2)}`, 'c2'], ['P-value', p < 0.001 ? 'dưới 0,001' : fmt(p, 3)], ['Sao', star]]}
      goals={[['Hệ số từ 4 trở lên mà không được sao nào', b >= 4 && p >= 0.1], ['Hệ số chỉ 0,5 trở xuống (vẫn dương) mà có đủ ba sao', b > 0 && b <= 0.5 && p < 0.01], ['Hai sao: khoảng 95% nằm trọn một bên số 0, nhưng chỉ cách số 0 chưa tới 0,1', p < 0.05 && p >= 0.01 && Math.min(Math.abs(lo), Math.abs(hi)) < 0.1]]} />
  );
}

export function PartialLab() {
  const [step, setStep] = useState<'a' | 'b' | 'c'>('a'), [link, setL] = useState(0.8);
  const d = useMemo(() => { const o = M.omitted(1, 1.2, link, 90, 35), rx = M.ols(o.x, [o.w]).resid, ry = M.ols(o.y, [o.w]).resid; return { o, rx, ry, full: M.ols(o.y, [o.x, o.w]).b[1] }; }, [link]);
  const x = step === 'a' ? d.o.x : d.rx, y = step === 'c' ? d.ry : d.o.y, l = M.line(x, y);
  return (
    <Lab title="Lọc bỏ phần dính với điểm thi" hint="Muốn so người có cùng điểm thi: lấy số năm học, bỏ đi phần mà điểm thi đoán được, xem phần còn lại đi với lương ra sao."
      plot={<Frame title="Quan hệ trước và sau khi lọc" x={[-3, 3]} y={[-6, 6]} sx={1} sy={2} dx={0} dy={0} xLabel={step === 'a' ? 'Số năm học (so với trung bình)' : 'Số năm học, phần điểm thi không đoán được'} yLabel={step === 'c' ? 'Lương, phần điểm thi không đoán được' : 'Lương (so với trung bình)'}>{(q) => <>
        {x.map((v, i) => q.dot(i, v, y[i], d.o.w[i] > 0 ? 'c2' : 'c1', 4.5, undefined, { faint: true }))}{q.curve((v) => l.a + l.b * v, 'mute')}{q.text(-2.9, 5.3, 'cam: điểm thi cao · xanh: điểm thi thấp')}{q.text(2.9, -5.4, `độ dốc ${fmt(l.b, 2)}`, true, 'end')}</>}</Frame>}
      controls={<><Choice label="Bước lọc" options={[['a', '1. Dữ liệu gốc'], ['b', '2. Lọc số năm học'], ['c', '3. Lọc cả lương']]} value={step} set={setStep} /><Slider label="Số năm học dính với điểm thi" value={link} set={setL} min={0} max={1.5} step={0.1} /></>}
      stats={[['Độ dốc trong hình', fmt(l.b, 2)], ['Hệ số số năm học trong hồi quy bội', fmt(d.full, 2), 'c3']]}
      goals={[['Tìm bước đầu tiên mà độ dốc trong hình bằng hệ số hồi quy bội', step === 'b' && link >= 0.5 && Math.abs(l.b - d.full) < 1e-6], ['Trên dữ liệu gốc, làm độ dốc gấp hơn hai lần hệ số hồi quy bội', step === 'a' && l.b > 2 * d.full], ['Làm cho lọc hay không cũng gần như nhau (lệch dưới 0,1 ở bước 1)', step === 'a' && Math.abs(l.b - d.full) < 0.1]]} />
  );
}

export function OvbLab() {
  const [b2, setB] = useState(1.5), [dl, setD] = useState(0.8), o = useMemo(() => M.omitted(1, b2, dl), [b2, dl]), bias = o.short - o.long, my = M.mean(o.y), mx = M.mean(o.x);
  return (
    <Lab title="Bỏ quên một biến, đường nghiêng sai bao nhiêu?" hint="Tác dụng thật của X luôn là +1. Biến W bị bỏ quên. Đổi hai mắt xích của W và xem đường cam trôi khỏi đường lục."
      plot={<Frame title="Đường khi bỏ quên W và đường khi giữ W cố định" x={[-3, 3]} y={[-7, 7]} sx={1} sy={2} dx={0} dy={0} xLabel="X" yLabel="Y">{(q) => <>
        {o.x.map((v, i) => q.dot(i, v, o.y[i], 'c1', 4, undefined, { faint: true }))}{q.curve((v) => my + o.long * (v - mx), 'c3', { dash: true })}{q.curve((v) => my + o.short * (v - mx), 'c2')}
        {q.text(-2.9, 6.2, `Cam: bỏ quên W, dốc ${fmt(o.short, 2)}`, true)}{q.text(-2.9, 5, `Lục, nét đứt: có W, dốc ${fmt(o.long, 2)}`, true)}</>}</Frame>}
      controls={<><Slider label="W ảnh hưởng tới Y (β₂)" value={b2} set={setB} min={-2} max={2} step={0.25} /><Slider label="W đi cùng X (δ)" value={dl} set={setD} min={-1.2} max={1.2} step={0.1} /></>}
      stats={[['Độ lệch', sg(bias, 2), 'bad'], ['W → Y × W đi cùng X', `${fmt(o.w2, 2)} × ${fmt(o.delta, 2)} = ${fmt(o.w2 * o.delta, 2)}`]]}
      goals={[['Làm độ lệch dương bằng hai con số cùng âm', b2 < 0 && dl < 0 && bias > 0.3], ['Đảo hẳn dấu: đường cam dốc xuống dù tác dụng thật là +1', o.short < -0.1], ['W ảnh hưởng mạnh tới Y (từ 1,5) mà vẫn gần như không lệch (dưới 0,1)', Math.abs(b2) >= 1.5 && Math.abs(bias) < 0.1]]} />
  );
}

export function ColliderLab() {
  const [who, setW] = useState<'all' | 'in'>('all'), [cut, setC] = useState(1), s = useMemo(() => M.collider(cut), [cut]), l = who === 'all' ? s.all : s.only;
  return (
    <Lab title="Quan hệ mọc ra từ cách chọn người" hint="Ngoài đời, tài năng và gia cảnh ở đây không liên quan gì nhau. Trường nhận ai có tổng hai thứ đủ cao."
      plot={<Frame title="Tài năng và gia cảnh" x={[-3, 3]} y={[-3, 3]} sx={1} sy={1} dx={0} dy={0} h={360} xLabel="Gia cảnh" yLabel="Tài năng">{(q) => <>
        {s.p.map((v, i) => { const inn = v.x + v.y > cut; return who === 'in' && !inn ? null : q.dot(i, v.x, v.y, inn ? 'c2' : 'c1', 4, undefined, { faint: true }); })}
        {q.line([[-3, cut + 3], [cut + 3, -3]], 'c4', true)}{q.curve((v) => l.a + l.b * v, 'mute')}{q.text(-2.9, -2.8, who === 'all' ? 'cam: được nhận · nét đứt: ngưỡng nhận' : 'chỉ còn người được nhận')}</>}</Frame>}
      controls={<><Choice label="Nhìn ai" options={[['all', 'Mọi người'], ['in', 'Chỉ người được nhận']]} value={who} set={setW} /><Slider label="Ngưỡng nhận (cao là khó vào)" value={cut} set={setC} min={-3} max={2} step={0.25} /></>}
      stats={[['Độ dốc trong hình', fmt(l.b, 2)], ['Số người được nhận', `${s.into} trên 300`, 'c2']]}
      goals={[['Làm hiện ra quan hệ âm rõ (dốc dưới −0,7) từ hai thứ không liên quan', who === 'in' && l.b < -0.7], ['Chỉ nhìn người được nhận mà quan hệ giả gần như biến mất (trên −0,2)', who === 'in' && l.b > -0.2]]} />
  );
}
