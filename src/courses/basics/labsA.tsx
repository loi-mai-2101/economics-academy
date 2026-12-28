// Đồ thị kéo thử chương 1–8: số, phân số, phần trăm, phương trình, đường thẳng.
import { useState, type ReactNode } from 'react';
import { Choice, Curve, Dot, Lab, Plot, Slider, fmt } from '../../labs/kit';
import * as M from './model';
import { Plane } from './plane';

/** Khung SVG trơn cho các hình tự vẽ. */
export const Box = ({ title, h, children }: { title: string; h: number; children: ReactNode }) => <div className="plot"><svg viewBox={`0 0 560 ${h}`} role="img" aria-label={title}>{children}</svg></div>;
const neg = (n: number) => fmt(n, 2).replace('-', '−');
const paren = (n: number) => (n < 0 ? `(${neg(n)})` : neg(n));

export function NumLineLab() {
  const [s, setS] = useState(5), [d, setD] = useState(-3);
  const X = (v: number) => 30 + ((v + 20) / 40) * 500, e = s + d, y = 104, up = 42 + Math.max(0, 40 - Math.abs(d) * 4);
  return (
    <Lab title="Đi lại trên trục số" hint="Bên trái số 0 là đang nợ, bên phải là đang có. Mũi tên là số tiền vừa vào hoặc vừa ra."
      plot={<Box title="Trục số từ −20 tới 20" h={170}>
        <rect className="area bad" x={X(-20)} y={y - 12} width={X(0) - X(-20)} height={24} style={{ fillOpacity: 0.16 }} /><rect className="area c3" x={X(0)} y={y - 12} width={X(20) - X(0)} height={24} style={{ fillOpacity: 0.16 }} />
        <line className="axis" x1={X(-20)} x2={X(20)} y1={y} y2={y} />
        {Array.from({ length: 41 }, (_, i) => i - 20).map((v) => <g key={v}><line className="axis" x1={X(v)} x2={X(v)} y1={y - (v % 5 ? 4 : 9)} y2={y + (v % 5 ? 4 : 9)} />{v % 5 === 0 && <text className="tick" x={X(v)} y={y + 28} textAnchor="middle">{neg(v)}</text>}</g>)}
        {d !== 0 && <><path className={`curve ${d > 0 ? 'c3' : 'bad'}`} d={`M${X(s)} ${y - 8}Q${(X(s) + X(e)) / 2} ${up - 30} ${X(e)} ${y - 9}`} /><path className={`curve ${d > 0 ? 'c3' : 'bad'}`} d={d > 0 ? `M${X(e) - 10} ${y - 15}L${X(e)} ${y - 9}L${X(e) - 1} ${y - 21}` : `M${X(e) + 10} ${y - 15}L${X(e)} ${y - 9}L${X(e) + 1} ${y - 21}`} /></>}
        <circle className="dot mute" cx={X(s)} cy={y} r={6} /><circle className="dot c1" cx={X(e)} cy={y} r={7} />
        <text className="lbl strong" x={Math.max(78, Math.min(X(e), 482))} y={y + 50} textAnchor="middle">bây giờ: {neg(e)}</text>
      </Box>}
      controls={<><Slider label="Lúc đầu có" value={s} set={setS} min={-10} max={10} unit="$" /><Slider label="Vào (+) hoặc ra (−)" value={d} set={setD} min={-10} max={10} unit="$" /></>}
      stats={[['Phép tính', `${neg(s)} ${d < 0 ? '−' : '+'} ${neg(Math.abs(d))} = ${neg(e)}`], ['Tình trạng', e > 0 ? `có $${e}` : e < 0 ? `nợ $${-e}` : 'trắng tay']]}
      goals={[['Đang nợ $4, tìm số tiền phải kiếm để còn dư $3', s === -4 && d === 7], ['Có $2, tiêu tới khi nợ đúng $6', s === 2 && d === -8], ['Đang nợ mà vẫn tiêu tiếp, xem mình nợ nhiều hơn hay ít đi', s < 0 && d < 0]]} />
  );
}

const F = ({ a, b }: { a: number; b: number }) => <>{a}/{b}</>;
export function FractionLab() {
  const [a0, setA] = useState(1), [b, setB] = useState(2), [c0, setC] = useState(1), [d, setD] = useState(3);
  const a = Math.min(a0, b - 1), c = Math.min(c0, d - 1), n = M.lcm(b, d), u = 230, x0 = 20, s = M.addFrac([a, b], [c, d]), pa = (a * n) / b, pc = (c * n) / d;
  const row = (y: number, cells: number, fills: [number, number, string][], name: ReactNode, wide = 1) => (
    <g>{fills.map(([f, t, tone]) => <rect key={tone} className={`area ${tone}`} style={{ fillOpacity: 0.55 }} x={x0 + (f / cells) * u} y={y} width={((t - f) / cells) * u} height={34} />)}
      {Array.from({ length: cells * wide + 1 }, (_, i) => <line key={i} className="axis" x1={x0 + (i / cells) * u} x2={x0 + (i / cells) * u} y1={y} y2={y + 34} />)}<path className="axis" d={`M${x0} ${y}H${x0 + u * wide}M${x0} ${y + 34}H${x0 + u * wide}`} />
      <text className="lbl strong" x={x0 + u * wide + 14} y={y + 22}>{name}</text></g>);
  return (
    <Lab title="Cắt cho cùng cỡ rồi cộng" hint="Hai thanh trên có mẫu khác nhau. Thanh dưới cắt lại cả hai thành những phần to bằng nhau. Tử luôn được giữ nhỏ hơn mẫu."
      plot={<Box title="Cộng hai phân số bằng thanh" h={232}>
        {row(12, b, [[0, a, 'c1']], <><F a={a} b={b} /> = <F a={pa} b={n} /></>)}{row(66, d, [[0, c, 'c2']], <><F a={c} b={d} /> = <F a={pc} b={n} /></>)}
        {row(142, n, [[0, pa, 'c1'], [pa, pa + pc, 'c2']], '', 2)}
        <line className="curve mute" x1={x0 + u} x2={x0 + u} y1={132} y2={186} /><text className="lbl" x={x0 + u} y={208} textAnchor="middle">1 cái nguyên</text><text className="lbl strong" x={x0} y={132}>Tổng: {pa + pc} phần, mỗi phần 1/{n}</text>
      </Box>}
      controls={<><Slider label="Phân số đầu: tử" value={a} set={setA} min={1} max={5} /><Slider label="Phân số đầu: mẫu" value={b} set={setB} min={2} max={6} /><Slider label="Phân số sau: tử" value={c} set={setC} min={1} max={5} /><Slider label="Phân số sau: mẫu" value={d} set={setD} min={2} max={6} /></>}
      stats={[['Mẫu chung', String(n)], ['Tổng rút gọn', s[1] === 1 ? String(s[0]) : `${s[0]}/${s[1]}`], ['Số thập phân', fmt(s[0] / s[1], 3)]]}
      goals={[['Làm tổng đúng bằng 1 với hai mẫu khác nhau', b !== d && s[0] === 1 && s[1] === 1], ['Làm tổng đúng bằng 3/4', s[0] === 3 && s[1] === 4], ['Tìm hai phân số phải cắt nhỏ tới phần 30 mới cộng được', n === 30]]} />
  );
}

export function ChainLab() {
  const [p, setP] = useState(20), [q, setQ] = useState(-20);
  const v1 = M.chain(100, p), v2 = M.chain(100, p, q), k = 1.02, rows: [string, number, string][] = [['Lúc đầu', 100, 'c1'], ['Sau lần 1', v1, 'c2'], ['Sau lần 2', v2, 'c3']], sg = (n: number) => `${n > 0 ? '+' : ''}${neg(n)}%`;
  return (
    <Lab title="Hai lần thay đổi nối nhau" hint="Lần thứ hai luôn tính trên số tiền sau lần thứ nhất, không phải trên $100."
      plot={<Box title="Số tiền sau từng lần thay đổi" h={210}>
        {rows.map(([name, v, tone], i) => <g key={name}><text className="lbl" x={6} y={30 + i * 62}>{name}{i ? ` (${sg(i === 1 ? p : q)})` : ''}</text><rect className={`area ${tone}`} style={{ fillOpacity: 0.7 }} x={6} y={38 + i * 62} width={v * k} height={26} rx={3} /><text className="lbl strong" x={14 + v * k} y={56 + i * 62}>${fmt(v, 2)}</text></g>)}
        <line className="guide" x1={6 + 100 * k} x2={6 + 100 * k} y1={14} y2={200} />
      </Box>}
      controls={<><Slider label="Lần 1" value={p} set={setP} min={-50} max={100} step={5} unit="%" /><Slider label="Lần 2" value={q} set={setQ} min={-50} max={100} step={5} unit="%" /></>}
      stats={[['Hệ số nhân', `${fmt(1 + p / 100, 2)} × ${fmt(1 + q / 100, 2)} = ${fmt(v2 / 100, 4)}`], ['Tổng cộng thay đổi', sg(M.round(v2 - 100, 2))]]}
      goals={[['Tăng 25%, rồi tìm mức giảm để về đúng $100', p === 25 && q === -20], ['Giảm 50%, rồi tìm mức tăng để về đúng $100', p === -50 && q === 100], ['Tìm hai lần tăng bằng nhau để cả thảy tăng đúng 44%', p === 20 && q === 20]]} />
  );
}

export function Square2Lab() {
  const [a, setA] = useState(5), [b, setB] = useState(2);
  const k = 250 / (a + b), A = a * k, B = b * k, x = 150, y = 34, cell = (cx: number, cy: number, w: number, h: number, tone: string, s: string) => <g><rect className={`area ${tone}`} style={{ fillOpacity: 0.45, stroke: 'var(--panel-solid)', strokeWidth: 2 }} x={cx} y={cy} width={w} height={h} /><text className="lbl strong" x={cx + w / 2} y={cy + h / 2 + 5} textAnchor="middle">{s}</text></g>;
  return (
    <Lab title="Bốn ô trong một hình vuông" hint="Cạnh hình vuông là a + b. Nhìn xem ngoài a² và b² còn có gì."
      plot={<Box title="Hình vuông cạnh a cộng b chia thành bốn ô" h={300}>
        {cell(x, y, A, A, 'c1', 'a²')}{cell(x + A, y, B, A, 'c2', 'ab')}{cell(x, y + A, A, B, 'c2', 'ab')}{cell(x + A, y + A, B, B, 'c3', 'b²')}
        <text className="lbl" x={x + A / 2} y={y - 10} textAnchor="middle">a = {a}</text><text className="lbl" x={x + A + B / 2 + 6} y={y - 10} textAnchor="middle">b = {b}</text><text className="lbl" x={x - 10} y={y + A / 2 + 5} textAnchor="end">a</text><text className="lbl" x={x - 10} y={y + A + B / 2 + 5} textAnchor="end">b</text>
      </Box>}
      controls={<><Slider label="a" value={a} set={setA} min={1} max={8} /><Slider label="b" value={b} set={setB} min={1} max={8} /></>}
      stats={[['(a + b)²', String((a + b) ** 2)], ['a² + b²', String(a * a + b * b)], ['Hai ô ab', String(2 * a * b), 'c2']]}
      goals={[['Làm (a + b)² = 100 với a khác b', a + b === 10 && a !== b], ['Làm hai ô ab cộng lại bằng 24', a * b === 12], ['Khi nào hai ô ab to đúng bằng a² + b²?', a === b]]} />
  );
}

const EQ = { one: [3, 4, 0, 19], two: [5, 2, 2, 14] } as const;
export function ScaleLab() {
  const [e, setE] = useState<keyof typeof EQ>('one'), [s, setS] = useState(0), [k0, setK] = useState(0), [d, setD] = useState(1);
  const k = e === 'one' ? 0 : k0, [a, b, c, g] = EQ[e], L = [(a - k) / d, (b - s) / d], R = [(c - k) / d, (g - s) / d];
  const side = ([x, n]: number[]) => (x === 0 ? neg(n) : `${x === 1 ? '' : x === -1 ? '−' : neg(x)}x${n ? ` ${n < 0 ? '−' : '+'} ${fmt(Math.abs(n), 2)}` : ''}`);
  const whole = [...L, ...R].every((v) => Number.isInteger(v)), done = (L[0] === 1 && !L[1] && !R[0]);
  const pan = (cx: number, [x, n]: number[]) => (
    <g><path className="axis" d={`M${cx} 46L${cx - 105} 168M${cx} 46L${cx + 105} 168`} /><path className="curve mute" d={`M${cx - 115} 168H${cx + 115}`} />
      {whole && Array.from({ length: Math.abs(x) }, (_, i) => <g key={i}><rect className={`area ${x < 0 ? 'bad' : 'c1'}`} style={{ fillOpacity: 0.5 }} x={cx - Math.abs(x) * 17 + i * 34 + 3} y={136} width={28} height={28} rx={4} /><text className="lbl strong" x={cx - Math.abs(x) * 17 + i * 34 + 17} y={155} textAnchor="middle">x</text></g>)}
      {whole && Array.from({ length: Math.abs(n) }, (_, i) => <circle key={i} className={`dot ${n < 0 ? 'bad' : 'c2'}`} cx={cx - Math.min(7, Math.abs(n)) * 8.5 + (i % 7) * 17 + 8.5} cy={(x ? 126 : 158) - Math.floor(i / 7) * 17} r={7} />)}
      {!whole && <text className="lbl" x={cx} y={140} textAnchor="middle">bị cắt lẻ</text>}
      <text className="lbl strong" x={cx} y={194} textAnchor="middle">{side([x, n])}</text></g>);
  return (
    <Lab title="Làm y hệt ở hai đĩa cân" hint="Ô vuông là hộp x, chưa biết có mấy cái bánh. Chấm tròn là bánh lẻ. Mục tiêu: còn một mình x ở đĩa trái."
      plot={<Box title="Cân thăng bằng" h={214}><path className="curve mute" d="M140 46H420M280 46V206M240 206H320" />{pan(140, L)}{pan(420, R)}</Box>}
      controls={<><Choice label="Phương trình" options={[['one', '3x + 4 = 19'], ['two', '5x + 2 = 2x + 14']]} value={e} set={(v) => { setE(v); setS(0); setK(0); setD(1); }} />
        <Slider label="Bớt bánh lẻ ở mỗi bên" value={s} set={setS} min={0} max={8} unit="cái" />{e === 'two' && <Slider label="Bớt hộp x ở mỗi bên" value={k} set={setK} min={0} max={4} unit="hộp" />}<Slider label="Rồi chia mỗi bên cho" value={d} set={setD} min={1} max={5} /></>}
      stats={[['Phương trình bây giờ', `${side(L)} = ${side(R)}`], ['', done ? 'Đã giải xong' : 'x chưa đứng một mình']]}
      goals={[['Giải 3x + 4 = 19', e === 'one' && done], ['Giải 5x + 2 = 2x + 14', e === 'two' && done], ['Với 3x + 4 = 19, thử chia 3 trước khi bớt 4. Vì sao không ai làm thế?', e === 'one' && s === 0 && d === 3]]} />
  );
}

export function DistanceLab() {
  const [m, setM] = useState(50), [d, setD] = useState(10);
  const X = (v: number) => 50 + (v / 100) * 460, lo = m - d, hi = m + d, y = 86;
  return (
    <Lab title="Mọi số nằm gần một số" hint="Vùng xanh là tất cả x thoả |x − m| ≤ d: những số cách m không quá d."
      plot={<Box title="Khoảng quanh m" h={160}>
        <rect className="area c1" style={{ fillOpacity: 0.4 }} x={X(Math.max(-8, lo))} y={y - 14} width={X(Math.min(108, hi)) - X(Math.max(-8, lo))} height={28} />
        <line className="axis" x1={X(-8)} x2={X(108)} y1={y} y2={y} />{[0, 20, 40, 60, 80, 100].map((v) => <g key={v}><line className="axis" x1={X(v)} x2={X(v)} y1={y - 6} y2={y + 6} /><text className="tick" x={X(v)} y={y + 34} textAnchor="middle">{v}</text></g>)}
        {lo >= -8 && <circle className="dot c1" cx={X(lo)} cy={y} r={6} />}{hi <= 108 && <circle className="dot c1" cx={X(hi)} cy={y} r={6} />}<circle className="dot mute" cx={X(m)} cy={y} r={5} />
        <text className="lbl strong" x={X(m)} y={y - 42} textAnchor="middle">m = {m}</text>{d >= 10 && m >= d && <text className="lbl" x={X(m - d / 2)} y={y - 20} textAnchor="middle">{d}</text>}{d >= 10 && m + d <= 100 && <text className="lbl" x={X(m + d / 2)} y={y - 20} textAnchor="middle">{d}</text>}
      </Box>}
      controls={<><Slider label="Tâm m" value={m} set={setM} min={0} max={100} /><Slider label="Cách tối đa d" value={d} set={setD} min={0} max={30} /></>}
      stats={[['Bất đẳng thức', `|x − ${m}| ≤ ${d}`], ['Nghĩa là', d ? `${neg(lo)} ≤ x ≤ ${neg(hi)}` : `x = ${m}`]]}
      goals={[['Đánh dấu đúng các số từ 40 tới 64', lo === 40 && hi === 64], ['Làm khoảng bắt đầu ở 55 và dài đúng 30', lo === 55 && d === 15], ['Chỉnh cho chỉ còn đúng một số thoả', d === 0]]} />
  );
}

export function RiseLab() {
  const [x, setX] = useState(6), [y, setY] = useState(8);
  const m = M.slope(1, 2, x, y), b = 2 - m;
  return (
    <Lab title="Bậc thang của đường thẳng" hint="Điểm A đứng yên ở (1, 2). Kéo điểm B và xem hai cạnh của bậc thang."
      plot={<Plane title="Đường thẳng qua hai điểm" x={[-1, 10]} y={[-3, 10]} sx={1} sy={2} xLabel="x" yLabel="y">{(p) => <>
        {p.curve((u) => m * u + b, 'c1', -1, 10)}{p.line([[1, 2], [x, 2]], 'c2')}{p.line([[x, 2], [x, y]], 'c3')}
        {p.dot(1, 2, 'mute', 'A', 'left')}{p.dot(x, y, 'c1', 'B', 'left')}
        {p.text((1 + x) / 2, y >= 2 ? 1.1 : 2.4, `Δx = ${x - 1}`, false, 'middle')}{y !== 2 && p.text(x > 7.4 ? x - 0.15 : x + 0.15, (2 + y) / 2 - 0.2, `Δy = ${neg(y - 2)}`, false, x > 7.4 ? 'end' : 'start')}
      </>}</Plane>}
      controls={<><Slider label="B: x" value={x} set={setX} min={2} max={9} /><Slider label="B: y" value={y} set={setY} min={-2} max={9} /></>}
      stats={[['Độ dốc = Δy ÷ Δx', `${paren(y - 2)} ÷ ${x - 1} = ${neg(m)}`], ['Đường thẳng', `y = ${m === 0 ? '' : `${m === 1 ? '' : m === -1 ? '−' : neg(m)}x ${b < 0 ? '−' : '+'} `}${m === 0 ? neg(b) : fmt(Math.abs(b), 2)}`]]}
      goals={[['Làm độ dốc đúng bằng 2', m === 2], ['Làm đường nằm ngang', m === 0], ['Mỗi khi x thêm 2 thì y giảm 1', m === -0.5]]} />
  );
}

export function GymLab() {
  const [F0, setF] = useState(50), [k, setK] = useState(3);
  const x = k === 8 ? null : (F0 - 10) / (8 - k), ok = x !== null && x >= 0;
  return (
    <Lab title="Hai phòng tập" hint="Phòng A: $10 mỗi tháng và $8 mỗi buổi. Bạn đặt giá cho phòng B, xem hai đường gặp nhau ở đâu."
      plot={<Plot title="Chi phí theo số buổi tập" xMax={20} yMax={200} xLabel="Số buổi mỗi tháng" yLabel="Tổng tiền ($)" probe={(u) => [['buổi', fmt(u, 0)], ['$ ở phòng A', fmt(10 + 8 * Math.round(u), 0)], ['$ ở phòng B', fmt(F0 + k * Math.round(u), 0)]]}>
        <Curve fn={(u) => 10 + 8 * u} tone="c1" label="Phòng A" /><Curve fn={(u) => F0 + k * u} tone="c2" label="Phòng B" dash={k === 8 && F0 === 10} />{ok && <Dot x={x} y={10 + 8 * x} label="bằng nhau" />}
      </Plot>}
      controls={<><Slider label="Phòng B: phí mỗi tháng" value={F0} set={setF} min={0} max={90} step={5} unit="$" /><Slider label="Phòng B: giá mỗi buổi" value={k} set={setK} min={0} max={12} unit="$" /></>}
      stats={[['Hai phương trình', `y = 10 + 8x và y = ${F0} + ${k}x`], ['Gặp nhau tại', x === null ? (F0 === 10 ? 'mọi điểm' : 'không có') : x < 0 ? 'x âm, không có thật' : `${fmt(x)} buổi, $${fmt(10 + 8 * x)}${x > 20 ? ' (ngoài khung hình)' : ''}`]]}
      goals={[['Làm hai phòng tốn bằng nhau đúng ở 10 buổi', k !== 8 && F0 + 10 * k === 90], ['Làm hai đường không bao giờ gặp nhau', k === 8 && F0 !== 10], ['Làm hai đường trùng khít lên nhau', k === 8 && F0 === 10]]} />
  );
}
