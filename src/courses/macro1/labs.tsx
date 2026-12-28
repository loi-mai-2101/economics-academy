// Đồ thị ngắn hạn: đo lường, việc làm, chi tiêu, tiền, IS–LM. Màu: c1 sản lượng, việc làm · c2 giá, lạm phát, chi tiêu · c3 nhà nước · c4 lãi suất, ngân hàng trung ương.
import { useState } from 'react';
import * as M from './model';
import { Choice, Curve, Dot, Lab, Plot, Slider, fmt } from '../../labs/kit';
import { ZPlot } from './zoom';

/** Đường nối các giá trị theo năm. */
export const series = (v: number[]) => (t: number) => { const i = Math.min(v.length - 1, Math.floor(t + 1e-9)), j = Math.min(v.length - 1, i + 1); return v[i] + (v[j] - v[i]) * (t - i); };
export const pct = (n: number, d = 1) => `${fmt(n, d)}%`;

export function GdpLab() {
  const [g, setG] = useState(2), [p, setP] = useState(5);
  const at = (t: number) => M.growPath(g, p, t), e = at(10);
  return (
    <Lab title="Tăng thật hay chỉ tăng giá?" hint="Đổi sản lượng và giá mỗi năm. So hai đường sau 10 năm, năm đầu lấy mốc 100."
      plot={<Plot title="GDP danh nghĩa và GDP thực" xMax={10} yMax={300} xLabel="Năm" yLabel="GDP (năm đầu = 100)" probe={(t) => [['năm', fmt(t, 0)], ['danh nghĩa', fmt(at(t).nominal, 0)], ['thực', fmt(at(t).real, 0)]]}>
        <Curve fn={(t) => at(t).nominal} tone="c2" label="Danh nghĩa" dy={p > 0 ? -4 : 8} /><Curve fn={(t) => at(t).real} tone="c1" label="Thực" dy={p > 0 ? 8 : -4} />
      </Plot>}
      controls={<><Slider label="Sản lượng tăng mỗi năm" value={g} set={setG} min={-4} max={6} unit="%" /><Slider label="Giá tăng mỗi năm" value={p} set={setP} min={-3} max={5} unit="%" /></>}
      stats={[['Danh nghĩa sau 10 năm', fmt(e.nominal, 0), 'c2'], ['Thực sau 10 năm', fmt(e.real, 0), 'c1']]}
      goals={[['Danh nghĩa tăng nhưng thực lại giảm', e.nominal > 101 && e.real < 99], ['Làm hai đường trùng nhau', p === 0], ['Thực tăng mà danh nghĩa gần như đứng yên', e.real > 105 && Math.abs(e.nominal - 100) < 2]]} />
  );
}

const HOMES = { avg: ['Hộ trung bình', [35, 15, 5, 45]], student: ['Anna, thuê nhà', [55, 20, 0, 25]], driver: ['Ben, lái xe đi làm', [25, 15, 20, 40]] } as const;
export function BasketLab() {
  const [who, setWho] = useState<keyof typeof HOMES>('avg'), [rent, setR] = useState(4), [food, setF] = useState(4), [gas, setGas] = useState(20);
  const rises = [rent, food, gas, 2], names = ['Nhà ở', 'Ăn uống', 'Xăng', 'Thứ khác'], of = (k: keyof typeof HOMES) => M.basket([...HOMES[k][1]], rises), mine = of(who), avg = of('avg');
  const parts = HOMES[who][1].map((w, i) => (w * rises[i]) / 100), top = Math.max(4, ...parts.map(Math.abs));
  return (
    <Lab title="Lạm phát của riêng bạn" hint="Mỗi thanh là phần mà một khoản chi góp vào lạm phát của hộ đang chọn. “Thứ khác” luôn tăng 2%."
      controls={<><Choice label="Chọn hộ" value={who} set={setWho} options={[['avg', 'Trung bình'], ['student', 'Anna'], ['driver', 'Ben']]} /><Slider label="Tiền nhà tăng" value={rent} set={setR} min={0} max={12} unit="%" /><Slider label="Đồ ăn tăng" value={food} set={setF} min={0} max={12} unit="%" /><Slider label="Xăng tăng" value={gas} set={setGas} min={-20} max={40} step={5} unit="%" /></>}
      stats={[[`Lạm phát của ${who === 'avg' ? 'hộ trung bình' : who === 'student' ? 'Anna' : 'Ben'}`, pct(mine), 'c2'], ['CPI (hộ trung bình)', pct(avg)]]}
      goals={[['Làm Ben thấy lạm phát cao hơn Anna từ 3 điểm', of('driver') - of('student') >= 3 - 1e-9], ['Làm Anna thấy lạm phát cao hơn Ben từ 2 điểm', of('student') - of('driver') >= 2 - 1e-9], ['Xăng tăng 40% mà CPI vẫn dưới 4%', gas === 40 && avg < 4]]}>
      <div className="hbars">
        <div className="hb"><span className="hb-n">{HOMES[who][0]}: góp vào lạm phát</span>
          {names.map((n, i) => <div className="hb-r" key={n} style={{ gridTemplateColumns: '128px minmax(0,1fr) 84px' }}><span>{n} ({HOMES[who][1][i]}%)</span><i className={`bar ${parts[i] < 0 ? 'mute' : 'c2'}`} style={{ width: `${(Math.abs(parts[i]) / top) * 100}%`, minWidth: 2, background: parts[i] < 0 ? undefined : 'var(--c2)' }} /><b>{fmt(parts[i], 2)} điểm</b></div>)}
        </div>
        <p className="lab-note">Số trong ngoặc: khoản đó chiếm bao nhiêu phần tiền tiêu của hộ. Số liệu giả định.</p>
      </div>
    </Lab>
  );
}

export function WspsLab() {
  const [m, setM] = useState(25), [z, setZ] = useState(0);
  const u = M.naturalU(m, z), w = M.ps(m);
  return (
    <Lab title="Thất nghiệp tự nhiên nằm ở đâu?" hint="Hai đường gặp nhau ở mức thất nghiệp mà lương người lao động đòi vừa bằng lương hãng trả được."
      plot={<Plot title="Đường đặt lương và đường đặt giá" xMax={14} yMax={1} xLabel="Thất nghiệp (%)" yLabel="Lương thực (mua được bao nhiêu hàng mỗi giờ)" probe={(x) => [['thất nghiệp', pct(x)], ['lương được đòi', fmt(M.ws(x, z), 2)], ['lương hãng trả được', fmt(w, 2)]]}>
        <Curve fn={(x) => M.ws(x, z)} tone="c1" label="Đặt lương" dy={6} /><Curve fn={() => w} tone="c2" label="Đặt giá" dy={-4} />
        {(m !== 25 || z !== 0) && <Dot x={5} y={0.8} guide={false} label="Lúc đầu" />}
        <Dot x={u} y={w} label={`uₙ = ${pct(u)}`} />
      </Plot>}
      controls={<><Slider label="Mức cộng giá trên chi phí lương" value={m} set={setM} min={10} max={40} unit="%" /><Slider label="Sức mặc cả của người lao động" value={z} set={setZ} min={-3} max={5} /></>}
      stats={[['Thất nghiệp tự nhiên', pct(u), 'c1'], ['Lương thực', fmt(w, 2), 'c2']]}
      goals={[['Đưa thất nghiệp tự nhiên xuống dưới 3%', u < 3], ['Tăng lương thực mà không đổi sức mặc cả', z === 0 && w > 0.82], ['Sức mặc cả ở mức 4 mà thất nghiệp vẫn khoảng 5%', z === 4 && Math.abs(u - 5) < 0.35]]} />
  );
}

export function CrossLab() {
  const [c1, setC] = useState(0.6), [G, setG] = useState(200), [T, setT] = useState(200);
  const m = { ...M.BASE, c1, G, T }, Y = M.crossY(m), k = M.multiplier(c1);
  return (
    <Lab title="Chi tiêu tạo ra thu nhập" hint="Đường 45° là chỗ chi tiêu bằng sản lượng. Kinh tế dừng ở giao điểm."
      plot={<Plot title="Giao điểm Keynes" xMax={2000} yMax={2000} xLabel="Sản lượng, cũng là thu nhập (tỷ $)" yLabel="Tổng chi tiêu (tỷ $)" probe={(x) => [['sản lượng', fmt(x, 0)], ['mọi người muốn chi', fmt(M.demand(m, x), 0)]]}>
        <Curve fn={(x) => x} tone="mute" label="45°" /><Curve fn={(x) => M.demand(m, x)} tone="c2" label="Chi tiêu" dy={4} />
        {Math.abs(Y - 1000) > 5 && <Dot x={1000} y={1000} guide={false} tone="c1" />}
        <Dot x={Y} y={Y} tone="c1" label={`Y = ${fmt(Y, 0)}`} />
      </Plot>}
      controls={<><Slider label="Mỗi $1 thu nhập thêm thì tiêu (c₁)" value={c1} set={setC} min={0.4} max={0.75} step={0.05} /><Slider label="Chính phủ mua hàng (G)" value={G} set={setG} min={100} max={300} step={10} /><Slider label="Thuế (T)" value={T} set={setT} min={100} max={300} step={10} /></>}
      stats={[['Sản lượng Y', fmt(Y, 0), 'c1'], ['Số nhân', fmt(k, 2)], ['Thâm hụt (G − T)', fmt(G - T, 0), 'c3']]}
      goals={[['Giữ c₁ = 0,6. Tăng G để Y đúng bằng 1.100', c1 === 0.6 && T === 200 && Math.abs(Y - 1100) < 0.5], ['Tăng G và T bằng nhau mà Y vẫn tăng', G === T && G > 200 && c1 === 0.6], ['Làm số nhân bằng 4', Math.abs(k - 4) < 0.01]]} />
  );
}

export function BankLab() {
  const [loans, setL] = useState(100), [loss, setLoss] = useState(0);
  const b = M.bank(loans, loss), S = 1.05, H = 236, h = (v: number) => Math.max(0, v * S);
  const box = (x: number, top: number, v: number, cls: string, name: string) => v > 0 && <g><rect className={`fl ${cls}`} style={cls === 'c4' ? { fill: 'var(--c4)' } : undefined} x={x} y={top} width={150} height={h(v)} rx={3} /><text className={h(v) > 15 ? 'lbl strong' : 'lbl'} style={h(v) > 15 ? { stroke: 'none' } : undefined} x={h(v) > 15 ? x + 10 : x + 158} y={top + h(v) / 2 + 5}>{name} {fmt(v)}</text></g>;
  const sunk = b.equity < 0, base = H - 6, eq = Math.max(0, b.equity);
  return (
    <Lab title="Bảng cân đối của một ngân hàng" hint="Cho vay thêm thì hai cột cùng cao lên. Vay không trả thì chỉ cột trái tụt, vốn chủ phải gánh. Đơn vị: triệu $."
      controls={<><Slider label="Tiền cho vay" value={loans} set={setL} min={20} max={180} step={10} unit="triệu $" /><Slider label="Phần vay không trả" value={loss} set={setLoss} min={0} max={15} unit="%" /></>}
      stats={[['Tiền gửi (là tiền của dân)', fmt(b.deposits, 0), 'c1'], ['Vốn chủ còn lại', fmt(b.equity), 'c3'], ['Tài sản gấp mấy lần vốn chủ', b.equity > 0 ? `${fmt((b.reserves + b.loans) / b.equity)} lần` : 'vỡ nợ']]}
      goals={[['Tạo thêm 50 triệu tiền gửi so với lúc đầu', b.deposits === 160], ['Chỉ 6% vay hỏng mà ngân hàng mất sạch vốn', loss <= 6 && b.equity <= 0], ['Vay hỏng 15% mà ngân hàng vẫn sống', loss === 15 && b.equity > 0]]}>
      <div className="plot"><svg viewBox={`0 0 480 ${H + 24}`} role="img" aria-label={`Tài sản: dự trữ ${fmt(b.reserves)}, cho vay ${fmt(b.loans)}. Nợ: tiền gửi ${fmt(b.deposits)}, vốn chủ ${fmt(b.equity)}.`}>
        <text className="lbl strong" x={10} y={16}>Ngân hàng có</text><text className="lbl strong" x={220} y={16}>Ngân hàng nợ</text>
        {box(10, base - h(b.loans), b.loans, 'c2', 'Cho vay')}{box(10, base - h(b.loans) - h(20) - 2, 20, 'c4', 'Dự trữ')}
        {box(220, base - h(b.deposits), b.deposits, 'c1', 'Tiền gửi')}{box(220, base - h(b.deposits) - h(eq) - 2, eq, 'c3', 'Vốn chủ')}
        <path className="ax" d={`M4 ${base + 1}H476`} />{sunk && <text className="lbl strong" x={10} y={H + 16}>Vỡ nợ: có ít hơn nợ {fmt(-b.equity)}</text>}
      </svg></div>
    </Lab>
  );
}

export function MoneyLab() {
  const [Y, setY] = useState(1000), [i, setI] = useState(2);
  const q = M.moneyDemand(Y, i);
  return (
    <Lab title="Chọn lãi suất, tiền tự chạy theo" hint="Đường dốc xuống là lượng tiền người ta muốn giữ. Ngân hàng trung ương chọn lãi suất rồi cấp đủ tiền cho mức đó."
      plot={<Plot title="Thị trường tiền" xMax={900} yMax={10} xLabel="Lượng tiền (tỷ $)" yLabel="Lãi suất (%)" probe={(x) => [['lượng tiền', fmt(x, 0)], ['lãi suất khớp', pct(Math.max(0, M.moneyRate(Y, x)))]]}>
        <Curve fn={(x) => M.moneyRate(Y, x)} from={1} tone="c1" label="Cầu tiền" dy={-12} /><Curve fn={() => i} tone="c4" label="Lãi suất" dy={-4} />
        {(Y !== 1000 || i !== 2) && <><Curve fn={(x) => M.moneyRate(1000, x)} from={1} tone="c1" dash /><Dot x={500} y={2} guide={false} tone="c1" /></>}
        <Dot x={q} y={i} label={`${fmt(q, 0)} tỷ`} />
      </Plot>}
      controls={<><Slider label="Lãi suất do NHTW chọn" value={i} set={setI} min={0} max={8} step={0.5} unit="%" /><Slider label="Thu nhập cả nước" value={Y} set={setY} min={700} max={1400} step={50} unit="tỷ $" /></>}
      stats={[['Lượng tiền phải cấp', `${fmt(q, 0)} tỷ $`], ['So với ban đầu', q > 500.5 ? 'nhiều hơn' : q < 499.5 ? 'ít hơn' : 'như cũ']]}
      goals={[['Tăng lãi suất và xem lượng tiền giảm dưới 400', i > 2 && q < 400], ['Kinh tế lớn lên 1.200 tỷ, giữ lãi suất 2%', Y === 1200 && i === 2], ['Kinh tế lớn lên 1.250 tỷ mà lượng tiền vẫn là 500', Y === 1250 && Math.abs(q - 500) < 1]]} />
  );
}

export function IslmLab() {
  const [i, setI] = useState(2), [dG, setG] = useState(0), [mood, setMood] = useState(0);
  const Y = M.isY(i, dG, 0, mood), inv = 180 - 10 * i + mood;
  return (
    <Lab title="Bàn điều khiển IS–LM" hint="Đường IS dịch khi chi tiêu đổi. Đường LM nằm ngang ở lãi suất mà ngân hàng trung ương chọn."
      plot={<ZPlot title="Mô hình IS–LM" x={[600, 1400]} ticks={[600, 800, 1000, 1200, 1400]} yMax={8} xLabel="Sản lượng (tỷ $)" yLabel="Lãi suất (%)" probe="tỷ $ sản lượng trên IS"
        lines={[...(dG !== 0 || mood !== 0 ? [{ fn: (r: number) => M.isY(r), tone: 'c1' as const, dash: true }] : []), { fn: (r) => M.isY(r, dG, 0, mood), tone: 'c1', label: 'IS' }]}
        level={{ y: i, label: 'LM' }} dots={[...(Math.abs(Y - 1000) > 3 || i !== 2 ? [{ x: 1000, y: 2, old: true }] : []), { x: Y, y: i, label: `Y = ${fmt(Y, 0)}` }]} />}
      controls={<><Slider label="Lãi suất" value={i} set={setI} min={0} max={6} step={0.5} unit="%" /><Slider label="Chính phủ mua thêm" value={dG} set={setG} min={-60} max={60} step={5} unit="tỷ $" /><Slider label="Hãng đầu tư thêm vì lạc quan" value={mood} set={setMood} min={-60} max={60} step={5} unit="tỷ $" /></>}
      stats={[['Sản lượng', fmt(Y, 0), 'c1'], ['Đầu tư', fmt(inv, 0), 'c2'], ['Chính phủ mua', fmt(200 + dG, 0), 'c3']]}
      goals={[['Hãng bi quan, cắt 20 tỷ. Dùng lãi suất đưa Y về 1.000', mood === -20 && dG === 0 && Math.abs(Y - 1000) < 1], ['Giảm chi tiêu công mà Y vẫn 1.000, đầu tư tăng', dG < 0 && Math.abs(Y - 1000) < 1 && inv > 160], ['Cùng lúc mở rộng tài khoá và thắt chặt tiền tệ, Y đứng yên', dG > 0 && i > 2 && mood === 0 && Math.abs(Y - 1000) < 1]]} />
  );
}

export function PhillipsLab() {
  const [mode, setMode] = useState<'adaptive' | 'anchored'>('anchored'), [u, setU] = useState(5);
  const path = M.phillipsPath(u, mode === 'adaptive', 8), end = path[8];
  return (
    <Lab title="Giữ thất nghiệp thấp mãi được không?" hint="Chọn mức thất nghiệp giữ suốt 8 năm. Thất nghiệp tự nhiên là 5%. Rồi đổi cách người dân đoán lạm phát."
      plot={<Plot title="Lạm phát theo năm" xMax={8} yMax={20} xLabel="Năm" yLabel="Lạm phát (%)" probe={(t) => [['năm', fmt(t, 0)], ['lạm phát', pct(series(path)(t))]]}>
        <Curve fn={() => 2} tone="mute" dash label="Lúc đầu" dy={8} /><Curve fn={series(path)} tone="c2" label="Lạm phát" dy={-6} />
        <Dot x={8} y={end} tone="c2" guide={false} />
      </Plot>}
      controls={<><Choice label="Người dân đoán lạm phát năm nay" value={mode} set={setMode} options={[['anchored', 'Luôn đoán 2%'], ['adaptive', 'Bằng năm ngoái']]} /><Slider label="Thất nghiệp" value={u} set={setU} min={3} max={7} step={0.25} unit="%" /></>}
      stats={[['Lạm phát sau 8 năm', end < 0 ? `${pct(end)} (giá giảm)` : pct(end), 'c2'], ['Mỗi năm', mode === 'anchored' || u === 5 ? 'đứng yên' : u < 5 ? 'tăng thêm' : 'giảm thêm']]}
      goals={[['Dân luôn đoán 2%: thất nghiệp 3% thì lạm phát là 4%', mode === 'anchored' && u === 3], ['Dân nhìn năm ngoái: làm lạm phát vượt 15%', mode === 'adaptive' && end > 15], ['Dân nhìn năm ngoái: tìm mức thất nghiệp để lạm phát đứng yên', mode === 'adaptive' && u === 5]]} />
  );
}

