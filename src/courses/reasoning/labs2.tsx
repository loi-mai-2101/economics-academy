// Đồ thị kéo thử, chương 7–12.
import { useState } from 'react';
import { Area, Choice, Curve, Dot, Lab, Plot, Slider, fmt } from '../../labs/kit';
import { Frame, niceTicks } from './frame';
import * as M from './model';

type Measure = 'nominal' | 'real' | 'head';
type Axis = 'zero' | 'cut' | 'log';
const SERIES: Record<Measure, number[]> = { nominal: M.NOMINAL.map((v) => v / 1000), real: M.REAL.map((v) => v / 1000), head: M.REAL.map((v, i) => v / M.POP[i]) };
export function ChartLab() {
  const [kind, setK] = useState<Measure>('nominal'), [axis, setA] = useState<Axis>('zero'), [from, setF] = useState(1960);
  const all = SERIES[kind], pts = all.map((v, i) => [M.US0 + i, v] as const).filter(([y]) => y >= from), vs = pts.map((q) => q[1]), lo = Math.min(...vs), hi = Math.max(...vs);
  const y0 = axis === 'zero' ? 0 : axis === 'cut' ? lo - (hi - lo) * 0.05 : lo * 0.9, y1 = axis === 'log' ? hi * 1.1 : hi * 1.02, times = vs[vs.length - 1] / vs[0];
  const yT = axis === 'log' ? [0.5, 1, 2, 5, 10, 20, 50, 100].filter((v) => v >= y0 && v <= y1) : niceTicks(y0, y1);
  const span = 2024 - from, step = [1, 2, 5, 10, 20].find((s) => span / s <= 6)!, xT = Array.from({ length: 70 }, (_, i) => 1960 + i).filter((y) => y >= from && y <= 2024 && (2020 - y) % step === 0);
  return (
    <Lab title="Một nền kinh tế, nhiều bức hình" hint="GDP của Mỹ, số thật. Đổi thước đo, đổi trục, đổi năm bắt đầu rồi xem ấn tượng thay đổi thế nào."
      plot={<Frame title="GDP của Mỹ" x={[from, 2024]} y={[y0, y1]} log={axis === 'log'} xTicks={xT} yTicks={yT} tick={(v) => fmt(v, 2)} xLabel="Năm" yLabel={kind === 'head' ? 'Nghìn $ mỗi người, giá 2015' : kind === 'real' ? 'Nghìn tỉ $, giá 2015' : 'Nghìn tỉ $, giá của từng năm'}
        probe={(x) => { const y = Math.round(x), v = all[y - M.US0]; return v === undefined ? null : [['năm', String(y)], [kind === 'head' ? 'nghìn $/người' : 'nghìn tỉ $', fmt(v, 1)]]; }}>
        {(s) => <><polyline clipPath={s.clip} className="curve c1" points={pts.map(([x, v]) => `${s.x(x)},${s.y(v)}`).join(' ')} /><text className="lbl strong" x={s.x(2024) + 6} y={s.y(hi) + 14}>gấp {fmt(times, times < 2 ? 2 : 1)}</text></>}
      </Frame>}
      controls={<><Choice label="Thước đo" value={kind} set={setK} options={[['nominal', 'Danh nghĩa'], ['real', 'Thực'], ['head', 'Thực, mỗi người']]} /><Choice label="Trục đứng" value={axis} set={setA} options={[['zero', 'Từ 0'], ['cut', 'Cắt gốc'], ['log', 'Thang log']]} /><Slider label={`Bắt đầu từ năm ${from}`} value={from - 1960} set={(v) => setF(1960 + v)} min={0} max={59} unit="năm sau 1960" /></>}
      stats={[[`Từ ${from} tới 2024`, `gấp ${fmt(times, 2)} lần`, 'c1']]}
      goals={[['Tìm thước đo trả lời: một người Mỹ trung bình có gấp mấy lần năm 1960?', kind === 'head' && from === 1960], ['Bức hình mà dốc như nhau nghĩa là tốc độ tăng như nhau', axis === 'log'], ['Làm cú sụt năm 2020 trông như thảm hoạ dù chỉ giảm khoảng 2%', axis === 'cut' && kind !== 'nominal' && from >= 2015]]}>
      <p className="lab-note">Nguồn: World Bank, 1960–2024. Trên thang log, mỗi lần gấp đôi cao bằng nhau.</p>
    </Lab>
  );
}

export function BaseLab() {
  const [base, setB] = useState(2), [hit, setH] = useState(90), [alarm, setA] = useState(5);
  const r = M.screen(1000, base / 100, hit / 100, alarm / 100), nb = Math.round(r.bad), nc = Math.round(r.caught), nw = Math.round(r.wrong);
  const tone = (i: number) => (i < nc ? 'c3' : i < nb ? 'bad' : i < nb + nw ? 'c2' : '');
  return (
    <Lab title="Máy bắt gian lận bắt nhầm ai?" hint="Mỗi ô là một hồ sơ xin trợ cấp, có 1.000 hồ sơ. Máy bắt giỏi, nhưng kẻ gian rất hiếm. Trong số bị gắn cờ, mấy phần là gian thật?"
      controls={<><Slider label="Tỉ lệ gian lận thật" value={base} set={setB} min={1} max={40} unit="%" /><Slider label="Kẻ gian bị gắn cờ" value={hit} set={setH} min={50} max={100} step={5} unit="%" /><Slider label="Người ngay bị gắn cờ nhầm" value={alarm} set={setA} min={1} max={20} unit="%" /></>}
      stats={[['Gian, bị bắt', String(nc), 'c3'], ['Ngay, bị oan', String(nw), 'c2'], ['Gian, lọt lưới', String(nb - nc), 'bad'], ['Trong số bị gắn cờ, gian thật', `${fmt(r.share * 100, 0)}%`]]}
      goals={[['Người ngay bị oan nhiều gấp 5 lần kẻ gian bị bắt', r.wrong >= 5 * r.caught - 1e-9], ['Giữ tỉ lệ gian 2%, làm trên nửa số bị gắn cờ là gian thật', base === 2 && r.share > 0.5], ['Đặt máy ở mức 90% và 10%, chỉ đổi tỉ lệ gian để trên 80% là gian thật', hit === 90 && alarm === 10 && r.share > 0.8]]}>
      <div className="plot"><svg viewBox="0 0 560 330" role="img" aria-label={`Trong 1.000 hồ sơ: ${nc} gian bị bắt, ${nw} ngay bị oan, ${nb - nc} gian lọt lưới`}>
        {Array.from({ length: 1000 }, (_, i) => { const c = Math.floor(i / 20), q = i % 20, t = tone(i); return <rect key={i} x={4 + c * 11} y={4 + q * 16} width={9} height={14} rx={2} style={{ fill: t ? `var(--${t})` : 'var(--line-strong)', opacity: t ? 1 : 0.55 }} />; })}
      </svg></div>
      <p className="lab-note">Lục: gian, bị bắt. Cam: ngay, bị oan. Đỏ: gian, lọt lưới. Xám: ngay, không sao.</p>
    </Lab>
  );
}

export function NpvLab() {
  const [r, setR] = useState(7), [b, setB] = useState(8), [s, setS] = useState(0), x = M.project(100, b, r / 100, s);
  const f = (t: number) => (t > s ? M.pv(b, r / 100, t) : 0);
  return (
    <Lab title="Đê biển: có nên xây không?" hint="Tốn $100 triệu hôm nay, giảm thiệt hại lũ mỗi năm tới năm thứ 60. Đổi lãi suất chiết khấu, tức mức giảm giá trị của tiền ở tương lai."
      plot={<Plot title="Lợi ích từng năm quy về hôm nay" xMax={60} yMax={12} xLabel="Năm thứ" yLabel="Triệu $ mỗi năm" probe={(t) => [['năm thứ', fmt(t, 0)], ['tiền thật', fmt(t > s ? b : 0)], ['quy về hôm nay', fmt(f(t), 2)]]}>
        <Area tone="c3" pts={[[s, 0], ...Array.from({ length: 61 }, (_, i) => s + (i / 60) * (60 - s)).map((t) => [t, M.pv(b, r / 100, t)] as [number, number]), [60, 0]]} />
        <Curve fn={() => b} from={s} tone="c1" dash label="Tiền thật" /><Curve fn={(t) => M.pv(b, r / 100, t)} from={s} tone="c3" label="Quy về nay" dy={r < 1 ? 16 : 0} />
      </Plot>}
      controls={<><Slider label="Lãi suất chiết khấu" value={r} set={setR} min={0} max={10} step={0.5} unit="%" /><Slider label="Lợi ích mỗi năm" value={b} set={setB} min={2} max={11} step={0.5} unit="triệu $" /><Slider label="Bao nhiêu năm nữa mới có lợi" value={s} set={setS} min={0} max={40} step={5} unit="năm" /></>}
      stats={[['Tổng lợi quy về hôm nay', `$${fmt(x.benefit, 0)} triệu`, 'c3'], ['Lời lỗ so với $100 triệu', `${x.net > 0 ? '+' : ''}${fmt(x.net, 0)} triệu`], ['Nên xây?', x.net > 0 ? 'Có' : 'Không']]}
      goals={[['Lợi 6 triệu mỗi năm từ năm đầu: tìm lãi suất cao nhất mà dự án vẫn có lời', b === 6 && s === 0 && r === 5.5], ['Lãi suất 3%, chờ 20 năm mới có lợi: cần lợi mỗi năm bao nhiêu để có lời?', r === 3 && s === 20 && x.net > 0], ['Cộng tiền thật thì lời, quy về hôm nay thì lỗ', x.raw > 0 && x.net < 0]]} />
  );
}

export function WeightsLab() {
  const [eta, setE] = useState(0), [c, setC] = useState(0), w = M.poorWeight(3, eta), win = 12 - c, lose = c - 8, net = win + w * lose;
  const sg = (v: number) => `${v > 0 ? '+' : ''}${fmt(v, 1)}`;
  const rows: [string, number, 'c1' | 'c2'][] = [['Nhóm khá giả', win, 'c1'], ['Nhóm thu nhập thấp', lose, 'c2'], ['Thu nhập thấp, đã nhân trọng số', w * lose, 'c2']], X = (v: number) => 330 + (Math.max(-26, Math.min(26, v)) / 26) * 180;
  return (
    <Lab title="Cộng tiền của người giàu với người nghèo" hint="Dự án sân bay: nhóm khá giả lợi $12 triệu, nhóm thu nhập thấp thiệt $8 triệu. Nhóm thứ hai thu nhập bằng một phần ba nhóm đầu."
      controls={<><Slider label="Mức coi trọng công bằng" value={eta} set={setE} min={0} max={1} step={0.1} /><Slider label="Bên lợi đền cho bên thiệt" value={c} set={setC} min={0} max={14} unit="triệu $" /></>}
      stats={[['Một đồng của người nghèo nặng gấp', `${fmt(w, 2)} lần`], ['Tổng đã nhân trọng số', `${sg(net)} triệu`], ['Tính theo cách này', net > 0.005 ? 'Nên làm' : 'Không nên']]}
      goals={[['Không đền bù: tìm mức coi trọng công bằng nhỏ nhất khiến dự án bị loại', c === 0 && eta === 0.4], ['Đền bù để cả hai nhóm cùng có lợi', win > 0 && lose > 0], ['Cho thấy đền quá tay cũng làm một bên thiệt', win < 0]]}>
      <div className="plot"><svg viewBox="0 0 560 210" role="img" aria-label="Lợi và thiệt của hai nhóm">
        <line className="axis" x1={330} x2={330} y1={10} y2={200} />
        {rows.map(([n, v, t], i) => <g key={n}><text className="lbl" x={4} y={26 + i * 66}>{n}</text><rect className={`area ${t}`} style={{ fillOpacity: i === 2 ? 0.75 : 0.4 }} x={Math.min(330, X(v))} width={Math.max(1.5, Math.abs(X(v) - 330))} y={34 + i * 66} height={24} rx={3} /><text className="lbl strong" x={v >= 0 ? X(v) + 8 : X(v) - 8} textAnchor={v >= 0 ? 'start' : 'end'} y={51 + i * 66}>{sg(v)}</text></g>)}
      </svg></div>
      <p className="lab-note">Đơn vị: triệu đô. Mức 0: đồng nào cũng như đồng nào. Mức 1: người có thu nhập bằng một phần ba thì mỗi đồng nặng gấp ba.</p>
    </Lab>
  );
}

export function SchoolsLab() {
  const [s, setS] = useState(2), [a, setA] = useState(10), r = M.stimulus(a, s), share = 1 / (1 + s);
  return (
    <Lab title="Hai trường phái, một con số khác nhau" hint="Nhà nước chi thêm. Cung thoải: giá và lương chậm đổi. Cung dốc: giá đổi nhanh. Xem cú đẩy biến thành hàng hay thành giá."
      plot={<Plot title="Tổng cầu và tổng cung" xMax={80} yMax={80} xLabel="Sản lượng cả nước" yLabel="Mức giá chung">
        <Curve fn={(y) => 80 - y} tone="c1" dash /><Curve fn={(y) => 80 + a - y} from={Math.max(0, a)} tone="c1" label="Tổng cầu" dy={-4} />
        <Curve fn={(y) => 40 + s * (y - 40)} from={s > 1 ? 40 - 40 / s : 0} tone="c2" label="Tổng cung" />
        <Dot x={40} y={40} guide={false} /><Dot x={40 + r.dy} y={40 + r.dp} label="Sau khi chi" tone="c4" />
      </Plot>}
      controls={<><Slider label="Giá thay đổi nhanh tới đâu (độ dốc của cung)" value={s} set={setS} min={0} max={9} step={0.5} /><Slider label="Cú đẩy của tổng cầu" value={a} set={setA} min={5} max={25} /></>}
      stats={[['Sản lượng tăng', fmt(r.dy, 1), 'c4'], ['Giá tăng', fmt(r.dp, 1)], ['Phần thành hàng hoá thật', `${fmt(share * 100, 0)}%`]]}
      goals={[['Nghĩ như Keynes giữa suy thoái: toàn bộ cú đẩy thành sản lượng', s === 0], ['Nghĩ như người tin giá điều chỉnh nhanh: trên 85% thành giá', share < 0.15], ['Tìm độ dốc để cú đẩy chia đôi', s === 1 && a > 0]]} />
  );
}

export function CiLab() {
  const [truth, setT] = useState(2), [n, setN] = useState(100), [seed, setS] = useState(2);
  const all = M.studies(seed, truth, n), sig = all.filter((x) => x.sig).length, X = (v: number) => 24 + ((Math.max(-22, Math.min(26, v)) + 22) / 48) * 512;
  return (
    <Lab title="20 nhóm cùng đo một thứ" hint="Mỗi vạch ngang là một nghiên cứu: chấm là ước lượng, vạch là khoảng tin cậy 95%. Vạch tránh được số 0 thì nhóm đó tuyên bố “có tác động”."
      controls={<><Slider label="Tác động thật" value={truth} set={setT} min={0} max={10} unit="điểm" /><Slider label="Số người mỗi nhóm so sánh" value={n} set={setN} min={50} max={2000} step={50} /><button type="button" className="btn" onClick={() => setS(seed + 1)}>Cho 20 nhóm khác làm lại</button></>}
      stats={[['Tuyên bố “có tác động”', `${sig} trên 20`, 'c2'], ['Khoảng tin cậy rộng', `± ${fmt(1.96 * M.seOf(n), 1)} điểm`]]}
      goals={[['Tác động có thật (từ 3 điểm trở lên) mà quá nửa số nhóm không thấy', truth >= 3 && sig < 10], ['Giữ tác động thật là 4, tăng cỡ mẫu tới khi ít nhất 19 nhóm thấy', truth === 4 && sig >= 19], ['Tác động thật bằng 0 mà vẫn có nhóm tuyên bố là có', truth === 0 && sig >= 1]]}>
      <div className="plot"><svg viewBox="0 0 560 340" role="img" aria-label={`${sig} trên 20 nghiên cứu có khoảng tin cậy không chứa số 0`}>
        <line className="axis" x1={X(0)} x2={X(0)} y1={22} y2={316} /><text className="lbl" x={X(0)} y={14} textAnchor="middle">0</text>
        {truth > 0 && <line className="curve c3" x1={X(truth)} x2={X(truth)} y1={22} y2={316} />}
        {all.map((s, i) => <g key={i}><line className={`curve ${s.sig ? 'c2' : 'mute'}`} x1={X(s.lo)} x2={X(s.hi)} y1={30 + i * 15} y2={30 + i * 15} style={s.sig ? undefined : { opacity: 0.55 }} /><circle className={`dot ${s.sig ? 'c2' : 'mute'}`} cx={X(s.e)} cy={30 + i * 15} r={4.5} /></g>)}
        {truth > 0 && <text className="lbl strong" x={X(truth) + 6} y={334}>Tác động thật: {truth}</text>}
      </svg></div>
    </Lab>
  );
}

export function SodaLab() {
  const [t, setT] = useState(0.5), [leak, setL] = useState(0), r = M.soda(t, leak / 100), pct = (v: number) => (v / M.Q0) * 100;
  return (
    <Lab title="Thuế nước ngọt và ranh giới thành phố" hint="Đường cong khớp với một điểm có thật: thuế 1,5 xu mỗi ounce, lượng bán trong thành phố giảm 51%. Phần còn lại là giả định. Vùng đỏ là phần người ta sang vùng bên mua."
      plot={<Plot title="Lượng nước ngọt theo mức thuế" xMax={4} yMax={110} xLabel="Thuế (xu mỗi ounce)" yLabel="Lượng mua, trước thuế = 100" probe={(x) => { const q = M.soda(x, leak / 100); return [['xu thuế', fmt(x, 2)], ['bán trong thành phố', fmt(pct(q.city), 0)], ['thật mua', fmt(100 - q.netShare * 100, 0)]]; }}>
        <Area tone="bad" pts={[...Array.from({ length: 41 }, (_, i) => [i / 10, pct(M.soda(i / 10, 0).city)] as [number, number]), ...Array.from({ length: 41 }, (_, i) => [4 - i / 10, 100 - M.soda(4 - i / 10, leak / 100).netShare * 100] as [number, number])]} />
        <Curve fn={(x) => pct(M.soda(x, 0).city)} tone="c1" label="Bán ở đây" dy={8} />{leak > 0 && <Curve fn={(x) => 100 - M.soda(x, leak / 100).netShare * 100} tone="c2" label="Thật mua" dy={-6} />}
        <Dot x={t} y={pct(r.city)} tone="c1" /><Dot x={t} y={100 - r.netShare * 100} tone="c2" guide={false} />
      </Plot>}
      controls={<><Slider label="Thuế" value={t} set={setT} min={0} max={4} step={0.1} unit="xu" /><Slider label="Phần giảm bị bù bởi mua ở vùng bên" value={leak} set={setL} min={0} max={80} unit="%" /></>}
      stats={[['Bán trong thành phố giảm', `${fmt((r.lost / M.Q0) * 100, 0)}%`, 'c1'], ['Thật sự giảm', `${fmt(r.netShare * 100, 0)}%`, 'c2'], ['Tiền thuế ở các cửa hàng được khảo sát', `$${fmt(r.revenue, 1)} triệu/năm`]]}
      goals={[['Đặt gần đúng số thật: thuế 1,5 xu, bù khoảng 24%', t === 1.5 && Math.abs(leak - 24) <= 2], ['Tìm mức thuế thu được nhiều tiền nhất', t === 2.1], ['Thuế 1,5 xu mà lượng thật sự giảm chưa tới 20%', t === 1.5 && r.netShare < 0.2]]} />
  );
}
