// Đồ thị kéo thử, chương 8–14.
import { useState } from 'react';
import { Area, Choice, Curve, Dot, Lab, Plot, Slider, fmt } from '../../labs/kit';
import * as M from './model';
import { Plane } from './plane';

const pc = (v: number, d = 1) => `${fmt(v, d)}%`, usd = (v: number, d = 1) => `${v < -1e-9 ? '−' : ''}$${fmt(Math.abs(v), d)}`;

export function SmlLab() {
  const [rf, setF] = useState(3), [p, setP] = useState(6), [b, setB] = useState(1.5), [e, setE] = useState(9), fair = M.capm(b, rf, rf + p), a = e - fair;
  return (
    <Lab title="Đường thị trường chứng khoán" hint="Đường xanh là lợi suất CAPM cho là vừa đủ ở mỗi mức beta. Chấm xanh là cả thị trường, beta 1. Chấm cam là lợi suất bạn dự báo cho một cổ phiếu tưởng tượng."
      plot={<Plot title="Lợi suất đòi hỏi theo beta" xMax={2} yMax={20} xLabel="Beta" yLabel="Lợi suất kỳ vọng (%)" probe={(x) => [['beta', fmt(x, 2)], ['CAPM đòi hỏi (%)', fmt(rf + p * x, 1)]]}>
        <Curve fn={(x) => rf + p * x} tone="c1" label="CAPM" /><Dot x={1} y={rf + p} tone="c1" guide={false} />
        {Math.abs(a) > 0.05 && <Area tone={a > 0 ? 'c3' : 'bad'} pts={[[b - 0.012, fair], [b - 0.012, e], [b + 0.012, e], [b + 0.012, fair]]} />}<Dot x={b} y={e} tone="c2" label="Dự báo" guide={false} /></Plot>}
      controls={<><Slider label="Lãi suất an toàn" value={rf} set={setF} min={1} max={6} unit="%" /><Slider label="Phần bù rủi ro thị trường" value={p} set={setP} min={2} max={7} unit="điểm %" /><Slider label="Beta của cổ phiếu" value={b} set={setB} min={0} max={2} step={0.25} /><Slider label="Lợi suất bạn dự báo" value={e} set={setE} min={0} max={18} unit="%" /></>}
      stats={[['CAPM đòi hỏi', pc(fair), 'c1'], ['Bạn dự báo', pc(e), 'c2'], ['Alpha', `${fmt(a, 1)} điểm %`]]}
      goals={[['Beta 1,5: đưa cổ phiếu về đúng trên đường', b === 1.5 && Math.abs(a) < 0.01], ['Tìm cổ phiếu dự báo trên 10% mà alpha vẫn âm', e > 10 && a < -0.01], ['Tìm cổ phiếu dự báo dưới 6% mà alpha vẫn dương', e < 6 && a > 0.01]]} />
  );
}

export function AptLab() {
  const [e, setE] = useState(8), [h, setH] = useState(0), gain = (x: number) => e + 0.5 * x - (h / 100) * (9 + x) - ((100 - h) / 100) * 3, flat = h === 50, base = gain(0);
  return (
    <Lab title="Gỡ rủi ro ra khỏi một món hời" hint="Bạn mua $100 giỏ C (beta 0,5). Tiền lấy từ hai chỗ: bán khống quỹ thị trường, còn thiếu thì vay với lãi 3%. Kéo tới khi lãi lỗ không còn phụ thuộc thị trường."
      plot={<Plane title="Lãi lỗ theo biến động bất ngờ của thị trường" x={[-20, 20]} y={[-10, 14]} sx={10} sy={2} xLabel="Thị trường lệch khỏi dự kiến (điểm %)" yLabel="Lãi lỗ ($)">{(q) => <>
        {q.area([[-20, 0], [-20, gain(-20)], [20, gain(20)], [20, 0]], flat && base < 0 ? 'bad' : 'c3')}{q.curve(gain, flat ? 'c3' : 'c1', -20, 20)}{q.dot(0, base, 'c2', usd(base))}</>}</Plane>}
      controls={<><Slider label="Lợi suất kỳ vọng của giỏ C" value={e} set={setE} min={4} max={8} step={0.5} unit="%" /><Slider label="Bán khống quỹ thị trường" value={h} set={setH} min={0} max={100} step={10} unit="$" /></>}
      stats={[['Đi vay thêm', `$${100 - h}`], ['Thị trường tệ hơn 20 điểm %', usd(gain(-20))], ['Thị trường tốt hơn 20 điểm %', usd(gain(20))]]}
      goals={[['Làm lãi lỗ giống nhau dù thị trường ra sao', flat], ['Vừa hết rủi ro vừa lời chắc $2', flat && Math.abs(base - 2) < 0.01], ['Tìm lợi suất của C khiến món hời biến mất', flat && Math.abs(base) < 0.01]]} />
  );
}

export function WalkLab() {
  const [k, setK] = useState(1), c = M.coinPath(k);
  return (
    <Lab title="60 biểu đồ do đồng xu vẽ" hint="Mỗi ngày tung một đồng xu: ngửa giá tăng 2%, sấp giảm 2%. Không có tin tức, không có xu hướng thật. Lật qua các biểu đồ."
      plot={<Plane title="Giá sinh ra từ đồng xu" x={[0, 60]} y={[60, 150]} sx={10} sy={10} xLabel="Ngày" yLabel="Giá ($)">{(q) => <>{q.line([[0, 100], [60, 100]], 'mute', true)}{q.line(c.path.map((v, i): [number, number] => [i, v]), 'c1')}{q.dot(60, c.path[60], 'c2', usd(c.path[60], 0), 'left')}</>}</Plane>}
      controls={<Slider label="Biểu đồ số" value={k} set={setK} min={1} max={60} />}
      stats={[['Mua rồi để yên', pc(c.hold, 0)], ['Chỉ giữ sau ngày tăng', pc(c.follow, 0), 'c2'], ['Chuỗi cùng chiều dài nhất', `${c.streak} ngày`]]}
      goals={[['Tìm biểu đồ có một chuỗi từ 9 ngày cùng chiều', c.streak >= 9], ['Tìm biểu đồ mà "mua sau ngày tăng" hơn "để yên" từ 15 điểm %', c.follow - c.hold >= 15], ['Giờ tìm biểu đồ mà chính cách đó thua từ 15 điểm %', c.hold - c.follow >= 15]]} />
  );
}

export function ForwardLab() {
  const [r, setR] = useState(4), [F, setF] = useState(54), [d, setD] = useState(0), fair = 50 * (1 + r / 100) - d, edge = F - fair;
  return (
    <Lab title="Giá kỳ hạn nào không ai ăn được?" hint="Tài sản đang có giá $50, giao sau một năm. Hai đường là lãi chắc chắn của hai cách ăn chênh lệch. Chỗ chúng cắt nhau, cả hai cùng hết lời."
      plot={<Plane title="Lãi chắc chắn theo giá kỳ hạn" x={[45, 60]} y={[-10, 10]} sx={3} sy={2} xLabel="Giá kỳ hạn đang rao ($)" yLabel="Lãi chắc chắn ($)">{(q) => <>
        {q.curve((x) => x - fair, 'c1', 45, 60)}{q.curve((x) => fair - x, 'c2', 45, 60)}
        {q.text(59.7, Math.min(9, 59 - fair + 1), 'Mua ngay, bán kỳ hạn', false, 'end')}{q.text(59.7, fair - 53.6, 'Bán khống, mua kỳ hạn', false, 'end')}
        {q.dot(F, edge, 'c1')}{q.dot(F, -edge, 'c2')}</>}</Plane>}
      controls={<><Slider label="Giá kỳ hạn đang rao" value={F} set={setF} min={46} max={58} step={0.5} unit="$" /><Slider label="Lãi vay một năm" value={r} set={setR} min={0} max={10} unit="%" /><Slider label="Cổ tức trả cuối năm" value={d} set={setD} min={0} max={3} step={0.5} unit="$" /></>}
      stats={[['Giá kỳ hạn hợp lý', `$${fmt(fair, 1)}`], ['Mua ngay, bán kỳ hạn', usd(edge), 'c1'], ['Bán khống, mua kỳ hạn', usd(-edge), 'c2']]}
      goals={[['Lãi vay 4%, không cổ tức: tìm giá không ai ăn được', r === 4 && d === 0 && Math.abs(edge) < 0.01], ['Tạo món lời $3 cho người mua ngay, bán kỳ hạn', Math.abs(edge - 3) < 0.01], ['Tìm lúc giá kỳ hạn thấp hơn $50 mà vẫn không ai ăn được', F < 50 && Math.abs(edge) < 0.01]]} />
  );
}

export function PayoffLab() {
  const [s, setS] = useState(0), [c, setC] = useState(1), [p, setP] = useState(0), [k, setK] = useState(0);
  const f = (x: number) => s * (x - 100) + c * (Math.max(0, x - 100) - 10) + p * (Math.max(0, 100 - x) - 10) + k * (Math.max(0, x - 120) - 4);
  const xs = M.times(81, (i) => 60 + i), low = Math.min(...xs.map(f)), slopeUp = s + c + k, slopeDn = s - p; // độ dốc ở hai rìa
  return (
    <Lab title="Bàn lắp ghép" hint="Hôm nay cổ phiếu giá $100. Giá quyền (giả định): mua ở 100 là $10, bán ở 100 là $10, mua ở 120 là $4. Số âm nghĩa là bạn bán ra. Bỏ qua lãi suất."
      plot={<Plane title="Lãi lỗ khi quyền đáo hạn" x={[60, 140]} y={[-60, 60]} sx={20} sy={20} xLabel="Giá cổ phiếu lúc đáo hạn ($)" yLabel="Lãi lỗ ($)">{(q) => <>
        {q.line([[100, -60], [100, 60]], 'mute', true)}{q.line(xs.map((x): [number, number] => [x, f(x)]), 'c1')}{q.dot(80, f(80), 'c2', usd(f(80), 0))}{q.dot(130, f(130), 'c2', usd(f(130), 0), 'left')}</>}</Plane>}
      controls={<><Slider label="Cổ phiếu" value={s} set={setS} min={-1} max={1} /><Slider label="Quyền mua ở 100" value={c} set={setC} min={-2} max={2} /><Slider label="Quyền bán ở 100" value={p} set={setP} min={-2} max={2} /><Slider label="Quyền mua ở 120" value={k} set={setK} min={-1} max={1} /></>}
      stats={[['Giá về 80', usd(f(80), 0)], ['Giá đứng yên 100', usd(f(100), 0)], ['Giá lên 130', usd(f(130), 0)]]}
      goals={[['Giữ cổ phiếu mà không bao giờ lỗ quá $10, và lãi không bị chặn trên', s === 1 && slopeDn === 0 && slopeUp > 0 && low >= -10.01], ['Có lời khi giá đi mạnh, bất kể lên hay xuống', f(60) > 0 && f(140) > 0 && f(100) < 0], ['Không có cổ phiếu nào mà lãi lỗ y hệt đang giữ một cổ phiếu', s === 0 && xs.every((x) => Math.abs(f(x) - (x - 100)) < 1e-9)]]} />
  );
}

export function BinomLab() {
  const [kind, setK] = useState<'call' | 'put'>('call'), [d, setD] = useState(0.25), [R, setR] = useState(0), t = M.tree1(100, 130, 90, 100, 0.05, kind), at = (x: number) => d * x - R, ok = Math.abs(at(130) - t.fu) < 0.01 && Math.abs(at(90) - t.fd) < 0.01, cost = 100 * d - R / 1.05;
  return (
    <Lab title="Tự chế một quyền chọn" hint="Cổ phiếu $100, năm sau chỉ có thể là $130 hoặc $90. Chọn số cổ phiếu và số nợ phải trả năm sau, sao cho đường của bạn đi qua cả hai chấm cam."
      plot={<Plane title="Danh mục tự chế và quyền chọn" x={[80, 140]} y={[-40, 60]} sx={10} sy={20} xLabel="Giá cổ phiếu năm sau ($)" yLabel="Giá trị năm sau ($)">{(q) => <>
        {q.curve(at, ok ? 'c3' : 'c1', 80, 140)}{q.dot(130, t.fu, 'c2', `Quyền: ${usd(t.fu, 0)}`, 'left')}{q.dot(90, t.fd, 'c2', `Quyền: ${usd(t.fd, 0)}`)}</>}</Plane>}
      controls={<><Choice label="Loại quyền" options={[['call', 'Quyền mua ở 100'], ['put', 'Quyền bán ở 100']]} value={kind} set={setK} /><Slider label="Số cổ phiếu (âm là bán khống)" value={d} set={setD} min={-1} max={1} step={0.25} /><Slider label="Nợ phải trả năm sau (âm là cho vay)" value={R} set={setR} min={-50} max={100} step={2.5} unit="$" /></>}
      stats={[['Danh mục khi giá 130', usd(at(130))], ['Danh mục khi giá 90', usd(at(90))], ['Tốn hôm nay (lãi 5%)', usd(cost, 2)], ['Khớp cả hai chấm', ok ? 'Rồi: đây là giá quyền' : 'Chưa']]}
      goals={[['Chế ra quyền mua', kind === 'call' && ok], ['Chế ra quyền bán', kind === 'put' && ok]]} />
  );
}

export function BsLab() {
  const [S, setS] = useState(100), [v, setV] = useState(20), [T, setT] = useState(1), at = (x: number) => M.bs(x, 100, 0.05, v / 100, T).call, c = at(S), now = Math.max(0, S - 100);
  return (
    <Lab title="Giá quyền mua ở mức $100" hint="Nét đứt là số tiền thu được nếu dùng quyền ngay. Khoảng hở phía trên nét đứt là giá của thời gian và của sự bất định. Lãi an toàn 5%."
      plot={<Plot title="Giá quyền mua theo giá cổ phiếu" xMax={180} yMax={100} xLabel="Giá cổ phiếu hôm nay ($)" yLabel="Giá quyền mua ($)" probe={(x) => [['giá cổ phiếu', fmt(x, 0)], ['giá quyền', fmt(at(x), 1)]]}>
        <Curve fn={(x) => Math.max(0, x - 100)} tone="mute" dash label="Dùng ngay" dy={12} /><Curve fn={at} from={0.5} tone="c1" label="Giá quyền" dy={-8} /><Dot x={S} y={c} tone="c2" label={`$${fmt(c, 2)}`} /></Plot>}
      controls={<><Slider label="Giá cổ phiếu" value={S} set={setS} min={60} max={150} step={5} unit="$" /><Slider label="Biến động (độ lệch chuẩn năm)" value={v} set={setV} min={5} max={60} step={5} unit="%" /><Slider label="Thời gian còn lại" value={T} set={setT} min={0} max={2} step={0.25} unit="năm" /></>}
      stats={[['Giá quyền', `$${fmt(c, 2)}`, 'c1'], ['Dùng ngay được', `$${fmt(now, 0)}`], ['Giá thêm vì còn thời gian', `$${fmt(c - now, 2)}`], ['Delta: cổ phiếu tăng $1, quyền tăng khoảng', `$${fmt(M.bs(S, 100, 0.05, v / 100, T).delta, 2)}`]]}
      goals={[['Cổ phiếu ở $80, dùng ngay thì vô ích, mà quyền vẫn đáng trên $15', S === 80 && c > 15], ['Làm đường cong sập xuống trùng nét đứt', T === 0], ['Cổ phiếu $100, còn một năm: tìm mức biến động làm quyền đáng khoảng $18', S === 100 && T === 1 && Math.abs(c - 18) < 0.1]]} />
  );
}

export function LeverageLab() {
  const [x, setX] = useState(0), [tax, setT] = useState<'no' | 'yes'>('no'), t = tax === 'yes' ? 0.25 : 0, re = (d: number) => 10 + (d / (100 - d)) * 5 * (1 - t), wacc = (d: number) => ((100 - d) * re(d) + d * 5 * (1 - t)) / 100;
  return (
    <Lab title="Vay thêm thì vốn có rẻ đi không?" hint="Công ty không nợ thì vốn tốn 10% một năm. Nợ tốn 5%, giả định luôn an toàn. Kéo tỉ lệ nợ và nhìn đường bình quân."
      plot={<Plot title="Chi phí vốn theo tỉ lệ nợ" xMax={80} yMax={32} xLabel="Nợ trên tổng giá trị (%)" yLabel="Chi phí mỗi năm (%)" probe={(d) => [['vốn chủ (%)', fmt(re(d), 1)], ['bình quân (%)', fmt(wacc(d), 1)]]}>
        <Curve fn={re} tone="c1" label="Vốn chủ" /><Curve fn={wacc} tone="c3" label="Bình quân" dy={-4} /><Curve fn={() => 5} tone="c2" label="Nợ" dy={6} /><Dot x={x} y={re(x)} tone="c1" guide={false} /><Dot x={x} y={wacc(x)} tone="c3" guide={false} /></Plot>}
      controls={<><Slider label="Nợ trên tổng giá trị" value={x} set={setX} min={0} max={80} step={5} unit="%" /><Choice label="Thuế" options={[['no', 'Không có thuế'], ['yes', 'Thuế 25%']]} value={tax} set={setT} /></>}
      stats={[['Cổ đông đòi', pc(re(x)), 'c1'], ['Bình quân (WACC, sau thuế)', pc(wacc(x), 2), 'c3']]}
      goals={[['Không thuế: tìm tỉ lệ nợ khiến cổ đông đòi 15%', t === 0 && x === 50], ['Không thuế: vay tới 80% mà chi phí bình quân không nhúc nhích', t === 0 && x === 80], ['Có thuế: kéo chi phí bình quân xuống còn 9%', t > 0 && Math.abs(wacc(x) - 9) < 0.01]]} />
  );
}

export function TradeoffLab() {
  const [d, setD] = useState(0), [t, setT] = useState(25), [k, setK] = useState(0.6), r = M.tradeoff(d, t / 100, k), best = Math.min(1000, 1000 * Math.sqrt(t / 100 / (3 * k))), at = (x: number) => M.tradeoff(x, t / 100, k).v;
  return (
    <Lab title="Vay bao nhiêu là vừa?" hint="Công ty không nợ đáng giá 1.000. Mỗi đồng nợ tiết kiệm thuế, nhưng nợ càng cao càng dễ khốn đốn. Con số giả định."
      plot={<Plane title="Giá trị công ty theo mức nợ" x={[0, 800]} y={[800, 1300]} sx={200} sy={100} right={90} xLabel="Nợ (triệu $)" yLabel="Giá trị công ty (triệu $)">{(q) => <>
        {q.line([[0, 1000], [800, 1000]], 'mute', true)}{q.curve((x) => 1000 + (t / 100) * x, 'c3', 0, 800, true)}{q.curve(at, 'c1', 0, 800)}{q.dot(d, r.v, 'c2')}{q.text(d + 8, r.v + 30, fmt(r.v, 0), true)}{t > 5 && q.text(790, 1000 + 8 * t + 16, 'Chỉ có lợi thuế', false, 'end')}</>}</Plane>}
      controls={<><Slider label="Mức nợ" value={d} set={setD} min={0} max={800} step={10} unit="triệu $" /><Slider label="Thuế suất" value={t} set={setT} min={0} max={35} step={5} unit="%" /><Slider label="Độ đau khi khốn đốn" value={k} set={setK} min={0.4} max={1.6} step={0.2} /></>}
      stats={[['Thuế tiết kiệm được', fmt(r.shield, 0), 'c3'], ['Thiệt hại dự tính vì khốn đốn', fmt(r.cost, 0), 'bad'], ['Giá trị công ty', fmt(r.v, 0), 'c2']]}
      goals={[['Thuế 25%, độ đau 0,6: tìm mức nợ cho giá trị cao nhất', t === 25 && Math.abs(k - 0.6) < 0.01 && Math.abs(d - best) <= 14], ['Đưa thuế về 0 rồi tìm mức nợ tốt nhất', t === 0 && d === 0], ['Cho thấy vay quá tay còn tệ hơn không vay đồng nào', d > 0 && t >= 20 && r.v < 1000]]} />
  );
}

export function BankLab() {
  const [l, setL] = useState(20), [x, setX] = useState(1), r = M.delever(l, x);
  return (
    <Lab title="Vốn mỏng gặp khoản lỗ nhỏ" hint="Một ngân hàng có 100 tài sản, phần lớn mua bằng tiền vay. Đòn bẩy 20 nghĩa là chỉ có 5 vốn chủ. Kéo khoản lỗ và xem vốn còn lại bao nhiêu."
      plot={<Plot title="Vốn còn lại theo khoản lỗ" xMax={8} yMax={110} xLabel="Tài sản mất giá (%)" yLabel="Vốn còn lại (% lúc đầu)" probe={(v) => [['tài sản mất (%)', fmt(v, 1)], ['vốn còn (%)', fmt(Math.max(0, 100 - l * v), 0)]]}>
        <Curve fn={(v) => Math.max(0, 100 - 5 * v)} tone="mute" dash label="Đòn bẩy 5" /><Curve fn={(v) => Math.max(0, 100 - l * v)} tone="c1" label={`Đòn bẩy ${l}`} dy={-6} /><Dot x={x} y={100 - r.drop} tone="c2" label={`còn ${fmt(100 - r.drop, 0)}%`} /></Plot>}
      controls={<><Slider label="Đòn bẩy (tài sản ÷ vốn)" value={l} set={setL} min={4} max={30} /><Slider label="Tài sản mất giá" value={x} set={setX} min={0} max={8} step={0.5} unit="%" /></>}
      stats={[['Vốn chủ bị mất', pc(r.drop, 0), 'bad'], [r.e > 0 ? 'Phải bán để về đòn bẩy cũ' : 'Tình trạng', r.e > 0 ? `${fmt(r.sell, 0)} tài sản` : 'Hết vốn']]}
      goals={[['Đòn bẩy 20: khoản lỗ nhỏ nhất nào xoá sạch vốn?', l === 20 && x === 5], ['Tài sản chỉ mất 2% mà phải bán hơn 30 tài sản', x === 2 && r.e > 0 && r.sell > 30], ['Tìm đòn bẩy cao nhất để lỗ 4% không làm mất quá nửa vốn', x === 4 && l === 12]]} />
  );
}
