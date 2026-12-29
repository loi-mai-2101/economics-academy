// Đồ thị dài hạn: sản xuất, Solow, ý tưởng, tiêu dùng, hưu trí, đầu tư (chương 1–7).
import { useState } from 'react';
import * as M from './model';
import { Area, Choice, Curve, Dot, Lab, Plot, Slider, VLine, fmt } from '../../labs/kit';
import { Plane, Time } from './plane';

export const pct = (v: number, d = 1) => `${fmt(v, d)}%`;
/** Nối các điểm từng năm thành đường. */
export const series = (a: number[]) => (t: number) => { const i = Math.min(a.length - 2, Math.max(0, Math.floor(t))), z = t - i; return a[i] + (a[i + 1] - a[i]) * z; };

export function CobbLab() {
  const [k, setK] = useState(8), [a, setA] = useState(0.33);
  const y = M.cd(k, a), w = M.wage(k, a), r = M.mpk(k, a);
  return (
    <Lab title="Một đường thẳng chia đôi chiếc bánh" hint="Đường tiếp xúc tại số máy hiện có. Nó cắt trục đứng đúng ở tiền lương; phần còn lại thuộc về chủ máy."
      plot={<Plot title="Hàm sản xuất và cách chia" xMax={20} yMax={6} xLabel="Vốn mỗi người (k)" yLabel="Sản lượng mỗi người (y)" probe={(x) => [['vốn', fmt(x)], ['làm ra', fmt(M.cd(x, a), 2)], ['một máy nữa thêm', fmt(M.mpk(Math.max(x, 0.05), a), 2)]]}>
        <Area tone="c1" label="Lương" pts={[[0, 0], [k, 0], [k, w], [0, w]]} /><Area tone="c3" label={y - w > 1 ? 'Chủ máy' : ''} pts={[[0, w], [k, w], [k, y], [0, y]]} />
        <Curve fn={(x) => w + r * x} tone="c4" dash label="Tiếp tuyến" dy={-8} /><Curve fn={(x) => M.cd(x, a)} tone="c1" label="Sản lượng" dy={6} />
        <Dot x={k} y={y} label={`y = ${fmt(y, 2)}`} />
      </Plot>}
      controls={<><Slider label="Vốn mỗi người (k)" value={k} set={setK} min={1} max={18} /><Slider label="Số mũ của vốn (α)" value={a} set={setA} min={0.2} max={0.6} step={0.01} /></>}
      stats={[['Lương mỗi người', fmt(w, 2), 'c1'], ['Phần của chủ máy', fmt(y - w, 2), 'c3'], ['Mỗi máy nhận', fmt(r, 3)], ['Phần của lao động', pct((w / y) * 100, 0)]]}
      goals={[['Tăng vốn từ 8 lên 16: lương tăng mà phần của lao động đứng yên', k >= 16 && a === 0.33], ['Làm chủ máy nhận đúng một nửa chiếc bánh', Math.abs(a - 0.5) < 0.006], ['Giữ α = 0,33, làm mỗi máy nhận hơn 0,3', r > 0.3 && a === 0.33]]} />
  );
}

export function SolowLab() {
  const [k0, setK0] = useState(4), [s, setS] = useState(30), [t, setT] = useState(0);
  const path = M.solowPath(k0, s / 100, 60), ks = M.kStar(s / 100), k = path[t], f = (x: number) => (s / 100) * Math.sqrt(x);
  const walk = path.slice(0, t + 1), gap = 100 * (1 - (ks - k) / (ks - k0 || 1));
  return (
    <Lab title="Đi về trạng thái dừng" hint="Kéo năm để thấy vốn bước đi. Khoảng cách giữa hai đường là số máy tăng thêm trong năm đó."
      plot={<Plot title="Mô hình Solow có thời gian" xMax={20} yMax={2.4} xLabel="Vốn mỗi người (k)" yLabel="Mỗi người một năm" probe={(x) => [['vốn', fmt(x)], ['mua thêm', fmt(f(x), 2)], ['hao mòn', fmt(0.1 * x, 2)]]}>
        <Curve fn={f} tone="c3" label="Đầu tư s·y" dy={-6} /><Curve fn={(x) => 0.1 * x} tone="c2" label="Hao mòn δk" dy={-6} />
        {walk.slice(0, -1).map((x, i) => <Dot key={i} x={x} y={0} guide={false} tone="c3" />)}
        <Area tone={k < ks ? 'c3' : 'bad'} pts={[[k - 0.09, Math.min(f(k), 0.1 * k)], [k + 0.09, Math.min(f(k), 0.1 * k)], [k + 0.09, Math.max(f(k), 0.1 * k)], [k - 0.09, Math.max(f(k), 0.1 * k)]]} />
        <Dot x={ks} y={0.1 * ks} label={`k* = ${fmt(ks)}`} /><Dot x={k} y={f(k)} tone="c3" guide={false} />
      </Plot>}
      controls={<><Slider label="Năm" value={t} set={setT} min={0} max={60} /><Slider label="Vốn lúc đầu" value={k0} set={setK0} min={1} max={19} /><Slider label="Tỉ lệ tiết kiệm (s)" value={s} set={setS} min={10} max={44} unit="%" /></>}
      stats={[['Vốn lúc này', fmt(k, 2), 'c3'], ['Tăng thêm năm nay', fmt(f(k) - 0.1 * k, 2)], ['Đã đi được', k0 === ks ? 'đang đứng yên' : pct(gap, 0)]]}
      goals={[['Bắt đầu từ vốn 1, đi được ít nhất một nửa đường', k0 === 1 && gap >= 50], ['Cho nước có quá nhiều máy: vốn giảm dần về k*', k0 > ks && t >= 10], ['Chọn s để k* = 16', Math.abs(ks - 16) < 0.01]]} />
  );
}

export function GoldenLab() {
  const [s0, setS0] = useState(20), [s1, setS1] = useState(30);
  const o = M.savingShift(s0 / 100, s1 / 100), c = o.map((x) => x.c), hurt = c.slice(5).filter((v) => v < c[0] - 1e-9).length, final = (1 - s1 / 100) * Math.sqrt(M.kStar(s1 / 100));
  return (
    <Lab title="Bớt tiêu hôm nay để được gì?" hint="Nước đang đứng yên với tỉ lệ tiết kiệm cũ. Năm thứ 5, tỉ lệ đổi. Xem mỗi người tiêu dùng bao nhiêu từ đó về sau."
      plot={<Plot title="Tiêu dùng khi đổi tỉ lệ tiết kiệm" xMax={80} yMax={3} xLabel="Năm" yLabel="Tiêu dùng mỗi người" probe={(t) => [['năm', fmt(t, 0)], ['tiêu dùng', fmt(series(c)(t), 2)]]}>
        <Curve fn={() => 2.5} tone="c4" dash label="Mức vàng" dy={-4} /><Curve fn={() => c[0]} tone="mute" dash label="Như cũ" dy={6} /><Curve fn={series(c)} tone="c2" label="Tiêu dùng" />
      </Plot>}
      controls={<><Slider label="Tỉ lệ tiết kiệm cũ" value={s0} set={setS0} min={10} max={80} step={5} unit="%" /><Slider label="Tỉ lệ tiết kiệm mới, từ năm 5" value={s1} set={setS1} min={10} max={80} step={5} unit="%" /></>}
      stats={[['Tiêu dùng lúc đầu', fmt(c[0], 2)], ['Về lâu dài', fmt(final, 2), 'c2'], ['Số năm thấp hơn cũ', hurt >= 70 ? 'mãi mãi' : fmt(hurt, 0)]]}
      goals={[['Từ 20%, đổi sang mức cho tiêu dùng lâu dài cao nhất', s0 === 20 && s1 === 50], ['Tìm trường hợp không năm nào phải chịu thiệt mà về sau được nhiều hơn', hurt === 0 && final > c[0] + 0.05], ['Tiết kiệm thêm mà về lâu dài lại nghèo đi', s1 > s0 && final < c[0] - 0.05]]} />
  );
}

export function ConvergeLab() {
  const [a, setA] = useState(0.33), [need, setNeed] = useState(6), [from, setFrom] = useState(25);
  const v = M.speed(a, need / 100), half = Math.log(2) / v;
  return (
    <Lab title="Đuổi kịp mất bao lâu?" hint="100 là mức dừng của chính nước này. α càng lớn, máy thêm càng ít mất hiệu quả, nên đường về đích càng dài."
      plot={<Plot title="Thu nhập so với mức dừng" xMax={100} yMax={110} xLabel="Năm" yLabel="Thu nhập (mức dừng = 100)" probe={(t) => [['năm', fmt(t, 0)], ['% mức dừng', fmt(M.catching(from, v, t), 0)]]}>
        <Curve fn={() => 100} tone="mute" dash label="Mức dừng" dy={-4} />{(a !== 0.33 || need !== 6) && <Curve fn={(t) => M.catching(from, M.speed(0.33, 0.06), t)} tone="c1" dash />}
        <Curve fn={(t) => M.catching(from, v, t)} tone="c1" label="Nước này" dy={10} /><VLine x={Math.min(half, 100)} tone="c4" label="nửa đường" />
      </Plot>}
      controls={<><Slider label="Số mũ của vốn (α)" value={a} set={setA} min={0.25} max={0.75} step={0.01} /><Slider label="δ + n + g" value={need} set={setNeed} min={4} max={10} step={0.5} unit="%" /><Slider label="Bắt đầu ở" value={from} set={setFrom} min={10} max={90} step={5} unit="%" /></>}
      stats={[['Khoảng cách khép lại mỗi năm', pct(v * 100, 1), 'c1'], ['Đi nửa đường mất', `${fmt(half, 0)} năm`, 'c4']]}
      goals={[['Giữ δ + n + g = 6%, chọn α để tốc độ đúng bằng 2% như số liệu', need === 6 && Math.abs(v - 0.02) < 0.0004], ['Làm nước này đi nửa đường trong chưa tới 12 năm', half < 12], ['Đổi điểm bắt đầu: số năm đi nửa đường có đổi không?', from !== 25]]} />
  );
}

export function IdeasLab() {
  const [mode, setMode] = useState<'same' | 'hard'>('same'), [l, setL] = useState(5);
  const hard = mode === 'hard', o = M.ideas(l / 100, hard), base = M.ideas(0.05, hard), lg = (x: { y: number }[]) => x.map((v) => Math.log2(v.y)), a = lg(o), b = lg(base);
  const cross = o.findIndex((x, i) => i > 0 && x.y > base[i].y), g = o[120].g * 100;
  return (
    <Lab title="Thêm người đi tìm ý tưởng" hint="Mỗi vạch trên trục đứng là thu nhập gấp đôi. Từ năm 0, tỉ lệ người làm nghiên cứu đổi từ 5% sang mức bạn chọn."
      plot={<Time title="Thu nhập khi đổi số người nghiên cứu" to={120} sx={20} sy={1} y={[-1, 8]} xLabel="Năm" yLabel="Thu nhập đã gấp đôi mấy lần" lines={[{ data: b, tone: 'mute', dash: true, label: 'Nếu giữ 5%' }, { data: a, tone: 'c1', label: 'Thu nhập' }]} />}
      controls={<><Choice label="Ý tưởng mới" value={mode} set={setMode} options={[['same', 'Dễ như cũ'], ['hard', 'Khó dần']]} /><Slider label="Tỉ lệ người làm nghiên cứu" value={l} set={setL} min={1} max={15} unit="%" /></>}
      stats={[['Tăng trưởng năm 1', pct(o[1].g * 100)], ['Tăng trưởng năm 120', pct(g), 'c1'], ['Vượt đường cũ từ', l === 5 ? 'như nhau' : cross < 0 ? 'không bao giờ' : `năm ${cross}`]]}
      goals={[['Ý tưởng dễ như cũ: đưa tăng trưởng lên 4% mãi mãi', !hard && l === 10], ['Ý tưởng khó dần: cũng tỉ lệ đó, xem tăng trưởng tụt về đâu', hard && l === 10], ['Bớt người nghiên cứu: lúc đầu giàu hơn, sau thua', l < 5]]} />
  );
}

export function EulerLab() {
  const [y1, setY1] = useState(60), [r, setR] = useState(5), [lim, setLim] = useState<'free' | 'stuck'>('free');
  const y2 = 126, R = 1 + r / 100, b = 1 / 1.05, o = M.twoPeriod(y1, y2, r / 100, b, 1, lim === 'stuck'), U = Math.log(o.c1) + b * Math.log(o.c2);
  return (
    <Lab title="Chia tiền giữa hôm nay và ngày mai" hint="Đường thẳng là mọi cách chia bạn trả nổi. Điểm E là thu nhập của bạn. Đường cong nối những cách chia vui ngang nhau."
      plot={<Plot title="Ngân sách hai kỳ" xMax={220} yMax={240} xLabel="Tiêu hôm nay (nghìn $)" yLabel="Tiêu ngày mai (nghìn $)" probe={(x) => [['hôm nay', fmt(x, 0)], ['ngày mai còn', fmt(Math.max(0, (y1 - x) * R + y2), 0)]]}>
        <Curve fn={(x) => (y1 - x) * R + y2} to={y1} tone="c1" label={lim === 'stuck' ? undefined : ''} /><Curve fn={(x) => (y1 - x) * R + y2} from={y1} to={lim === 'stuck' ? y1 : y1 + y2 / R} tone="c1" label={lim === 'stuck' ? '' : 'Ngân sách'} dy={-14} />
        {lim === 'stuck' && <VLineTo x={y1} y={y2} />}
        <Curve fn={(x) => Math.exp((U - Math.log(x)) / b)} from={20} tone="c2" label="Cùng độ vui" dy={-4} />
        <Dot x={y1} y={y2} tone="c1" guide={false} label={Math.abs(o.c1 - y1) > 9 ? 'E' : ''} /><Dot x={o.c1} y={o.c2} label={`${fmt(o.c1, 0)} · ${fmt(o.c2, 0)}`} />
      </Plot>}
      controls={<><Choice label="Vay" value={lim} set={setLim} options={[['free', 'Vay được'], ['stuck', 'Không ai cho vay']]} /><Slider label="Thu nhập hôm nay" value={y1} set={setY1} min={20} max={200} step={5} unit="nghìn $" /><Slider label="Lãi suất thực (r)" value={r} set={setR} min={-4} max={30} unit="%" /></>}
      stats={[['Tiêu hôm nay', fmt(o.c1, 1), 'c2'], [o.s >= 0 ? 'Để dành' : 'Vay', fmt(Math.abs(o.s), 1)], ['Tiêu ngày mai ÷ hôm nay', fmt(o.c2 / o.c1, 2)]]}
      goals={[['Đang vay được: tìm thu nhập hôm nay để không vay cũng không để dành', lim === 'free' && Math.abs(o.s) < 1.5], ['Kẹt không vay được, tiêu hôm nay đúng bằng thu nhập', o.stuck], ['Người để dành: tăng lãi suất mà hôm nay lại tiêu gần như cũ', lim === 'free' && y1 >= 180 && r >= 15]]} />
  );
}
const VLineTo = ({ x, y }: { x: number; y: number }) => <Curve fn={(v) => (v <= x ? y : 0)} from={x - 0.001} to={x + 0.4} tone="c1" />;

export function WindfallLab() {
  const [d, setD] = useState(10), [st, setSt] = useState(0);
  const inc = (t: number) => (t < d ? 20 : 0), c = (t: number) => M.windfall(d, st / 100, t), mpc = (M.windfall(d, st / 100, 0) / 20) * 100;
  return (
    <Lab title="Thêm $20 nghìn: tiêu luôn hay rải ra?" hint="Mọi người còn sống 40 năm, không lãi suất. Tiền thêm kéo dài bao nhiêu năm, và bao nhiêu người đang kẹt tiền?"
      plot={<Plot title="Thu nhập thêm và tiêu dùng thêm" xMax={40} yMax={25} xLabel="Năm" yLabel="Thêm so với trước (nghìn $)" probe={(t) => [['năm', fmt(t, 0)], ['thu nhập thêm', fmt(inc(t), 1)], ['tiêu thêm', fmt(c(t), 2)]]}>
        <Area tone="c1" pts={[[0, 0], [d, 0], [d, 20], [0, 20]]} label={d > 7 ? 'Thu nhập thêm' : ''} /><Curve fn={(t) => inc(t)} tone="c1" dash label={d < 40 ? 'Thu nhập' : ''} dy={-3} /><Curve fn={c} tone="c2" label="Tiêu dùng" dy={-22} />
      </Plot>}
      controls={<><Slider label="Tiền thêm kéo dài" value={d} set={setD} min={1} max={40} unit="năm" /><Slider label="Phần dân kẹt tiền" value={st} set={setSt} min={0} max={100} step={5} unit="%" /></>}
      stats={[['Năm đầu tiêu thêm', `${fmt(c(0), 1)} nghìn $`, 'c2'], ['Tức là tiêu', `${pct(mpc, mpc < 10 ? 1 : 0)} số tiền thêm`]]}
      goals={[['Không ai kẹt tiền: tiền thêm một năm thì tiêu ngay bao nhiêu phần trăm?', st === 0 && d === 1], ['Vẫn không ai kẹt: làm người ta tiêu hết ngay số tiền thêm', st === 0 && d === 40], ['Tiền chỉ thêm một năm mà năm đầu tiêu khoảng 30%', d === 1 && mpc > 27 && mpc < 33]]} />
  );
}

export function RamseyLab() {
  const [c0, setC] = useState(0.8), [k0, setK] = useState(4);
  const o = M.ramseyPath(k0, c0, 60), best = M.saddle(k0), near = Math.min(...o.out.map(([k, c]) => Math.max(Math.abs(k - 16) / 16, Math.abs(c - 2.4) / 2.4)));
  return (
    <Lab title="Chọn bữa ăn đầu tiên" hint="Bạn chỉ chọn tiêu dùng năm đầu. Từ đó quy tắc chia đều cho mọi năm tự dẫn đường. Mỗi chấm là một năm. Kéo cho gần đúng rồi bấm hai nút để chỉnh từng chút."
      plot={<Plane title="Đường đi của vốn và tiêu dùng" x={[0, 45]} y={[0, 4]} sx={5} sy={1} xLabel="Vốn mỗi người (k)" yLabel="Tiêu dùng mỗi người (c)" right={20}>{(p) => <>
        {p.curve((k) => Math.sqrt(k) - 0.1 * k, 'c3', 0, 45)}{p.line([[16, 0], [16, 4]], 'c4', true)}
        {p.dot(16, 2.4, 'mute', 'Đích')}{p.text(38.5, 2.62, 'vốn đứng yên', false, 'middle')}{p.text(16.6, 0.22, 'tiêu dùng đứng yên')}
        {p.line(o.out, 'c2')}{o.out.map(([k, c], i) => <circle key={i} className="dot c2" cx={p.X(k)} cy={p.Y(Math.min(4, c))} r={i ? 3 : 6} />)}
      </>}</Plane>}
      controls={<><Slider label="Tiêu dùng năm đầu" value={c0} set={setC} min={0.3} max={3.6} step={0.002} /><button className="btn" onClick={() => setC(Math.max(0.3, Math.round((c0 - 0.002) * 1000) / 1000))}>Bớt một chút</button><button className="btn" onClick={() => setC(Math.min(3.6, Math.round((c0 + 0.002) * 1000) / 1000))}>Thêm một chút</button><Slider label="Vốn lúc đầu" value={k0} set={setK} min={4} max={25} step={1} /></>}
      stats={[['Kết cục', o.end === 'broke' ? `ăn hết vốn, năm ${o.year}` : near < 0.1 ? 'tới đích' : 'nhịn mãi, thừa máy', o.end === 'broke' ? 'bad' : 'c2'], ['Mức ăn đúng nằm', c0 < best - 0.004 ? 'cao hơn' : c0 > best + 0.004 ? 'thấp hơn' : 'ngay đây']]}
      goals={[['Vốn 4: tìm mức tiêu dùng năm đầu đi tới sát đích', k0 === 4 && near < 0.1], ['Ăn quá tay: hết vốn trước năm 15', o.end === 'broke' && o.year < 15], ['Bắt đầu với 25 máy, vẫn tới đích', k0 === 25 && near < 0.1]]} />
  );
}

export function PensionLab() {
  const [R, setR] = useState(65), [D, setD] = useState(85), [n, setN] = useState(1);
  const tax = (ret: number, d = D, g = n) => 40 / M.support(ret, d, g / 100), now = tax(R), sup = M.support(R, D, n / 100);
  return (
    <Lab title="Ai nuôi người già?" hint="Người nghỉ hưu nhận 40% mức lương, do người đang làm đóng ngay năm đó. Ai cũng đi làm từ tuổi 20."
      plot={<Plane title="Tỉ lệ đóng góp theo tuổi nghỉ hưu" x={[58, 74]} y={[0, 50]} sx={2} sy={10} xLabel="Tuổi nghỉ hưu" yLabel="Phần lương người trẻ phải đóng (%)" right={24}>{(p) => <>
        {(D !== 85 || n !== 1) && p.curve((x) => tax(x, 85, 1), 'mute', 58, 74, true)}{p.curve((x) => tax(x), 'c4', 58, 74)}{p.line([[58, 15], [74, 15]], 'mute', true)}{p.text(73.8, 16.5, 'ngưỡng 15%', false, 'end')}
        {p.dot(R, now, 'mute', pct(now, 0))}
      </>}</Plane>}
      controls={<><Slider label="Tuổi nghỉ hưu" value={R} set={setR} min={58} max={74} unit="tuổi" /><Slider label="Sống tới" value={D} set={setD} min={75} max={92} unit="tuổi" /><Slider label="Dân số tăng mỗi năm" value={n} set={setN} min={-1} max={2} step={0.5} unit="%" /></>}
      stats={[['Người trẻ đóng', pct(now), 'c4'], ['Số người làm nuôi một người nghỉ', fmt(sup, 1)]]}
      goals={[['Sống tới 85, dân số đứng yên: chọn tuổi hưu để chỉ đóng 15% trở xuống', D === 85 && n === 0 && now <= 15], ['Nghỉ ở 65, sống tới 85: chỉ dân số đổi mà mức đóng vượt 20%', R === 65 && D === 85 && now > 20], ['Sống thêm 5 năm: nâng tuổi hưu để mức đóng về như cũ (khoảng 13%)', D === 90 && n === 1 && Math.abs(now - tax(65, 85, 1)) < 0.6]]} />
  );
}

export function UserCostLab() {
  const [r, setR] = useState(5), [cr, setCr] = useState(0), [gain, setGain] = useState(0);
  const uc = M.usercost(r / 100, 0.1, cr / 100, gain / 100), K = M.firmK(uc);
  return (
    <Lab title="Hãng muốn bao nhiêu máy?" hint="Mua thêm máy cho tới khi đồng vốn cuối cùng làm ra vừa đủ tiền nuôi nó: lãi vay cộng hao mòn, trừ phần nhà nước hoàn."
      plot={<Plot title="Chi phí dùng vốn và lượng vốn" xMax={900} yMax={40} xLabel="Vốn của hãng (triệu $)" yLabel="Mỗi $100 vốn, một năm ($)" probe={(x) => [['triệu $ vốn', fmt(x, 0)], ['đồng cuối làm ra', fmt(300 / Math.sqrt(Math.max(x, 1)), 1)]]}>
        <Curve fn={(x) => 300 / Math.sqrt(x)} from={40} tone="c1" label="Máy làm ra" dy={-2} />{Math.abs(uc - 0.15) > 0.001 && <Curve fn={() => 15} tone="c2" dash />}<Curve fn={() => uc * 100} tone="c2" label="Phải chi" dy={uc > 0.1 && uc < 0.13 ? 14 : 0} />
        <Dot x={K} y={uc * 100} label={`${fmt(K, 0)}`} />
      </Plot>}
      controls={<><Slider label="Lãi suất thực (r)" value={r} set={setR} min={0} max={12} step={0.5} unit="%" /><Slider label="Nhà nước hoàn lại tiền mua máy" value={cr} set={setCr} min={0} max={30} step={5} unit="%" /><Slider label="Giá máy dự kiến đổi mỗi năm" value={gain} set={setGain} min={-6} max={3} unit="%" /></>}
      stats={[['Nuôi $100 vốn tốn', `$${fmt(uc * 100, 1)}`, 'c2'], ['Vốn muốn có', `${fmt(K, 0)} triệu`, 'c1'], ['So với 400 triệu', Math.abs(K - 400) < 1 ? 'bằng nhau' : `${K >= 400 ? '+' : '−'}${fmt(Math.abs(K / 4 - 100), 0)}%`]]}
      goals={[['Lãi suất lên 10%: hãng bỏ bao nhiêu phần vốn?', r === 10 && cr === 0 && gain === 0], ['Lãi suất vẫn 10%: dùng khoản hoàn tiền để đưa vốn về ít nhất 400', r === 10 && gain === 0 && K >= 399.9], ['Lãi suất 5%, giá máy rẻ dần (như máy tính): vốn muốn có xuống dưới 300', r === 5 && cr === 0 && gain < 0 && K < 300]]} />
  );
}

