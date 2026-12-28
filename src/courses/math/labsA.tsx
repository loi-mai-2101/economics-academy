// Đồ thị chương 1–7: một biến.
import { useState } from 'react';
import * as M from './model';
import { Plane } from './plane';
import { Area, Choice, Curve, Dot, Lab, Plot, Slider, fmt } from '../../labs/kit';

const BILLS: [number, number][] = [[10, 80], [20, 100], [40, 140]];
export function LineLab() {
  const [k, setK] = useState(4), [b, setB] = useState(20);
  const hit = BILLS.filter(([x, y]) => Math.abs(b + k * x - y) < 0.01).length;
  return (
    <Lab title="Đoán công thức từ ba hoá đơn" hint="Ba chấm là chi phí thật của ba ngày. Chỉnh đường thẳng cho đi qua cả ba."
      plot={<Plot title="Chi phí theo số ly" xMax={50} yMax={250} xLabel="Số ly trong ngày" yLabel="Chi phí ($)" probe={(x) => [['ly', fmt(x, 0)], ['$ theo đường của bạn', fmt(b + k * x, 0)]]}>
        <Curve fn={(x) => b + k * x} tone="c1" label="C(Q)" /><Dot x={0} y={b} guide={false} tone="c1" />
        {BILLS.map(([x, y]) => <Dot key={x} x={x} y={y} tone="c2" guide={false} />)}
      </Plot>}
      controls={<><Slider label="Độ dốc: mỗi ly tốn thêm" value={k} set={setK} min={0} max={5} step={0.5} unit="$" /><Slider label="Điểm bắt đầu: tiền thuê" value={b} set={setB} min={0} max={120} step={10} unit="$" /></>}
      stats={[['Công thức của bạn', `C(Q) = ${b} + ${fmt(k)}Q`], ['Số chấm đi qua', `${hit}/3`]]}
      goals={[['Đi qua cả ba chấm', hit === 3], ['Giữ độ dốc vừa tìm được, giảm tiền thuê một nửa', k === 2 && b === 30], ['Làm cho mỗi ly thêm không tốn gì cả', k === 0]]} />
  );
}

export function GrowthLab() {
  const [r, setR] = useState(4), [n, setN] = useState(20);
  const c = (t: number) => M.compound(1, r / 100, t), s = (t: number) => 1 + (r / 100) * t;
  return (
    <Lab title="Lãi đẻ ra lãi" hint="Gửi $1.000. Lãi đơn chỉ tính trên $1.000 gốc. Lãi kép tính trên cả phần lãi cũ."
      plot={<Plot title="Lãi đơn và lãi kép" xMax={50} yMax={8} xLabel="Số năm" yLabel="Số tiền (nghìn $)" probe={(t) => [['năm', fmt(t, 0)], ['lãi kép', fmt(c(t), 2)], ['lãi đơn', fmt(s(t), 2)]]}>
        <Curve fn={() => 2} tone="mute" dash label="gấp đôi" /><Curve fn={s} tone="c2" label="Lãi đơn" dy={6} /><Curve fn={c} tone="c1" label="Lãi kép" dy={-6} />
        <Dot x={n} y={c(n)} tone="c1" /><Dot x={n} y={s(n)} tone="c2" guide={false} />
      </Plot>}
      controls={<><Slider label="Lãi suất mỗi năm" value={r} set={setR} min={1} max={10} unit="%" /><Slider label="Số năm" value={n} set={setN} min={0} max={50} unit="năm" /></>}
      stats={[['Lãi kép', `$${fmt(1000 * c(n), 0)}`, 'c1'], ['Lãi đơn', `$${fmt(1000 * s(n), 0)}`, 'c2']]}
      goals={[['Ở lãi 7%, tìm năm đầu tiên tiền đã gấp đôi', r === 7 && n === 11], ['Tìm lúc lãi kép cho nhiều tiền gấp đôi lãi đơn', c(n) >= 2 * s(n)], ['Tìm lúc hai cách chênh nhau dưới $20', n >= 2 && c(n) - s(n) < 0.02]]} />
  );
}

export function SecantLab() {
  const [q, setQ] = useState(4), [h, setH] = useState(4);
  const { R, MR } = M.ben, avg = (R(q + h) - R(q)) / h;
  return (
    <Lab title="Thu nhỏ bước đi" hint="Đường cam nối hai điểm. Kéo bước h nhỏ dần, xem nó áp sát đường tím chỉ chạm một điểm."
      plot={<Plot title="Cát tuyến tiến về tiếp tuyến" xMax={14} yMax={1400} xLabel="Số bàn mỗi tuần (Q)" yLabel="Doanh thu ($)" probe={(x) => [['bàn', fmt(x)], ['$ doanh thu', fmt(R(x), 0)]]}>
        <Curve fn={R} tone="c1" label="R(Q)" dy={10} /><Curve fn={(x) => R(q) + MR(q) * (x - q)} tone="c4" label="Tiếp tuyến" dy={-6} dash /><Curve fn={(x) => R(q) + avg * (x - q)} tone="c2" label="Nối 2 điểm" dy={6} />
        <Dot x={q} y={R(q)} /><Dot x={q + h} y={R(q + h)} tone="c2" />
      </Plot>}
      controls={<><Slider label="Đang làm" value={q} set={setQ} min={1} max={10} step={0.5} unit="bàn" /><Slider label="Bước thêm h" value={h} set={setH} min={0.1} max={4} step={0.1} unit="bàn" /></>}
      stats={[['Độ dốc nối 2 điểm', `${fmt(avg)} $/bàn`, 'c2'], ['Độ dốc tiếp tuyến', `${fmt(MR(q))} $/bàn`, 'c4'], ['Lệch', fmt(Math.abs(avg - MR(q)))]]}
      goals={[['Làm hai độ dốc lệch nhau dưới 2', Math.abs(avg - MR(q)) < 2], ['Tìm Q mà tiếp tuyến nằm ngang', q === 10], ['Từ Q = 4, tìm h để đường nối 2 điểm dốc đúng 100', q === 4 && Math.abs(avg - 100) < 0.01]]} />
  );
}

export function ExpLab() {
  const [a, setA] = useState(2), [x, setX] = useState(1);
  const y = a ** x, sl = Math.log(a) * y, k = Math.log(a);
  return (
    <Lab title="Đi tìm số e" hint="Với mỗi cơ số a, so độ dốc của đường với độ cao của nó tại cùng một điểm."
      plot={<Plot title="Độ dốc của a mũ x" xMax={2.5} yMax={12} xLabel="x" yLabel="Độ cao a mũ x" probe={(v) => [['x', fmt(v, 2)], ['độ cao', fmt(a ** v, 2)], ['độ dốc', fmt(k * a ** v, 2)]]}>
        <Curve fn={(v) => a ** v} tone="c1" label="a mũ x" dy={-8} /><Curve fn={(v) => y + sl * (v - x)} tone="c4" dash label="Tiếp tuyến" dy={8} /><Dot x={x} y={y} />
      </Plot>}
      controls={<><Slider label="Cơ số a" value={a} set={setA} min={1.5} max={3.5} step={0.02} /><Slider label="Vị trí x" value={x} set={setX} min={0} max={2} step={0.1} /></>}
      stats={[['Độ cao', fmt(y, 2), 'c1'], ['Độ dốc', fmt(sl, 2), 'c4'], ['Độ dốc ÷ độ cao', fmt(k, 3)]]}
      goals={[['Tìm cơ số để độ dốc bằng đúng độ cao (tỉ số ≈ 1)', Math.abs(k - 1) < 0.006], ['Tìm cơ số để độ dốc chỉ bằng nửa độ cao', Math.abs(k - 0.5) < 0.0062], ['Giữ cơ số, kéo x về 0 và để ý: tỉ số có đổi không?', x === 0]]} />
  );
}

export function ProfitLab() {
  const [q, setQ] = useState(2), [c, setC] = useState(40);
  const { R, C, MR, MC, profit } = M.ben, mr = MR(q), mc = MC(q, c), pi = profit(q, c);
  return (
    <Lab title="Tuần này đóng mấy cái bàn?" hint="Khoảng hở giữa hai đường là tiền lãi. Nó rộng nhất khi hai vạch dốc song song."
      plot={<Plot title="Doanh thu và chi phí" xMax={12} yMax={1400} xLabel="Số bàn mỗi tuần (Q)" yLabel="$ mỗi tuần" probe={(x) => [['bàn', fmt(x)], ['doanh thu', fmt(R(x), 0)], ['chi phí', fmt(C(x, c), 0)]]}>
        <Area tone={pi >= 0 ? 'c3' : 'bad'} pts={[[q - 0.12, C(q, c)], [q + 0.12, C(q, c)], [q + 0.12, R(q)], [q - 0.12, R(q)]]} />
        <Curve fn={R} tone="c1" label="Doanh thu" /><Curve fn={(x) => C(x, c)} tone="c2" label="Chi phí" />
        <Curve fn={(x) => R(q) + mr * (x - q)} from={Math.max(0, q - 1.6)} to={q + 1.6} tone="mute" /><Curve fn={(x) => C(q, c) + mc * (x - q)} from={Math.max(0, q - 1.6)} to={q + 1.6} tone="mute" />
        <Dot x={q} y={R(q)} tone="c1" guide={false} /><Dot x={q} y={C(q, c)} tone="c2" guide={false} />
      </Plot>}
      controls={<><Slider label="Số bàn" value={q} set={setQ} min={0} max={10} step={0.5} /><Slider label="Tiền gỗ mỗi bàn" value={c} set={setC} min={0} max={120} step={20} unit="$" /></>}
      stats={[['Thu thêm (MR)', `$${fmt(mr, 0)}`, 'c1'], ['Tốn thêm (MC)', `$${fmt(mc, 0)}`, 'c2'], ['Lãi', `$${fmt(pi, 0)}`, 'c3']]}
      goals={[['Gỗ $40: tìm số bàn lãi nhất', c === 40 && q === 4], ['Gỗ tăng lên $80: tìm lại', c === 80 && q === 3], ['Tìm chỗ doanh thu vẫn đang tăng mà lãi đã giảm', mr > 0 && mc > mr]]} />
  );
}

export function CubicLab() {
  const [q, setQ] = useState(3), [p, setP] = useState(15);
  const f = (x: number) => M.cubic.profit(p, x), s = M.cubic.slope(p, q), cv = 18 - 6 * q;
  const top = Math.max(...Array.from({ length: 91 }, (_, i) => f(i / 10)));
  return (
    <Lab title="Hai chỗ dốc bằng 0" hint="Kéo sản lượng. Chấm đi qua một cái đáy rồi mới tới đỉnh. Sau đó hạ giá bán xem đỉnh còn đáng leo không."
      plot={<Plane title="Lãi theo sản lượng" x={[0, 9]} y={[-40, 80]} sx={1} sy={20} xLabel="Sản lượng (Q)" yLabel="Lãi, chưa trừ chi phí cố định ($)">{(g) => <>
        {g.curve(f, 'c3', 0, 9)}{g.curve((x) => f(q) + s * (x - q), 'c4', q - 1.3, q + 1.3)}{g.dot(q, f(q), 'mute', `lãi ${fmt(f(q))}`)}</>}</Plane>}
      controls={<><Slider label="Sản lượng" value={q} set={setQ} min={0} max={9} step={0.5} /><Slider label="Giá bán" value={p} set={setP} min={6} max={21} step={3} unit="$" /></>}
      stats={[['Độ dốc', fmt(s), 'c4'], ['Độ dốc đang', cv > 0 ? 'tăng (cong lên)' : cv < 0 ? 'giảm (cong xuống)' : 'đổi chiều cong'], ['Lãi', `$${fmt(f(q))}`, 'c3']]}
      goals={[['Giá $15: tìm cái đáy, nơi lãi thấp nhất gần đó', p === 15 && q === 1], ['Giá $15: tìm đỉnh', p === 15 && q === 5], ['Tìm mức giá mà không làm gì (Q = 0) còn hơn mọi mức khác', q === 0 && top <= 1e-9]]} />
  );
}

export function SeriesLab() {
  const [a, setA] = useState(60), [n, setN] = useState(3);
  const k = a / 100, tot = 100 * M.geo(k, n), lim = 100 / (1 - k);
  return (
    <Lab title="$100 chạy qua bao nhiêu túi?" hint="Ai nhận tiền cũng tiêu lại một phần. Mỗi cột là tổng đã chi sau từng vòng."
      plot={<Plot title="Tổng cộng dồn tiến về giới hạn" xMax={20} yMax={600} xLabel="Số vòng" yLabel="Tổng chi tiêu ($)" probe={(x) => { const j = Math.max(1, Math.ceil(x)); return [['vòng', fmt(j, 0)], ['chi vòng này', fmt(100 * k ** (j - 1))], ['tổng tới đây', fmt(100 * M.geo(k, j))]]; }}>
        {Array.from({ length: n }, (_, i) => { const lo = 100 * M.geo(k, i), hi = 100 * M.geo(k, i + 1); return <g key={i}><Area tone="c1" pts={[[i + 0.12, 0], [i + 0.88, 0], [i + 0.88, lo], [i + 0.12, lo]]} /><Area tone="c2" pts={[[i + 0.12, lo], [i + 0.88, lo], [i + 0.88, hi], [i + 0.12, hi]]} /></g>; })}
        <Curve fn={() => lim} tone="c3" dash label={`trần ${fmt(lim, 0)}`} />
      </Plot>}
      controls={<><Slider label="Phần được tiêu lại" value={a} set={setA} min={0} max={80} step={5} unit="%" /><Slider label="Số vòng" value={n} set={setN} min={1} max={20} /></>}
      stats={[['Vòng cuối thêm', `$${fmt(100 * k ** (n - 1), 2)}`, 'c2'], ['Tổng tới giờ', `$${fmt(tot)}`, 'c1'], ['Đã đạt', `${fmt((tot / lim) * 100, 0)}% giới hạn`, 'c3']]}
      goals={[['Tìm phần tiêu lại để tổng tiến về 400', a === 75], ['Tiêu lại 80%: tìm vòng đầu tiên tổng vượt 90% giới hạn', a === 80 && n === 11], ['Tìm phần tiêu lại để tổng không bao giờ quá 150', a > 0 && lim <= 150]]} />
  );
}

export function RiemannLab() {
  const [n, setN] = useState(2), [b, setB] = useState(4);
  const { MC } = M.ben, w = b / n, est = M.leftSum(MC, b, n), real = 40 * b + 10 * b * b;
  return (
    <Lab title="Cắt nhỏ rồi cộng lại" hint="Mỗi cột là chi phí của một đoạn sản xuất nhỏ. Cắt càng mỏng, phần hở càng ít."
      plot={<Plot title="Diện tích dưới đường chi phí biên" xMax={8} yMax={220} xLabel="Số bàn (Q)" yLabel="MC ($ mỗi bàn)" probe={(x) => [['bàn', fmt(x)], ['MC', fmt(MC(x), 0)]]}>
        {Array.from({ length: n }, (_, i) => { const x = i * w, e = x + w * 0.97; return <g key={i}><Area tone="c2" pts={[[x, 0], [x, MC(x)], [e, MC(x)], [e, 0]]} /><Area tone="bad" pts={[[x, MC(x)], [x + w, MC(x + w)], [x + w, MC(x)]]} /></g>; })}
        <Curve fn={MC} tone="c2" label="MC" />
      </Plot>}
      controls={<><Slider label="Số cột" value={n} set={setN} min={1} max={40} /><Slider label="Làm tới" value={b} set={setB} min={1} max={8} unit="bàn" /></>}
      stats={[['Tổng các cột', `$${fmt(est)}`, 'c2'], ['Diện tích thật', `$${fmt(real, 0)}`], ['Còn thiếu', `$${fmt(real - est)}`, 'bad']]}
      goals={[['Làm 4 bàn: ép phần thiếu xuống dưới $5', b === 4 && real - est < 5], ['Tìm số bàn để diện tích thật bằng đúng $600', b === 6], ['Làm 8 bàn: cắt để phần thiếu còn đúng một nửa so với 1 cột', b === 8 && n === 2]]} />
  );
}

export function CsLab() {
  const [p, setP] = useState(51), [view, setV] = useState<'cong' | 'thang'>('cong');
  const { q, cs, triangle } = M.curvedCS(p), top = Array.from({ length: 31 }, (_, i): [number, number] => [(i * q) / 30, 100 - ((i * q) / 30) ** 2]);
  return (
    <Lab title="Phần lời của người mua khi cầu cong" hint="Kéo giá. Đổi cách tính để xem công thức tam giác bỏ sót chỗ nào."
      plot={<Plot title="Thặng dư tiêu dùng" xMax={11} yMax={110} xLabel="Lượng (nghìn vé)" yLabel="Giá ($)" probe={(x) => (x > 10 ? null : [['nghìn vé', fmt(x)], ['$ chịu trả', fmt(100 - x * x)]])}>
        <Area tone="c1" label="CS" pts={view === 'cong' ? [[0, p], ...top] : [[0, p], [0, 100], [q, p]]} />
        <Curve fn={(x) => 100 - x * x} to={10} tone="c1" label="Cầu" dy={-8} /><Curve fn={() => p} tone="c2" label="Giá" /><Dot x={q} y={p} guide={false} label={`mua ${fmt(q)}`} />
      </Plot>}
      controls={<><Slider label="Giá vé" value={p} set={setP} min={10} max={95} unit="$" /><Choice label="Cách tính" value={view} set={setV} options={[['cong', 'Tích phân'], ['thang', 'Tam giác']]} /></>}
      stats={[['CS thật', `${fmt(cs)} nghìn $`, 'c1'], ['Tính kiểu tam giác', `${fmt(triangle)} nghìn $`], ['Bỏ sót', `${fmt(cs - triangle)} nghìn $`]]}
      goals={[['Tìm giá để CS thật bằng đúng 144', Math.abs(cs - 144) < 0.01], ['Tìm giá để CS gấp ít nhất 3 lần mức đó', cs >= 432], ['Bật cách tam giác ở giá dưới $40 để thấy phần sót', view === 'thang' && p < 40]]} />
  );
}
