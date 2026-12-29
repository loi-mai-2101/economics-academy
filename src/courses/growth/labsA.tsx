// Đồ thị chương 1–6: số liệu Maddison, bẫy Malthus, cú sốc, châu thổ Dương Tử, ngành mới, chọn kỹ thuật.
import { useState } from 'react';
import { MPD } from './data';
import { Frame, Year } from './frame';
import * as M from './model';
import { Choice, Curve, Dot, Lab, Plot, Slider, fmt } from '../../labs/kit';

const L2 = Math.log2;
export const YT: [number, string][] = [[1000, '1000'], [1200, '1200'], [1400, '1400'], [1600, '1600'], [1800, '1800'], [2000, '2000']];
export const LOGT: [number, string][] = [500, 1000, 2000, 4000, 8000, 16000, 32000, 64000].map((v) => [L2(v), fmt(v, 0)]);
const NAME: Record<string, string> = { NLD: 'Hà Lan', CHN: 'Trung Quốc', JPN: 'Nhật', KOR: 'Hàn Quốc' };
export const series = (c: M.C, log = true) => (MPD[c] as readonly (readonly [number, number])[]).map(([y, v]): [number, number] => [y, log ? L2(v) : v]);

export function MaddisonLab() {
  const [c, setC] = useState<M.C>('CHN'), [scale, setS] = useState<'thuong' | 'log'>('thuong'), [t, setT] = useState(1900);
  const log = scale === 'log', a = M.gdp('GBR', t), b = M.gdp(c, t), f = (v: number) => (log ? L2(v) : v), name = NAME[c];
  return (
    <Lab title="Một nghìn năm thu nhập" hint="Đổi nước, kéo năm. Rồi đổi sang thang gấp đôi: mỗi vạch cao hơn là thu nhập gấp đôi, nên đường dốc đều nghĩa là tăng đều phần trăm."
      plot={<Frame title={`GDP mỗi người của Anh và ${name}`} x={[1000, 2022]} y={log ? [L2(400), L2(64000)] : [0, 45000]} xt={YT} yt={log ? LOGT : [0, 10, 20, 30, 40].map((v) => [v * 1000, String(v)])} xLabel="Năm" yLabel={log ? 'GDP mỗi người ($ quốc tế 2011)' : 'GDP mỗi người (nghìn $ quốc tế 2011)'} >
        {(p) => <>{p.line(series('GBR', log), 'c1')}{p.line(series(c, log), 'c2')}
          {p.vline(t, 'mute', undefined, { dash: true })}
          {a !== null && p.dot('a', t, f(a), 'c1', 5.5, 'Anh', { left: t > 1500 })}{b !== null && p.dot('b', t, f(b), 'c2', 5.5, name, { left: t > 1500 })}</>}
      </Frame>}
      controls={<><Choice label="Nước so với Anh" value={c} set={setC} options={(Object.keys(NAME) as M.C[]).map((k) => [k, NAME[k]])} /><Choice label="Thang đo" value={scale} set={setS} options={[['thuong', 'Thang thường'], ['log', 'Thang gấp đôi']]} /><Year label="Năm" value={t} set={setT} min={1000} max={2022} /></>}
      stats={[['Anh', a === null ? 'chưa có số' : `$${fmt(a, 0)}`, 'c1'], [name, b === null ? 'chưa có số' : `$${fmt(b, 0)}`, 'c2'], [`Anh gấp mấy lần ${name}`, a && b ? fmt(a / b, 2) : '–']]}
      goals={[['Tìm một nước và một năm trước 1800 mà nước đó giàu gấp đôi Anh', !!a && !!b && t < 1800 && b >= 2 * a], ['Tìm lúc Anh giàu gấp hơn 10 lần Trung Quốc', c === 'CHN' && !!a && !!b && a > 10 * b], ['Tìm một năm mà Hàn Quốc, từng nghèo hơn Anh gần 10 lần, đã vượt Anh', c === 'KOR' && !!a && !!b && b > a]]} />
  );
}

export function BackwardLab() {
  const [g, setG] = useState(0.5);
  const at = (t: number) => M.grow(3306, g, t - 1820), y1000 = at(1000);
  return (
    <Lab title="Đi lùi từ năm 1820" hint="Năm 1820 người Anh có trung bình $3.306. Giả sử trước đó thu nhập tăng đều g % mỗi năm. Kéo g rồi xem tổ tiên họ sống bằng bao nhiêu."
      plot={<Frame title="Thu nhập đi lùi từ 1820" x={[1000, 1820]} y={[0, 3500]} xt={[[1000, '1000'], [1200, '1200'], [1400, '1400'], [1600, '1600'], [1820, '1820']]} sy={500} dy={0} xLabel="Năm" yLabel="GDP mỗi người ($)">
        {(p) => <>{p.curve(() => 414, 'mute', { dash: true })}{p.text(1010, 470, 'CHDC Congo năm 2000: $414')}{p.curve(at, 'c1')}{p.line(series('GBR', false).filter(([y]) => y <= 1820), 'c2')}{p.text(1330, 1900, 'Số ước lượng thật')}{p.dot('e', 1000, y1000, 'c1', 5.5, `Năm 1000: $${fmt(y1000, 0)}`)}</>}
      </Frame>}
      controls={<Slider label="Tốc độ tăng mỗi năm g (%)" value={g} set={setG} min={0} max={1} step={0.01} />}
      stats={[['Năm 1000 mỗi người có', `$${fmt(y1000, y1000 < 10 ? 2 : 0)}`, 'c1'], ['Ước lượng thật cho năm 1000', '$1.151', 'c2']]}
      goals={[['Tìm g làm năm 1000 khớp con số ước lượng $1.151 (lệch dưới $50)', Math.abs(y1000 - 1151) < 50], ['Tìm g nhỏ nhất làm năm 1000 nghèo hơn cả Congo năm 2000', y1000 < 414 && M.grow(3306, g - 0.01, -820) >= 414], ['Đặt g = 1 như nước giàu ngày nay. Có ai sống nổi không?', g === 1]]} />
  );
}

export function MalthusLab() {
  const [A, setA] = useState(20), [e, setE] = useState(0), [lift, setL] = useState(0);
  const q = M.malthus(A, e, lift);
  return (
    <Lab title="Sinh, tử và bao lúa" hint="Trục ngang: số bao lúa mỗi người một năm. No hơn thì sinh nhiều hơn, chết ít hơn. Dân số đứng yên ở chỗ hai đường cắt nhau. Đơn vị: giả định."
      plot={<Plot title="Tỉ lệ sinh và tử theo thu nhập" xMax={20} yMax={70} xLabel="Thu nhập (bao lúa mỗi người)" yLabel="Số ca trên 1.000 dân mỗi năm" probe={(y) => [['bao lúa', fmt(y)], ['sinh', fmt(M.birth(y, lift))], ['tử', fmt(M.death(y, e))]]}>
        {(e !== 0 || lift !== 0) && <><Curve fn={(y) => M.birth(y)} tone="c3" dash /><Curve fn={(y) => M.death(y)} tone="bad" dash /></>}
        <Curve fn={(y) => M.birth(y, lift)} tone="c3" label="Sinh" /><Curve fn={(y) => M.death(y, e)} tone="bad" label="Tử" />
        <Dot x={q.y} y={q.rate} label={`${fmt(q.y)} bao`} />
      </Plot>}
      controls={<><Slider label="Công nghệ và đất A" value={A} set={setA} min={10} max={40} /><Slider label="Bệnh tật, chiến tranh (thêm ca tử)" value={e} set={setE} min={-9} max={9} /><Slider label="Thói quen sinh con (thêm ca sinh)" value={lift} set={setL} min={-9} max={9} /></>}
      stats={[['Thu nhập khi dân số đứng yên', `${fmt(q.y)} bao`], ['Dân số khi đứng yên', `${fmt(q.n)} triệu`]]}
      goals={[['Tăng công nghệ để dân số lên 9 triệu. Thu nhập có đổi không?', Math.abs(q.n - 9) < 0.05 && A > 20], ['Làm mọi người giàu lên 12 bao mà không đụng tới công nghệ', A === 20 && Math.abs(q.y - 12) < 0.05], ['Cho bệnh tật nhiều hơn mà thu nhập vẫn là 10 bao', e > 0 && Math.abs(q.y - 10) < 0.05]]} />
  );
}

export function ShockLab() {
  const [kind, setK] = useState<'kill' | 'jump' | 'g'>('kill'), [v, setV] = useState(30);
  const o = kind === 'kill' ? { kill: v } : kind === 'jump' ? { jump: v } : { g: v / 30 }, h = M.history(o), end = h[300], peak = Math.max(...h.map((q) => q.y));
  const text = kind === 'kill' ? `${v}% dân chết ở năm 20` : kind === 'jump' ? `công nghệ tăng một lần ${v}%` : `công nghệ tăng đều ${fmt(v / 30, 2)}% mỗi năm`;
  return (
    <Lab title="Ba trăm năm sau cú sốc" hint="Vẫn mô hình ruộng lúa của chương 2. Chọn cú sốc, chọn độ lớn, xem thu nhập và dân số đi về đâu. Lúc đầu cả hai là 100."
      plot={<Frame title="Thu nhập và dân số sau cú sốc" x={[0, 300]} y={[0, 260]} sx={50} sy={50} dx={0} dy={0} xLabel="Năm" yLabel="So với lúc đầu (= 100)" right={78}>
        {(p) => <>{p.vline(20, 'mute', undefined, { dash: true })}{p.line(h.map((q) => [q.t, q.N * 25]), 'c2')}{p.line(h.map((q) => [q.t, q.y * 10]), 'c1')}{p.text(303, Math.min(236, end.y * 10 - 3), 'Thu nhập')}{p.text(303, Math.min(252, end.N * 25 - 3), 'Dân số')}</>}
      </Frame>}
      controls={<><Choice label="Loại cú sốc" value={kind} set={setK} options={[['kill', 'Dịch lớn'], ['jump', 'Phát minh một lần'], ['g', 'Phát minh đều đặn']]} /><Slider label="Độ lớn cú sốc (%)" value={v} set={setV} min={0} max={60} /></>}
      stats={[['Cú sốc', text], ['Thu nhập cao nhất', fmt(peak * 10, 0), 'c1'], ['Thu nhập năm 300', fmt(end.y * 10, 0), 'c1'], ['Dân số năm 300', fmt(end.N * 25, 0), 'c2']]}
      goals={[['Cho một trận dịch làm thu nhập có lúc vượt 140', kind === 'kill' && peak >= 14], ['Cho một phát minh làm dân số năm 300 vượt 200 mà thu nhập năm đó vẫn dưới 104', kind === 'jump' && end.N * 25 > 200 && end.y * 10 < 104], ['Làm thu nhập năm 300 cao hơn lúc đầu ít nhất 40%', end.y >= 14]]} />
  );
}

export function YangziLab() {
  const [k, setK] = useState(1), [t, setT] = useState(1700);
  const china = M.gdp('CHN', t)! * k, gb = M.gdp('GBR', t)!, nl = M.gdp('NLD', t)!, best = Math.max(gb, nl);
  const rows: [string, number, 'c1' | 'c2' | 'c3'][] = [['Anh', gb, 'c1'], ['Hà Lan', nl, 'c3'], ['Vùng giàu nhất của TQ', china, 'c2']];
  return (
    <Lab title="So nước với nước hay vùng với vùng?" hint="Trung Quốc rộng như cả châu Âu. Kéo thanh đầu để đổi từ mức trung bình cả nước sang một vùng giàu hơn trung bình k lần. Với châu thổ Dương Tử khoảng năm 1850, các nhà nghiên cứu dùng k khoảng 1,75."
      plot={<Frame title="So thu nhập ba nơi" x={[0, 9]} y={[0, 5000]} xt={rows.map(([n], i) => [1.5 + 3 * i, n])} sy={1000} dy={0} xLabel="" yLabel="GDP mỗi người ($ quốc tế 2011)">
        {(p) => <>{rows.map(([n, v, tone], i) => p.bar(n, 0.6 + 3 * i, 1.8, v, tone))}{rows.map(([n, v], i) => <g key={n}>{p.text(1.5 + 3 * i, Math.min(v + 90, 4900), fmt(v, 0), true, 'middle')}</g>)}</>}
      </Frame>}
      controls={<><Slider label="Vùng này giàu gấp mấy lần trung bình cả nước (k)" value={k} set={setK} min={1} max={2.5} step={0.05} /><Year label="Năm" value={t} set={setT} min={1500} max={1850} step={10} /></>}
      stats={[['So với Anh', `${fmt((100 * china) / gb, 0)}%`], ['So với nơi giàu hơn trong hai nước', `${fmt((100 * china) / best, 0)}%`]]}
      goals={[['Với k = 1,75, tìm một năm mà vùng giàu nhất Trung Quốc còn hơn cả Anh', k === 1.75 && china >= gb], ['Giữ k = 1,75, tìm năm mà nó chưa bằng nửa Anh', k === 1.75 && china < gb / 2], ['Ở năm 1800, thử mọi k. Có k nào đuổi kịp Anh không? (đặt k lớn nhất để trả lời)', t === 1800 && k === 2.5]]} />
  );
}

export function SectorsLab() {
  const [s, setS] = useState(10), [gm, setM] = useState(3), [gr, setR] = useState(0.2);
  const all = M.aggregate(s, gm, gr);
  return (
    <Lab title="Phát minh lừng lẫy, cả nước đi chậm" hint="Cả nước gồm ngành mới (bông, sắt, hơi nước) và phần còn lại. Tốc độ chung là trung bình có tính theo tỉ trọng. Số giả định."
      plot={<Plot title="Tốc độ tăng chung theo tỉ trọng ngành mới" xMax={100} yMax={6} xLabel="Tỉ trọng ngành mới trong kinh tế (%)" yLabel="Năng suất cả nước tăng (% mỗi năm)" probe={(x) => [['tỉ trọng (%)', fmt(x, 0)], ['% cả nước', fmt(M.aggregate(x, gm, gr), 2)]]}>
        <Curve fn={(x) => M.aggregate(x, gm, gr)} tone="c1" label="Cả nước" /><Curve fn={() => gm} tone="c2" dash label="Ngành mới" dy={-14} /><Dot x={s} y={all} tone="c1" label={`${fmt(all, 2)}%`} />
      </Plot>}
      controls={<><Slider label="Tỉ trọng ngành mới (%)" value={s} set={setS} min={0} max={60} /><Slider label="Ngành mới tăng (% mỗi năm)" value={gm} set={setM} min={0} max={6} step={0.1} /><Slider label="Phần còn lại tăng (% mỗi năm)" value={gr} set={setR} min={0} max={1} step={0.1} /></>}
      stats={[['Cả nước', `${fmt(all, 2)}% mỗi năm`, 'c1'], ['Phần do ngành mới góp', `${fmt((s * gm) / 100, 2)} điểm %`, 'c2'], ['Phần do các ngành cũ góp', `${fmt(((100 - s) * gr) / 100, 2)} điểm %`]]}
      goals={[['Ngành mới tăng ít nhất 5% mà cả nước vẫn dưới 0,6%', gm >= 5 && all < 0.6 && s > 0], ['Để cả nước tăng trên 1,5% khi các ngành cũ đứng yên', gr === 0 && all > 1.5], ['Tìm lúc các ngành cũ góp nhiều hơn ngành mới', s > 0 && gm > gr && (100 - s) * gr > s * gm]]} />
  );
}

export function TechniqueLab() {
  const [w, setW] = useState(8), [p, setP] = useState(8);
  const a = M.unitCost(M.HAND, w, p), b = M.unitCost(M.MACHINE, w, p), best = Math.min(a, b), tie = Math.abs(a - b) < 0.01;
  return (
    <Lab title="Thuê người hay đốt than?" hint="Hai cách làm 100 mét vải. Làm tay: 10 ngày công, 1 tấn than. Dùng máy: 4 ngày công, 10 tấn than. Đường xiên nối mọi cách làm tốn đúng bằng cách rẻ nhất. Số giả định."
      plot={<Plot title="Chọn kỹ thuật theo lương và giá than" xMax={14} yMax={14} xLabel="Ngày công" yLabel="Tấn than">
        <Curve fn={(x) => (best - w * x) / p} to={12} tone="c1" dy={-8} label="Tốn như nhau" />
        <Dot x={10} y={1} tone={a <= b ? 'c3' : 'mute'} guide={false} label={`Làm tay $${fmt(a, 0)}`} /><Dot x={4} y={10} tone={b <= a ? 'c3' : 'mute'} guide={false} label={`Dùng máy $${fmt(b, 0)}`} />
      </Plot>}
      controls={<><Slider label="Lương một ngày" value={w} set={setW} min={1} max={16} unit="$" /><Slider label="Giá một tấn than" value={p} set={setP} min={1} max={16} unit="$" /></>}
      stats={[['Cách rẻ hơn', tie ? 'Hoà nhau' : a < b ? 'Làm tay' : 'Dùng máy', 'c3'], ['Lương gấp mấy lần giá than', fmt(w / p, 2)]]}
      goals={[['Đặt lương và giá than để máy rẻ hơn làm tay', b < a - 0.01], ['Tìm lúc hai cách tốn bằng nhau', tie], ['Lương cao ($12 trở lên) mà vẫn nên làm tay', w >= 12 && a < b - 0.01]]} />
  );
}
