// Đồ thị chương 1–6: người tiêu dùng, thời gian, rủi ro.
import { useState } from 'react';
import * as M from './model';
import { Area, Choice, Curve, Dot, Lab, Path, Plot, Slider, fmt } from '../../labs/kit';

const eq = (a: number, b: number, tol = 1e-6) => Math.abs(a - b) <= tol;

type Kind = 'cobb' | 'sub' | 'comp' | 'quasi';
export function PrefsLab() {
  const [k, setK] = useState<Kind>('cobb'), [t, setT] = useState(2), [up, setUp] = useState(0);
  // Đường gốc luôn đi qua (4, 4). `up` nâng điểm đang đứng lên một mức vui khác.
  const base = { cobb: (x: number) => 16 / x, sub: (x: number) => 8 - x, quasi: (x: number) => 4 + 6 * Math.log(4 / x), comp: () => 4 };
  const isC = k === 'comp', x = isC ? Math.max(4, t) : k === 'sub' ? Math.min(7, t) : t, y = (isC ? (t < 4 ? 4 + (4 - t) * 2 : 4) : base[k](x)) + up;
  const mrs = k === 'cobb' ? y / x : k === 'sub' ? 1 : k === 'quasi' ? 6 / x : 0;
  const curve = k === 'cobb' ? (v: number) => (x * y) / v : k === 'sub' ? (v: number) => x + y - v : (v: number) => y + 6 * Math.log(x / v);
  const level = Math.min(x, y);
  return (
    <Lab title="Bốn kiểu sở thích" hint="Đi dọc đường bàng quan, rồi cho người đó thêm y. Nhìn tỉ giá trong lòng (MRS) đổi hay không."
      plot={<Plot title="Đường bàng quan và MRS" xMax={14} yMax={16} xLabel="x" yLabel="y">
        {!isC && up > 0 && <Curve fn={base[k]} from={0.3} tone="mute" dash label="lúc đầu" dy={8} />}
        {isC ? <><Curve fn={() => level} from={level} tone="c2" label="Bàng quan" dy={-8} /><Area tone="c2" pts={[[level - 0.04, level], [level + 0.04, level], [level + 0.04, 16], [level - 0.04, 16]]} /></> : <Curve fn={curve} from={0.3} tone="c2" label="Bàng quan" dy={-8} />}
        {!isC && <Curve fn={(v) => y - mrs * (v - x)} from={Math.max(0, x - 2.5)} to={x + 2.5} tone="c4" dash label={`dốc ${fmt(mrs, 2)}`} dy={-14} />}
        <Dot x={x} y={y} label={`(${fmt(x)}; ${fmt(y)})`} />
      </Plot>}
      controls={<><Choice label="Kiểu sở thích" options={[['cobb', 'xy'], ['sub', 'x + y'], ['comp', 'min(x, y)'], ['quasi', '6 ln x + y']]} value={k} set={setK} /><Slider label="Đi dọc đường bàng quan" value={t} set={setT} min={1.5} max={10} step={0.5} /><Slider label="Cho thêm y" value={up} set={setUp} min={0} max={6} /></>}
      stats={[['MRS (y chịu bỏ cho mỗi x)', isC ? 'không có: phải đi theo bộ' : fmt(mrs, 2)]]}
      goals={[['Với xy, tìm chỗ MRS đúng bằng 1', k === 'cobb' && eq(mrs, 1)], ['Tìm kiểu cong mà cho thêm y, MRS vẫn đứng yên', k === 'quasi' && up >= 3], ['Tìm kiểu có MRS giống nhau ở mọi chỗ', k === 'sub' && t >= 4]]} />
  );
}

export function CornerLab() {
  const [inc, setI] = useState(12), [px, setP] = useState(2);
  const r = M.quasi(8, px, inc), u = 8 * Math.log(r.x) + r.y;
  return (
    <Lab title="Bao giờ thì bỏ hẳn một món?" hint="Ben có U = 8 ln x + y: x là buổi nhạc, y là tiền cho thứ khác. Bớt dần tiền của anh."
      plot={<Plot title="Nghiệm góc với sở thích tựa tuyến tính" xMax={14} yMax={20} xLabel="Buổi nhạc (x)" yLabel="Tiền cho thứ khác (y)">
        <Area tone="c1" label="Mua được" pts={[[0, 0], [0, inc], [inc / px, 0]]} />
        <Curve fn={(x) => inc - px * x} to={inc / px} tone="c1" label="Ngân sách" dy={-10} /><Curve fn={(x) => u - 8 * Math.log(x)} from={0.2} tone="c2" label="Bàng quan" dy={-24} />
        <Dot x={r.x} y={r.y} label={`${fmt(r.x)} buổi, còn $${fmt(r.y)}`} />
      </Plot>}
      controls={<><Slider label="Ngân sách" value={inc} set={setI} min={2} max={20} unit="$" /><Slider label="Giá mỗi buổi nhạc" value={px} set={setP} min={1} max={6} step={0.5} unit="$" /></>}
      stats={[['MRS tại giỏ chọn', fmt(r.mrs, 2), 'c2'], ['Giá mỗi buổi', fmt(px, 2), 'c1'], ['Tiền chi cho nhạc', `$${fmt(px * r.x)}`]]}
      goals={[['Tìm ngân sách mà y vừa chạm 0 nhưng MRS vẫn bằng giá', inc === 8], ['Làm MRS lớn hơn giá mà Ben vẫn hết cách đổi', r.mrs > px + 0.01], ['Khi ngân sách dư dả, đổi giá nhạc: tiền chi cho nhạc có đổi không?', inc >= 12 && px !== 2]]} />
  );
}

export function DualLab() {
  const [P, setP] = useState(2), [inc, setI] = useState(80), u = 20;
  const xm = M.cobb.x(P, inc), xh = M.cobb.xh(P, 1, u);
  return (
    <Lab title="Hai người, một mức giá" hint="Cả hai đều là Anna. Một người giữ nguyên tiền trong ví, người kia được bù hoặc bị rút tiền để luôn vui đúng 20."
      plot={<Plot title="Cầu Marshall và cầu Hicks" xMax={60} yMax={8} xLabel="Số buổi tập" yLabel="Giá mỗi buổi ($)" probe={(x) => (x < 4 ? null : [['buổi', fmt(x)], ['giá để giữ tiền mà mua chừng này', fmt(inc / 2 / x, 2)], ['giá để giữ vui mà mua chừng này', fmt((u / x) ** 2, 2)]])}>
        <Curve fn={(x) => inc / 2 / x} from={1} tone="c1" label="Marshall" dy={-14} /><Curve fn={(x) => (u / x) ** 2} from={2} tone="c3" label="Hicks" dy={0} />
        <Dot x={xm} y={P} tone="c1" label={fmt(xm)} /><Dot x={xh} y={P} tone="c3" label={fmt(xh)} guide={false} />
      </Plot>}
      controls={<><Slider label="Giá mỗi buổi" value={P} set={setP} min={1} max={7} step={0.5} unit="$" /><Slider label="Tiền trong ví (Marshall)" value={inc} set={setI} min={40} max={160} step={10} unit="$" /></>}
      stats={[['Giữ tiền: mua', `${fmt(xm)} buổi`, 'c1'], ['Giữ vui: mua', `${fmt(xh)} buổi`, 'c3'], ['Tiền cần để vui 20', `$${fmt(M.cobb.e(P, 1, u))}`]]}
      goals={[['Ví có $80: tìm giá mà hai người mua bằng nhau', inc === 80 && eq(xm, xh)], ['Giữ giá $1, chỉnh tiền trong ví cho hai người lại mua bằng nhau', P === 1 && eq(xm, xh)], ['Làm người giữ tiền mua ít hơn người giữ vui', xm < xh - 0.5]]} />
  );
}

export function SlutskyLab() {
  const [p1, setP] = useState(2), [how, setH] = useState<'hicks' | 'slutsky'>('hicks');
  const s = M.slutsky(4, p1, 1, 80, 0.5, how), sign = (v: number) => `${v > 0 ? '+' : ''}${fmt(v)} buổi`;
  return (
    <Lab title="Tách một thay đổi giá" hint="Giá lúc đầu $4. Kéo giá mới. A là giỏ cũ, C là giỏ mới, B là giỏ khi phần giàu lên đã bị lấy lại."
      plot={<Plot title="Hiệu ứng thay thế và thu nhập" xMax={60} yMax={90} xLabel="Số buổi tập (x)" yLabel="Tiền cho thứ khác (y)">
        <Curve fn={(x) => 80 - 4 * x} to={20} tone="mute" /><Curve fn={(x) => 80 - p1 * x} to={80 / p1} tone="c1" label="Giá mới" dy={-8} />
        <Curve fn={(x) => s.m - p1 * x} to={s.m / p1} tone="c1" dash label="Đã rút tiền" dy={-12} />
        <Curve fn={(x) => s.u0 ** 2 / x} from={3} tone="c2" label="vui cũ" dy={2} />
        <Dot x={s.x0} y={s.y0} label="A" /><Dot x={s.xc} y={s.yc} label="B" tone="c4" guide={false} /><Dot x={s.x1} y={s.y1} label="C" tone="c1" guide={false} />
      </Plot>}
      controls={<><Choice label="Cách rút tiền" options={[['hicks', 'Hicks: vui như cũ'], ['slutsky', 'Slutsky: đủ mua giỏ cũ']]} value={how} set={setH} /><Slider label="Giá mới" value={p1} set={setP} min={1} max={8} step={0.5} unit="$" /></>}
      stats={[['Thay thế (A → B)', sign(s.sub), 'c4'], ['Thu nhập (B → C)', sign(s.inc), 'c1'], ['Tiền cầm khi ở B', `$${fmt(s.m)}`]]}
      goals={[['Giá còn $1, tách theo Hicks: thu nhập gấp đôi thay thế', p1 === 1 && how === 'hicks'], ['Tìm cách tách làm hai phần bằng nhau', p1 !== 4 && eq(s.sub, s.inc)], ['Làm cả hai hiệu ứng cùng kéo số buổi xuống', s.sub < -0.1 && s.inc < -0.1]]} />
  );
}

export function WelfareLab() {
  const [p1, setP] = useState(2), [share, setS] = useState(50), [how, setH] = useState<'cv' | 'cs' | 'ev'>('cs');
  const a = share / 100, w = M.welfare(4, p1, 1, 80, a), ps = Array.from({ length: 31 }, (_, i) => p1 + ((4 - p1) * i) / 30);
  const q = { cs: (p: number) => M.cobb.x(p, 80, a), cv: (p: number) => M.cobb.xh(p, 1, w.u0, a), ev: (p: number) => M.cobb.xh(p, 1, w.u1, a) };
  const inv = (u: number) => (x: number) => (a / (1 - a)) * (u / x) ** (1 / (1 - a)), gap = (w.ev - w.cv) / w.cs;
  return (
    <Lab title="Ba cách đo lợi ích của một lần giảm giá" hint="Giá giảm từ $4. Mảng màu là diện tích bên trái đường cầu, giữa giá cũ và giá mới. Hai đường “vui cũ” và “vui mới” là cầu Hicks. Đổi thước đo để xem dùng đường nào."
      plot={<Plot title="CV, thặng dư và EV" xMax={50} yMax={5} xLabel="Lượng mua" yLabel="Giá ($)">
        <Area tone={how === 'cs' ? 'c1' : how === 'cv' ? 'c3' : 'c4'} label="Lợi ích" pts={[[0, 4], [0, p1], ...ps.map((p): [number, number] => [q[how](p), p])]} />
        <Curve fn={(x) => (a * 80) / x} from={0.5} tone="c1" label="Marshall" dy={-18} /><Curve fn={inv(w.u0)} from={0.5} tone="c3" label="vui cũ" dy={2} /><Curve fn={inv(w.u1)} from={0.5} tone="c4" label="vui mới" dy={-10} />
        <Curve fn={() => 4} tone="mute" dash /><Curve fn={() => p1} tone="mute" dash />
      </Plot>}
      controls={<><Choice label="Thước đo" options={[['cv', 'CV'], ['cs', 'Thặng dư'], ['ev', 'EV']]} value={how} set={setH} /><Slider label="Giá mới" value={p1} set={setP} min={1} max={3.5} step={0.5} unit="$" /><Slider label="Món này chiếm" value={share} set={setS} min={10} max={50} step={10} unit="% ngân sách" /></>}
      stats={[['CV', `$${fmt(w.cv)}`, 'c3'], ['Thặng dư', `$${fmt(w.cs)}`, 'c1'], ['EV', `$${fmt(w.ev)}`, 'c4'], ['EV hơn CV', `${fmt(gap * 100, 0)}% thặng dư`]]}
      goals={[['Giá xuống $1, làm ba con số lệch nhau dưới 15%', p1 === 1 && gap < 0.15], ['Món chiếm nửa ngân sách, vẫn làm chúng lệch dưới 15%', share === 50 && gap < 0.15], ['Xem lần lượt CV hoặc EV khi giá xuống $1', p1 === 1 && how !== 'cs']]} />
  );
}

export function WorkLab() {
  const [w, setW] = useState(20), [V, setV] = useState(0), [s, setS] = useState<'0.3' | '1' | '2'>('1');
  const k = Number(s), r = M.labour(w, V, k), supply = (v: number) => Array.from({ length: 111 }, (_, i): [number, number] => [M.labour(5 + i / 2, v, k).work, 5 + i / 2]);
  return (
    <Lab title="Lương tăng thì làm thêm hay nghỉ thêm?" hint="Chọn xem tiền và giờ nghỉ dễ thay nhau tới đâu, rồi kéo lương. Lương nằm ở trục dọc: đi lên theo đường là lương tăng, sang phải là làm nhiều giờ hơn."
      plot={<Plot title="Cung lao động" xMax={16} yMax={60} xLabel="Giờ làm mỗi ngày" yLabel="Lương ($/giờ)">
        {V > 0 && <Path pts={supply(0)} tone="mute" dash label="V = 0" dx={16} dy={48} />}<Path pts={supply(V)} tone="c1" label="Cung lao động" />
        <Dot x={r.work} y={w} label={`${fmt(r.work)} giờ`} />
      </Plot>}
      controls={<><Choice label="Tiền và giờ nghỉ" options={[['0.3', 'Khó thay'], ['1', 'Vừa: c·n'], ['2', 'Dễ thay']]} value={s} set={setS} /><Slider label="Lương" value={w} set={setW} min={10} max={60} step={5} unit="$/giờ" /><Slider label="Thu nhập không do làm (V)" value={V} set={setV} min={0} max={160} step={20} unit="$/ngày" /></>}
      stats={[['Giờ làm', fmt(r.work)], ['Giờ nghỉ', fmt(r.rest)], ['Tiền tiêu mỗi ngày', `$${fmt(r.c, 0)}`]]}
      goals={[['Khó thay, V = 160: tìm mức lương mà đường cung bắt đầu bẻ ngược', k < 1 && V === 160 && (w === 15 || w === 20)], ['Với c·n, làm đường cung dốc lên', k === 1 && V > 0], ['Làm người này nghỉ hẳn, không đi làm', r.work === 0]]} />
  );
}

export function SavingLab() {
  const [m1, setM] = useState(80), [r, setR] = useState(10), [b, setB] = useState(1);
  const m2 = 55, t = M.twoPeriod(m1, m2, r / 100, b), U = Math.log(t.c1) + b * Math.log(t.c2);
  return (
    <Lab title="Ben để dành hay đi vay?" hint="Năm sau anh kiếm $55 nghìn. Đổi lương năm nay, lãi suất và độ kiên nhẫn. Điểm L là khi kiếm bao nhiêu tiêu bấy nhiêu."
      plot={<Plot title="Tiêu dùng hai năm" xMax={140} yMax={160} xLabel="Tiêu năm nay (nghìn $)" yLabel="Tiêu năm sau (nghìn $)" probe={(x) => { const y = (t.W - x) * (1 + r / 100); return y < 0 ? null : [['tiêu năm nay', fmt(x)], ['còn cho năm sau', fmt(y)]]; }}>
        <Curve fn={(x) => (t.W - x) * (1 + r / 100)} to={t.W} tone="c1" label="Ngân sách" dy={-10} /><Curve fn={(x) => Math.exp((U - Math.log(x)) / b)} from={8} tone="c2" label="Bàng quan" dy={-4} />
        <Dot x={m1} y={m2} label="L" guide={false} /><Dot x={t.c1} y={t.c2} tone="c2" label={`tiêu ${fmt(t.c1)}; ${fmt(t.c2)}`} />
      </Plot>}
      controls={<><Slider label="Lương năm nay" value={m1} set={setM} min={20} max={100} step={5} unit="nghìn $" /><Slider label="Lãi suất" value={r} set={setR} min={0} max={20} unit="%" /><Slider label="Coi trọng năm sau (β)" value={b} set={setB} min={0.8} max={1} step={0.05} /></>}
      stats={[[t.save >= 0 ? 'Để dành' : 'Vay', `${fmt(Math.abs(t.save))} nghìn $`], ['β(1 + r)', fmt(b * (1 + r / 100), 2)], ['Tiêu năm sau ÷ năm nay', fmt(t.c2 / t.c1, 2)]]}
      goals={[['Làm Ben chuyển sang đi vay', t.save < -0.5], ['Làm hai năm tiêu gần như bằng nhau', Math.abs(t.c2 / t.c1 - 1) < 0.006], ['Có lãi suất từ 10% mà Ben vẫn không vay cũng không để dành', r >= 10 && Math.abs(t.save) < 0.5]]} />
  );
}

export function RiskLab() {
  const [d, setD] = useState(40), [g, setG] = useState(0.5);
  const lo = 104 - d, hi = 104 + d, r = M.risk(lo, hi, 0.5, g), a = M.crra(8, g), z = M.crra(200, g), n = (w: number) => ((M.crra(w, g) - a) / (z - a)) * 100;
  const chord = (w: number) => n(lo) + ((n(hi) - n(lo)) * (w - lo)) / (hi - lo);
  return (
    <Lab title="Phần bù rủi ro nằm ở đâu?" hint="Một nửa khả năng thấp hơn 104, một nửa cao hơn. Kéo mức may rủi và mức ghét rủi ro."
      plot={<Plot title="Hữu dụng và phần bù rủi ro" xMax={200} yMax={110} xLabel="Tiền (nghìn $)" yLabel="Độ vui (thang 0–100)">
        <Curve fn={n} from={8} tone="c2" label="u" dy={-4} />{d > 0 && <Curve fn={chord} from={lo} to={hi} tone="mute" dash />}
        {d > 0 && <><Dot x={lo} y={n(lo)} guide={false} label="xui" /><Dot x={hi} y={n(hi)} guide={false} label="may" /></>}
        <Dot x={104} y={d > 0 ? chord(104) : n(104)} tone="c1" label="EV" /><Dot x={r.ce} y={n(r.ce)} tone="c3" label="CE" />
      </Plot>}
      controls={<><Slider label="Lệch lên hoặc xuống" value={d} set={setD} min={0} max={80} step={10} unit="nghìn $" /><Slider label="Mức ghét rủi ro (γ)" value={g} set={setG} min={0} max={4} step={0.5} /></>}
      stats={[['Trung bình (EV)', '104', 'c1'], ['Tương đương chắc chắn (CE)', fmt(r.ce), 'c3'], ['Phần bù rủi ro', `${fmt(r.premium)} nghìn $`]]}
      goals={[['Còn may rủi mà phần bù bằng 0', d > 0 && g === 0], ['Lệch 80: đẩy phần bù lên trên 60', d === 80 && r.premium > 60], ['Với γ = 0,5, tìm mức lệch cho phần bù gấp hơn 4 lần lúc lệch 40', g === 0.5 && r.premium > 16]]} />
  );
}

export function InsureLab() {
  const [q, setQ] = useState(0.2), [K, setK] = useState(20);
  const best = M.insure(100, 70, 0.2, q).K, good = 100 - q * K, bad = 30 + (1 - q) * K, eu = 0.8 * Math.log(good) + 0.2 * Math.log(bad);
  return (
    <Lab title="Mua bao nhiêu bảo hiểm?" hint="Nhà trị giá 100, có 20% khả năng cháy mất 70. Kéo mức đền K và mức phí. Tìm chỗ CE cao nhất."
      plot={<Plot title="Tiền khi không cháy và khi cháy" xMax={120} yMax={120} xLabel="Tiền khi không cháy (nghìn $)" yLabel="Tiền khi cháy (nghìn $)">
        <Curve fn={(x) => x} tone="mute" dash label="Chắc chắn" dy={-4} /><Curve fn={(x) => 30 + ((100 - x) * (1 - q)) / q} from={100 - 70 * q} to={100} tone="c1" label="Có thể mua" dy={20} />
        <Curve fn={(x) => Math.exp((eu - 0.8 * Math.log(x)) / 0.2)} from={40} tone="c2" label="Bàng quan" dy={14} />
        <Dot x={100} y={30} label="không mua" guide={false} /><Dot x={good} y={bad} tone="c2" label={`${fmt(good)}; ${fmt(bad)}`} />
      </Plot>}
      controls={<><Slider label="Phí cho mỗi $1 đền" value={q} set={setQ} min={0.2} max={0.5} step={0.01} unit="$" /><Slider label="Mức đền K" value={K} set={setK} min={0} max={70} step={2} unit="nghìn $" /></>}
      stats={[['CE (vui ngang cầm chắc)', `${fmt(Math.exp(eu), 2)} nghìn $`, 'c2'], ['Phí phải trả', `${fmt(q * K)} nghìn $`], ['Nếu không mua, CE', fmt(Math.exp(0.8 * Math.log(100) + 0.2 * Math.log(30)), 2)]]}
      goals={[['Phí công bằng $0,2: tìm K tốt nhất', q === 0.2 && K === 70], ['Phí $0,25: tìm K tốt nhất', eq(q, 0.25) && K === 48], ['Tìm mức phí đắt tới mức tốt nhất là không mua gì', best === 0 && K === 0]]} />
  );
}
