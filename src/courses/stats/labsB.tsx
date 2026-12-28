// Đồ thị kéo thử chương 9–14. Màu theo vai trò như labsA.
import { useMemo, useState } from 'react';
import { useKept } from '../../engine/resume';
import { Choice, Lab, Slider, fmt } from '../../labs/kit';
import { Frame } from './frame';
import * as M from './model';

const pct = (v: number, d = 1) => `${fmt(100 * v, d)}%`;
const Again = ({ label, go }: { label: string; go: () => void }) => <button type="button" className="btn" onClick={go}>{label}</button>;

export function LlnLab() {
  const [e, setE] = useState(20), [seed, setSeed] = useState(1), n = e;
  const heads = useMemo(() => { const r = M.rng(seed * 31); let h = 0; return M.times(2000, () => (h += +(r() < 0.5))); }, [seed]);
  const h = heads[n - 1], share = (100 * h) / n, extra = h - n / 2, span = Math.max(20, n);
  return (
    <Lab title="Tung đồng xu tới 2.000 lần" hint="Đường xanh là tỉ lệ ngửa tính tới lúc đó. Kéo số lần tung, rồi thử một chuỗi khác."
      plot={<Frame title="Tỉ lệ ngửa theo số lần tung" x={[0, span]} y={[0, 100]} sx={span <= 50 ? 10 : span <= 200 ? 50 : span <= 1000 ? 200 : 500} sy={25} xLabel="Số lần tung" yLabel="Tỉ lệ ngửa (%)">{(q) => <>
        {q.line([[0, 50], [span, 50]], 'c4', true)}{q.line(M.times(Math.min(n, 400), (i) => { const k = Math.max(1, Math.round(((i + 1) * n) / Math.min(n, 400))); return [k, (100 * heads[k - 1]) / k]; }), 'c1')}
        {q.dot('n', n, share, 'c2', 6.5, `${fmt(share, 1)}%`, { left: true })}</>}</Frame>}
      controls={<><Slider label="Số lần tung" value={e} set={setE} min={10} max={2000} step={10} /><Again label="Chuỗi tung khác" go={() => setSeed(seed + 1)} /></>}
      stats={[['Tỉ lệ ngửa', `${fmt(share, 1)}%`, 'c1'], ['Số ngửa dư ra so với một nửa', fmt(extra, 0)]]}
      goals={[['Tung từ 1.000 lần: tỉ lệ cách 50% không tới 3 điểm', n >= 1000 && Math.abs(share - 50) < 3], ['Tìm chỗ số ngửa lệch khỏi một nửa hơn 10 lần, mà tỉ lệ vẫn cách 50% dưới 3 điểm', Math.abs(extra) > 10 && Math.abs(share - 50) < 3]]} />
  );
}

type Shape = 'flat' | 'skew' | 'two';
const SHAPES: Record<Shape, { draw: (r: M.Rng) => number; pdf: (x: number) => number; mu: number; s: number }> = {
  flat: { draw: (r) => 10 * r(), pdf: (x) => (x >= 0 && x <= 10 ? 0.1 : 0), mu: 5, s: 10 / Math.sqrt(12) },
  skew: { draw: (r) => -2.5 * Math.log(1 - r()), pdf: (x) => (x < 0 ? 0 : 0.4 * Math.exp(-0.4 * x)), mu: 2.5, s: 2.5 },
  two: { draw: (r) => (r() < 0.5 ? 1 : 7) + 2 * r(), pdf: (x) => ((x >= 1 && x <= 3) || (x >= 7 && x <= 9) ? 0.25 : 0), mu: 5, s: Math.sqrt(9 + 4 / 12) },
};
export function CltLab() {
  const [shape, setShape] = useState<Shape>('skew'), [n, setN] = useState(1), S = SHAPES[shape], se = S.s / Math.sqrt(n), W = 0.25;
  const { bins, tail } = useMemo(() => { const r = M.rng(n * 7 + shape.length), a = M.times(2000, () => M.mean(M.times(n, () => S.draw(r)))); return { bins: M.histogram(a, 0, 10, W).map((b) => ({ x: b.x, d: b.n / 2000 / W })), tail: a.filter((v) => Math.abs(v - S.mu) <= 1.96 * se).length / 2000 }; }, [n, shape, S, se]);
  const top = Math.max(...bins.map((b) => b.d), M.normPdf(0, 0, se)) * 1.1;
  return (
    <Lab title="Nhà máy sản xuất đường chuông" hint="Cột là 2.000 trung bình, mỗi trung bình lấy từ n quan sát. Bắt đầu từ n = 1, tức là chính tổng thể."
      plot={<Frame title="Phân phối của trung bình mẫu" noY x={[0, 10]} y={[0, top]} sx={2} xLabel={n === 1 ? 'Giá trị của một quan sát' : `Trung bình của ${n} quan sát`}>{(q) => <>
        {bins.map((b) => q.bar(b.x, b.x, W, b.d, 'c1'))}{q.curve((x) => M.normPdf(x, S.mu, se), 'c3')}{q.vline(S.mu, 'c4', `μ = ${fmt(S.mu, 1)}`, { dash: true })}</>}</Frame>}
      controls={<><Choice label="Hình của tổng thể" options={[['skew', 'Méo phải'], ['flat', 'Phẳng'], ['two', 'Hai cụm']]} value={shape} set={setShape} /><Slider label="Số quan sát n trong mỗi mẫu" value={n} set={setN} min={1} max={60} /></>}
      stats={[['Sai số chuẩn σ/√n', fmt(se, 2)], ['Nằm trong μ ± 1,96 SE', pct(tail, 1), 'c1']]}
      goals={[['Hai cụm tách rời: tăng n tới khi cột khớp với đường chuông lục', shape === 'two' && n >= 10], ['Tổng thể méo phải: làm sai số chuẩn còn 0,5', shape === 'skew' && Math.abs(se - 0.5) < 0.005]]} />
  );
}

export function LikeLab() {
  const [p100, setP] = useState(30), [size, setS] = useState<'10' | '100'>('10'), n = +size, k = 0.7 * n, p = p100 / 100;
  const rel = (x: number) => (x <= 0 || x >= 1 ? 0 : 100 * Math.exp(k * Math.log(x / 0.7) + (n - k) * Math.log((1 - x) / 0.3))), v = rel(p);
  return (
    <Lab title="Giá trị p nào hợp với dữ liệu nhất?" hint="70% số khách thích món mới. Kéo p và xem dữ liệu này dễ xảy ra tới đâu, so với lúc dễ nhất."
      plot={<Frame title="Hàm hợp lý của p" x={[0, 100]} y={[0, 110]} sx={20} sy={25} xLabel="Tỉ lệ thích thật p (%)" yLabel="Độ hợp lý (đỉnh = 100)">{(q) => <>
        {q.under((x) => rel(x / 100), 0, 100, 'c1')}{q.curve((x) => rel(x / 100), 'c1')}{q.vline(p100, 'c2', undefined, { dash: true })}{q.dot('p', p100, v, 'c2', 7, fmt(v, v < 1 ? 2 : 0), { left: p100 > 60 })}</>}</Frame>}
      controls={<><Slider label="Thử p =" value={p100} set={setP} min={5} max={95} unit="%" /><Choice label="Cỡ mẫu" options={[['10', '7 trên 10 khách'], ['100', '70 trên 100 khách']]} value={size} set={setS} /></>}
      stats={[['Độ hợp lý so với đỉnh', `${fmt(v, v < 1 ? 2 : 0)}%`, 'c1']]}
      goals={[['Tìm p làm dữ liệu dễ xảy ra nhất', p100 === 70], ['Hỏi 100 khách: cho thấy p = 50% gần như bị loại', n === 100 && p100 === 50]]} />
  );
}

const CIS = 50, MU = 50, SG = 10;
export function CiLab() {
  const [n, setN] = useState(10), [lv, setLv] = useState<'80' | '95' | '99'>('95'), [seed, setSeed] = useState(3);
  const t = useMemo(() => M.tInv(0.5 + +lv / 200, n - 1), [lv, n]);
  const all = useMemo(() => { const r = M.rng(seed * 13 + n); return M.times(CIS, () => { const a = M.times(n, () => MU + SG * M.randn(r)); return { m: M.mean(a), se: M.sd(a) / Math.sqrt(n) }; }); }, [seed, n]);
  const miss = all.filter((c) => Math.abs(c.m - MU) > t * c.se).length, wide = 2 * t * M.mean(all.map((c) => c.se));
  return (
    <Lab title="50 nhà nghiên cứu, 50 khoảng" hint="Mỗi vạch ngang là khoảng tin cậy từ một mẫu riêng. Vạch đỏ là khoảng trượt mất sự thật."
      plot={<Frame title="50 khoảng tin cậy" noY h={400} x={[25, 75]} y={[-1, 53]} sx={10} xLabel="Trung bình (sự thật μ = 50)">{(q) => <>
        {q.vline(MU, 'c4', 'μ = 50')}
        {all.map((c, i) => { const bad = Math.abs(c.m - MU) > t * c.se; return <g key={i}>{q.line([[c.m - t * c.se, i], [c.m + t * c.se, i]], bad ? 'bad' : 'c3')}{q.dot('m', c.m, i, bad ? 'bad' : 'c3', 2.6)}</g>; })}</>}</Frame>}
      controls={<><Slider label="Số người mỗi mẫu n" value={n} set={setN} min={5} max={100} step={5} /><Choice label="Mức tin cậy" options={[['80', '80%'], ['95', '95%'], ['99', '99%']]} value={lv} set={setLv} /><Again label="Rút 50 mẫu khác" go={() => setSeed(seed + 1)} /></>}
      stats={[['Số khoảng trượt', `${miss}/50`, 'bad'], ['Trung bình sẽ trượt', `${fmt(50 * (1 - +lv / 100), 1)}/50`], ['Bề rộng trung bình', fmt(wide, 1), 'c3']]}
      goals={[['Giữ 95% mà làm khoảng hẹp dưới 6', lv === '95' && wide < 6], ['Làm khoảng hẹp đi bằng cách khác, và trả giá: ít nhất 7 khoảng trượt', lv === '80' && miss >= 7]]} />
  );
}

export function PvalLab() {
  const [size, setS] = useState<'20' | '100'>('100'), n = +size, [k100, setK] = useKept<number>('stats.pval/k100', 60), k = Math.round((k100 * n) / 100), P = M.coinP(n, k), d = Math.abs(k - n / 2), ks = M.times(n + 1, (i) => i);
  const x: [number, number] = n === 100 ? [28, 73] : [-0.5, 21.5];
  return (
    <Lab title="Đồng xu này có gian không?" hint="Cột là thế giới của một đồng xu cân. Phần đỏ là những kết quả lạ bằng hoặc lạ hơn kết quả của bạn."
      plot={<Frame title="Số lần ngửa nếu đồng xu cân" x={x} y={[0, n === 100 ? 9 : 20]} sx={n === 100 ? 10 : 5} sy={n === 100 ? 3 : 5} xLabel={`Số lần ngửa trong ${n} lần tung`} yLabel="Xác suất nếu xu cân (%)">{(q) => <>
        {ks.map((i) => q.bar(i, i - 0.5, 1, 100 * M.binomPmf(n, 0.5, i), Math.abs(i - n / 2) >= d - 1e-9 ? 'bad' : 'c1'))}{q.vline(k, 'c2', `Bạn thấy ${k}`, { dash: true, left: k > n / 2 + n * 0.1 })}</>}</Frame>}
      controls={<><Choice label="Số lần tung" options={[['20', 'Tung 20 lần'], ['100', 'Tung 100 lần']]} value={size} set={setS} /><label className="slider"><span>Số lần ngửa bạn thấy<b>{k} ({k100}%)</b></span><input type="range" min={30} max={70} step={n === 20 ? 5 : 1} value={k100} onChange={(e) => setK(Number(e.target.value))} /></label></>}
      stats={[['P-value (hai phía)', pct(P, 1), 'bad'], ['So với mức 5%', P < 0.05 ? 'Bác bỏ "xu cân"' : 'Chưa bác bỏ được']]}
      goals={[['Tung 100 lần: tìm số ngửa nhỏ nhất, trên 50, làm P-value dưới 5%', n === 100 && k === 61], ['Vẫn 65% ngửa, nhưng chỉ tung 20 lần. Còn bác bỏ được không?', n === 20 && k === 13]]} />
  );
}

export function PowerLab() {
  const [n, setN] = useState(16), [d, setD] = useState(5), [al, setA] = useState<'1' | '5' | '10'>('5'), r = M.power(n, d, 20, +al / 100);
  const f0 = (x: number) => M.normPdf(x, 0, r.se), f1 = (x: number) => M.normPdf(x, d, r.se), top = M.normPdf(0, 0, r.se), lo = Math.min(-12, 0), hi = 20;
  return (
    <Lab title="Có thật mà có thấy không?" hint="Chuông xanh: thực đơn mới vô dụng. Chuông cam: nó giúp thật. Bên phải ngưỡng thì ta kết luận là có tác dụng."
      plot={<Frame title="Hai thế giới và ngưỡng bác bỏ" noY x={[lo, hi]} y={[0, top * 1.35]} sx={4} xLabel="Mức tiêu thêm trung bình trong mẫu ($)">{(q) => <>
        {q.under(f1, r.cut, hi, 'c2')}{q.under(f0, r.cut, hi, 'bad')}{q.curve(f0, 'c1')}{q.curve(f1, 'c2')}{q.vline(r.cut, 'mute', 'Ngưỡng', { dash: true })}
        {d > 0 && q.text(-r.se * 0.9, top * 0.8, 'Vô dụng', false, 'end')}{d > 0 && q.text(d + r.se * 0.9, top * 0.8, 'Có tác dụng')}</>}</Frame>}
      controls={<><Slider label="Số khách n" value={n} set={setN} min={4} max={200} step={4} /><Slider label="Tác dụng thật ($ mỗi khách)" value={d} set={setD} min={1} max={10} /><Choice label="Mức ý nghĩa α" options={[['1', 'α = 1%'], ['5', 'α = 5%'], ['10', 'α = 10%']]} value={al} set={setA} /></>}
      stats={[['Năng lực: phát hiện được', pct(r.power, 0), 'c2'], ['Bỏ sót (β)', pct(r.beta, 0)], ['Báo động giả (α)', `${al}%`, 'bad']]}
      goals={[['Tác dụng $5, α = 5%: tìm số khách nhỏ nhất để năng lực đạt 80%', d === 5 && al === '5' && n === 100], ['Giữ 100 khách và $5, siết α xuống 1%. Năng lực còn bao nhiêu?', d === 5 && n === 100 && al === '1']]} />
  );
}

export function ShuffleLab() {
  const [eff, setE] = useState(1), [seed, setSeed] = useState(2), N = 20;
  const { a, b, diffs } = useMemo(() => {
    const r = M.rng(seed * 17), base = M.times(2 * N, () => 40 + 8 * M.randn(r)), a = base.slice(0, N).map((v) => v + eff), b = base.slice(N), pool = [...a, ...b], q = M.rng(seed * 17 + 1);
    const diffs = M.times(2000, () => { const z = [...pool]; for (let i = 0; i < N; i++) { const j = i + Math.floor(q() * (2 * N - i)); [z[i], z[j]] = [z[j], z[i]]; } return M.mean(z.slice(0, N)) - M.mean(z.slice(N)); });
    return { a, b, diffs };
  }, [eff, seed]);
  const obs = M.mean(a) - M.mean(b), P = diffs.filter((v) => Math.abs(v) >= Math.abs(obs)).length / 2000, bins = M.histogram(diffs, -16, 16, 1), top = Math.max(...bins.map((x) => x.n / 20)) * 1.25;
  return (
    <Lab title="Xáo nhãn để đo may rủi" hint="Hai nhóm 20 khách. Máy trộn hết lại, phát nhãn ngẫu nhiên 2.000 lần và ghi chênh lệch mỗi lần. Chênh lệch bạn đo được có lạ không?"
      plot={<Frame title="Chênh lệch khi xáo nhãn 2.000 lần" x={[-16, 16]} y={[0, Math.max(20, top)]} sx={4} sy={5} xLabel="Chênh lệch trung bình hai nhóm ($)" yLabel="Số lần xáo (%)">{(q) => <>
        {bins.map((h) => q.bar(h.x, h.x, 1, h.n / 20, Math.abs(h.x + 0.5) >= Math.abs(obs) ? 'bad' : 'c1'))}{q.vline(obs, 'c2', `Đo được ${fmt(obs, 1)}`, { left: obs < 0 || obs > 9 })}</>}</Frame>}
      controls={<><Slider label="Tác dụng thật của cách mới ($)" value={eff} set={setE} min={0} max={10} /><Again label="Hai nhóm khách khác" go={() => setSeed(seed + 1)} /></>}
      stats={[['Nhóm mới', `$${fmt(M.mean(a), 1)}`], ['Nhóm cũ', `$${fmt(M.mean(b), 1)}`], ['Xáo nhãn mà lạ cỡ này', pct(P, 1), 'bad']]}
      goals={[['Tăng tác dụng thật tới khi xáo nhãn hiếm khi (dưới 5%) cho chênh lệch cỡ đó', P < 0.05 && eff > 0], ['Đặt tác dụng thật bằng 0. Chênh lệch đo được có bằng 0 không?', eff === 0]]} />
  );
}

export function HackLab() {
  const [k, setK] = useState(1), [fix, setF] = useState<'no' | 'yes'>('no'), [seed, setSeed] = useState(23), cut = fix === 'yes' ? 0.05 / k : 0.05;
  const ps = useMemo(() => { const r = M.rng(seed * 19 + 5); return M.times(100, () => r()); }, [seed]), hit = ps.slice(0, k).filter((p) => p < cut).length, any = 1 - (1 - cut) ** k;
  return (
    <Lab title="Thử 100 thứ đều vô dụng" hint="Mỗi ô là một thứ chẳng có tác dụng gì, số bên trong là P-value (%). Ô đỏ là báo động giả."
      plot={<div className="plot"><svg viewBox="0 0 560 330" role="img" aria-label={`${k} phép thử, ${hit} báo động giả`}>
        {M.times(100, (i) => { const x = 8 + (i % 10) * 54.6, y = 4 + Math.floor(i / 10) * 32.4, on = i < k, bad = on && ps[i] < cut; return <g key={i}><rect className={`area ${bad ? 'bad' : 'c1'}`} style={{ fillOpacity: bad ? 0.85 : on ? 0.22 : 0.05 }} x={x} y={y} width={50} height={28} rx={5} />{on && <text className="tick" style={bad ? { fill: 'var(--ink-strong)', fontWeight: 700 } : undefined} x={x + 25} y={y + 19} textAnchor="middle">{fmt(100 * ps[i], ps[i] < 0.1 ? 1 : 0)}</text>}</g>; })}
      </svg></div>}
      controls={<><Slider label="Số thứ đem thử" value={k} set={setK} min={1} max={100} /><Choice label="Hiệu chỉnh" options={[['no', 'Ngưỡng 5%'], ['yes', 'Bonferroni 5%/k']]} value={fix} set={setF} /><Again label="Thử lại từ đầu" go={() => setSeed(seed + 1)} /></>}
      stats={[['Báo động giả lần này', fmt(hit, 0), 'bad'], ['Khả năng có ít nhất một', pct(any, 1)], ['Ngưỡng đang dùng', `${fmt(100 * cut, 2)}%`]]}
      goals={[['Tìm số phép thử nhỏ nhất để khả năng có ít nhất một báo động giả vượt 50%', fix === 'no' && k === 14], ['Thử đủ 100 thứ mà vẫn giữ khả năng đó dưới 5%', fix === 'yes' && k === 100 && any < 0.05]]} />
  );
}

const PEOPLE = (() => { const r = M.rng(23), z = () => { const a = M.times(200, () => M.randn(r)), m = M.mean(a), s = M.sd(a); return a.map((v) => (v - m) / s); }; return { skill: z(), l1: z(), l2: z() }; })();
export function RegressLab() {
  const [w, setW] = useState(50), a = Math.sqrt(w / 100), b = Math.sqrt(1 - w / 100), s1 = PEOPLE.skill.map((k, i) => 60 + 10 * (a * k + b * PEOPLE.l1[i])), s2 = PEOPLE.skill.map((k, i) => 60 + 10 * (a * k + b * PEOPLE.l2[i]));
  const cut = [...s1].sort((x, y) => y - x)[19], top = s1.map((v, i) => (v >= cut ? i : -1)).filter((i) => i >= 0), m1 = M.mean(top.map((i) => s1[i])), m2 = M.mean(top.map((i) => s2[i]));
  return (
    <Lab title="Nhóm 10% giỏi nhất lần trước" hint="200 người thi hai lần, không ai học thêm gì. Chấm cam là 20 người đứng đầu lần 1. Lần 2 họ ra sao?"
      plot={<Frame title="Điểm lần 1 và lần 2" x={[25, 95]} y={[25, 95]} sx={10} sy={10} h={370} xLabel="Điểm lần 1" yLabel="Điểm lần 2">{(q) => <>
        {q.line([[25, 25], [95, 95]], 'mute', true)}{q.line([[25, 60], [95, 60]], 'c4', true)}
        {s1.map((v, i) => q.dot(i, v, s2[i], v >= cut ? 'c2' : 'c1', 4, undefined, { faint: v < cut }))}{q.dot('m', m1, m2, 'mute', 8, 'Trung bình nhóm đầu', { left: true })}{q.text(93, 88, 'hai lần như nhau', false, 'end')}{q.text(26, 61.5, 'trung bình chung 60')}</>}</Frame>}
      controls={<Slider label="Phần của năng lực (còn lại là may mắn)" value={w} set={setW} min={0} max={100} step={5} unit="%" />}
      stats={[['Nhóm đầu, lần 1', fmt(m1, 1), 'c2'], ['Nhóm đầu, lần 2', fmt(m2, 1), 'c2'], ['Tụt', fmt(m1 - m2, 1), 'bad']]}
      goals={[['Làm nhóm đầu tụt gần như hết về trung bình chung', m2 < 62], ['Làm nhóm đầu không tụt chút nào', m1 - m2 < 0.01]]} />
  );
}
