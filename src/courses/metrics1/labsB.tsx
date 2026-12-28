// Đồ thị kéo thử chương 8–13. Màu theo vai trò như labsA.
import { useMemo, useState } from 'react';
import { Choice, Lab, Slider, fmt } from '../../labs/kit';
import { Frame } from './frame';
import * as M from './model';

const sg = (v: number, d = 1) => `${v > 0 ? '+' : ''}${fmt(v, d)}`;

export function InteractLab() {
  const [b1, setA] = useState(4), [b3, setC] = useState(0.2), lo = (x: number) => 16 + 0.4 * x, hi = (x: number) => lo(x) + b1 + b3 * x, g0 = b1, g30 = b1 + 30 * b3;
  return (
    <Lab title="Một nhóm cao hơn, hay dốc hơn?" hint="Lương theo kinh nghiệm của người có bằng (cam) và không bằng (xanh). Biến giả nâng cả đường, tương tác xoay đường."
      plot={<Frame title="Hai đường lương theo kinh nghiệm" x={[0, 30]} y={[0, 60]} sx={5} sy={10} dx={0} dy={0} xLabel="Số năm kinh nghiệm" yLabel="Lương giờ ($)">{(q) => <>
        {q.line([[0, lo(0)], [0, hi(0)]], 'bad')}{q.line([[30, lo(30)], [30, hi(30)]], 'bad')}{q.curve(lo, 'c1')}{q.curve(hi, 'c2')}
        {q.text(29, hi(29) + (g30 >= 0 ? 2.5 : -5), 'có bằng', true, 'end')}{q.text(29, lo(29) + (g30 >= 0 ? -5 : 2.5), 'không bằng', true, 'end')}</>}</Frame>}
      controls={<><Slider label="Hệ số biến giả “có bằng”" value={b1} set={setA} min={-6} max={10} unit="$" /><Slider label="Hệ số tương tác bằng × kinh nghiệm" value={b3} set={setC} min={-0.4} max={0.8} step={0.1} unit="$" /></>}
      stats={[['Mỗi năm, không bằng', '+0,4 $', 'c1'], ['Mỗi năm, có bằng', `${sg(0.4 + b3)} $`, 'c2'], ['Khoảng cách lúc mới vào', `${sg(g0)} $`, 'bad'], ['Khoảng cách sau 30 năm', `${sg(g30)} $`, 'bad']]}
      goals={[['Hai nhóm bắt đầu bằng nhau nhưng sau 30 năm cách nhau 15 $', g0 === 0 && Math.abs(g30 - 15) < 0.01], ['Người có bằng bắt đầu thấp hơn 6 $ và đuổi kịp đúng năm thứ 15', b1 === -6 && Math.abs(b1 + 15 * b3) < 0.01], ['Khoảng cách như nhau ở mọi mức kinh nghiệm và khác 0', b1 !== 0 && Math.abs(b3) < 1e-9]]} />
  );
}

export function QuadLab() {
  const [b1, setB] = useState(1), [b2, setC] = useState(-0.02), [x, setX] = useState(10), f = (v: number) => 14 + b1 * v + b2 * v * v, slope = b1 + 2 * b2 * x, peak = b2 < -1e-9 ? -b1 / (2 * b2) : NaN;
  return (
    <Lab title="Năm kinh nghiệm thứ mấy cũng đáng giá như nhau?" hint="Đường cong là lương. Đoạn cam là độ dốc ngay tại chỗ bạn đứng: một năm nữa thêm được bao nhiêu."
      plot={<Frame title="Lương theo kinh nghiệm, dạng bậc hai" x={[0, 40]} y={[0, 50]} sx={10} sy={10} dx={0} dy={0} xLabel="Số năm kinh nghiệm" yLabel="Lương giờ ($)">{(q) => <>
        {q.curve(f, 'c1')}{peak <= 40 && q.vline(peak, 'c4', `đỉnh: năm ${fmt(peak, 1)}`, { dash: true, left: peak > 26 })}{q.line([[Math.max(0, x - 6), f(x) - slope * Math.min(6, x)], [Math.min(40, x + 6), f(x) + slope * Math.min(6, 40 - x)]], 'c2')}{q.dot('x', x, f(x), 'c2', 7)}</>}</Frame>}
      controls={<><Slider label="Hệ số của X" value={b1} set={setB} min={0} max={2} step={0.1} /><Slider label="Hệ số của X²" value={b2} set={setC} min={-0.05} max={0.01} step={0.005} /><Slider label="Bạn đang ở năm" value={x} set={setX} min={0} max={40} /></>}
      stats={[['Một năm nữa thêm khoảng', `${sg(slope, 2)} $`, 'c2'], ['Lương tại đây', `${fmt(f(x), 1)} $`]]}
      goals={[['Làm lương lên tới đỉnh đúng ở năm 20', Math.abs(peak - 20) < 0.01], ['Tìm chỗ một năm nữa làm lương giảm', slope < -0.05], ['Làm cho năm nào cũng đáng giá như nhau và lớn hơn 0', Math.abs(b2) < 1e-9 && b1 > 0]]} />
  );
}

const LOGPTS = (() => { const r = M.rng(13); return M.times(90, () => ({ x: 8 + Math.floor(r() * 13), e: 0.13 * M.randn(r) })); })();
export function LogLab() {
  const [kind, setK] = useState<'usd' | 'log'>('usd'), [pc, setP] = useState(8), k = pc / 100, f = (x: number) => 10 * Math.exp(k * (x - 8)), add = (x: number) => f(x + 1) - f(x), top = kind === 'usd' ? 70 : 4.6;
  return (
    <Lab title="Cùng số phần trăm, khác số đô" hint="Lương tăng một tỉ lệ cố định với mỗi năm học. Đổi thước đo từ đô sang log để thấy đường cong thẳng ra."
      plot={<Frame title="Lương theo số năm học" x={[7.5, 20.5]} y={kind === 'usd' ? [0, top] : [1.8, top]} sx={2} sy={kind === 'usd' ? 10 : 0.4} dx={0} xLabel="Số năm học" yLabel={kind === 'usd' ? 'Lương giờ ($)' : 'log của lương giờ'}>{(q) => <>
        {LOGPTS.map((p, i) => { const y = f(p.x) * Math.exp(p.e); return q.dot(i, p.x, kind === 'usd' ? y : Math.log(y), 'c1', 4, undefined, { faint: true }); })}{q.curve((x) => (kind === 'usd' ? f(x) : Math.log(f(x))), 'c2', { from: 8, to: 20 })}</>}</Frame>}
      controls={<><Choice label="Thước đo" options={[['usd', 'Lương bằng $'], ['log', 'log(lương)']]} value={kind} set={setK} /><Slider label="Mỗi năm học thêm đi cùng" value={pc} set={setP} min={2} max={15} unit="%" /></>}
      stats={[['Năm học thứ 11 thêm', `${fmt(add(10), 2)} $`], ['Năm học thứ 19 thêm', `${fmt(add(18), 2)} $`], ['Trên thước log, năm nào cũng thêm', fmt(k, 2), 'c2']]}
      goals={[['Đổi sang thước mà quan hệ là đường thẳng', kind === 'log'], ['Làm năm thứ 19 đáng giá (bằng đô) ít nhất gấp đôi năm thứ 11', add(18) >= 2 * add(10)]]} />
  );
}

export function FanLab() {
  const [pc, setP] = useState(50), fan = pc / 100, d = useMemo(() => M.fanData(fan, M.rng(3)), [fan]), l = useMemo(() => M.line(d.x, d.y), [d]), s = useMemo(() => M.fanSim(fan), [fan]);
  return (
    <Lab title="Đám mây hình quạt" hint="Người giàu tiêu mỗi người một kiểu, nên điểm toả rộng dần. Máy lặp lại nghiên cứu 400 lần để biết độ dốc thật sự dao động bao nhiêu."
      plot={<Frame title="Thu nhập và chi tiêu ăn uống" x={[0, 7]} y={[0, 12]} sx={1} sy={2} dx={0} dy={0} xLabel="Thu nhập (nghìn $/tuần)" yLabel="Chi ăn uống (trăm $/tuần)">{(q) => <>
        {d.x.map((v, i) => q.dot(i, v, d.y[i], 'c1', 4, undefined, { faint: true }))}{q.curve((v) => l.a + l.b * v, 'c2')}</>}</Frame>}
      controls={<Slider label="Mức loe" value={pc} set={setP} min={0} max={100} step={10} unit="%" />}
      stats={[['Độ dốc dao động thật', fmt(s.truth, 3), 'c3'], ['SE kiểu cũ báo', fmt(s.usual, 3), 'bad'], ['SE vững báo', fmt(s.robust, 3), 'c1']]}
      goals={[['Tìm mức loe mà SE kiểu cũ chỉ còn chưa tới 60% dao động thật', s.usual < 0.6 * s.truth], ['Tìm mức mà hai loại SE gần như bằng nhau (lệch dưới 3%)', Math.abs(s.usual / s.robust - 1) < 0.03]]} />
  );
}

const PUPILS = (() => { const r = M.rng(19); return M.times(20, () => ({ c: M.randn(r), e: M.times(40, () => ({ v: M.randn(r), j: r() })) })); })();
export function ClusterLab() {
  const [m, setM] = useState(20), [r100, setR] = useState(10), rho = r100 / 100, k = M.moulton(m, rho), N = 20 * m;
  return (
    <Lab title="600 học sinh hay 20 lớp?" hint="20 lớp, mỗi cột là một lớp. Cả lớp cùng được học kiểu mới (cam) hoặc kiểu cũ (xanh). Kéo để bạn cùng lớp giống nhau hơn."
      plot={<Frame title="Điểm của học sinh trong 20 lớp" x={[0, 21]} y={[-3.5, 3.5]} sx={5} sy={1} dx={0} dy={0} xLabel="Lớp" yLabel="Điểm (số độ lệch chuẩn)">{(q) => <>
        {PUPILS.map((g, i) => g.e.slice(0, m).map((e, j) => q.dot(`${i}-${j}`, i + 0.75 + 0.5 * e.j, Math.sqrt(rho) * g.c + Math.sqrt(1 - rho) * e.v, i % 2 ? 'c2' : 'c1', 2.8, undefined, { faint: true })))}</>}</Frame>}
      controls={<><Slider label="Bạn cùng lớp giống nhau (tương quan)" value={r100} set={setR} min={0} max={90} step={5} unit="%" /><Slider label="Số học sinh mỗi lớp" value={m} set={setM} min={5} max={40} step={5} /></>}
      stats={[['Số học sinh', fmt(N, 0)], ['Đáng giá bằng số người độc lập', fmt(N / (k * k), 0), 'c3'], ['SE phải nhân lên', `${fmt(k, 2)} lần`, 'bad']]}
      goals={[['Có 600 học sinh trở lên mà chỉ đáng giá dưới 50 người', N >= 600 && N / (k * k) < 50], ['Làm cho gom theo lớp không gây hại gì', Math.abs(k - 1) < 1e-9], ['Với tương quan 20%, tìm cỡ lớp mà SE phải nhân ít nhất 2,5 lần', r100 === 20 && k >= 2.5]]} />
  );
}

export function CollinLab() {
  const [r100, setR] = useState(0), f = useMemo(() => M.collin(r100 / 100), [r100]), t = [f.b[1] / f.se[1], f.b[2] / f.se[2]];
  const rows: [string, number, number, 'c1' | 'c2' | 'c3'][] = [['Hệ số X₁', f.b[1], f.se[1], 'c1'], ['Hệ số X₂', f.b[2], f.se[2], 'c2'], ['Tổng hai hệ số', f.sumB, f.sumSe, 'c3']];
  return (
    <Lab title="Hai biến gần như là một" hint="Mẫu 100 người. Tăng tương quan giữa X₁ và X₂, xem khoảng tin cậy 95% của từng hệ số và của tổng hai hệ số."
      plot={<Frame title="Khoảng tin cậy của hai hệ số và tổng của chúng" x={[-1.5, 2.5]} y={[0, 4]} sx={0.5} noY h={270} xLabel="Hệ số và khoảng 95%">{(q) => <>
        {q.vline(0, 'c4')}{rows.map(([name, b, se, tone], i) => <g key={name}><line className={`curve ${tone}`} x1={q.X(Math.max(-1.5, b - 1.96 * se))} x2={q.X(Math.min(2.5, b + 1.96 * se))} y1={q.Y(3.1 - i * 1.15)} y2={q.Y(3.1 - i * 1.15)} style={{ strokeWidth: 5 }} />{q.dot(name, b, 3.1 - i * 1.15, tone, 7)}<text className="lbl strong" x={q.X(-1.48)} y={q.Y(3.1 - i * 1.15) - 12}>{name}</text></g>)}</>}</Frame>}
      controls={<Slider label="Tương quan giữa X₁ và X₂" value={r100} set={setR} min={0} max={98} step={2} unit="%" />}
      stats={[['t của X₁ và X₂', `${fmt(t[0], 1)} và ${fmt(t[1], 1)}`], ['F: cả hai cùng bằng 0?', fmt(f.F, 1)], ['Ngưỡng 5%', 't: 1,98 · F: 3,09']]}
      goals={[['Làm cả hai t đều dưới 1,98 trong khi F vẫn vượt xa 3,09', Math.abs(t[0]) < 1.98 && Math.abs(t[1]) < 1.98 && f.F > 3.09], ['Tìm chỗ khoảng của X₁ rộng gấp ba lúc tương quan bằng 0', f.se[1] >= 3 * 0.1548]]} />
  );
}

export function AttenLab() {
  const [nz, setN] = useState(0), d = useMemo(() => M.noisy(nz), [nz]);
  return (
    <Lab title="Đo X càng ẩu, quan hệ càng nhạt" hint="Độ dốc thật là 2. X vốn trải với độ lệch chuẩn 2. Thêm sai số khi ghi X và xem đám mây bị kéo giãn ngang."
      plot={<Frame title="Dữ liệu khi X bị đo sai" x={[-2, 22]} y={[8, 40]} sx={4} sy={8} dx={0} dy={0} xLabel="X như được ghi lại" yLabel="Y">{(q) => <>
        {d.x.map((v, i) => q.dot(i, v, d.y[i], 'c1', 4, undefined, { faint: true }))}{q.curve((v) => 4 + 2 * v, 'c3', { dash: true })}{q.curve((v) => d.a + d.b * v, 'c2')}{q.text(-1.6, 37.5, 'Lục, nét đứt: quan hệ thật')}{q.text(-1.6, 35, `Cam: ước lượng, dốc ${fmt(d.b, 2)}`, true)}</>}</Frame>}
      controls={<Slider label="Sai số khi đo X (độ lệch chuẩn)" value={nz} set={setN} min={0} max={4} step={0.25} />}
      stats={[['Độ dốc ước lượng', fmt(d.b, 2), 'c2'], ['Phần độ dốc còn giữ được', `${fmt(50 * d.b, 0)}%`, 'bad']]}
      goals={[['Tìm mức sai số làm độ dốc chỉ còn khoảng một nửa', Math.abs(d.b - 1) < 0.1], ['Làm quan hệ nhạt đi còn chưa tới một phần ba', d.b < 2 / 3]]} />
  );
}

export function DidLab() {
  const [eff, setE] = useState(2), [tr, setT] = useState(1), [ex, setX] = useState(0), c = [23, 23 + tr], t = [20, 20 + tr + ex + eff], did = t[1] - t[0] - (c[1] - c[0]), ba = t[1] - t[0];
  return (
    <Lab title="So thay đổi với thay đổi" hint="Bang cam tăng lương tối thiểu giữa hai lần đo, bang xanh thì không. Nét đứt là đường bang cam lẽ ra đi nếu nó thay đổi giống bang xanh."
      plot={<Frame title="Việc làm trước và sau ở hai bang" x={[1.85, 3.5]} y={[0, 40]} sx={5} sy={5} dy={0} xLabel="" yLabel="Việc làm mỗi quán">{(q) => <>
        {q.line([[2, t[0]], [3, t[0] + tr]], 'c2', true)}{q.line([[2, c[0]], [3, c[1]]], 'c1')}{q.line([[2, t[0]], [3, t[1]]], 'c2')}{q.line([[3, t[0] + tr], [3, t[1]]], 'bad')}
        {q.dot('a', 2, t[0], 'c2', 6)}{q.dot('b', 3, t[1], 'c2', 6)}{q.dot('c', 2, c[0], 'c1', 6)}{q.dot('d', 3, c[1], 'c1', 6)}{q.text(3.03, t[1] - 0.4, `có luật: ${fmt(t[1], 0)}`, true)}{q.text(3.03, c[1] - 0.4, `không luật: ${fmt(c[1], 0)}`, true)}{q.text(3.03, t[0] + tr - 0.4, 'lẽ ra')}
        {q.text(2, 1.2, 'Trước', true, 'middle')}{q.text(3, 1.2, 'Sau', true, 'middle')}</>}</Frame>}
      controls={<><Slider label="Tác dụng thật của luật" value={eff} set={setE} min={-6} max={6} /><Slider label="Xu hướng chung của cả hai bang" value={tr} set={setT} min={-8} max={6} /><Slider label="Chuyện riêng của bang có luật (không do luật)" value={ex} set={setX} min={-4} max={4} /></>}
      stats={[['Bang có luật: sau trừ trước', sg(ba, 0)], ['Khác biệt kép', sg(did, 0), 'c2'], ['Tác dụng thật', sg(eff, 0), 'c3']]}
      goals={[['Luật có lợi (từ +2) mà “sau trừ trước” ra số âm, còn khác biệt kép vẫn đúng', eff >= 2 && ba < 0 && did === eff], ['Làm chính khác biệt kép cũng sai', did !== eff]]} />
  );
}
