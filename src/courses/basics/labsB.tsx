// Đồ thị kéo thử chương 9–13: căn, parabol, hàm số, mũ và logarit, tổng.
import { useState } from 'react';
import { Choice, Curve, Dot, Lab, Plot, Slider, fmt } from '../../labs/kit';
import { Box } from './labsA';
import * as M from './model';
import { Plane } from './plane';

const neg = (n: number, d = 2) => fmt(n, d).replace('-', '−');

export function SquareLab() {
  const [s, setS] = useState(3);
  const u = 42, x = 150, y = 12, h = 6 * u, A = s * s;
  return (
    <Lab title="Từ diện tích tìm ra cạnh" hint="Mỗi ô lưới rộng 1. Diện tích là cạnh nhân cạnh. Căn bậc hai là câu hỏi ngược: diện tích này thì cạnh mấy?"
      plot={<Box title="Hình vuông trên giấy kẻ ô" h={296}>
        {Array.from({ length: 7 }, (_, i) => <g key={i}><line className="grid" x1={x + i * u} x2={x + i * u} y1={y} y2={y + h} /><line className="grid" x1={x} x2={x + h} y1={y + i * u} y2={y + i * u} /><text className="tick" x={x + i * u} y={y + h + 18} textAnchor="middle">{i}</text></g>)}
        <rect className="area c1" style={{ fillOpacity: 0.45 }} x={x} y={y + h - s * u} width={s * u} height={s * u} /><rect x={x} y={y + h - s * u} width={s * u} height={s * u} className="curve c1" />
        {s >= 2 && <text className="lbl strong" x={x + (s * u) / 2} y={y + h - (s * u) / 2 + 5} textAnchor="middle">{fmt(A, 2)}</text>}
      </Box>}
      controls={<Slider label="Cạnh" value={s} set={setS} min={0.5} max={6} step={0.01} />}
      stats={[['Diện tích = cạnh²', fmt(A, 4), 'c1'], ['Viết ngược lại', `√${fmt(A, 4)} = ${fmt(s, 2)}`]]}
      goals={[['Cạnh 2 cho diện tích 4. Tìm cạnh cho diện tích gấp 4 lần thế', s === 4], ['Tìm √20, để diện tích lệch 20 dưới 0,05', Math.abs(A - 20) < 0.05], ['Tìm √2, để diện tích lệch 2 dưới 0,02', Math.abs(A - 2) < 0.02]]} />
  );
}

export function ParabolaLab() {
  const [a, setA] = useState(1), [h, setH] = useState(2), [k, setK] = useState(1);
  const r = a ? M.roots(a, -2 * a * h, a * h * h + k) : [];
  const inner = h === 0 ? 'x²' : `(x ${h < 0 ? '+' : '−'} ${Math.abs(h)})²`, co = a === 1 ? '' : a === -1 ? '−' : neg(a);
  return (
    <Lab title="Nặn một parabol" hint="y = a(x − h)² + k. Số h dời ngang, số k dời dọc, số a làm cong nhiều hay ít và úp hay ngửa."
      plot={<Plane title="Parabol và trục toạ độ" x={[-4, 8]} y={[-8, 8]} sx={2} sy={2} xLabel="x" yLabel="y">{(p) => <>
        {p.curve((x) => a * (x - h) ** 2 + k, 'c1', -4, 8)}{r.map((x) => <g key={x}>{p.dot(x, 0, 'c2')}</g>)}{p.dot(h, k, 'mute', 'đỉnh')}
      </>}</Plane>}
      controls={<><Slider label="a" value={a} set={setA} min={-2} max={2} step={0.5} /><Slider label="h" value={h} set={setH} min={-3} max={7} /><Slider label="k" value={k} set={setK} min={-7} max={7} /></>}
      stats={[['Công thức', a ? `y = ${co}${inner}${k ? ` ${k < 0 ? '−' : '+'} ${Math.abs(k)}` : ''}` : `y = ${neg(k)}`], ['Chạm trục ngang tại', a === 0 ? (k ? 'không chỗ nào' : 'mọi chỗ') : r.length ? r.map((x) => neg(x)).join(' và ') : 'không chỗ nào', 'c2']]}
      goals={[['Làm cái vòm có đỉnh ở (4, 6)', a < 0 && h === 4 && k === 6], ['Làm cái bát chạm trục ngang tại đúng 1 và 5', a > 0 && r.length === 2 && Math.abs(r[0] - 1) < 1e-9 && Math.abs(r[1] - 5) < 1e-9], ['Làm parabol chạm trục ngang tại đúng một điểm', a !== 0 && k === 0]]} />
  );
}

export function ShiftLab() {
  const [c, setC] = useState(0), [d, setD] = useState(0);
  const f = (x: number) => 10 + 30 * Math.exp(-((x - 12) ** 2) / 8);
  return (
    <Lab title="Quán đông lúc mấy giờ?" hint="Đường mờ là f(x) của mọi hôm. Đường xanh là f(x − c) + d của hôm nay."
      plot={<Plot title="Số người trong quán theo giờ" xMax={24} yMax={70} xLabel="Giờ trong ngày" yLabel="Số người" probe={(x) => [['giờ', fmt(x, 0)], ['người hôm nay', fmt(f(x - c) + d, 0)], ['người mọi hôm', fmt(f(x), 0)]]}>
        <Curve fn={f} tone="mute" dash label="mọi hôm" dy={6} /><Curve fn={(x) => f(x - c) + d} tone="c1" label="hôm nay" dy={-6} /><Dot x={12 + c} y={40 + d} tone="c1" />
      </Plot>}
      controls={<><Slider label="c: khách đến muộn hơn" value={c} set={setC} min={-6} max={6} unit="giờ" /><Slider label="d: thêm người ở mọi giờ" value={d} set={setD} min={-10} max={20} unit="người" /></>}
      stats={[['Viết là', `f(x${c ? ` ${c < 0 ? '+' : '−'} ${Math.abs(c)}` : ''})${d ? ` ${d < 0 ? '−' : '+'} ${Math.abs(d)}` : ''}`], ['Đông nhất', `${12 + c} giờ, ${40 + d} người`]]}
      goals={[['Làm quán đông nhất lúc 15 giờ mà số người vẫn như cũ', c === 3 && d === 0], ['Làm đỉnh ở 10 giờ với 50 người', c === -2 && d === 10], ['Vẽ f(x + 4) − 5', c === -4 && d === -5]]} />
  );
}

export function MachineLab() {
  const [o, setO] = useState<'add' | 'mul'>('add'), [x, setX] = useState(4), [k, setK] = useState(3), [n, setN] = useState(2);
  const mid = o === 'add' ? x + k : x * n, out = o === 'add' ? (x + k) * n : x * n + k, other = o === 'add' ? x * n + k : (x + k) * n;
  const names = o === 'add' ? [`cộng ${k}`, `nhân ${n}`] : [`nhân ${n}`, `cộng ${k}`];
  const num = (cx: number, v: number, s: string) => <g><text className="lbl strong" style={{ fontSize: 24 }} x={cx} y={84} textAnchor="middle">{v}</text><text className="lbl" x={cx} y={146} textAnchor="middle">{s}</text></g>;
  const arrow = (a: number, b: number) => <path className="curve mute" d={`M${a} 76H${b}M${b - 7} 70L${b} 76L${b - 7} 82`} />;
  const box = (cx: number, tone: string, s: string) => <g><rect className={`area ${tone}`} style={{ fillOpacity: 0.4 }} x={cx - 54} y={44} width={108} height={64} rx={12} /><text className="lbl strong" x={cx} y={81} textAnchor="middle">{s}</text></g>;
  return (
    <Lab title="Nối hai cái máy" hint="Đầu ra của máy thứ nhất chạy thẳng vào máy thứ hai. Đổi thứ tự và so kết quả."
      plot={<Box title="Hai máy nối tiếp" h={166}>{num(34, x, 'vào')}{arrow(60, 92)}{box(152, o === 'add' ? 'c1' : 'c2', names[0])}{arrow(212, 244)}{num(272, mid, 'ở giữa')}{arrow(300, 332)}{box(392, o === 'add' ? 'c2' : 'c1', names[1])}{arrow(452, 484)}{num(518, out, 'ra')}</Box>}
      controls={<><Choice label="Thứ tự" options={[['add', 'Cộng trước'], ['mul', 'Nhân trước']]} value={o} set={setO} /><Slider label="Số bỏ vào x" value={x} set={setX} min={0} max={10} /><Slider label="Máy cộng thêm" value={k} set={setK} min={0} max={10} /><Slider label="Máy nhân với" value={n} set={setN} min={1} max={5} /></>}
      stats={[['Viết gọn', o === 'add' ? `${n}(x + ${k})` : `${n}x + ${k}`], ['Nếu đổi thứ tự', `ra ${other}`]]}
      goals={[['Nhân trước, biến số 5 thành 17', o === 'mul' && x === 5 && out === 17], ['Cộng trước, biến số 5 thành 21', o === 'add' && x === 5 && out === 21], ['Chỉnh hai máy (x lớn hơn 0) để thứ tự không còn quan trọng', x > 0 && out === other]]} />
  );
}

export function LogRulerLab() {
  const [a, setA] = useState(4), [b, setB] = useState(5);
  const w = 235, x0 = 30, X = (v: number) => x0 + Math.log10(v) * w, y = 128, ab = a * b;
  return (
    <Lab title="Thước logarit" hint="Mỗi số cách đầu thước một đoạn bằng log của nó. Đặt hai đoạn nối nhau thì đọc được phép nhân."
      plot={<Box title="Thước log từ 1 tới 100" h={186}>
        <rect className="area c1" style={{ fillOpacity: 0.55 }} x={x0} y={66} width={X(a) - x0} height={26} /><rect className="area c2" style={{ fillOpacity: 0.55 }} x={X(a)} y={66} width={X(b) - x0} height={26} />
        {a >= 2 && <text className="lbl strong" x={(x0 + X(a)) / 2} y={54} textAnchor="middle">log {fmt(a)}</text>}{b >= 2 && <text className="lbl strong" x={X(a) + (X(b) - x0) / 2} y={54} textAnchor="middle">log {fmt(b)}</text>}
        <line className="guide" x1={X(ab)} x2={X(ab)} y1={66} y2={y} /><line className="axis" x1={x0} x2={X(100)} y1={y} y2={y} />
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((v) => <g key={v}><line className="axis" x1={X(v)} x2={X(v)} y1={y} y2={y + ([1, 10, 100].includes(v) ? 14 : 8)} />{[1, 2, 3, 5, 10, 20, 30, 50, 100].includes(v) && <text className="tick" x={X(v)} y={y + 30} textAnchor="middle">{v}</text>}</g>)}
        <circle className="dot c3" cx={X(ab)} cy={y} r={6} /><text className="lbl strong" x={Math.max(60, Math.min(X(ab), 500))} y={26} textAnchor="middle">đọc được {fmt(ab, 2)}</text>
      </Box>}
      controls={<><Slider label="a" value={a} set={setA} min={1} max={10} step={0.5} /><Slider label="b" value={b} set={setB} min={1} max={10} step={0.5} /></>}
      stats={[['log a + log b', `${fmt(Math.log10(a), 3)} + ${fmt(Math.log10(b), 3)} = ${fmt(Math.log10(ab), 3)}`], ['a × b', fmt(ab, 2), 'c3']]}
      goals={[['Ra đúng 10 mà không dùng số 1 hay số 10', ab === 10 && a !== 1 && b !== 1], ['Hai đoạn dài bằng nhau và đọc được 36', a === 6 && b === 6], ['Tìm hai số để log a + log b đúng bằng 2', ab === 100]]} />
  );
}

export function GrowthLab() {
  const [r, setR] = useState(5), [k, setK] = useState(2);
  const t = M.yearsTo(k, r / 100);
  return (
    <Lab title="Bao lâu thì gấp mấy lần?" hint="Đường xanh là $1 lớn dần theo lãi kép. Chọn mức cần đạt, rồi nhìn xuống trục ngang để đọc số năm."
      plot={<Plot title="Tiền lớn theo lãi kép" xMax={50} yMax={8} xLabel="Số năm" yLabel="Gấp mấy lần" probe={(x) => [['năm', fmt(x, 0)], ['lần số tiền đầu', fmt(M.compound(1, r / 100, x), 2)]]}>
        <Curve fn={() => k} tone="mute" dash label={`gấp ${k}`} /><Curve fn={(x) => M.compound(1, r / 100, x)} tone="c1" label="lãi kép" dy={-8} /><Dot x={t} y={k} tone="c1" />
      </Plot>}
      controls={<><Slider label="Lãi mỗi năm" value={r} set={setR} min={1} max={12} unit="%" /><Slider label="Muốn gấp" value={k} set={setK} min={2} max={6} unit="lần" /></>}
      stats={[['Số năm', `${fmt(t)}${t > 50 ? ' (ngoài khung hình)' : ''}`, 'c1'], ['Cách tính', `log ${k} ÷ log ${fmt(1 + r / 100, 2)}`]]}
      goals={[['Tìm lãi suất để tiền gấp đôi trong khoảng 12 năm', k === 2 && Math.abs(t - 12) < 0.5], ['Ở lãi đó, xem gấp 4 mất bao lâu. So với gấp đôi thì sao?', r === 6 && k === 4], ['Làm tiền gấp 3 trong chưa tới 10 năm', k === 3 && t < 10]]} />
  );
}

export const DAYS = [12, 15, 9, 20, 14, 22, 18, 10];
export function SigmaLab() {
  const [a, setA] = useState(1), [b, setB] = useState(5);
  const s = M.sigma(a, b, (i) => DAYS[i - 1]), w = 58, base = 214, on = (i: number) => i >= a && i <= b, picked = DAYS.filter((_, j) => on(j + 1));
  return (
    <Lab title="Chọn chỗ bắt đầu và chỗ dừng" hint="Mỗi cột là số ly bán trong một ngày. Σ chỉ cộng các cột từ i đầu tới i cuối."
      plot={<Box title="Số ly bán mỗi ngày" h={262}>
        <line className="axis" x1={40} x2={530} y1={base} y2={base} />
        {DAYS.map((v, j) => <g key={j}><rect className={`area ${on(j + 1) ? 'c1' : 'mute'}`} style={on(j + 1) ? { fillOpacity: 0.6 } : { fill: 'var(--ink-faint)', fillOpacity: 0.25 }} x={50 + j * 60} y={base - v * 8} width={w - 8} height={v * 8} /><text className="lbl strong" x={75 + j * 60} y={base - v * 8 - 7} textAnchor="middle">{v}</text><text className="tick" x={75 + j * 60} y={base + 18} textAnchor="middle">{j + 1}</text></g>)}
        <text className="axis-name" x={530} y={base + 40} textAnchor="end">Ngày thứ i</text>
      </Box>}
      controls={<><Slider label="i bắt đầu từ" value={a} set={setA} min={1} max={8} /><Slider label="i dừng ở" value={b} set={setB} min={1} max={8} /></>}
      stats={[['Cộng', picked.length ? picked.join(' + ') : 'không có gì'], ['Tổng', String(s), 'c1']]}
      goals={[['Cộng ba ngày đầu tiên', a === 1 && b === 3], ['Tìm ba ngày liền nhau có tổng 43', b - a === 2 && s === 43], ['Làm tổng chỉ còn đúng một số hạng', a === b]]} />
  );
}
