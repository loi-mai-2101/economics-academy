// Đồ thị kéo thử, chương 1–7.
import { useState } from 'react';
import { Area, Curve, Dot, Lab, Plot, Slider, VLine, fmt } from '../../labs/kit';
import * as M from './model';
import { Plane } from './plane';

const pc = (v: number, d = 1) => `${fmt(v, d)}%`;

export function ClaimsLab() {
  const [v, setV] = useState(100), [d, setD] = useState(60), debt = Math.min(v, d), eq = Math.max(0, v - d);
  return (
    <Lab title="Chia chiếc bánh công ty" hint="Cuối năm bán hết công ty lấy tiền. Chủ nợ lấy trước, tối đa bằng số đã cho vay kèm lãi. Cổ đông lấy phần còn lại."
      plot={<Plot title="Phần của chủ nợ và của cổ đông" xMax={160} yMax={120} xLabel="Công ty bán được (triệu $)" yLabel="Mỗi bên nhận (triệu $)">
        <Curve fn={(x) => Math.min(x, d)} tone="c2" label="Chủ nợ" /><Curve fn={(x) => Math.max(0, x - d)} tone="c1" label="Cổ đông" />
        <Dot x={v} y={debt} tone="c2" guide={false} /><Dot x={v} y={eq} tone="c1" /></Plot>}
      controls={<><Slider label="Công ty bán được" value={v} set={setV} min={0} max={160} step={5} unit="triệu $" /><Slider label="Nợ phải trả" value={d} set={setD} min={0} max={120} step={10} unit="triệu $" /></>}
      stats={[['Chủ nợ nhận', `$${fmt(debt, 0)} triệu`, 'c2'], ['Cổ đông nhận', `$${fmt(eq, 0)} triệu`, 'c1']]}
      goals={[['Làm chủ nợ cũng mất một phần tiền', debt < d], ['Nợ 60. Từ mức 100, công ty phải bán được bao nhiêu để phần cổ đông gấp đôi?', d === 60 && v === 140], ['Tìm trường hợp công ty còn đáng giá mà cổ đông trắng tay', v > 0 && eq === 0 && d > 0]]} />
  );
}

export function LoanLab() {
  const [r, setR] = useState(6), [y, setY] = useState(30), n = y * 12, i = r / 1200, pay = M.payment(300000, i, n), total = pay * n - 300000;
  const half = M.times(n, (k) => k + 1).find((k) => M.balance(300000, i, n, k) <= 150000)! / 12;
  return (
    <Lab title="Vay $300.000 mua nhà" hint="Đường xanh là số nợ còn lại. Những năm đầu nó gần như nằm ngang: tiền trả phần lớn là lãi."
      plot={<Plot title="Nợ còn lại theo năm" xMax={30} yMax={320} xLabel="Năm" yLabel="Nợ còn lại (nghìn $)" probe={(x) => x <= y ? [['nghìn $ còn nợ', fmt(M.balance(300000, i, n, x * 12) / 1000, 0)]] : null}>
        <Curve fn={(x) => 300 * (1 - x / y)} to={y} tone="mute" dash /><Curve fn={(x) => M.balance(300000, i, n, x * 12) / 1000} to={y} tone="c1" />
        <Dot x={half} y={150} tone="c2" label="Còn một nửa" /></Plot>}
      controls={<><Slider label="Lãi suất năm" value={r} set={setR} min={2} max={10} step={0.5} unit="%" /><Slider label="Thời hạn" value={y} set={setY} min={10} max={30} step={5} unit="năm" /></>}
      stats={[['Trả mỗi tháng', `$${fmt(pay, 0)}`], ['Tổng tiền lãi', `$${fmt(total, 0)}`, 'bad'], ['Trả xong một nửa nợ sau', `${fmt(half, 1)} năm`, 'c2']]}
      goals={[['Làm tổng tiền lãi vượt cả số tiền vay', total > 300000], ['Trả dưới $1.800 mỗi tháng mà tổng lãi dưới $200.000', pay < 1800 && total < 200000], ['Giữ lãi 6%, trả xong một nửa nợ trước năm thứ 10', r === 6 && half < 10]]} />
  );
}

export function BondLab() {
  const [y, setY] = useState(5), [c, setC] = useState(5), [n, setN] = useState(10), at = (v: number) => M.bond(1000, c / 100, v / 100, n), price = at(y), hit = (at(y + 1) / price - 1) * 100;
  return (
    <Lab title="Bập bênh giá và lãi suất" hint="Trái phiếu mệnh giá $1.000. Kéo lãi suất thị trường, rồi đổi số năm và tiền lãi hằng năm để xem trái phiếu nào giật mạnh nhất."
      plot={<Plot title="Giá trái phiếu theo lãi suất thị trường" xMax={10} yMax={2400} xLabel="Lãi suất thị trường (%)" yLabel="Giá ($)" probe={(x) => x > 0.2 ? [['lãi suất (%)', fmt(x, 1)], ['giá ($)', fmt(at(x), 0)]] : null}>
        <Curve fn={() => 1000} tone="mute" dash label="Mệnh giá" /><Curve fn={at} from={0.01} tone="c1" label="Giá" dy={14} /><Dot x={y} y={price} tone="c2" label={`$${fmt(price, 0)}`} /></Plot>}
      controls={<><Slider label="Lãi suất thị trường" value={y} set={setY} min={2} max={10} step={0.5} unit="%" /><Slider label="Lãi trái phiếu trả mỗi năm" value={c} set={setC} min={0} max={8} step={1} unit="% mệnh giá" /><Slider label="Số năm còn lại" value={n} set={setN} min={1} max={30} unit="năm" /></>}
      stats={[['Giá', `$${fmt(price, 0)}`, 'c2'], ['Kỳ hạn bình quân', `${fmt(M.duration(1000, c / 100, y / 100, n), 1)} năm`], ['Nếu lãi suất tăng 1 điểm %, giá đổi', pc(hit), 'bad']]}
      goals={[['Tìm một trái phiếu mất trên 18% khi lãi suất tăng 1 điểm %', hit < -18], ['Tìm một trái phiếu mất dưới 2% khi lãi suất tăng 1 điểm %', hit > -2], ['Lãi suất thị trường 7%: làm giá đúng bằng mệnh giá', y === 7 && c === 7]]} />
  );
}

export function GordonLab() {
  const [r, setR] = useState(8), [g0, setG] = useState(4), g = Math.min(g0, r - 1.5), at = (x: number) => (x < r - 0.4 ? M.gordon(2, r / 100, x / 100) : NaN), price = at(g), jump = (at(g + 1) / price - 1) * 100;
  return (
    <Lab title="Giá cổ phiếu trả $2 cổ tức năm tới" hint="Kéo tốc độ tăng cổ tức lại gần lợi suất đòi hỏi. Xem giá phản ứng ra sao."
      plot={<Plot title="Giá theo tốc độ tăng cổ tức" xMax={12} yMax={200} xLabel="Tốc độ tăng cổ tức g (%)" yLabel="Giá ($)" probe={(x) => at(x) < 400 ? [['g (%)', fmt(x, 1)], ['giá ($)', fmt(at(x), 0)]] : null}>
        <VLine x={r} tone="mute" label={`r = ${fmt(r, 1)}%`} /><Curve fn={at} to={r - 0.4} tone="c1" /><Dot x={g} y={price} tone="c2" label={`$${fmt(price, 1)}`} /></Plot>}
      controls={<><Slider label="Lợi suất đòi hỏi r" value={r} set={setR} min={6} max={12} step={0.5} unit="%" /><Slider label="Tốc độ tăng cổ tức g" value={g} set={setG} min={0} max={r - 1.5} step={0.5} unit="%" /></>}
      stats={[['Giá', `$${fmt(price, 1)}`, 'c2'], ['r − g', `${fmt(r - g, 1)} điểm %`], ['Đoán g cao thêm 1 điểm %, giá tăng', pc(jump, 0)]]}
      goals={[['Tìm chỗ mà đoán lệch 1 điểm % làm giá tăng hơn gấp đôi', jump > 100.5], ['Tìm chỗ mà đoán lệch 1 điểm % chỉ đổi giá dưới 12%', jump < 12], ['Đưa giá về đúng $25', Math.abs(price - 25) < 0.01]]} />
  );
}

export const SHORT = [-1000, 900, 200, 160], LONG = [-1000, 100, 300, 1100];
export function IrrLab() {
  const [r, setR] = useState(10), a = (x: number) => M.npv(SHORT, x / 100), b = (x: number) => M.npv(LONG, x / 100);
  const ia = M.irr(SHORT) * 100, ib = M.irr(LONG) * 100;
  return (
    <Lab title="Hai dự án tranh nhau một khoản vốn" hint="Dự án nhanh thu về 900, 200, 160. Dự án chậm thu về 100, 300, 1.100. Cả hai bỏ ra $1.000. Kéo lãi suất chiết khấu."
      plot={<Plane title="NPV theo lãi suất chiết khấu" x={[0, 30]} y={[-300, 600]} sx={5} sy={150} right={60} xLabel="Lãi suất chiết khấu (%)" yLabel="NPV ($)">{(q) => <>
        {q.curve(b, 'c2', 0, 30)}{q.curve(a, 'c1', 0, 30)}{q.line([[r, -300], [r, 600]], 'mute', true)}
        {q.text(1.2, 545, 'Dự án chậm')}{q.text(0.6, 90, 'Dự án nhanh')}
        {q.dot(r, a(r), 'c1')}{q.dot(r, b(r), 'c2')}{q.dot(ia, 0, 'mute')}{q.dot(ib, 0, 'mute')}</>}</Plane>}
      controls={<Slider label="Lãi suất chiết khấu" value={r} set={setR} min={0} max={30} unit="%" />}
      stats={[['NPV dự án nhanh', `$${fmt(a(r), 0)}`, 'c1'], ['NPV dự án chậm', `$${fmt(b(r), 0)}`, 'c2'], ['IRR nhanh · chậm', `${pc(ia)} · ${pc(ib)}`]]}
      goals={[['Làm dự án chậm đáng chọn hơn, dù IRR của nó thấp hơn', b(r) > a(r) && b(r) > 0], ['Làm dự án nhanh đáng chọn hơn', a(r) > b(r) && a(r) > 0], ['Làm cả hai đều đáng bỏ', a(r) < 0 && b(r) < 0]]} />
  );
}

export function HorizonLab() {
  const [mu, setMu] = useState(8), [s, setS] = useState(20), [T, setT] = useState(10), drift = Math.log(1 + mu / 100) - (Math.log(1 + (s / (100 + mu)) ** 2)) / 2, sg = Math.sqrt(Math.log(1 + (s / (100 + mu)) ** 2));
  const q = (t: number, z: number) => 100 * Math.exp(drift * t + z * sg * Math.sqrt(t)), loss = T ? (sg > 0 ? M.ncdf((-drift * Math.sqrt(T)) / sg) : 0) * 100 : 0;
  const band: [number, number][] = [...M.times(41, (i): [number, number] => [i, q(i, 1.645)]), ...M.times(41, (i): [number, number] => [40 - i, q(40 - i, -1.645)])];
  return (
    <Lab title="$100 để yên nhiều năm" hint="Mô hình giả định, không phải dự báo. Dải màu chứa 90% khả năng. Đường giữa là trung vị: một nửa khả năng cao hơn, một nửa thấp hơn."
      plot={<Plot title="Số tiền theo thời gian" xMax={40} yMax={2000} xLabel="Năm" yLabel="Số tiền ($)" probe={(x) => [['ca khá (5% cao hơn)', fmt(q(x, 1.645), 0)], ['trung vị', fmt(q(x, 0), 0)], ['ca xấu (5% thấp hơn)', fmt(q(x, -1.645), 0)]]}>
        <Area pts={band} tone="c1" /><Curve fn={(x) => q(x, 0)} tone="c1" label="Trung vị" /><Curve fn={() => 100} tone="mute" dash label="Vốn" dy={8} /><VLine x={T} tone="c2" /></Plot>}
      controls={<><Slider label="Lợi suất trung bình mỗi năm" value={mu} set={setMu} min={2} max={12} unit="%" /><Slider label="Độ lệch chuẩn mỗi năm" value={s} set={setS} min={0} max={40} step={5} unit="%" /><Slider label="Số năm" value={T} set={setT} min={1} max={40} unit="năm" /></>}
      stats={[['Khả năng còn dưới $100', pc(loss, 0), 'bad'], ['Ca xấu · ca khá', `$${fmt(q(T, -1.645), 0)} · $${fmt(q(T, 1.645), 0)}`], ['Trung vị', `$${fmt(q(T, 0), 0)}`, 'c1']]}
      goals={[['Khả năng lỗ dưới 10%, mà ca khá hơn ca xấu trên $500', loss < 10 && q(T, 1.645) - q(T, -1.645) > 500], ['Trung bình mỗi năm dương mà sau 20 năm trung vị vẫn dưới $100', T === 20 && q(T, 0) < 99.9], ['Độ lệch chuẩn 20%, trung bình 6%: để ít nhất mấy năm thì khả năng lỗ dưới 20%?', mu === 6 && s === 20 && loss < 20 && M.ncdf((-drift * Math.sqrt(T - 1)) / sg) * 100 >= 20]]} />
  );
}

export function DiversifyLab() {
  const [n, setN] = useState(1), [rho, setR] = useState(0.25), at = (k: number) => M.equal(k, 40, rho), floor = 40 * Math.sqrt(rho);
  return (
    <Lab title="Thêm cổ phiếu vào giỏ" hint="Mỗi cổ phiếu có độ lệch chuẩn 40%, chia tiền đều. Kéo số cổ phiếu, rồi đổi mức chúng đi cùng nhau."
      plot={<Plot title="Rủi ro của giỏ theo số cổ phiếu" xMax={50} yMax={44} xLabel="Số cổ phiếu trong giỏ" yLabel="Độ lệch chuẩn của giỏ (%)" probe={(x) => x >= 1 ? [['cổ phiếu', fmt(x, 0)], ['độ lệch chuẩn (%)', fmt(at(Math.round(x)), 1)]] : null}>
        <Area pts={[[1, 0], [1, floor], [50, floor], [50, 0]]} tone="bad" label="Rủi ro chung" /><Curve fn={at} from={1} tone="c1" label="Cả giỏ" dy={-8} /><Dot x={n} y={at(n)} tone="c2" /></Plot>}
      controls={<><Slider label="Số cổ phiếu" value={n} set={setN} min={1} max={50} /><Slider label="Tương quan ρ giữa hai cổ phiếu" value={rho} set={setR} min={0} max={1} step={0.05} /></>}
      stats={[['Độ lệch chuẩn của giỏ', pc(at(n)), 'c2'], ['Không giảm được dưới', pc(floor), 'bad']]}
      goals={[['Tương quan 0,25: cần ít nhất mấy cổ phiếu để rủi ro xuống dưới 22%?', rho === 0.25 && at(n) < 22 && at(n - 1) >= 22], ['Tìm lúc gom bao nhiêu cổ phiếu cũng vô ích', rho === 1 && n > 10], ['Đưa rủi ro xuống dưới 10%', at(n) < 10]]} />
  );
}

export function TangentLab() {
  const [w, setW] = useState(20), [rho, setR] = useState(0.2), [rf, setF] = useState(3), x = M.mix(w / 100, rho), k = M.sharpe(x, rf), tw = M.tangent(rho, rf) * 100;
  const near = Math.abs(w - tw) <= 1;
  return (
    <Lab title="Tìm đường dốc nhất" hint="Đường cong: mọi cách pha A với B. Đường thẳng: gửi một phần ở lãi suất an toàn, một phần mua giỏ bạn chọn. Đường càng dốc, mỗi điểm rủi ro càng được trả công nhiều."
      plot={<Plane title="Pha hai quỹ và tài sản an toàn" x={[0, 24]} y={[0, 12]} sx={4} sy={2} xLabel="Độ lệch chuẩn (%)" yLabel="Lợi suất kỳ vọng (%)">{(q) => <>
        {q.line(M.times(101, (i): [number, number] => { const f = M.mix(i / 100, rho); return [f.s, f.m]; }), 'c1')}{x.s > 0.01 && q.line([[0, rf], [24, rf + 24 * k]], near ? 'c3' : 'c2')}
        {q.dot(x.s, x.m, 'c2', 'Giỏ', 'left')}{q.dot(20, 10, 'c1', 'A')}{q.dot(12, 6, 'c1', 'B')}{q.dot(0, rf, 'mute')}{q.text(0.6, rf - 1, 'An toàn', true)}</>}</Plane>}
      controls={<><Slider label="Phần của A trong giỏ" value={w} set={setW} min={0} max={100} unit="%" /><Slider label="Tương quan ρ" value={rho} set={setR} min={-0.6} max={0.6} step={0.2} /><Slider label="Lãi suất an toàn" value={rf} set={setF} min={1} max={5} unit="%" /></>}
      stats={[['Lợi suất · rủi ro của giỏ', `${pc(x.m)} · ${pc(x.s)}`, 'c2'], ['Độ dốc (tỉ số Sharpe)', fmt(k, 3)], ['Đã dốc nhất chưa', near ? 'Rồi' : 'Chưa']]}
      goals={[['Tương quan 0,2, lãi an toàn 3%: tìm giỏ cho đường dốc nhất', Math.abs(rho - 0.2) < 0.01 && rf === 3 && near], ['Tăng lãi an toàn lên 5% rồi tìm lại. Giỏ nghiêng về quỹ nào?', Math.abs(rho - 0.2) < 0.01 && rf === 5 && near], ['Tạo giỏ vừa lãi hơn B vừa ít rủi ro hơn B', x.m > 6 && x.s < 11.99]]} />
  );
}
