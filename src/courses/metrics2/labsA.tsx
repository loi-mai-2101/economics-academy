// Đồ thị kéo thử chương 1–7. Màu theo vai trò: c1 dữ liệu / nhóm đối chứng, c2 nhóm can thiệp hoặc con số ước lượng, c3 sự thật, c4 mốc tham chiếu, bad phần lệch.
import { useMemo, useState } from 'react';
import { Choice, Lab, Slider, fmt } from '../../labs/kit';
import { Frame } from './frame';
import * as M from './model';

const sg = (v: number, d = 1) => `${v > 0 ? '+' : ''}${fmt(v, d)}`;
const YN: ['no' | 'yes', string][] = [['no', 'Để ngoài'], ['yes', 'Đưa vào']];

const NODES: Record<string, [number, number, string]> = { W: [280, 40, 'Gia cảnh (W)'], X: [80, 130, 'Đi học (X)'], M: [280, 130, 'Kỹ năng (M)'], Y: [480, 130, 'Thu nhập (Y)'], C: [280, 236, 'Vào hội doanh nhân (C)'] };
const edge = (a: string, b: string, cut: boolean, tone: string, bend = 0) => {
  const [x1, y1] = NODES[a], [x2, y2] = NODES[b], mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + bend, an = Math.atan2(y2 - my, x2 - mx), r = 5 + Math.min((b === 'C' ? 95 : 63) / Math.max(1e-6, Math.abs(Math.cos(an))), 18 / Math.max(1e-6, Math.abs(Math.sin(an)))), ex = x2 - Math.cos(an) * r, ey = y2 - Math.sin(an) * r;
  const h = (d: number) => `${ex - 11 * Math.cos(an + d)} ${ey - 11 * Math.sin(an + d)}`;
  return <path key={a + b} className={`curve ${tone}${cut ? ' dash' : ''}`} style={{ fill: 'none', opacity: cut ? 0.45 : 1 }} d={`M${x1} ${y1}Q${mx} ${my} ${ex} ${ey}M${h(0.45)}L${ex} ${ey}L${h(-0.45)}`} />;
};
export function DagLab() {
  const [w, setW] = useState<'no' | 'yes'>('no'), [m, setM] = useState<'no' | 'yes'>('no'), [c, setC] = useState<'no' | 'yes'>('no');
  const W = w === 'yes', Md = m === 'yes', C = c === 'yes', b = useMemo(() => M.dag(W, Md, C), [W, Md, C]), on: Record<string, boolean> = { W, M: Md, C };
  return (
    <Lab title="Đưa biến nào vào, để biến nào ngoài?" hint="4.000 người giả lập. Một năm học làm thu nhập tăng đúng 2 (nghìn $): 1 đi thẳng, 1 đi qua kỹ năng. Chọn biến kiểm soát rồi xem hệ số của X có ra 2 không."
      plot={<div className="plot"><svg viewBox="0 0 560 270" role="img" aria-label="Sơ đồ nhân quả năm biến">
        {edge('W', 'X', W, 'bad')}{edge('W', 'Y', W, 'bad')}{edge('X', 'M', Md, 'c3')}{edge('M', 'Y', Md, 'c3')}{edge('X', 'Y', false, 'c3', 100)}{edge('X', 'C', false, 'mute')}{edge('Y', 'C', false, 'mute')}
        {Object.entries(NODES).map(([k, [x, y, name]]) => { const wd = k === 'C' ? 190 : 126; return <g key={k}><rect x={x - wd / 2} y={y - 18} width={wd} height={36} rx={9} style={{ fill: 'var(--card, var(--bg, #fff))' }} /><rect className={`area ${on[k] ? 'c4' : k === 'X' || k === 'Y' ? 'c2' : 'mute'}`} x={x - wd / 2} y={y - 18} width={wd} height={36} rx={9} style={{ fillOpacity: on[k] ? 0.55 : 0.16 }} /><text className="lbl strong" x={x} y={y + 5} textAnchor="middle">{name}</text></g>; })}
      </svg></div>}
      controls={<><p className="sr-only">Chọn biến kiểm soát</p><span>Gia cảnh (W)</span><Choice label="Gia cảnh" options={YN} value={w} set={setW} /><span>Kỹ năng (M)</span><Choice label="Kỹ năng" options={YN} value={m} set={setM} /><span>Vào hội doanh nhân (C)</span><Choice label="Vào hội doanh nhân" options={YN} value={c} set={setC} /></>}
      stats={[['Hệ số của X', fmt(b, 2), 'c2'], ['Tác dụng thật, cả hai đường', '2', 'c3'], ['Sai bao nhiêu', sg(b - 2, 2), 'bad']]}
      goals={[['Tìm bộ biến cho ra đúng tác dụng toàn phần (lệch dưới 0,1)', Math.abs(b - 2) < 0.1], ['Tìm bộ biến chỉ đo đường đi thẳng (hệ số quanh 1)', Math.abs(b - 1) < 0.1], ['Đã giữ gia cảnh cố định mà vẫn làm tác dụng gần như biến mất', W && !Md && b < 0.2]]} />
  );
}

export function PlimLab() {
  const [n, setN] = useState<'20' | '100' | '500' | '2000'>('20'), [conf, setC] = useState(0), b = useMemo(() => M.plim(+n, conf), [n, conf]), w = 0.1, m = M.mean(b), s = M.sd(b);
  const bins = M.times(40, (i) => { const x = -1 + i * w; return { x, n: b.filter((v) => v >= x - 1e-9 && v < x + w - 1e-9).length / 4 }; }), top = Math.max(12, ...bins.map((v) => v.n)) * 1.15;
  return (
    <Lab title="Mẫu lớn dồn về đâu?" hint="400 nhóm nghiên cứu, mỗi nhóm một mẫu riêng, ra 400 độ dốc. Độ dốc thật là 1. Tăng cỡ mẫu và xem đám đông co lại quanh chỗ nào."
      plot={<Frame title="Phân phối của 400 độ dốc ước lượng" x={[-1, 3]} y={[0, top]} sx={1} sy={top > 60 ? 20 : top > 30 ? 10 : 5} dx={0} dy={0} xLabel="Độ dốc ước lượng" yLabel="% số nhóm">{(q) => <>
        {bins.map((v) => q.bar(v.x.toFixed(1), v.x, w, v.n, 'c2'))}{q.vline(1, 'c3', 'sự thật: 1', { left: true })}</>}</Frame>}
      controls={<><Choice label="Cỡ mẫu" options={[['20', '20'], ['100', '100'], ['500', '500'], ['2000', '2.000']]} value={n} set={setN} /><Slider label="Biến bị bỏ quên kéo hệ số lệch" value={conf} set={setC} min={0} max={1} step={0.1} /></>}
      stats={[['Cỡ mẫu n', fmt(+n, 0)], ['Trung bình 400 độ dốc', fmt(m, 2), 'c2'], ['Độ lệch chuẩn', fmt(s, 2)], ['Tính theo 2 ÷ √n', fmt(2 / Math.sqrt(+n), 2)]]}
      goals={[['Không bỏ quên gì, làm độ dốc dao động chưa tới 0,1', conf === 0 && s < 0.1], ['Làm cả 400 nhóm cùng ra kết quả sai, gần như không nhóm nào chạm tới 1', conf > 0 && b.filter((v) => v <= 1).length < 4], ['Thu độ dao động xuống dưới một nửa mức của n = 20', s < 0.5 * (2 / Math.sqrt(20))]]} />
  );
}

export function WeightLab() {
  const [gap, setG] = useState(0.4), [mode, setM] = useState<'raw' | 'w'>('raw'), s = useMemo(() => M.ipw(gap), [gap]), few = Math.min(...s.cells.flatMap((c) => [c.n1, c.n0]));
  return (
    <Lab title="Cân lại hai nhóm" hint="500 người, mỗi độ tuổi 100. Tuổi càng cao càng hay học khoá học và lương cũng càng cao. Tác dụng thật là 5. Bật trọng số để hai nhóm có cơ cấu tuổi như nhau."
      plot={<Frame title="Số người theo tuổi ở hai nhóm" x={[20, 72]} y={[0, 125]} sx={10} sy={25} dx={0} dy={0} xLabel="Tuổi" yLabel={mode === 'raw' ? 'Số người thật' : 'Số người sau khi tính trọng số'}>{(q) => <>
        {s.cells.map((c) => <g key={c.a}>{q.bar(`a${c.a}`, c.a - 4, 4, mode === 'raw' ? c.n1 : 100, 'c2')}{q.bar(`b${c.a}`, c.a, 4, mode === 'raw' ? c.n0 : 100, 'c1')}{mode === 'w' && <>{q.bar(`c${c.a}`, c.a - 4, 4, c.n1, 'c2')}{q.bar(`d${c.a}`, c.a, 4, c.n0, 'c1')}</>}</g>)}
        {q.text(20.6, 118, mode === 'raw' ? 'cam: có học · xanh: không học' : 'phần đậm: người thật · cả cột: sau khi nhân trọng số')}</>}</Frame>}
      controls={<><Choice label="Cách so" options={[['raw', 'So thẳng'], ['w', 'Nhân trọng số']]} value={mode} set={setM} /><Slider label="Người lớn tuổi hay đi học hơn" value={gap} set={setG} min={0} max={2} step={0.2} /></>}
      stats={[[mode === 'raw' ? 'Chênh lệch thẳng' : 'Chênh lệch có trọng số', fmt(mode === 'raw' ? s.raw : s.ate, 1), 'c2'], ['Tác dụng thật', '5', 'c3'], ['Trọng số lớn nhất', `${fmt(s.maxW, 1)} người`, 'bad'], ['Ô ít người nhất', `${few} người`]]}
      goals={[['So thẳng ra hơn gấp đôi sự thật', mode === 'raw' && s.raw > 10], ['Có người lớn tuổi hay đi học hơn (từ 0,4) mà cách tính vẫn sai dưới 1', gap >= 0.4 && mode === 'w' && Math.abs(s.ate - 5) < 1], ['Tìm mức mà một người phải đại diện cho từ 25 người trở lên', s.maxW >= 25]]} />
  );
}

export function SupplyLab() {
  const [dm, setD] = useState(10), [st, setS] = useState(8), s = useMemo(() => M.market(dm, st), [dm, st]), F = s.iv.F, good = F > 10;
  const ln = (b: number, mq: number, mp: number): [number, number][] => [[mq + b * (0 - mp), 0], [mq + b * (10 - mp), 10]], mq = M.mean(s.d.map((v) => v.Q)), mp = M.mean(s.d.map((v) => v.P));
  return (
    <Lab title="Tìm đường cầu trong một cái chợ" hint="80 ngày ở chợ cá. Mỗi chấm là giá và lượng của một ngày. Đường cầu thật: giá thêm $1 thì bán bớt 8 tạ. Nửa số ngày có bão ngoài khơi."
      plot={<Frame title="Giá và lượng cá mỗi ngày" x={[20, 100]} y={[0, 13]} sx={20} sy={2} dx={0} dy={0} xLabel="Lượng bán (tạ)" yLabel="Giá ($)">{(q) => <>
        {s.d.map((v, i) => q.dot(i, v.Q, v.P, v.z ? 'c4' : 'c1', 4.5, undefined, { faint: true }))}{q.line([[100, 0], [20, 10]], 'c3', true)}{q.line(ln(s.ols.b, mq, mp), 'mute')}{good && q.line(ln(s.iv.b, mq, mp), 'c2')}
        {q.text(21, 0.35, 'tím: ngày bão · xanh: ngày lặng')}{q.text(99, 12.3, 'lục, nét đứt: cầu thật', false, 'end')}{q.text(99, 11.5, 'xám: hồi quy thường', false, 'end')}{q.text(99, 10.7, good ? 'cam: dùng bão làm công cụ' : 'bão quá yếu để dùng', true, 'end')}</>}</Frame>}
      controls={<><Slider label="Cầu thất thường (lễ, cuối tuần…)" value={dm} set={setD} min={0} max={20} /><Slider label="Bão làm hụt cung" value={st} set={setS} min={0} max={40} unit="tạ" /></>}
      stats={[['Độ dốc thật của cầu', '−8', 'c3'], ['Hồi quy thường', fmt(s.ols.b, 1)], ['Dùng bão làm công cụ', good ? fmt(s.iv.b, 1) : 'không tin được', 'c2'], ['F bước một', fmt(F, 1)]]}
      goals={[['Làm hồi quy thường tự ra đúng đường cầu (lệch dưới 0,5)', Math.abs(s.ols.b + 8) < 0.5], ['Làm hồi quy thường nói ngược: giá tăng thì bán được nhiều hơn', s.ols.b > 1], ['Hồi quy thường sai hơn 3, trong khi công cụ sai dưới 1,5', Math.abs(s.ols.b + 8) > 3 && good && Math.abs(s.iv.b + 8) < 1.5]]} />
  );
}

export function LateLab() {
  const [a, setA] = useState(25), [c, setC] = useState(50), [d, setD] = useState(0), [eC, setEC] = useState(6), [eD, setED] = useState(10), eA = 10;
  const s = M.late(a / 100, c / 100, d / 100, eA, eC, eD), parts: [string, number, number, 'c1' | 'c2' | 'bad' | 'mute'][] = [['luôn đi', a, eA, 'c1'], ['nghe theo', c, eC, 'c2'], ['làm ngược', d, eD, 'bad'], ['không bao giờ', 100 * s.never, 4, 'mute']];
  const left = parts.map((_, i) => M.sum(parts.slice(0, i).map((v) => v[1])));
  return (
    <Lab title="Biến công cụ đang đo ai?" hint="Mỗi khối là một kiểu người: bề ngang là số người, bề cao là tác dụng của việc đi học lên họ. Lá thăm chỉ đổi được quyết định của khối cam và khối đỏ."
      plot={<Frame title="Bốn kiểu người và tác dụng lên từng kiểu" x={[0, 100]} y={[-8, 17]} sx={20} sy={4} dx={0} dy={0} xLabel="% số người" yLabel="Tác dụng (điểm)">{(q) => <>
        {parts.map(([name, w, e, tone], i) => { const at = left[i]; return w < 0.5 ? null : <g key={name}>{q.bar(name, at, w, e, tone)}{w >= 15 && q.text(at + w / 2, 0.8, name, true, 'middle')}{w < 15 && q.text(i === 3 ? 99.5 : at + w / 2, e + 1.9 + (i % 2) * 1.4, name, false, i === 3 ? 'end' : 'middle')}</g>; })}
        {Number.isFinite(s.iv) && Math.abs(s.iv) < 16.5 && q.line([[0, s.iv], [100, s.iv]], 'c2', true)}{q.line([[0, 0], [100, 0]], 'mute')}{q.line([[0, s.ate], [100, s.ate]], 'c3', true)}{q.text(0.8, 15.6, 'nét đứt cam: IV · nét đứt lục: trung bình cả đám')}</>}</Frame>}
      controls={<><Slider label="Luôn đi học, bất kể thăm" value={a} set={setA} min={0} max={40} step={5} unit="%" /><Slider label="Nghe theo lá thăm" value={c} set={setC} min={15} max={50} step={5} unit="%" /><Slider label="Làm ngược lá thăm" value={d} set={setD} min={0} max={10} step={5} unit="%" /><Slider label="Tác dụng lên người nghe theo" value={eC} set={setEC} min={0} max={12} /><Slider label="Tác dụng lên người làm ngược" value={eD} set={setED} min={0} max={12} /></>}
      stats={[['Thăm đổi kết quả', fmt(s.itt, 2)], ['Thăm đổi tỉ lệ đi học', `${fmt(100 * s.first, 0)} điểm %`], ['IV = tỉ số', fmt(s.iv, 2), 'c2'], ['Trung bình cả đám', fmt(s.ate, 2), 'c3']]}
      goals={[['Không có ai làm ngược, làm IV lớn gấp đôi trung bình cả đám', d === 0 && s.iv >= 2 * s.ate], ['Mọi tác dụng đều dương mà IV ra số âm', eC > 0 && eD > 0 && s.iv < 0], ['IV trùng với trung bình cả đám (lệch dưới 0,1)', Math.abs(s.iv - s.ate) < 0.1]]} />
  );
}

export function WeakLab() {
  const [pi, setP] = useState(0.5), s = useMemo(() => M.weak(pi), [pi]), w = 0.2, cl = s.b.map((v) => Math.max(-2, Math.min(3.99, v))), bins = M.times(30, (i) => { const x = -2 + i * w; return { x, n: cl.filter((v) => v >= x - 1e-9 && v < x + w - 1e-9).length / 5 }; }), top = Math.max(15, ...bins.map((v) => v.n)) * 1.2;
  return (
    <Lab title="Khi cú hích quá yếu" hint="500 nghiên cứu, mỗi cái 200 người, cùng dùng một công cụ hoàn toàn hợp lệ. Sự thật là 1. Hồi quy thường bị lệch lên. Làm công cụ yếu dần và xem chuyện gì xảy ra."
      plot={<Frame title="Phân phối của 500 ước lượng IV" x={[-2, 4]} y={[0, top]} sx={1} sy={top > 45 ? 20 : top > 25 ? 10 : 5} dx={0} dy={0} xLabel="Ước lượng IV (hai cột ngoài cùng gộp cả những số văng xa hơn)" yLabel="% số nghiên cứu">{(q) => <>
        {bins.map((v) => q.bar(v.x.toFixed(1), v.x, w, v.n, 'c2'))}{q.vline(1, 'c3', 'sự thật: 1', { left: true })}{q.vline(s.ols, 'mute', `hồi quy thường: ${fmt(s.ols, 1)}`, { dash: true })}</>}</Frame>}
      controls={<Slider label="Công cụ đẩy X mạnh cỡ nào (hệ số bước một)" value={pi} set={setP} min={0} max={1} step={0.05} />}
      stats={[['F bước một, trung bình', fmt(s.F, 1)], ['Ước lượng ở giữa (trung vị)', fmt(s.median, 2), 'c2'], ['Số lần kiểm định 5% bác bỏ nhầm sự thật', `${fmt(100 * s.wrong, 0)}%`, 'bad']]}
      goals={[['Tìm mức mà IV chẳng khá hơn hồi quy thường (trung vị cách nhau dưới 0,1)', Math.abs(s.median - s.ols) < 0.1], ['Tìm mức yếu nhất mà trung vị còn cách sự thật dưới 0,05', pi > 0 && pi <= 0.2 && Math.abs(s.median - 1) < 0.05], ['F trung bình trên 10 mà kiểm định vẫn bác bỏ nhầm hơn 10%, gấp đôi mức đã hứa', s.F > 10 && s.wrong > 0.1]]} />
  );
}

export function FeLab() {
  const [slope, setS] = useState(2), [link, setL] = useState(-1), [view, setV] = useState<'all' | 'in'>('all'), p = useMemo(() => M.panel(slope, link), [slope, link]), tones = ['c1', 'c2', 'c3', 'c4'] as const, inn = view === 'in';
  return (
    <Lab title="So giữa các quán, hay so trong từng quán?" hint="4 quán, mỗi quán 6 tháng. Quảng cáo có tác dụng thật bạn chọn. Bốn quán còn khác nhau ở thứ không đo được, như vị trí."
      plot={<Frame title="Chi quảng cáo và doanh thu của bốn quán" x={inn ? [-2.5, 2.5] : [1, 13]} y={inn ? [-9, 9] : [10, 70]} sx={inn ? 1 : 2} sy={inn ? 3 : 10} dx={0} dy={0} xLabel={inn ? 'Quảng cáo, trừ mức trung bình của quán' : 'Quảng cáo (trăm $)'} yLabel={inn ? 'Doanh thu, trừ trung bình của quán' : 'Doanh thu (nghìn $)'}>{(q) => <>
        {p.d.map((v, i) => q.dot(i, inn ? p.wx[i] : v.x, inn ? p.wy[i] : v.y, tones[v.g], 5))}{inn ? q.curve((x) => p.within.a + p.within.b * x, 'mute') : q.curve((x) => p.pooled.a + p.pooled.b * x, 'mute')}
        {!inn && tones.map((t, g) => <g key={t}>{q.line([[p.mx[g] - 1.6, p.my[g] - 1.6 * p.within.b], [p.mx[g] + 1.6, p.my[g] + 1.6 * p.within.b]], t, true)}</g>)}
        {q.text(inn ? -2.4 : 1.2, inn ? 8 : 66, 'mỗi màu là một quán · đường xám: hồi quy trên hình này')}</>}</Frame>}
      controls={<><Choice label="Nhìn cách nào" options={[['all', 'Gộp cả bốn quán'], ['in', 'Trừ trung bình từng quán']]} value={view} set={setV} /><Slider label="Tác dụng thật của quảng cáo" value={slope} set={setS} min={0} max={4} step={0.5} /><Slider label="Quán chi nhiều vốn bán chạy (+) hay ế (−)" value={link} set={setL} min={-3} max={3} step={0.5} /></>}
      stats={[['Độ dốc khi gộp', fmt(p.pooled.b, 2), 'bad'], ['Độ dốc trong từng quán', fmt(p.within.b, 2), 'c2'], ['Tác dụng thật', fmt(slope, 1), 'c3']]}
      goals={[['Quảng cáo có ích (từ 2) mà gộp lại trông như có hại', slope >= 2 && p.pooled.b < 0], ['Quảng cáo vô dụng (0) mà gộp lại trông rất hiệu quả (trên 2)', slope === 0 && p.pooled.b > 2], ['Tìm chỗ hai cách cho kết quả gần như nhau (lệch dưới 0,2)', Math.abs(p.pooled.b - p.within.b) < 0.2]]} />
  );
}

export function EventLab() {
  const [eff, setE] = useState(3), [grow, setG] = useState(0), [pre, setP] = useState(0), [se, setS] = useState(0.6), d = useMemo(() => M.eventStudy(eff, grow, pre, se), [eff, grow, pre, se]);
  const flag = d.some((v) => v.k < -1 && Math.abs(v.b) > 1.96 * v.se), post = d.filter((v) => v.k >= 0), avg = M.mean(post.map((v) => v.b)), tru = M.mean(post.map((v) => v.truth));
  return (
    <Lab title="Đọc một nghiên cứu sự kiện" hint="Mỗi chấm là khoảng cách giữa hai nhóm ở kỳ đó so với kỳ −1. Chính sách bắt đầu ở kỳ 0. Đường lục là tác dụng thật mà ngoài đời không ai thấy."
      plot={<Frame title="Hệ số theo thời gian quanh chính sách" x={[-4.6, 4.6]} y={[-8, 16]} sx={1} sy={4} dx={0} dy={0} xLabel="Số kỳ tính từ lúc có chính sách" yLabel="Chênh lệch so với kỳ −1">{(q) => <>
        {q.line([[-4.6, 0], [4.6, 0]], 'mute')}{q.vline(-0.5, 'c4', 'chính sách', { dash: true })}{q.line(d.map((v) => [v.k, v.truth]), 'c3', true)}
        {d.map((v) => <g key={v.k}>{v.se > 0 && q.line([[v.k, v.b - 1.96 * v.se], [v.k, v.b + 1.96 * v.se]], 'c2')}{q.dot(`p${v.k}`, v.k, v.b, 'c2', 6)}</g>)}</>}</Frame>}
      controls={<><Slider label="Tác dụng ngay khi có chính sách" value={eff} set={setE} min={0} max={5} step={0.5} /><Slider label="Tác dụng lớn thêm mỗi kỳ" value={grow} set={setG} min={0} max={1.5} step={0.25} /><Slider label="Hai nhóm vốn đã tách dần, mỗi kỳ" value={pre} set={setP} min={-1.5} max={1.5} step={0.25} /><Slider label="Sai số chuẩn" value={se} set={setS} min={0.2} max={2} step={0.2} /></>}
      stats={[['Trung bình sau chính sách', fmt(avg, 1), 'c2'], ['Sự thật', fmt(tru, 1), 'c3'], ['Có kỳ nào trước đó khác 0 rõ?', flag ? 'có' : 'không']]}
      goals={[['Chính sách vô dụng (hai mức tác dụng bằng 0) mà trung bình sau vẫn trên 2', eff === 0 && grow === 0 && avg > 2], ['Kết quả lệch hơn 1 so với sự thật mà không kỳ nào trước đó báo động', !flag && Math.abs(avg - tru) > 1], ['Tác dụng lớn dần, và ước lượng đúng (lệch dưới 0,3)', grow > 0 && Math.abs(avg - tru) < 0.3]]} />
  );
}

export function StaggerLab() {
  const [first, setF] = useState(2), [grow, setG] = useState(1), [nv, setN] = useState<'yes' | 'no'>('no'), s = useMemo(() => M.stagger(first, grow, nv === 'yes'), [first, grow, nv]), tone = ['c2', 'c1', 'mute'] as const, name = ['đổi luật sớm (kỳ 2)', 'đổi luật muộn (kỳ 5)', 'không bao giờ đổi'];
  return (
    <Lab title="Đổi luật không cùng lúc" hint="Mọi con số ở đây không có nhiễu, và luật luôn có ích. Hồi quy quen dùng (biến giả nhóm, biến giả kỳ, biến có luật) sẽ nói gì?"
      plot={<Frame title="Kết quả của các nhóm bang qua sáu kỳ" x={[0.7, 8.4]} y={[0, 36]} sx={1} sy={6} dx={0} dy={0} xLabel="Kỳ" yLabel="Kết quả">{(q) => <>
        {q.vline(1.5, 'c2', undefined, { dash: true })}{q.vline(4.5, 'c1', undefined, { dash: true })}
        {s.Y.map((y, g) => <g key={g}>{q.line(y.map((v, t) => [t + 1, v]), tone[g])}{y.map((v, t) => q.dot(`${g}${t}`, t + 1, v, tone[g], 5))}</g>)}{s.Y.map((y, g) => <g key={`l${g}`}>{q.text(6.15, y[5] - 0.3, name[g], true)}</g>)}</>}</Frame>}
      controls={<><Slider label="Tác dụng ở kỳ đầu có luật" value={first} set={setF} min={0} max={4} /><Slider label="Lớn thêm mỗi kỳ sau đó" value={grow} set={setG} min={0} max={3} step={0.5} /><Choice label="Nhóm không bao giờ đổi luật" options={[['no', 'Không có nhóm trắng'], ['yes', 'Có nhóm chưa từng đổi']]} value={nv} set={setN} /></>}
      stats={[['Hồi quy quen dùng báo', fmt(Math.abs(s.twfe) < 1e-9 ? 0 : s.twfe, 2), 'c2'], ['Tác dụng thật, trung bình', fmt(s.truth, 2), 'c3'], ['Sai', sg(s.twfe - s.truth, 2), 'bad']]}
      goals={[['Luật có ích ở mọi kỳ mà hồi quy báo số âm', first > 0 && s.twfe < -0.01], ['Tìm điều kiện để hồi quy báo đúng', first > 0 && Math.abs(s.twfe - s.truth) < 0.01], ['Có nhóm chưa từng đổi luật mà hồi quy vẫn báo chưa tới nửa sự thật', nv === 'yes' && s.twfe < 0.5 * s.truth]]} />
  );
}
