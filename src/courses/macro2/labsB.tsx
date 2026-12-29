// Đồ thị ngắn hạn và chính sách: việc làm, chu kỳ, New Keynes, nợ công, kinh tế mở, khủng hoảng (chương 8–14).
import { useState } from 'react';
import * as M from './model';
import { Area, Choice, Curve, Dot, Lab, Plot, Slider, fmt } from '../../labs/kit';
import { pct } from './labsA';
import { Plane, Time } from './plane';

const signed = (v: number, d = 1) => (Math.abs(v) < 0.5 * 10 ** -d ? '0' : `${v > 0 ? '+' : '−'}${fmt(Math.abs(v), d)}`);

export function BeveridgeLab() {
  const [pay, setPay] = useState<'flex' | 'rigid'>('flex'), [p, setP] = useState(0), [m, setM] = useState(28.5), [d, setD] = useState(1.5);
  const o = M.market({ p: 1 + p / 100, rigid: pay === 'rigid', m: m / 100, d: d / 100 }), bend = m !== 28.5 || d !== 1.5;
  return (
    <Lab title="Việc trống và người tìm việc" hint="Đường cong: việc trống nhiều thì tìm việc dễ, thất nghiệp thấp. Tia dốc: hãng chịu đăng bao nhiêu việc cho mỗi người đang tìm."
      plot={<Plot title="Đường Beveridge" xMax={12} yMax={12} xLabel="Tỉ lệ thất nghiệp (%)" yLabel="Tỉ lệ việc trống (%)" probe={(u) => [['thất nghiệp', pct(u)], ['việc trống', pct(M.beveridge(Math.max(u, 0.5), d / 100, m / 100))]]}>
        {bend && <Curve fn={(u) => M.beveridge(u)} from={1.6} tone="c1" dash />}<Curve fn={(u) => M.beveridge(u, d / 100, m / 100)} from={1.6} tone="c1" label="Beveridge" dy={-8} />
        <Curve fn={(u) => u * o.theta} to={Math.min(11.4, 11.4 / o.theta)} tone="c2" label="Hãng mở việc" dy={-4} />
        {(bend || p !== 0) && <Dot x={5} y={5} guide={false} tone="c1" />}<Dot x={o.u} y={o.v} label={`${fmt(o.u)} · ${fmt(o.v)}`} />
      </Plot>}
      controls={<><Choice label="Lương" value={pay} set={setPay} options={[['flex', 'Lương mặc cả lại'], ['rigid', 'Lương đứng yên']]} /><Slider label="Năng suất đổi" value={p} set={setP} min={-1} max={1.5} step={0.5} unit="%" /><Slider label="Độ khớp giữa người và việc" value={m} set={setM} min={18} max={36} step={0.5} /><Slider label="Mất việc mỗi tháng" value={d} set={setD} min={1} max={2.5} step={0.1} unit="%" /></>}
      stats={[['Thất nghiệp', pct(o.u), 'c1'], ['Việc trống trên mỗi người tìm', fmt(o.theta, 2), 'c2'], ['Tìm được việc trong tháng', pct(o.h * 100, 0)]]}
      goals={[['Năng suất giảm 1%, lương mặc cả lại: thất nghiệp có nhúc nhích không?', pay === 'flex' && p === -1 && !bend], ['Cũng giảm 1% nhưng lương đứng yên: thất nghiệp vượt 10%', pay === 'rigid' && p === -1 && !bend && o.u > 10], ['Đẩy cả đường ra ngoài: thất nghiệp và việc trống cùng trên 6%', o.u > 6 && o.v > 6]]} />
  );
}

export function RbcLab() {
  const [rho, setRho] = useState(0.95), [eps, setEps] = useState(1);
  const o = M.rbc(rho, eps, 40), k = (f: 'y' | 'c' | 'i' | 'n') => o.map((x) => x[f]);
  return (
    <Lab title="Một cú sốc năng suất lan ra" hint="Quý 0, năng suất tăng 1% rồi tắt dần. Không có giá dính, không có tiền: chỉ là mọi người chọn lại làm, tiêu và để dành."
      plot={<Time title="Phản ứng của kinh tế với cú sốc năng suất" to={40} sx={8} sy={1} y={[-1, 6]} xLabel="Quý" yLabel="Lệch khỏi xu hướng (%)" lines={[{ data: k('i'), tone: 'c3', label: 'Đầu tư' }, { data: k('y'), tone: 'c1', label: 'Sản lượng' }, { data: k('c'), tone: 'c2', label: 'Tiêu dùng' }, { data: k('n'), tone: 'c4', label: 'Giờ làm' }]} />}
      controls={<><Slider label="Mỗi quý cú sốc còn lại" value={rho} set={setRho} min={0} max={0.98} step={0.01} /><Slider label="Giờ làm nhạy với lương tới đâu" value={eps} set={setEps} min={0.2} max={4} step={0.2} /></>}
      stats={[['Sản lượng quý 0', signed(o[0].y, 2) + '%', 'c1'], ['Đầu tư tăng gấp', `${fmt(o[0].i / o[0].c, 0)} lần tiêu dùng`, 'c3'], ['Giờ làm quý 0', signed(o[0].n, 2) + '%', 'c4']]}
      goals={[['Cú sốc tắt ngay sau một quý: gần như để dành hết', rho === 0], ['Làm giờ làm gần như không đổi (dưới 0,2%)', o[0].n < 0.2], ['Khuếch đại: sản lượng tăng hơn 1,6% từ cú sốc 1%', o[0].y > 1.6]]} />
  );
}

const SHOCK = { demand: 'Cầu tăng', cost: 'Chi phí tăng', money: 'Siết tiền' } as const;
export function NkLab() {
  const [s, setS] = useState<M.NkShock>('demand'), [a, setA] = useState(1.5), [b, setB] = useState(0), [kap, setK] = useState(0.1);
  const o = M.nk(s, a, b, kap), run = (base: number, x: number) => [base, ...Array.from({ length: 12 }, (_, t) => base + x * 0.7 ** t)];
  return (
    <Lab title="Phòng thí nghiệm New Keynes" hint="Cú sốc tới ở quý 1 rồi tắt dần. Ngân hàng trung ương phản ứng theo quy tắc bạn đặt. Bình thường: lạm phát 2%, lãi suất 4%, sản lượng lệch 0."
      plot={<Time title="Phản ứng với cú sốc" to={12} sx={2} sy={2} y={[-8, 8]} xLabel="Quý" yLabel="%" lines={[{ data: run(4, o.i), tone: 'c4', label: 'Lãi suất' }, { data: run(2, o.pi), tone: 'c2', label: 'Lạm phát' }, { data: run(0, o.y), tone: 'c1', label: 'Sản lượng lệch' }]} />}
      controls={<><Choice label="Cú sốc" value={s} set={setS} options={(['demand', 'cost', 'money'] as const).map((x): [M.NkShock, string] => [x, SHOCK[x]])} /><Slider label="Lạm phát tăng 1 điểm, lãi suất tăng" value={a} set={setA} min={1.1} max={4} step={0.1} unit="điểm" /><Slider label="Sản lượng vượt 1%, lãi suất tăng thêm" value={b} set={setB} min={0} max={1.5} step={0.1} unit="điểm" /><Slider label="Giá dễ đổi tới đâu (κ)" value={kap} set={setK} min={0.02} max={0.5} step={0.02} /></>}
      stats={[['Lạm phát quý 1', pct(2 + o.pi), 'c2'], ['Sản lượng lệch quý 1', signed(o.y) + '%', 'c1'], ['Lãi suất thực quý 1', pct(2 + o.i - 0.7 * o.pi), 'c4']]}
      goals={[['Cầu tăng: giữ cả lạm phát dưới 2,5% lẫn sản lượng lệch dưới 1,5%', s === 'demand' && o.pi < 0.5 && Math.abs(o.y) < 1.5], ['Chi phí tăng: ép lạm phát dưới 3,2%, xem sản lượng mất bao nhiêu', s === 'cost' && o.pi < 1.2], ['Siết tiền khi giá rất dính: sản lượng giảm mà lạm phát hầu như không đổi', s === 'money' && Math.abs(o.pi) < 0.2 && o.y < -1]]} />
  );
}

export function BiasLab() {
  const [om, setOm] = useState(1), [goal, setGoal] = useState(4), [step, setStep] = useState(0);
  const f = (x: number) => M.tempt(x, om, goal), end = om * goal, pts: [number, number][] = [[0, 0]]; let x = 0;
  for (let i = 0; i < step; i++) { const y = f(x); pts.push([x, y], [y, y]); x = y; }
  return (
    <Lab title="Lạm phát trượt lên từng bước" hint="Đường cam: dân đoán bao nhiêu thì nhà nước muốn làm cao hơn chút ít. Năm sau dân đoán theo mức vừa thấy. Bấm từng vòng."
      plot={<Plot title="Lạm phát dân đoán và lạm phát nhà nước chọn" xMax={10} yMax={10} xLabel="Lạm phát dân đoán (%)" yLabel="Lạm phát xảy ra (%)" probe={(v) => [['dân đoán', pct(v)], ['nhà nước chọn', pct(f(v))]]}>
        <Curve fn={(v) => v} tone="mute" dash label="Đoán đúng" dy={-4} /><Curve fn={f} tone="c2" label="Bị cám dỗ" dy={8} />
        {pts.slice(1).map((q, i) => <Seg key={i} a={pts[i]} b={q} />)}<Dot x={x} y={x} tone="c4" guide={false} />{end <= 10 && <Dot x={end} y={end} label={`${fmt(end)}%`} />}
      </Plot>}
      controls={<><Slider label="Số vòng đoán" value={step} set={setStep} min={0} max={10} /><Slider label="Coi trọng sản lượng (ω)" value={om} set={setOm} min={0} max={2} step={0.1} /><Slider label="Sản lượng muốn vượt mức bình thường" value={goal} set={setGoal} min={0} max={5} step={0.5} unit="%" /></>}
      stats={[['Lạm phát lúc này', pct(x), 'c4'], ['Dừng ở', pct(end), 'c2'], ['Sản lượng khi dừng', 'như cũ']]}
      goals={[['Đi 6 vòng và xem lạm phát tiến về đâu', step >= 6 && end > 1], ['Giữ tham vọng 4% mà lạm phát dừng dưới 1%: chọn thống đốc kiểu nào?', goal === 4 && end < 1], ['Giữ ω = 1, xoá hẳn lạm phát thừa', om === 1 && end === 0]]} />
  );
}
const Seg = ({ a, b }: { a: [number, number]; b: [number, number] }) => a[0] === b[0]
  ? <Curve fn={(v) => a[1] + ((v - a[0]) / 0.001) * (b[1] - a[1])} from={a[0]} to={a[0] + 0.001} tone="c4" /> : <Curve fn={() => a[1]} from={Math.min(a[0], b[0])} to={Math.max(a[0], b[0])} tone="c4" />;

export function TrapLab() {
  const [T, setT] = useState(3), [more, setMore] = useState(0);
  const o = M.trap(T, more), base = M.trap(T, 0), worst = Math.min(...o.y), top = Math.max(...o.y), D = (a: number[]) => a.map((v) => Math.max(-9, Math.min(9, v)));
  return (
    <Lab title="Kẹt ở lãi suất 0%" hint="Khủng hoảng kéo lãi suất trung lập thực xuống −4% trong vài năm. Lãi suất đã hết chỗ hạ. Thử hứa giữ 0% lâu hơn cần thiết."
      plot={<Time title="Sản lượng và lạm phát trong bẫy" from={1} to={9} sx={1} sy={2} y={[-6, 6]} xLabel="Năm" yLabel="%" marks={(p) => <><rect x={p.X(1)} y={p.Y(6)} width={p.X(T) - p.X(1)} height={p.Y(-6) - p.Y(6)} style={{ fill: 'var(--ink-mute)', fillOpacity: 0.12 }} />{T > 1 && p.text(1.1, -5.6, 'khủng hoảng')}{more > 0 && p.area([[T, -6], [T + more, -6], [T + more, 6], [T, 6]], 'c4')}{more > 0 && p.text(T + 0.1, 5.3, 'lời hứa')}</>}
        lines={[...(more ? [{ data: D(base.y), tone: 'c1' as const, dash: true }] : []), { data: D(o.pi), tone: 'c2', label: 'Lạm phát' }, { data: D(o.i), tone: 'c4', label: 'Lãi suất' }, { data: D(o.y), tone: 'c1', label: 'Sản lượng lệch' }]} />}
      controls={<><Slider label="Khủng hoảng kéo dài" value={T} set={setT} min={1} max={4} unit="năm" /><Slider label="Hứa giữ 0% thêm sau đó" value={more} set={setMore} min={0} max={2} unit="năm" /></>}
      stats={[['Sản lượng năm 1', signed(o.y[0]) + '%', 'c1'], ['Lạm phát năm 1', pct(o.pi[0]), 'c2'], ['Nóng nhất về sau', signed(Math.max(0, top)) + '%']]}
      goals={[['Không hứa gì: để sản lượng năm 1 hụt hơn 5%', more === 0 && worst < -5], ['Khủng hoảng 4 năm: dùng lời hứa để năm 1 hụt chưa tới 1%', T === 4 && Math.abs(o.y[0]) < 1], ['Tìm lời hứa quá tay: sản lượng nóng lên trên 3%', top > 3]]} />
  );
}

export function SnowLab() {
  const [r, setR] = useState(2), [g, setG] = useState(3), [ps, setPs] = useState(0), [b, setB] = useState(100);
  const need = (x: number) => M.needSurplus(x, r, g), grow = M.debtNext(b, r, g, ps) - b, tip = M.tipping(r, g, ps);
  let z = b; for (let t = 0; t < 40 && z > 0 && z < 250; t++) z = M.debtNext(z, r, g, ps);
  return (
    <Lab title="Ngưỡng nợ" hint="Đường cong: thặng dư vừa đủ để nợ đứng yên. Nợ vượt 90% GDP thì người cho vay đòi thêm lãi. Thặng dư thật nằm dưới đường cong thì nợ phình."
      plot={<Plane title="Thặng dư cần có theo mức nợ" x={[0, 220]} y={[-4, 10]} sx={40} sy={2} xLabel="Nợ công (% GDP)" yLabel="Thặng dư chưa kể tiền lãi (% GDP)" right={20}>{(p) => <>
        {p.curve(need, 'c2', 0, 220)}{p.line([[0, ps], [220, ps]], 'c3')}{p.dot(b, ps, 'mute', grow > 0.05 ? 'nợ phình →' : grow < -0.05 ? '← nợ co' : 'đứng yên', grow < -0.05 && b > 60 ? 'left' : 'right')}
        {p.text(4, ps + (ps < 1.5 && ps > -1.4 ? -1.1 : 0.35), 'Thặng dư thật')}{p.text(212, 8.6, 'Cần để đứng yên', false, 'end')}{tip !== null && tip > 0 && tip < 216 && p.line([[tip, -4], [tip, ps]], 'bad', true)}
      </>}</Plane>}
      controls={<><Slider label="Nợ hiện tại" value={b} set={setB} min={20} max={200} step={5} unit="% GDP" /><Slider label="Thặng dư chưa kể tiền lãi" value={ps} set={setPs} min={-3} max={6} step={0.5} unit="% GDP" /><Slider label="Lãi suất thực khi nợ thấp (r)" value={r} set={setR} min={0} max={6} step={0.5} unit="%" /><Slider label="Tăng trưởng thực (g)" value={g} set={setG} min={0} max={5} step={0.5} unit="%" /></>}
      stats={[['Năm sau nợ', `${signed(grow)} điểm`, 'c3'], ['Sau 40 năm', z >= 250 ? 'vượt 250% GDP' : `${fmt(Math.max(0, z), 0)}% GDP`], ['Ngưỡng nguy hiểm', tip === null ? 'không có' : tip === 0 ? 'nợ nào cũng phình' : `${fmt(tip, 0)}% GDP`, 'bad']]}
      goals={[['Thặng dư bằng 0, r = 2%, g = 3%: tìm mức nợ mà từ đó trở lên thì phình', ps === 0 && r === 2 && g === 3 && b >= 115 && grow > 0], ['Nợ 150%: đổi thặng dư để nợ co lại, r và g như cũ', b === 150 && r === 2 && g === 3 && grow < -0.05], ['Thâm hụt đều đặn mà nợ vẫn dừng lại dưới 90%', ps < 0 && z > 0 && z < 90]]} />
  );
}

export function CurrentLab() {
  const [r, setR] = useState(4), [dS, setS] = useState(0), [dI, setI] = useState(0);
  const S = M.saving(r, dS), I = M.investing(r, dI), ca = S - I, home = M.homeRate(dS, dI);
  return (
    <Lab title="Vay hay cho thế giới vay" hint="Nước nhỏ chấp nhận lãi suất thế giới. Tiết kiệm trong nước dư thì đem cho vay, thiếu thì đi vay."
      plot={<Plane title="Tiết kiệm, đầu tư và lãi suất thế giới" x={[0, 45]} y={[0, 10]} sx={10} sy={2} xLabel="% GDP" yLabel="Lãi suất thực (%)" right={24}>{(p) => <>
        {(dS !== 0 || dI !== 0) && <>{p.line([[M.saving(0), 0], [M.saving(10), 10]], 'c3', true)}{p.line([[M.investing(0), 0], [M.investing(10), 10]], 'c1', true)}</>}
        {p.line([[M.saving(0, dS), 0], [M.saving(10, dS), 10]], 'c3')}{p.line([[M.investing(0, dI), 0], [M.investing(10, dI), 10]], 'c1')}{p.line([[0, r], [45, r]], 'c4')}
        {Math.abs(ca) > 0.1 && p.line([[I, r], [S, r]], ca < 0 ? 'bad' : 'c2')}{p.dot(S, r, 'c3')}{p.dot(I, r, 'c1')}
        {p.text(M.saving(10, dS), 9.4, 'Tiết kiệm', false, M.saving(10, dS) > 24 ? 'start' : 'end')}{p.text(M.investing(10, dI) + 1, 9.4, 'Đầu tư')}{p.text(0.6, r + 0.25, 'Lãi suất thế giới')}
        {Math.abs(ca) > 0.6 && p.text((S + I) / 2, r > 1 ? r - 0.75 : r + 0.4, ca < 0 ? 'đi vay' : 'cho vay', true, 'middle')}
      </>}</Plane>}
      controls={<><Slider label="Lãi suất thế giới" value={r} set={setR} min={0} max={8} step={0.5} unit="%" /><Slider label="Tiết kiệm trong nước đổi" value={dS} set={setS} min={-6} max={6} unit="% GDP" /><Slider label="Cơ hội đầu tư đổi" value={dI} set={setI} min={-6} max={10} unit="% GDP" /></>}
      stats={[['Cán cân vãng lai', `${signed(ca)}% GDP`, ca < 0 ? 'bad' : 'c2'], ['Tiết kiệm', fmt(S), 'c3'], ['Đầu tư', fmt(I), 'c1'], ['Lãi suất nếu đóng cửa', pct(home)]]}
      goals={[['Đi vay vì có nhiều cơ hội đầu tư, tiết kiệm không giảm', dI > 0 && dS === 0 && ca <= -5], ['Đi vay vì chính phủ và dân tiêu nhiều hơn', dS < 0 && dI === 0 && ca <= -5], ['Không đổi gì trong nước, làm nước này thành chủ nợ', dS === 0 && dI === 0 && ca > 2]]} />
  );
}

export function OvershootLab() {
  const [m, setM] = useState(5), [d, setD] = useState(2), [st, setSt] = useState(0.7);
  const path = [0, ...Array.from({ length: 13 }, (_, t) => M.overshoot(m, d, st, t))], first = path[1];
  return (
    <Lab title="Tỷ giá nhảy quá đà" hint="Năm 1, ngân hàng trung ương nới tiền. Lâu dài đồng tiền yếu đi đúng một mức. Nhưng trước mắt lãi suất trong nước thấp hơn nước ngoài."
      plot={<Time title="Đồng tiền sau khi nới tiền" to={12} sx={2} sy={5} y={[-25, 5]} xLabel="Năm" yLabel="Giá đồng nội tệ (% so với trước)" lines={[{ data: Array(14).fill(-m), tone: 'mute', dash: true, label: 'Lâu dài' }, { data: path, tone: 'c1', label: 'Đồng nội tệ' }]} />}
      controls={<><Slider label="Lâu dài yếu đi" value={m} set={setM} min={0} max={10} unit="%" /><Slider label="Năm đầu lãi suất thấp hơn nước ngoài" value={d} set={setD} min={0} max={4} step={0.5} unit="điểm" /><Slider label="Mỗi năm khoảng cách lãi còn lại" value={st} set={setSt} min={0} max={0.8} step={0.1} /></>}
      stats={[['Nhảy ngay năm đầu', `${signed(first)}%`, 'c1'], ['Quá đà', `${fmt(-first - m, 1)} điểm`], ['Từ năm 2, đồng tiền', d === 0 ? 'đứng yên' : 'lên dần']]}
      goals={[['Làm đồng tiền tới thẳng mức lâu dài, không quá đà', m > 0 && d === 0], ['Lãi suất chỉ lệch đúng một năm: quá đà bao nhiêu?', d > 0 && st === 0], ['Lâu dài chỉ yếu 5% mà năm đầu sụt hơn 15%', m === 5 && first < -15]]} />
  );
}

export function AttackLab() {
  const [R, setR] = useState(40), [mu, setMu] = useState(5), [a, setA] = useState(2);
  const o = M.attack(R, mu, a), X = 16;
  return (
    <Lab title="Ngày dự trữ bốc hơi" hint="Chính phủ in tiền trả thâm hụt trong khi hứa giữ tỷ giá. Mỗi năm mất bấy nhiêu dự trữ. Người giữ tiền biết trước đoạn kết."
      plot={<Plot title="Dự trữ ngoại tệ và cuộc tấn công" xMax={X} yMax={70} xLabel="Năm" yLabel="Dự trữ (% lượng tiền)">
        {o.at > 0 && <Area tone="c3" label="Dự trữ" pts={[[0, 0], [0, R], [o.at, o.jump], [o.at, 0]]} />}<Curve fn={(t) => R - mu * t} from={o.at} to={Math.min(X, o.naive)} tone="mute" dash />
        <Curve fn={(t) => R - mu * t} to={Math.max(0.01, o.at)} tone="c3" /><Curve fn={(t) => o.jump * (1 - (t - o.at) / 0.04)} from={o.at} to={o.at + 0.04} tone="bad" />
        {o.at <= X && <Dot x={o.at} y={o.jump} tone="bad" label={`năm ${fmt(o.at)}: mất ${fmt(o.jump, 0)}`} />}{o.naive <= X && <Dot x={o.naive} y={0.01} guide={false} label="nếu không ai chạy" />}
      </Plot>}
      controls={<><Slider label="Dự trữ lúc đầu" value={R} set={setR} min={10} max={60} step={5} unit="% lượng tiền" /><Slider label="Mỗi năm in thêm" value={mu} set={setMu} min={4} max={15} unit="% lượng tiền" /><Slider label="Dân bỏ tiền nhanh khi sợ mất giá" value={a} set={setA} min={0} max={4} step={0.5} /></>}
      stats={[['Bị tấn công năm', fmt(o.at), 'bad'], ['Mất trong một ngày', `${fmt(o.jump, 0)}% lượng tiền`, 'bad'], ['Tự cạn vào năm', fmt(o.naive)]]}
      goals={[['Dự trữ còn từ 20 trở lên mà vẫn sập trong một ngày', o.jump >= 20 && o.at > 0], ['Giữ chính sách in tiền 5%, chỉ thêm dự trữ: trụ được tới năm 10', mu === 5 && a === 2 && o.at >= 10], ['Sập ngay từ ngày đầu dù vẫn còn dự trữ', o.at === 0]]} />
  );
}

export function RunLab() {
  const [f, setF] = useState(40), [c1, setC1] = useState(1.2), [R, setR] = useState(1.5);
  const at = Math.min(100, M.runPoint(c1, R)), wait = M.waitPay(f, c1, R), broke = c1 > 1 ? 100 / c1 : 100;
  return (
    <Lab title="Chờ hay chạy?" hint="100 người, mỗi người gửi $1. 25 người thật sự cần tiền sớm. Còn bạn không cần gấp: người khác rút càng nhiều, phần để lại cho bạn càng ít."
      plot={<Plot title="Phần của người chờ" xMax={100} yMax={2} xLabel="Số người rút sớm" yLabel="Mỗi người nhận ($)" probe={(x) => [['người rút', fmt(x, 0)], ['người chờ nhận', `$${fmt(M.waitPay(x, c1, R), 2)}`]]}>
        <Area tone="bad" pts={[[at, 0], [100, 0], [100, 2], [at, 2]]} label={at < 82 ? 'nên chạy' : ''} /><Curve fn={(x) => M.waitPay(x, c1, R)} tone="c1" to={99.9} />
        <Curve fn={(x) => (x <= broke ? c1 : (100 / x))} tone="c2" label="Rút sớm" dy={-2} /><Curve fn={(x) => M.waitPay(x, c1, R)} to={Math.min(12, at)} tone="c1" />
        <Dot x={f} y={wait} label={`chờ: $${fmt(wait, 2)}`} />
      </Plot>}
      controls={<><Slider label="Số người rút sớm" value={f} set={setF} min={25} max={95} step={5} unit="người" /><Slider label="Ngân hàng hứa trả người rút sớm" value={c1} set={setC1} min={1} max={1.4} step={0.05} unit="$" /><Slider label="Để lại tới cuối, $1 thành" value={R} set={setR} min={1.2} max={1.8} step={0.1} unit="$" /></>}
      stats={[['Chờ thì nhận', `$${fmt(wait, 2)}`, 'c1'], ['Rút sớm nhận', `$${fmt(f <= broke ? c1 : 100 / f, 2)}`, 'c2'], ['Nên', wait >= (f <= broke ? c1 : 100 / f) - 1e-9 ? 'chờ' : 'chạy']]}
      goals={[['Đúng 25 người rút: chờ được nhiều hơn', f === 25 && wait > c1], ['Cùng ngân hàng đó (1,2 và 1,5), tìm số người rút làm bạn cũng phải chạy', c1 === 1.2 && R === 1.5 && f > 50], ['Chọn lời hứa mà không bao giờ có hoảng loạn', c1 === 1]]} />
  );
}

export function FireLab() {
  const [sh, setSh] = useState(2), [lev, setLev] = useState(10), [im, setIm] = useState(0.04);
  const o = M.fireSale(sh, lev, im), eq = 100 / lev, dead = o.path.findIndex((x) => 100 - x >= eq);
  return (
    <Lab title="Bán tháo dây chuyền" hint="Giá tài sản rơi một chút. Mọi ngân hàng bán bớt để giữ đòn bẩy cũ. Bán làm giá rơi thêm, và lại phải bán."
      plot={<Plane title="Giá tài sản qua từng vòng bán" x={[0, 12]} y={[70, 102]} sx={2} sy={5} xLabel="Vòng bán" yLabel="Giá tài sản (trước đó = 100)" right={24}>{(p) => <>
        {p.line([[0, 100 - sh], [12, 100 - sh]], 'mute', true)}{100 - eq > 70 && <>{p.line([[0, 100 - eq], [12, 100 - eq]], 'bad', true)}{p.text(0.2, 100 - eq + (eq - sh < 1.6 && eq > sh ? -1.9 : 0.6), 'dưới đây ngân hàng hết vốn')}</>}
        {p.line(o.path.map((v, i): [number, number] => [i, v]), 'c1')}{o.path.map((v, i) => v >= 70 && <circle key={i} className="dot c1" cx={p.X(i)} cy={p.Y(v)} r={3.5} />)}{p.text(11.8, 100 - sh + 0.6, 'chỉ cú sốc đầu', false, 'end')}
      </>}</Plane>}
      controls={<><Slider label="Giá rơi lúc đầu" value={sh} set={setSh} min={0.5} max={5} step={0.5} unit="%" /><Slider label="Đòn bẩy (tài sản ÷ vốn chủ)" value={lev} set={setLev} min={4} max={25} /><Slider label="Bán 1% tài sản làm giá rơi thêm" value={im} set={setIm} min={0} max={0.1} step={0.01} unit="%" /></>}
      stats={[['Tổng cộng giá rơi', o.lost >= 60 ? 'trên 60%' : pct(o.lost), 'c1'], ['Gấp cú sốc đầu', `${fmt(o.lost / sh, 1)} lần`], ['Vốn chủ', dead >= 0 ? `hết sau vòng ${dead}` : `còn ${pct((o.equity / eq) * 100, 0)}`, 'bad']]}
      goals={[['Giá chỉ rơi 2% lúc đầu mà ngân hàng hết sạch vốn', sh === 2 && dead >= 0], ['Cú sốc 5% mà vẫn còn hơn nửa vốn', sh === 5 && o.equity / eq > 0.5], ['Không ai phải bán đổ: tổng giá rơi đúng bằng cú sốc đầu', im === 0]]} />
  );
}
