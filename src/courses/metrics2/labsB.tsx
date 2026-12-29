// Đồ thị kéo thử chương 8–13. Màu theo vai trò: c1 dữ liệu / nhóm đối chứng, c2 nhóm can thiệp hoặc con số ước lượng, c3 sự thật, c4 mốc tham chiếu, bad phần lệch.
import { useMemo, useState } from 'react';
import { Choice, Lab, Slider, fmt } from '../../labs/kit';
import { Frame } from './frame';
import * as M from './model';

const sg = (v: number, d = 1) => `${v > 0 ? '+' : ''}${fmt(v, d)}`;

export function RdLab() {
  const [h, setH] = useState(10), [deg, setD] = useState<'1' | '2' | '4'>('1'), [cv, setC] = useState(1), d = useMemo(() => M.rdData(cv), [cv]), f = useMemo(() => M.rdFit(d, h, +deg), [d, h, deg]), seg = (a: number, b: number, r: boolean) => M.times(41, (i): [number, number] => { const x = a + ((b - a) * i) / 40; return [x, f.at(x, r)]; });
  return (
    <Lab title="Đứng sát ngưỡng tới đâu?" hint="320 sinh viên. Từ 80 điểm trở lên thì được học bổng. Học bổng làm kết quả tăng đúng 5. Chọn chỉ dùng người cách ngưỡng bao xa, và kẻ đường kiểu gì."
      plot={<Frame title="Kết quả theo điểm xét tuyển" x={[60, 100]} y={[20, 64]} sx={10} sy={10} dx={0} dy={0} h={350} xLabel="Điểm xét học bổng" yLabel="Kết quả sau này">{(q) => <>
        {d.map((v, i) => q.dot(i, v.x, v.y, Math.abs(v.x - 80) > h ? 'mute' : v.x >= 80 ? 'c2' : 'c1', 3.6, undefined, { faint: true }))}{q.vline(80, 'c4', 'ngưỡng 80', { dash: true, left: true })}
        {q.line(seg(80 - h, 80, false), 'c1')}{q.line(seg(80, 80 + h, true), 'c2')}{q.line([[80, f.at(80, false)], [80, f.at(80, true)]], 'bad')}</>}</Frame>}
      controls={<><Slider label="Chỉ dùng người cách ngưỡng tối đa" value={h} set={setH} min={2} max={20} unit="điểm" /><Choice label="Kiểu đường mỗi bên" options={[['1', 'Thẳng'], ['2', 'Cong bậc 2'], ['4', 'Cong bậc 4']]} value={deg} set={setD} /><Slider label="Quan hệ nền cong cỡ nào" value={cv} set={setC} min={0} max={1.2} step={0.2} /></>}
      stats={[['Bước nhảy ước lượng', fmt(f.jump, 1), 'c2'], ['Sự thật', '5', 'c3'], ['Sai số chuẩn', fmt(f.se, 1)], ['Số người được dùng', fmt(f.n, 0)]]}
      goals={[['Dùng gần hết mọi người (từ 18 điểm) với đường thẳng mà ra sai hơn 2,5', h >= 18 && deg === '1' && Math.abs(f.jump - 5) > 2.5], ['Quan hệ nền vẫn cong (từ 1), chọn cách cho sai dưới 0,5 và SE không quá 1,5', cv >= 1 && Math.abs(f.jump - 5) < 0.5 && f.se <= 1.5], ['Đứng sát ngưỡng tới mức SE vượt 2', f.se > 2]]} />
  );
}

export function SynthLab() {
  const [a, setA] = useState(3), [b, setB] = useState(3), [c, setC] = useState(3), s = useMemo(() => M.synth([a, b, c]), [a, b, c]), t = (y: number[]): [number, number][] => y.map((v, i) => [i + 1, v]);
  return (
    <Lab title="Tự pha một bang đối chứng" hint="Bang cam ra luật chống thuốc lá đầu năm thứ 9. Pha ba bang khác theo tỉ lệ bạn chọn sao cho trước đó đường ghép bám sát đường cam. Số liệu mô phỏng."
      plot={<Frame title="Bang có luật và bang ghép" x={[0.5, 17.6]} y={[50, 134]} sx={2} sy={20} dx={0} dy={0} h={350} xLabel="Năm thứ" yLabel="Số bao thuốc mỗi người">{(q) => <>
        {M.SYN.donors.map((y, i) => <g key={i}>{q.line(t(y), 'mute', true)}{q.text(14.25, y[13] - 1.2, `bang ${'ABC'[i]}`)}</g>)}{q.vline(8.5, 'c4', 'có luật', { dash: true })}{q.line(t(s.y), 'c1')}{q.line(t(M.SYN.y), 'c2')}
        {q.text(14.25, s.y[13] - 1.2, 'bang ghép', true)}{q.text(14.25, M.SYN.y[13] - 1.2, 'có luật', true)}</>}</Frame>}
      controls={<><Slider label="Phần bang A" value={a} set={setA} min={0} max={10} /><Slider label="Phần bang B" value={b} set={setB} min={0} max={10} /><Slider label="Phần bang C" value={c} set={setC} min={0} max={10} /></>}
      stats={[['Trọng số A · B · C', s.w.map((v) => fmt(v, 2)).join(' · ')], ['Lệch trước luật (căn trung bình bình phương)', fmt(s.pre, 1), 'bad'], ['Khoảng cách trung bình sau luật', sg(s.effect, 1), 'c2']]}
      goals={[['Pha sao cho trước khi có luật chỉ lệch dưới 1 bao', a + b + c > 0 && s.pre < 1], ['Chỉ dùng một bang duy nhất và thấy nó lệch hơn 10 bao trước cả khi có luật', [a, b, c].filter((v) => v > 0).length === 1 && s.pre > 10], ['Tìm một cách pha tồi làm luật trông như làm người ta hút nhiều hơn', a + b + c > 0 && s.effect > 0]]} />
  );
}

export function LogitLab() {
  const [a, setA] = useState(-3), [b, setB] = useState(0.8), [x, setX] = useState(4), p = M.logistic(a + b * x), me = b * p * (1 - p), at = (v: number) => M.logistic(a + b * v);
  return (
    <Lab title="Một hệ số, nhiều tác động" hint="Xác suất mua nhà theo thu nhập. Hệ số b chỉ có một, nhưng thêm 10 nghìn $ thu nhập thì đổi bao nhiêu điểm % còn tuỳ người đó đang đứng ở đâu."
      plot={<Frame title="Đường xác suất logit" x={[0, 10]} y={[0, 1.08]} sx={2} sy={0.2} dx={0} xLabel="Thu nhập (chục nghìn $)" yLabel="Xác suất mua nhà">{(q) => <>
        {q.line([[0, 1], [10, 1]], 'mute', true)}{q.curve(at, 'c1')}{q.line([[x - 2.2, p - 2.2 * me], [x + 2.2, p + 2.2 * me]], 'c2')}{q.dot('p', x, p, 'c2', 7)}{q.text(x > 8 ? x - 0.35 : x + 0.35, Math.max(0.05, p - 0.09), `${fmt(100 * p, 0)}%`, true, x > 8 ? 'end' : 'start')}</>}</Frame>}
      controls={<><Slider label="Điểm cắt a" value={a} set={setA} min={-6} max={2} step={0.5} /><Slider label="Hệ số b" value={b} set={setB} min={0} max={2} step={0.1} /><Slider label="Người đang xét có thu nhập" value={x} set={setX} min={0} max={10} step={0.5} unit="chục nghìn $" /></>}
      stats={[['Xác suất ở đó', `${fmt(100 * p, 1)}%`, 'c1'], ['Độ dốc: b × p × (1 − p)', `${fmt(100 * me, 1)} điểm % mỗi 10 nghìn $`, 'c2'], ['Dốc nhất có thể: b ÷ 4', `${fmt(25 * b, 1)} điểm %`]]}
      goals={[['Đứng ngay chỗ dốc nhất của đường cong (b từ 0,5)', b >= 0.5 && Math.abs(p - 0.5) < 0.03], ['Hệ số b từ 1 trở lên mà thêm thu nhập gần như không đổi gì (dưới 1 điểm %)', b >= 1 && me < 0.01], ['Dịch đường mà không đổi b, để người có 20 nghìn $ (x = 2) đạt ít nhất 50%', b > 0 && x === 2 && p >= 0.5]]} />
  );
}

const BEST = M.logit(M.EXAM.x, M.EXAM.y);
export function MleLab() {
  const [a, setA] = useState(-1), [b, setB] = useState(0.2), at = (v: number) => M.logistic(a + b * v), ll = M.logLik(a, b), worst = M.EXAM.x.map((x, i) => ({ x, p: M.EXAM.y[i] ? at(x) : 1 - at(x) })).sort((u, v) => u.p - v.p)[0];
  return (
    <Lab title="Tìm đường làm dữ liệu dễ xảy ra nhất" hint="14 học viên: chấm ở trên là đậu, chấm ở dưới là rớt. Vạch cam dài bao nhiêu thì mô hình ngạc nhiên bấy nhiêu với người đó. Kéo cho tổng log xác suất cao nhất."
      plot={<Frame title="Số giờ ôn và kết quả thi" x={[0, 10]} y={[-0.06, 1.1]} sx={2} sy={0.2} dx={0} xLabel="Số giờ ôn" yLabel="Xác suất đậu">{(q) => <>
        {M.EXAM.x.map((x, i) => <g key={i}>{q.line([[x, at(x)], [x, M.EXAM.y[i]]], 'c2')}</g>)}{q.curve(at, 'c1')}{M.EXAM.x.map((x, i) => q.dot(i, x, M.EXAM.y[i], 'mute', 5.5))}</>}</Frame>}
      controls={<><Slider label="Điểm cắt a" value={a} set={setA} min={-6} max={2} step={0.25} /><Slider label="Hệ số b" value={b} set={setB} min={-0.5} max={2} step={0.05} /></>}
      stats={[['Tổng log xác suất', fmt(ll, 2), 'c2'], ['Cao nhất máy tìm được', fmt(BEST.ll, 2), 'c3'], ['Người bất ngờ nhất', `ôn ${fmt(worst.x, 1)} giờ, chỉ ${fmt(100 * worst.p, 0)}%`]]}
      goals={[['Đưa tổng log lên trên −6,95', ll > -6.95], ['Đoán bừa 50% cho mọi người và đọc tổng log: 14 × ln 0,5', a === 0 && b === 0], ['Tìm một đường tự tin quá đáng, tổng log dưới −15', b > 0 && ll < -15]]} />
  );
}

export function WalkLab() {
  const [phi, setP] = useState(1), [seed, setS] = useState(1), [dv, setD] = useState<'lv' | 'df'>('lv'), s = useMemo(() => M.spurious(phi, seed, dv === 'df'), [phi, seed, dv]), rate = useMemo(() => M.spuriousRate(phi, dv === 'df'), [phi, dv]);
  const X = dv === 'df' ? M.diff(s.x) : s.x, Y = dv === 'df' ? M.diff(s.y) : s.y, top = Math.max(4, ...X.map(Math.abs), ...Y.map(Math.abs)) * 1.12, step = top > 20 ? 10 : top > 8 ? 4 : 2;
  return (
    <Lab title="Hai chuỗi chẳng liên quan gì nhau" hint="Máy tạo hai chuỗi 60 kỳ, độc lập hoàn toàn, rồi hồi quy chuỗi này theo chuỗi kia. Kiểm định 5% đúng ra chỉ báo nhầm 5% số lần."
      plot={<Frame title="Hai chuỗi độc lập theo thời gian" x={[1, 60]} y={[-top, top]} sx={10} sy={step} dx={0} dy={0} xLabel="Kỳ" yLabel={dv === 'df' ? 'Mức thay đổi mỗi kỳ' : 'Mức'}>{(q) => <>
        {q.line([[1, 0], [60, 0]], 'mute')}{q.line(X.map((v, i) => [i + 1, v]), 'c1')}{q.line(Y.map((v, i) => [i + 1, v]), 'c2')}</>}</Frame>}
      controls={<><Slider label="Kỳ này giữ lại bao nhiêu của kỳ trước (φ)" value={phi} set={setP} min={0} max={1} step={0.05} /><Slider label="Lần gieo thứ" value={seed} set={setS} min={1} max={40} /><Choice label="Dùng gì để hồi quy" options={[['lv', 'Mức'], ['df', 'Thay đổi mỗi kỳ']]} value={dv} set={setD} /></>}
      stats={[['t ở lần gieo này', fmt(s.t, 1), 'c2'], ['R²', fmt(s.r2, 2)], ['Báo nhầm “có ý nghĩa”, trong 400 lần gieo', `${fmt(100 * rate, 0)}%`, 'bad']]}
      goals={[['Tìm một lần gieo mà hai chuỗi vô can cho |t| trên 8', Math.abs(s.t) > 8], ['Giữ φ = 1 mà đưa tỉ lệ báo nhầm xuống dưới 10%', phi === 1 && rate < 0.1], ['Dùng mức, tìm φ lớn nhất (từ 0,3 trở lên) mà báo nhầm vẫn dưới 13%', dv === 'lv' && phi >= 0.3 && rate < 0.13]]} />
  );
}

export function OverfitLab() {
  const [deg, setD] = useState(1), [show, setS] = useState<'no' | 'yes'>('no'), f = useMemo(() => M.overfit(deg), [deg]), all = useMemo(() => M.times(9, (i) => M.overfit(i + 1)), []), low = Math.min(...all.map((v) => v.test));
  return (
    <Lab title="Học thuộc hay hiểu bài?" hint="14 chấm xanh dùng để vẽ đường. 300 chấm mới (mờ) là đề thi chưa ai thấy. Tăng độ uốn của đường và so hai loại lỗi."
      plot={<Frame title="Đường đa thức khớp vào 14 điểm" x={[-1, 1]} y={[-4, 13]} sx={0.5} sy={4} dy={0} xLabel="X" yLabel="Y">{(q) => <>
        {show === 'yes' && M.OVER.test.map((v, i) => q.dot(`t${i}`, v.x, v.y, 'mute', 2.6, undefined, { faint: true }))}{q.curve(M.OVER.hidden, 'c3', { dash: true })}{q.curve(f.at, 'c2')}{M.OVER.train.map((v, i) => q.dot(i, v.x, v.y, 'c1', 6))}{q.text(-0.97, 11.8, 'cam: đường đang học · lục, nét đứt: quan hệ thật')}</>}</Frame>}
      controls={<><Slider label="Bậc của đa thức (số chỗ được uốn)" value={deg} set={setD} min={1} max={9} /><Choice label="Đề thi" options={[['no', 'Giấu đề thi'], ['yes', 'Hiện đề thi']]} value={show} set={setS} /></>}
      stats={[['Lỗi trên 14 điểm đã học', fmt(f.train, 2), 'c1'], ['Lỗi trên 300 điểm mới', fmt(f.test, 2), 'bad']]}
      goals={[['Làm lỗi trên điểm đã học nhỏ nhất có thể', deg === 9], ['Tìm bậc cho lỗi trên điểm mới nhỏ nhất', Math.abs(f.test - low) < 1e-9], ['Tìm bậc mà lỗi khi thi gấp hơn 2,5 lần lỗi khi học', f.test > 2.5 * f.train]]} />
  );
}

export function LassoLab() {
  const [lam, setL] = useState(0), b = M.LASSO.ols.map((v) => M.soft(v, lam)), left = b.filter((v) => v !== 0).length, err = M.lassoErr(lam);
  return (
    <Lab title="Phạt hệ số để bớt tin vào nhiễu" hint="8 biến, chỉ 3 biến thật sự có tác dụng. OLS cho cả 8 biến một hệ số. Tăng mức phạt λ và xem lasso kéo chúng về 0."
      plot={<Frame title="Hệ số của tám biến" x={[0.4, 8.6]} y={[-3, 5]} sx={1} sy={1} dx={0} dy={0} xLabel="Biến số" yLabel="Hệ số">{(q) => <>
        {q.line([[0.4, 0], [8.6, 0]], 'mute')}{b.map((v, i) => { const y0 = Math.max(0, v), h = Math.abs(v); return <g key={i}><rect className="area c2" style={{ fillOpacity: 0.62 }} x={q.X(i + 0.72)} width={q.X(1.28) - q.X(0.72)} y={q.Y(y0)} height={q.Y(0) - q.Y(h)} />{q.dot(`o${i}`, i + 1, M.LASSO.ols[i], 'c1', 5)}{q.line([[i + 0.66, M.LASSO.truth[i]], [i + 1.34, M.LASSO.truth[i]]], 'c3')}</g>; })}
        {q.text(8.5, 4.5, 'cột cam: lasso · chấm xanh: OLS · vạch lục: sự thật', false, 'end')}</>}</Frame>}
      controls={<Slider label="Mức phạt λ" value={lam} set={setL} min={0} max={4.5} step={0.1} />}
      stats={[['Số biến còn lại', `${left} trên 8`, 'c2'], ['Tổng bình phương sai so với sự thật', fmt(err, 2), 'bad'], ['OLS (λ = 0)', fmt(M.lassoErr(0), 2)]]}
      goals={[['Bỏ đúng 5 biến vô dụng, giữ đúng 3 biến có ích', left === 3], ['Làm tổng sai chưa tới một nửa của OLS', err < 0.5 * M.lassoErr(0)], ['Phạt quá tay: tệ hơn cả OLS', err > M.lassoErr(0)]]} />
  );
}

export function PowerLab() {
  const [d, setD] = useState(0.2), [n, setN] = useState(100), s = useMemo(() => M.power(d, n), [d, n]), w = 1.96 * s.se, g = (v: number) => M.normPdf(v, d, s.se) * s.se, z = (v: number) => M.normPdf(v, 0, s.se) * s.se;
  return (
    <Lab title="Cỡ mẫu này có tìm ra được không?" hint="Một thí nghiệm chia đôi. Đường xám: kết quả có thể ra nếu không có tác dụng. Đường cam: nếu tác dụng thật đúng như bạn chọn. Phần tô là những lần được gọi là có ý nghĩa."
      plot={<Frame title="Phân phối của ước lượng" x={[-0.8, 1.2]} y={[0, 0.5]} sx={0.2} noY h={300} xLabel="Tác dụng ước lượng được (độ lệch chuẩn)">{(q) => <>
        {q.under(g, w, 1.2, 'c2')}{q.under(g, -0.8, -w, 'bad')}{q.curve(z, 'mute', { dash: true })}{q.curve(g, 'c2')}{q.vline(w, 'c4', 'ngưỡng 5%', { dash: true })}{q.vline(-w, 'c4', undefined, { dash: true })}{q.line([[d, 0], [d, g(d)]], 'c3')}{q.text(d - 0.015, 0.43, `sự thật: ${fmt(d, 2)}`, true, 'end')}</>}</Frame>}
      controls={<><Slider label="Tác dụng thật" value={d} set={setD} min={0.05} max={0.6} step={0.05} unit="độ lệch chuẩn" /><Slider label="Số người mỗi nhóm" value={n} set={setN} min={20} max={1000} step={10} /></>}
      stats={[['Năng lực', `${fmt(100 * s.power, 0)}%`, 'c2'], ['Tác dụng nhỏ nhất dễ tìm ra (MDE)', fmt(s.mde, 2)], ['Khi “có ý nghĩa”, con số bị phóng lên', `${fmt(s.exag, 1)} lần`, 'bad']]}
      goals={[['Với tác dụng 0,2, tìm cỡ mẫu nhỏ nhất đạt năng lực 80%', Math.abs(d - 0.2) < 1e-9 && s.power >= 0.8 && n <= 400], ['Tìm nghiên cứu yếu tới mức kết quả “có ý nghĩa” phóng đại hơn 3 lần', s.exag > 3], ['Với 100 người mỗi nhóm, tìm tác dụng nhỏ nhất đạt 80%', n === 100 && s.power >= 0.8 && d <= 0.4001]]} />
  );
}
