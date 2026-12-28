// Đồ thị kéo thử chương 1–8. Màu theo vai trò: c1 dữ liệu gốc · c2 thứ được chọn, nhóm thứ hai · c3 con số từ mẫu, phần đúng · c4 sự thật hoặc mốc so sánh · bad phần sai, phần rủi ro.
import { useMemo, useState } from 'react';
import { useKept } from '../../engine/resume';
import { Choice, Lab, Slider, fmt } from '../../labs/kit';
import { Frame } from './frame';
import * as M from './model';

const pct = (v: number, d = 1) => `${fmt(100 * v, d)}%`;

export function CentreLab() {
  const [top, setTop] = useState(60), a = [20, 30, 40, 50, top], mean = M.mean(a), med = M.median(a);
  return (
    <Lab title="Khách thứ năm giàu lên" hint="Mỗi chấm là lương một người. Kéo lương của người thứ năm và xem hai điểm giữa chạy ra sao."
      plot={<Frame title="Lương của năm người, trung bình và trung vị" noY x={[0, 200]} y={[0, 10]} sx={50} h={250} xLabel="Lương (nghìn $ mỗi năm)">{(q) => <>
        {q.vline(mean, 'c2', `Trung bình ${fmt(mean, 1)}`, { at: 9.8 })}{q.vline(med, 'c3', `Trung vị ${fmt(med, 0)}`, { at: 7.4, left: med < mean })}
        {a.map((v, i) => q.dot(i, v, 1.2, i === 4 ? 'c4' : 'c1', 8))}{top > 60 && q.text(top, 2.6, 'Người thứ năm', false, top > 170 ? 'end' : 'middle')}
      </>}</Frame>}
      controls={<Slider label="Lương người thứ năm (nghìn $)" value={top} set={setTop} min={10} max={200} step={5} />}
      stats={[['Trung bình', fmt(mean, 1), 'c2'], ['Trung vị', fmt(med, 0), 'c3']]}
      goals={[['Làm trung bình cao hơn lương của cả bốn người kia', mean > 50], ['Làm trung vị đổi được. Phải kéo về phía nào?', med < 40]]} />
  );
}

const TRIP = (() => { const r = M.rng(11); return [...M.times(44, () => Math.min(29, Math.max(3, 15 + 4 * M.randn(r)))), ...M.times(36, () => Math.min(66, Math.max(31, 46 + 6 * M.randn(r))))]; })();
export function HistLab() {
  const [w, setW] = useState(35), bins = M.histogram(TRIP, 0, 70, w), top = Math.max(...bins.map((b) => b.n));
  return (
    <Lab title="Chọn bề rộng của ô" hint="80 người đi làm mất bao nhiêu phút? Đổi bề rộng ô để thấy hình dạng thật của dữ liệu."
      plot={<Frame title="Biểu đồ tần suất thời gian đi làm" x={[0, 70]} y={[0, Math.max(5, Math.ceil(top / 5) * 5)]} sx={10} sy={top > 30 ? 10 : top > 10 ? 5 : 1} xLabel="Số phút đi làm" yLabel="Số người">{(q) => bins.map((b) => q.bar(b.x, b.x, w, b.n, 'c1'))}</Frame>}
      controls={<Slider label="Bề rộng mỗi ô (phút)" value={w} set={setW} min={1} max={35} />}
      stats={[['Số ô', fmt(bins.length, 0)], ['Trung bình', `${fmt(M.mean(TRIP), 0)} phút`]]}
      goals={[['Tìm bề rộng cho thấy rõ hai nhóm, mỗi nhóm một đỉnh', w >= 5 && w <= 10], ['Làm hình lởm chởm tới mức khó đọc', w <= 2]]}>
      <p className="lab-note">Gần như không ai mất đúng mức trung bình {fmt(M.mean(TRIP), 0)} phút cả.</p>
    </Lab>
  );
}

export function BirthdayLab() {
  const [n, setN] = useState(10), P = M.birthday(n), pairs = M.comb(n, 2);
  return (
    <Lab title="Có ai trùng ngày sinh?" hint="Tăng số người trong phòng. Khả năng có ít nhất một cặp trùng tăng nhanh cỡ nào?"
      plot={<Frame title="Khả năng có hai người trùng ngày sinh" x={[0, 80]} y={[0, 100]} sx={10} sy={25} xLabel="Số người trong phòng" yLabel="Khả năng có trùng (%)">{(q) => <>
        {q.line([[0, 50], [80, 50]], 'mute', true)}{q.line(M.times(80, (i) => [i + 1, 100 * M.birthday(i + 1)]), 'c1')}
        {q.dot('n', n, 100 * P, 'c2', 6.5, pct(P, P > 0.99 ? 2 : 0), { left: n > 62 })}</>}</Frame>}
      controls={<Slider label="Số người" value={n} set={setN} min={2} max={80} />}
      stats={[['Có ít nhất một cặp trùng', pct(P), 'c1'], ['Không ai trùng ai', pct(1 - P)], ['Số cặp', fmt(pairs, 0)]]}
      goals={[['Đoán trước, rồi tìm số người nhỏ nhất để khả năng vượt 50%', n === 23], ['Tìm số người nhỏ nhất để khả năng vượt 99%', n === 57]]} />
  );
}

export function BayesLab() {
  const [base, setB] = useState(1), [sens, setS] = useState(90), [fp, setF] = useState(9);
  const r = M.screen(1000, base / 100, sens / 100, fp / 100), sick = Math.round(r.sick), tp = Math.round(r.tp), f = Math.round(r.fp);
  const kind = (i: number) => (i < tp ? 'c3' : i < sick ? 'c4' : i < sick + f ? 'bad' : 'mute');
  return (
    <Lab title="1.000 người đi xét nghiệm" hint="Mỗi ô là một người. Trong đám dương tính (lục và đỏ), bao nhiêu người có bệnh thật?"
      plot={<div className="plot"><svg viewBox="0 0 560 312" role="img" aria-label={`Trong 1.000 người: ${tp} người bệnh dương tính, ${sick - tp} người bệnh bị sót, ${f} người khoẻ bị báo nhầm`}>
        {M.times(1000, (i) => { const k = kind(i); return <rect key={i} className={`area ${k}`} style={k === 'mute' ? { fill: 'var(--ink-faint)', fillOpacity: 0.28 } : { fillOpacity: 0.95 }} x={10 + Math.floor(i / 25) * 13.6} y={4 + (i % 25) * 12.2} width={11} height={9.8} rx={2} />; })}
      </svg></div>}
      controls={<><Slider label="Tỉ lệ mắc bệnh trong dân số" value={base} set={setB} min={1} max={50} unit="%" /><Slider label="Phát hiện được trong số người bệnh" value={sens} set={setS} min={50} max={100} step={5} unit="%" /><Slider label="Báo nhầm trong số người khoẻ" value={fp} set={setF} min={0} max={20} unit="%" /></>}
      stats={[['Bệnh, dương tính', fmt(tp, 0), 'c3'], ['Bệnh, bị bỏ sót', fmt(sick - tp, 0), 'c4'], ['Khoẻ, bị báo nhầm', fmt(f, 0), 'bad'], ['Dương tính thì có bệnh', pct(r.post, 0)]]}
      goals={[['Bệnh vẫn hiếm (1%): làm cho dương tính nghĩa là trên 40% có bệnh', base === 1 && r.post > 0.4], ['Giữ báo nhầm ở 9%: bệnh phải phổ biến cỡ nào để con số đó vượt 50%?', fp === 9 && r.post > 0.5]]} />
  );
}

const PAY = [-50, 20, 120];
export function BalanceLab() {
  const [lo, setLo] = useState(30), [hi0, setHi] = useState(20), hi = Math.min(hi0, 100 - lo), p = [lo, 100 - lo - hi, hi];
  const mu = M.sum(p.map((v, i) => (v * PAY[i]) / 100)), s = Math.sqrt(M.sum(p.map((v, i) => (v / 100) * (PAY[i] - mu) ** 2)));
  return (
    <Lab title="Điểm thăng bằng của một dự án" hint="Dự án có thể lỗ 50, lãi 20, hoặc lãi 120 (nghìn $). Kỳ vọng là chỗ đặt tay để cây thước nằm ngang."
      plot={<Frame title="Phân phối lợi nhuận của dự án" x={[-80, 150]} y={[0, 112]} sx={50} sy={25} xLabel="Lợi nhuận (nghìn $)" yLabel="Xác suất (%)">{(q) => <>
        {PAY.map((v, i) => q.bar(v, v - 9, 18, p[i], v < 0 ? 'bad' : 'c1'))}
        {PAY.map((v, i) => p[i] > 0 && <g key={v}>{q.text(v, p[i] + 3, `${p[i]}%`, false, 'middle')}</g>)}
        <path className="dot c2" d={`M${q.X(mu)} ${q.Y(0) - 1}l-10 17h20z`} />{q.vline(mu, 'c2', `Trung bình ${fmt(mu, 0)}`, { dash: true, left: mu > 70 })}
        <line className="curve c4" style={{ strokeWidth: 5, opacity: 0.75 }} x1={q.X(Math.max(-80, mu - s))} x2={q.X(Math.min(150, mu + s))} y1={q.Y(86)} y2={q.Y(86)} />{s > 0 && q.text(mu, 78, '± 1 độ lệch chuẩn', false, mu > 70 ? 'end' : 'start')}
      </>}</Frame>}
      controls={<><Slider label="Khả năng lỗ 50" value={lo} set={setLo} min={0} max={100} step={5} unit="%" /><Slider label="Khả năng lãi 120" value={hi} set={setHi} min={0} max={100} step={5} unit="%" /></>}
      stats={[['Khả năng lãi 20', `${p[1]}%`], ['Kỳ vọng', fmt(mu, 1), 'c2'], ['Độ lệch chuẩn', fmt(s, 1), 'c4']]}
      goals={[['Kỳ vọng đúng 20 mà không có chút may rủi nào', Math.abs(mu - 20) < 1e-9 && s < 1e-6], ['Vẫn kỳ vọng 20, nhưng độ lệch chuẩn trên 70', Math.abs(mu - 20) < 1e-6 && s > 70], ['Làm kỳ vọng âm dù vẫn còn khả năng lãi 120', mu < 0 && hi > 0]]} />
  );
}

export function OverbookLab() {
  const [n, setN] = useState(100), [show, setS] = useState(90), p = show / 100, over = 1 - M.binomCdf(n, p, 100), ks = M.times(56, (i) => 65 + i), top = Math.max(...ks.map((k) => M.binomPmf(n, p, k))) * 100, yM = Math.max(16, Math.ceil(top / 5) * 5);
  return (
    <Lab title="100 ghế, bán bao nhiêu vé?" hint="Mỗi cột là khả năng có đúng ngần ấy khách tới. Phần đỏ là những lần thừa khách."
      plot={<Frame title="Phân phối số khách tới sân bay" x={[65, 121]} y={[0, yM]} sx={10} sy={5} xLabel="Số khách tới" yLabel="Xác suất (%)">{(q) => <>
        {ks.map((k) => q.bar(k, k - 0.5, 1, 100 * M.binomPmf(n, p, k), k > 100 ? 'bad' : 'c1'))}{q.vline(100.5, 'c4', 'Hết ghế')}</>}</Frame>}
      controls={<><Slider label="Số vé bán ra" value={n} set={setN} min={90} max={120} /><Slider label="Mỗi khách tới với xác suất" value={show} set={setS} min={80} max={98} unit="%" /></>}
      stats={[['Số khách tới trung bình', fmt(n * p, 1), 'c1'], ['Khả năng thừa khách', pct(over), 'bad'], ['Ghế trống trung bình', fmt(M.sum(M.times(101, (k) => (100 - k) * M.binomPmf(n, p, k))), 1)]]}
      goals={[['Khách tới với xác suất 90%: bán nhiều vé nhất mà khả năng thừa khách dưới 5%', show === 90 && n === 106], ['Bán 106 vé cho chuyến có 95% khách tới. Thấy điều gì?', n === 106 && show === 95]]} />
  );
}

export function NormalLab() {
  const [mu, setM] = useState(250), [sg, setS] = useState(4), f = (x: number) => M.normPdf(x, mu, sg), bad = M.normCdf(250, mu, sg), z = (250 - mu) / sg;
  return (
    <Lab title="Chỉnh máy rót cà phê" hint="Gói ghi 250 g. Vùng đỏ là những gói thiếu cân. Dời tâm chuông, hoặc bóp chuông gầy lại."
      plot={<Frame title="Phân phối trọng lượng gói cà phê" noY x={[230, 280]} y={[0, 0.42 / sg + 0.02]} sx={10} xLabel="Trọng lượng gói (g)">{(q) => <>
        {q.under(f, 250, 280, 'c1')}{q.under(f, 230, 250, 'bad')}{q.curve(f, 'c1')}{q.vline(250, 'c4', 'Ghi trên gói: 250', { left: true })}{q.vline(mu, 'mute', mu > 251 ? `Trung bình ${mu}` : undefined, { dash: true })}</>}</Frame>}
      controls={<><Slider label="Lượng rót trung bình μ (g)" value={mu} set={setM} min={245} max={268} /><Slider label="Độ lệch chuẩn σ (g)" value={sg} set={setS} min={1} max={8} step={0.5} /></>}
      stats={[['Gói thiếu cân', pct(bad), 'bad'], ['z của mức 250 g', fmt(z, 2)], ['Cho không mỗi gói', `${fmt(mu - 250, 0)} g`]]}
      goals={[['σ = 4: tìm μ nhỏ nhất (số nguyên) để dưới 2,5% số gói thiếu cân', sg === 4 && mu === 258], ['Đạt dưới 2,5% mà chỉ cho không 2 g mỗi gói', mu === 252 && bad < 0.025]]} />
  );
}

const CLOUD = (() => { const r = M.rng(7); const a = M.times(90, () => M.randn(r)), b0 = M.times(90, () => M.randn(r)), z = (v: number[]) => { const m = M.mean(v), s = M.sd(v); return v.map((x) => (x - m) / s); }; const u = z(a), c = M.corr(u, b0); return { u, v: z(b0.map((x, i) => x - c * M.sd(b0) * u[i])) }; })();
export function CloudLab() {
  const [rho, setR] = useState(0), [out, setO] = useState<'no' | 'yes'>('no'), k = rho / 100;
  const x = [...CLOUD.u, ...(out === 'yes' ? [3.4] : [])], y = [...CLOUD.u.map((u, i) => k * u + Math.sqrt(1 - k * k) * CLOUD.v[i]), ...(out === 'yes' ? [-3.4] : [])], r = M.corr(x, y), l = M.fit(x, y);
  return (
    <Lab title="Nắn đám mây điểm" hint="Kéo hệ số tương quan và nhìn 90 điểm sắp lại. Sau đó thả thêm một điểm lạc."
      plot={<Frame title="Đám mây 90 điểm" x={[-4, 4]} y={[-4, 4]} sx={2} sy={2} h={360} xLabel="X (tính bằng độ lệch chuẩn)" yLabel="Y (tính bằng độ lệch chuẩn)">{(q) => <>
        {q.line([[-4, 0], [4, 0]], 'mute', true)}{q.line([[0, -4], [0, 4]], 'mute', true)}
        {x.map((v, i) => (i < 90 ? q.dot(i, v, y[i], 'c1', 4) : q.dot(i, v, y[i], 'bad', 7, 'Điểm lạc', { left: true })))}{q.line([[-4, l.a - 4 * l.b], [4, l.a + 4 * l.b]], 'c2')}</>}</Frame>}
      controls={<><Slider label="Tương quan của 90 điểm" value={k} set={(v) => setR(Math.round(v * 100))} min={-1} max={1} step={0.05} /><Choice label="Điểm lạc" options={[['no', 'Không có điểm lạc'], ['yes', 'Thêm một điểm lạc']]} value={out} set={setO} /></>}
      stats={[['Tương quan tính được', fmt(r, 2), 'c2']]}
      goals={[['Tìm mức tương quan mà mọi điểm nằm trên một đường dốc xuống', rho === -100 && out === 'no'], ['Có điểm lạc: đưa tương quan tính được về gần 0 (dưới 0,03)', out === 'yes' && Math.abs(r) < 0.03]]} />
  );
}

const A = { m: 8, s: 15 }, B = { m: 5, s: 10 };
export function PortfolioLab() {
  const [w, setW] = useState(100), [rho, setR] = useState(0.6), at = (v: number) => M.folio(v / 100, A, B, rho), f = at(w), best = M.times(101, (i) => i).reduce((a, b) => (at(b).s < at(a).s ? b : a), 0);
  return (
    <Lab title="Pha hai quỹ với nhau" hint="Đường cong là mọi cách chia tiền. Càng sang trái càng ít rủi ro, càng lên cao càng lãi. Đổi tương quan và xem đường cong phình về bên nào."
      plot={<Frame title="Rủi ro và lãi của danh mục" x={[0, 18]} y={[3, 9]} sx={3} sy={1} xLabel="Độ lệch chuẩn (%)" yLabel="Lãi trung bình (%)">{(q) => <>
        {q.line(M.times(101, (i) => [at(i).s, at(i).m]), 'c1')}
        {q.dot('a', A.s, A.m, 'c4', 5.5, 'Quỹ A')}{q.dot('b', B.s, B.m, 'c4', 5.5, 'Quỹ B')}{q.dot('p', f.s, f.m, 'c2', 8, w > 4 && w < 96 ? `${w}% A` : undefined, { left: true })}</>}</Frame>}
      controls={<><Slider label="Phần tiền w bỏ vào quỹ A" value={w} set={setW} min={0} max={100} step={5} unit="%" /><Slider label="Tương quan giữa hai quỹ" value={rho} set={setR} min={-1} max={1} step={0.1} /></>}
      stats={[['Lãi trung bình', `${fmt(f.m, 2)}%`, 'c2'], ['Độ lệch chuẩn', `${fmt(f.s, 1)}%`, 'c2'], ['Ít rủi ro nhất ở', `${best}% A`]]}
      goals={[['Tương quan 0: tìm cách chia vừa lãi hơn quỹ B vừa ít rủi ro hơn quỹ B', Math.abs(rho) < 0.01 && f.m > 5 && f.s < 10], ['Xoá sạch rủi ro', f.s < 0.01], ['Tìm mức tương quan làm đường cong duỗi thẳng: pha trộn không còn bù trừ gì', rho > 0.99]]} />
  );
}

export function PollLab() {
  const [k, setK] = useKept<number>('stats.poll/k', 0), [how, setHow] = useState<'fair' | 'bias'>('fair'), [seed, setSeed] = useState(1);
  const n = [25, 100, 400, 1600, 6400][k], truth = 40, p = how === 'fair' ? 0.4 : 0.52, se = 100 * Math.sqrt((p * (1 - p)) / n);
  // 60 cuộc thăm dò. Rút từng người khi n nhỏ, dùng đường chuông khi n lớn.
  const polls = useMemo(() => { const r = M.rng(seed * 100 + k); return M.times(60, () => (n <= 1600 ? (100 * M.sum(M.times(n, () => +(r() < p)))) / n : 100 * p + se * M.randn(r))); }, [n, p, seed, k, se]);
  const stack: Record<number, number> = {}, spots = polls.map((v) => { const b = Math.round(v); return { v, b, h: (stack[b] = (stack[b] ?? 0) + 1) }; }), near = polls.filter((v) => Math.abs(v - truth) <= 3).length, step = Math.min(1.15, 27 / Math.max(...Object.values(stack)));
  return (
    <Lab title="60 cuộc thăm dò cùng lúc" hint="Sự thật: 40% dân thị trấn muốn quán mở buổi tối. Mỗi chấm là kết quả của một cuộc thăm dò."
      plot={<Frame title="Kết quả của 60 cuộc thăm dò" noY x={[10, 70]} y={[0, 32]} sx={10} xLabel="Tỉ lệ ủng hộ trong mẫu (%)">{(q) => <>
        {q.vline(truth, 'c4', 'Sự thật 40%', { left: true })}
        {spots.map(({ v, b, h }, i) => q.dot(i, b, h * step - 0.3, Math.abs(v - truth) <= 3 ? 'c3' : 'bad', 4))}</>}</Frame>}
      controls={<><label className="slider"><span>Số người mỗi cuộc<b>{fmt(n, 0)}</b></span><input type="range" min={0} max={4} step={1} value={k} onChange={(e) => setK(Number(e.target.value))} /></label>
        <Choice label="Cách chọn người" options={[['fair', 'Chọn ngẫu nhiên'], ['bias', 'Hỏi khách trong quán bar']]} value={how} set={setHow} /><button type="button" className="btn" onClick={() => setSeed(seed + 1)}>Làm lại 60 cuộc</button></>}
      stats={[['Sai số chuẩn', `${fmt(se, 1)} điểm %`], ['Lệch', `${fmt(100 * p - truth, 0)} điểm %`, 'bad'], ['Cách sự thật không quá 3 điểm', `${near}/60`, 'c3']]}
      goals={[['Chọn ngẫu nhiên: làm sai số chuẩn xuống dưới 2,5 điểm %', how === 'fair' && se < 2.5], ['Cho thấy hỏi 6.400 người mà vẫn không cuộc nào đúng', how === 'bias' && near === 0]]} />
  );
}
