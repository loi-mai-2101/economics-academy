// Đồ thị chương 7–10: Engels' pause, hai miền, quá độ dân số, số con, đuổi kịp, phần mất nếu bỏ một ngành.
import { useState } from 'react';
import { Frame, Year } from './frame';
import * as M from './model';
import { Curve, Dot, Lab, Plot, Slider, fmt } from '../../labs/kit';

const at = (y: number) => M.CRAFTS.find((r) => r[0] === y)!;
export function PauseLab() {
  const [a, setA] = useState(1770), [len, setL] = useState(30);
  const b = Math.min(1860, a + len), A = at(a), B = at(b), gp = M.rate(A[1], B[1], b - a), gw = M.rate(A[2], B[2], b - a);
  return (
    <Lab title="Bánh to ra, thợ được bao nhiêu?" hint="Hai đường là số ước lượng của Crafts (2020), năm 1770 = 100. Chọn năm bắt đầu và số năm, rồi so hai tốc độ."
      plot={<Frame title="Sản lượng mỗi lao động và thu nhập thực của thợ" x={[1770, 1860]} y={[90, 180]} xt={[1770, 1790, 1810, 1830, 1850].map((v) => [v, String(v)])} sy={20} dy={0} xLabel="Năm" yLabel="1770 = 100" right={112}>
        {(p) => <><rect x={p.X(a)} width={p.X(b) - p.X(a)} y={28} height={260} style={{ fill: 'var(--ink-faint)', fillOpacity: 0.2 }} />
          {p.line(M.CRAFTS.map((r) => [r[0], r[1]]), 'c1')}{p.line(M.CRAFTS.map((r) => [r[0], r[2]]), 'c2')}{p.text(1861.5, 164, 'Sản lượng')}{p.text(1861.5, 150, 'Thu nhập thợ')}
          {[A, B].map((r, i) => <g key={i}>{p.dot(`o${i}`, r[0], r[1], 'c1')}{p.dot(`w${i}`, r[0], r[2], 'c2')}</g>)}</>}
      </Frame>}
      controls={<><Year label="Từ năm" value={a} set={(v) => { setA(v); if (v + len > 1860) setL(1860 - v); }} min={1770} max={1850} step={10} /><Slider label="Trong mấy năm" value={len} set={(v) => setL(Math.min(v, 1860 - a))} min={10} max={90} step={10} /></>}
      stats={[['Khoảng đang xem', `${a}–${b}`], ['Sản lượng mỗi lao động tăng', `${fmt(gp, 2)}% mỗi năm`, 'c1'], ['Thu nhập thực của thợ tăng', `${fmt(gw, 2)}% mỗi năm`, 'c2']]}
      goals={[['Tìm 30 năm mà thu nhập thợ tăng chưa tới một nửa tốc độ của sản lượng', b - a === 30 && gw < gp / 2 && gw > 0], ['Tìm 30 năm mà thợ được chia nhanh hơn sản lượng', b - a === 30 && gw > gp], ['Tìm một khoảng dài ít nhất 80 năm mà hai tốc độ lệch nhau dưới 0,1 điểm', b - a >= 80 && Math.abs(gp - gw) < 0.1]]} />
  );
}

export function NorthSouthLab() {
  const [up, setU] = useState(10), [down, setD] = useState(10), [north, setN] = useState(50);
  const r = M.regions(up, down, north), rows: [string, number, number, 'c1' | 'c2' | 'c3'][] = [['Miền bắc', 80, r.n, 'c1'], ['Miền nam', 100, r.s, 'c2'], ['Trung bình cả nước', 90, r.avg, 'c3']];
  return (
    <Lab title="Con số trung bình giấu gì" hint="Trước công nghiệp hoá: lương miền bắc 80, miền nam 100, mỗi bên nửa số thợ. Cột nhạt là lúc đầu, cột đậm là về sau. Số giả định."
      plot={<Frame title="Lương hai miền và trung bình" x={[0, 9]} y={[0, 140]} xt={rows.map(([n], i) => [1.5 + 3 * i, n])} sy={20} dy={0} xLabel="" yLabel="Lương thực tế">
        {(p) => <>{rows.map(([n, v0], i) => p.bar(`0${n}`, 0.5 + 3 * i, 0.95, v0, 'mute'))}{rows.map(([n, , v1, tone], i) => p.bar(n, 1.5 + 3 * i, 0.95, v1, tone))}{rows.map(([n, v0, v1], i) => <g key={n}>{p.text(0.97 + 3 * i, v0 + 3, fmt(v0, 0), false, 'middle')}{p.text(1.97 + 3 * i, v1 + 3, fmt(v1, 0), true, 'middle')}</g>)}</>}
      </Frame>}
      controls={<><Slider label="Lương miền bắc tăng (%)" value={up} set={setU} min={0} max={60} /><Slider label="Lương miền nam giảm (%)" value={down} set={setD} min={0} max={40} /><Slider label="Số thợ sống ở miền bắc về sau (%)" value={north} set={setN} min={20} max={80} /></>}
      stats={[['Trung bình trước', '90'], ['Trung bình sau', fmt(r.avg, 1), 'c3']]}
      goals={[['Giữ trung bình gần như đứng yên (89–91) trong khi miền bắc tăng ít nhất 25%', up >= 25 && Math.abs(r.avg - 90) <= 1], ['Không miền nào giảm lương, vậy mà trung bình cả nước vẫn giảm', down === 0 && r.avg < 90], ['Cả nước tăng trung bình trên 10% dù miền nam mất 10% trở lên', r.avg > 99 && down >= 10]]} />
  );
}

export function TransitionLab() {
  const [D, setD] = useState(80), [L, setL] = useState(40), k = M.popTimes(L), T = 260;
  const peak = 30 * Math.min(1, L / D);
  return (
    <Lab title="Người chết ít đi trước, sinh ít đi sau" hint="Cả hai tỉ lệ cùng rơi từ 40 xuống 10 phần nghìn. Khoảng hở giữa hai đường chính là phần dân số tăng thêm. Số giả định."
      plot={<Frame title="Tỉ lệ sinh và tử" x={[0, T]} y={[0, 50]} sx={50} sy={10} dx={0} dy={0} xLabel="Năm" yLabel="Số ca trên 1.000 dân mỗi năm">
        {(p) => <><polygon className="area c4" points={[...Array.from({ length: T + 1 }, (_, t) => [t, M.birthAt(t, D, L)]), ...Array.from({ length: T + 1 }, (_, i) => [T - i, M.deathAt(T - i, D)])].map(([t, v]) => `${p.X(t)},${p.Y(v)}`).join(' ')} />
          {p.curve((t) => M.deathAt(t, D), 'bad')}{p.curve((t) => M.birthAt(t, D, L), 'c3')}{p.text(4, 34, 'Tử')}{p.text(24 + L, 42, 'Sinh', false)}{L >= 20 && p.text(20 + (D + L) / 2, 24, 'dân số tăng', true, 'middle')}</>}
      </Frame>}
      controls={<><Slider label="Mỗi tỉ lệ mất bao lâu để rơi xong" value={D} set={setD} min={20} max={140} step={5} unit="năm" /><Slider label="Sinh giảm muộn hơn tử" value={L} set={setL} min={0} max={90} step={1} unit="năm" /></>}
      stats={[['Dân số cuối cùng gấp', `${fmt(k, 1)} lần`, 'c4'], ['Lúc tăng nhanh nhất', `${fmt(peak / 10, 1)}% mỗi năm`]]}
      goals={[['Làm dân số tăng đúng khoảng gấp đôi (1,95–2,05)', k > 1.95 && k < 2.05], ['Làm dân số tăng hơn 7 lần', k > 7], ['Dân số gấp hơn 4 lần mà không lúc nào tăng quá 1,2% mỗi năm', k > 4 && peak <= 12]]} />
  );
}

export function KidsLab() {
  const [th, setT] = useState(0.2), [c, setC] = useState(10), q = M.family(th, c);
  return (
    <Lab title="Thêm một đứa con hay thêm sách vở?" hint="Nhà này có 60 đồng cho con cái. Mỗi con tốn c đồng ăn mặc, cộng e đồng tiền học. Cha mẹ chọn chỗ làm tổng tay nghề của các con lớn nhất. Số giả định."
      plot={<Plot title="Số con và tiền học mỗi con" xMax={20} yMax={7} xLabel="Tiền học mỗi con (e)" yLabel="Số con (n)" probe={(e) => [['tiền học mỗi con', fmt(e)], ['con nuôi nổi', fmt(60 / (c + e))]]}>
        <Curve fn={(e) => 60 / (c + e)} tone="c1" label="Vừa túi tiền" /><Curve fn={(e) => q.total / (1 + th * Math.sqrt(e))} to={16} tone="c4" dash label="Vui ngang nhau" dy={18} /><Dot x={q.e} y={q.n} tone="c2" label={`${fmt(q.n)} con`} />
      </Plot>}
      controls={<><Slider label="Học đáng giá tới đâu (θ)" value={th} set={setT} min={0} max={1} step={0.05} /><Slider label="Tiền ăn mặc mỗi con (c)" value={c} set={setC} min={8} max={20} unit="đồng" /></>}
      stats={[['Số con', fmt(q.n), 'c2'], ['Tiền học mỗi con', `${fmt(q.e)} đồng`], ['Tay nghề mỗi con', fmt(q.skill, 2)]]}
      goals={[['Giữ c = 10, làm nhà này bớt ít nhất 2 con', c === 10 && q.n <= 4], ['Làm số con xuống dưới 3', q.n < 3], ['Học không đáng gì. Cha mẹ chi bao nhiêu cho sách vở?', th === 0]]} />
  );
}

export function CatchupLab() {
  const [r, setR] = useState(20), [gf, setF] = useState(4), [gl, setL] = useState(2);
  const n = M.catchYears(r, gf, gl), ok = Number.isFinite(n) && n <= 250;
  return (
    <Lab title="Bao lâu thì đuổi kịp?" hint="Nước đi trước bắt đầu ở 100 và tăng đều. Nước đi sau bắt đầu thấp hơn nhưng có thể chạy nhanh hơn. Trục dọc: mỗi vạch là gấp bốn."
      plot={<Frame title="Hai nước đuổi nhau" x={[0, 150]} y={[Math.log2(3), Math.log2(3200)]} sx={25} dx={0} yt={[6, 25, 100, 400, 1600].map((v) => [Math.log2(v), fmt(v, 0)])} xLabel="Năm" yLabel="Thu nhập (nước đi trước năm 0 = 100)">
        {(p) => <>{p.curve((t) => Math.log2(M.grow(100, gl, t)), 'c1')}{p.curve((t) => Math.log2(M.grow(r, gf, t)), 'c2')}{ok && n <= 150 && p.dot('m', n, Math.log2(M.grow(100, gl, n)), 'c3', 6, `năm ${fmt(n, 0)}`, { left: n > 60 })}{p.text(3, Math.log2(100) + 0.5, 'Đi trước')}{p.text(3, Math.log2(r) - 0.75, 'Đi sau')}</>}
      </Frame>}
      controls={<><Slider label="Nước đi sau bằng mấy % nước đi trước" value={r} set={setR} min={5} max={90} /><Slider label="Nước đi sau tăng (% mỗi năm)" value={gf} set={setF} min={0} max={9} step={0.1} /><Slider label="Nước đi trước tăng (% mỗi năm)" value={gl} set={setL} min={0} max={4} step={0.1} /></>}
      stats={[['Đuổi kịp sau', Number.isFinite(n) ? `${fmt(n, 0)} năm` : 'không bao giờ', 'c3'], ['Chênh tốc độ', `${fmt(gf - gl, 1)} điểm %`]]}
      goals={[['Dựng lại Hàn Quốc 1960: bằng 9% nước Mỹ, tăng 5,7%, còn Mỹ tăng 2%', r === 9 && Math.abs(gf - 5.7) < 0.01 && Math.abs(gl - 2) < 0.01], ['Bắt đầu từ 20%, đuổi kịp trong vòng 50 năm khi nước đi trước tăng 2%', r === 20 && Math.abs(gl - 2) < 0.01 && n <= 50], ['Nước đi sau vẫn tăng trên 2% mà không bao giờ đuổi kịp', gf > 2 && !Number.isFinite(n)]]} />
  );
}

export function WilliamsLab() {
  const [s, setS] = useState(2.5), [alt, setA] = useState(80), [sp, setP] = useState(0);
  const d = s * (1 - alt / 100), sum = M.lossWithout(s, alt, sp);
  const rows: [string, number, 'c1' | 'c2' | 'bad'][] = [['Tỉ trọng ngành', s, 'c1'], ['Mất trực tiếp', d, 'c2'], ['Mất cả lan toả', sum, 'bad']];
  return (
    <Lab title="Bỏ một ngành đi, cả nước mất bao nhiêu?" hint="Ngành đường của Anh ở Caribe chiếm chưa tới 2,5% thu nhập (Eltis và Engerman). Phần mất thật còn tuỳ hai câu hỏi ở hai thanh dưới. Hai thanh đó là giả định của bạn, không phải số đo."
      plot={<Frame title="Từ tỉ trọng tới phần mất thật" x={[0, 9]} y={[0, 10]} xt={rows.map(([n], i) => [1.5 + 3 * i, n])} sy={2} dy={0} xLabel="" yLabel="% thu nhập quốc gia">
        {(p) => <>{rows.map(([n, v, tone], i) => p.bar(n, 0.6 + 3 * i, 1.8, Math.min(v, 10), tone))}{rows.map(([n, v], i) => <g key={n}>{p.text(1.5 + 3 * i, Math.min(v, 9.3) + 0.25, `${fmt(v, 2)}%`, true, 'middle')}</g>)}</>}
      </Frame>}
      controls={<><Slider label="Ngành chiếm (% thu nhập)" value={s} set={setS} min={0.5} max={5} step={0.5} /><Slider label="Nếu bỏ, vốn và người làm việc khác được mấy % giá trị cũ" value={alt} set={setA} min={0} max={100} step={5} /><Slider label="Mỗi $1 của ngành kéo thêm nơi khác bao nhiêu $" value={sp} set={setP} min={0} max={1.5} step={0.1} /></>}
      stats={[['Thu nhập quốc gia mất', `${fmt(sum, 2)}%`, 'bad'], ['So với tỉ trọng ngành', `${fmt(sum / s, 2)} lần`]]}
      goals={[['Giữ tỉ trọng 2,5%. Làm phần mất nhỏ hơn 0,3% (phía "nhỏ thôi")', s === 2.5 && sum < 0.3], ['Vẫn 2,5%. Làm phần mất khoảng 3,5%, cỡ con số của Heblich và cộng sự', s === 2.5 && Math.abs(sum - 3.5) < 0.1], ['Làm phần mất đúng bằng tỉ trọng. Lúc đó hai giả định bù nhau thế nào?', Math.abs(sum - s) < 0.001 && sp > 0]]} />
  );
}

