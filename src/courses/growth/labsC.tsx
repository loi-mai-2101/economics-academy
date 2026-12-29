// Đồ thị chương 11–13: biến công cụ, ranh giới mita, tích luỹ hay công nghệ, hội tụ, bốn nhóm người, đường học hỏi.
import { useMemo, useState } from 'react';
import { Frame, Year } from './frame';
import * as M from './model';
import { Choice, Curve, Dot, Lab, Plot, Slider, fmt } from '../../labs/kit';

export function IvLab() {
  const [hid, setH] = useState(0), [dir, setD] = useState(0), [bad, setB] = useState(0), [seed, setS] = useState(3), [view, setV] = useState<'iv' | 'first'>('iv');
  const d = useMemo(() => M.colonies(hid, dir, bad, seed), [hid, dir, bad, seed]), first = view === 'first';
  const xs = first ? d.z : d.inst, ys = first ? d.inst : d.inc, b = M.slope(xs, ys), a = M.mean(ys) - b * M.mean(xs), iva = M.mean(ys) - d.iv * M.mean(xs), weak = d.F < 10;
  return (
    <Lab title="Mượn tỉ lệ tử vong để đo thể chế" hint="64 nước giả định. Mỗi điểm thể chế làm log thu nhập tăng thật sự 0,5. Kéo ba thanh để phá dần các điều kiện, xem cách nào còn trả lời đúng."
      plot={first
        ? <Frame title="Tử vong và thể chế" x={[0.5, 7.5]} y={[2, 14]} sx={1} sy={2} xLabel="Tử vong của người định cư (log)" yLabel="Điểm thể chế hôm nay">{(p) => <>{xs.map((x, i) => p.dot(i, x, ys[i], i < bad ? 'bad' : 'c1', 4, undefined, { faint: true }))}{p.curve((x) => a + b * x, 'c1')}{bad > 0 && p.text(0.7, 2.6, 'Chấm đỏ: số mượn của nơi khác')}</>}</Frame>
        : <Frame title="Thể chế và thu nhập" x={[2, 14]} y={[4, 16]} sx={2} sy={2} xLabel="Điểm thể chế hôm nay" yLabel="Log thu nhập" >{(p) => <>{xs.map((x, i) => p.dot(i, x, ys[i], 'c1', 4, undefined, { faint: true }))}{p.curve((x) => a + b * x, 'c2')}{p.curve((x) => iva + d.iv * x, 'c3')}{p.text(2.3, 14.6, `OLS (cam): ${fmt(d.ols, 2)}`)}{p.text(2.3, 13.5, `Biến công cụ (lục): ${fmt(d.iv, 2)}`)}</>}</Frame>}
      controls={<><Choice label="Xem hình nào" value={view} set={setV} options={[['iv', 'Thể chế → thu nhập'], ['first', 'Tử vong → thể chế']]} />
        <Slider label="Yếu tố ẩn làm giàu, vừa làm thể chế tốt" value={hid} set={setH} min={0} max={1} step={0.1} /><Slider label="Bệnh tật tự nó làm nghèo (đường tắt)" value={dir} set={setD} min={0} max={0.4} step={0.05} /><Slider label="Số nước phải mượn số tử vong bừa" value={bad} set={setB} min={0} max={64} /><button className="btn" type="button" onClick={() => setS(seed + 1)}>Gieo 64 nước khác</button></>}
      stats={[['Sự thật', '0,50'], ['OLS', fmt(d.ols, 2), 'c2'], ['Biến công cụ', fmt(d.iv, 2), 'c3'], ['Sức mạnh công cụ F', `${fmt(d.F, 0)}${weak ? ' (yếu)' : ''}`]]}
      goals={[['Làm OLS sai nhiều (từ 0,62 trở lên) mà biến công cụ vẫn gần đúng (0,4–0,6)', d.ols >= 0.62 && Math.abs(d.iv - 0.5) <= 0.1], ['Làm chính biến công cụ sai (trên 0,65) mà F vẫn lớn hơn 50', d.iv > 0.65 && d.F > 50], ['Gán bừa số tử vong tới khi công cụ yếu (F dưới 10)', weak]]} />
  );
}

export function MitaLab() {
  const [h, setH] = useState(50), [tilt, setT] = useState(0.25), [how, setW] = useState<'mean' | 'line'>('mean'), [seed, setS] = useState(1);
  const pts = useMemo(() => M.border(tilt, seed), [tilt, seed]), r = M.estimate(pts, h, how === 'line');
  return (
    <Lab title="Hai bên một ranh giới" hint="Mỗi chấm là một làng. Bên trái từng phải nộp người đi mỏ. Mức hụt thật ngay tại ranh giới là 25 điểm. Đi xa ranh giới thì đất đai cũng khác dần. Số giả định, theo ý tưởng của Dell (2010)."
      plot={<Frame title="Tiêu dùng theo khoảng cách tới ranh giới" x={[-100, 100]} y={[20, 160]} sx={50} sy={20} dx={0} dy={0} xLabel="Khoảng cách tới ranh giới (km)" yLabel="Tiêu dùng (ngoài vùng, sát ranh giới = 100)">
        {(p) => <>{pts.map((q, i) => p.dot(i, q.x, q.y, Math.abs(q.x) > h ? 'mute' : q.x < 0 ? 'c2' : 'c1', 3, undefined, { faint: true }))}{p.vline(0, 'mute', undefined, { dash: true })}{p.line([[-h, r.inn.at0 - r.inn.b * h], [0, r.inn.at0]], 'c2')}{p.line([[0, r.out.at0], [h, r.out.at0 + r.out.b * h]], 'c1')}{p.text(-97, 150, 'Trong vùng mita', true)}{p.text(97, 150, 'Ngoài vùng', true, 'end')}</>}
      </Frame>}
      controls={<><Choice label="Cách so" value={how} set={setW} options={[['mean', 'So hai trung bình'], ['line', 'So hai đường tại ranh giới']]} /><Slider label="Chỉ lấy làng cách ranh giới tối đa" value={h} set={setH} min={10} max={100} step={5} unit="km" /><Slider label="Đất tốt dần khi đi sang phải" value={tilt} set={setT} min={0} max={0.4} step={0.05} /><button className="btn" type="button" onClick={() => setS(seed + 1)}>Gieo làng khác</button></>}
      stats={[['Mức hụt ước lượng', fmt(-r.gap, 1)], ['Sự thật', '25'], ['Số làng dùng tới', String(r.inn.n + r.out.n)]]}
      goals={[['Làm phép so trung bình sai hơn 15 điểm', how === 'mean' && Math.abs(r.gap + 25) > 15], ['Vẫn so trung bình, thu hẹp dải để sai dưới 6 điểm khi đất dốc 0,25 trở lên', how === 'mean' && tilt >= 0.25 && Math.abs(r.gap + 25) < 6], ['Dùng cả dải 100 km mà vẫn sai dưới 3 điểm khi đất dốc 0,25 trở lên', h === 100 && tilt >= 0.25 && Math.abs(r.gap + 25) < 3]]} />
  );
}

export function AccumLab() {
  const [s, setS] = useState(35), [a, setA] = useState(0), r = M.miracle(s, a), base = M.miracle(10, 0);
  const top = 10;
  const g = r.y.slice(1).map((v, i): [number, number] => [i + 1, 100 * (v / r.y[i] - 1)]);
  return (
    <Lab title="Phép màu chạy bằng gì?" hint="Một nước nghèo đang đầu tư 10% thì vọt lên. Đường xanh là tốc độ tăng thu nhập mỗi năm. Thử chỉ dồn máy, rồi thử thêm công nghệ. Mô hình Solow, số giả định."
      plot={<Frame title="Tốc độ tăng theo thời gian" x={[0, 60]} y={[0, top]} sx={10} sy={1} dx={0} dy={0} xLabel="Năm" yLabel="Thu nhập mỗi người tăng (% mỗi năm)">
        {(p) => <>{p.line(g, 'c1')}{p.curve(() => 100 * ((1 + a / 100) ** 1.5 - 1), 'c3', { dash: true })}{a > 0 && p.text(59, 100 * ((1 + a / 100) ** 1.5 - 1) + 0.18, 'Đích lâu dài do công nghệ', false, 'end')}</>}
      </Frame>}
      controls={<><Slider label="Đầu tư (% thu nhập)" value={s} set={setS} min={10} max={50} /><Slider label="Công nghệ tốt lên (% mỗi năm)" value={a} set={setA} min={0} max={3} step={0.1} /></>}
      stats={[['10 năm đầu', `${fmt(r.first, 1)}% mỗi năm`, 'c1'], ['10 năm cuối', `${fmt(r.last, 1)}% mỗi năm`, 'c1'], ['Thu nhập sau 60 năm gấp', `${fmt(r.y[60] / base.y[0], 1)} lần`]]}
      goals={[['Không có công nghệ mới, làm 10 năm đầu tăng trên 3% mỗi năm', a === 0 && r.first > 3], ['Nhìn 10 năm cuối của nước đó. Giờ làm 10 năm cuối vẫn trên 3%', r.last > 3], ['Đầu tư chỉ 20% mà sau 60 năm giàu gấp hơn 5 lần', s === 20 && r.y[60] / base.y[0] > 5]]} />
  );
}

export function ConvergeLab() {
  const [from, setF] = useState(1960), [len, setL] = useState(20);
  const snap = (v: number) => (v >= 2020 ? 2019 : v), to = snap(Math.min(2020, from + len)), r = M.converge(from, to);
  return (
    <Lab title="Nước nghèo có đuổi kịp không?" hint="Mỗi chấm là một trong 142 nước, số thật của Maddison. Ngang: lúc đầu giàu cỡ nào. Dọc: sau đó tăng nhanh cỡ nào. Đường dốc xuống nghĩa là nước nghèo tăng nhanh hơn."
      plot={<Frame title="Thu nhập ban đầu và tốc độ tăng" x={[Math.log2(300), Math.log2(64000)]} y={[-6, 12]} xt={[500, 1000, 2000, 4000, 8000, 16000, 32000].map((v) => [Math.log2(v), fmt(v, 0)])} sy={3} dy={0} xLabel={`GDP mỗi người năm ${from} ($)`} yLabel={`Tăng mỗi năm, ${from}–${to} (%)`}>
        {(p) => <>{r.pts.map((q, i) => p.dot(i, q.x, q.y, 'c1', 4, undefined, { faint: true }))}{p.curve(() => 0, 'mute', { dash: true })}{p.curve((x) => r.a + r.b * x, 'c2')}</>}
      </Frame>}
      controls={<><Year label="Từ năm" value={from} set={(v) => { setF(v); if (v + len > 2020) setL(2020 - v); }} min={1950} max={2000} step={10} /><Slider label="Trong khoảng mấy năm" value={len} set={(v) => setL(Math.min(v, 2020 - from))} min={20} max={70} step={10} /></>}
      stats={[['Khoảng đang xem', `${from}–${to}`], ['Giàu gấp đôi lúc đầu thì tăng nhanh hơn', `${fmt(r.b, 2)} điểm %`, 'c2'], ['Kết luận', r.b < -0.1 ? 'Nghèo đang đuổi kịp' : r.b > 0.1 ? 'Khoảng cách rộng ra' : 'Không rõ hướng']]}
      goals={[['Tìm 20 năm mà khoảng cách rộng ra rõ rệt (từ 0,2 điểm trở lên)', to - from <= 20 && r.b >= 0.2], ['Tìm 20 năm mà nước nghèo đuổi kịp (từ −0,1 trở xuống)', to - from <= 20 && to - from >= 19 && r.b <= -0.1], ['Xem trọn từ 1950 tới 2019. Xu hướng mạnh hay yếu?', from === 1950 && to === 2019]]} />
  );
}

export function UnequalLab() {
  const [b, setB] = useState(8), [w, setW] = useState(4), r = M.world(b, w), names = ['Nước nghèo, nửa nghèo', 'Nước nghèo, nửa giàu', 'Nước giàu, nửa nghèo', 'Nước giàu, nửa giàu'], cls = ['c2', 'c2', 'c1', 'c1'] as const;
  return (
    <Lab title="Bất bình đẳng giữa các nước, và trong từng nước" hint="Thế giới tí hon: hai nước, mỗi nước nửa dân giàu, nửa dân nghèo. Trục dọc: mỗi vạch là gấp 8 lần. Kéo hai khoảng cách rồi xem phần nào chi phối. Số giả định."
      plot={<Frame title="Thu nhập của bốn nhóm" x={[0, 12]} y={[Math.log2(1), Math.log2(8192)]} xt={['Nghèo', 'Khá', 'Nghèo', 'Khá'].map((n, i) => [1.5 + 3 * i, n])} yt={[1, 8, 64, 512, 4096].map((v) => [Math.log2(v), fmt(v, 0)])} xLabel="" yLabel="Thu nhập (mức giữa = 100)">
        {(p) => <>{r.groups.map((v, i) => p.bar(names[i], 0.7 + 3 * i, 1.6, Math.log2(v), cls[i]))}{r.groups.map((v, i) => <g key={i}>{p.text(1.5 + 3 * i, Math.log2(v) + 0.35, fmt(v, 0), true, 'middle')}</g>)}{p.text(3, 12.2, 'Nước nghèo', true, 'middle')}{p.text(9, 12.2, 'Nước giàu', true, 'middle')}</>}
      </Frame>}
      controls={<><Slider label="Nước giàu gấp mấy lần nước nghèo" value={b} set={setB} min={1} max={50} /><Slider label="Trong một nước, nửa giàu gấp mấy lần nửa nghèo" value={w} set={setW} min={1} max={30} /></>}
      stats={[['Nhóm cao nhất gấp nhóm thấp nhất', `${fmt(r.top, 0)} lần`], ['Phần do khác nước', `${fmt(r.share, 0)}%`, 'c1'], ['Phần do khác nhau trong nước', `${fmt(r.total ? 100 - r.share : 0, 0)}%`]]}
      goals={[['Làm ít nhất 80% bất bình đẳng là do sinh ra ở nước nào', r.share >= 80 && b > 1], ['Hai nước cách nhau không quá 8 lần, mà nhóm cao nhất vẫn gấp ít nhất 64 lần nhóm thấp nhất', b <= 8 && r.top >= 64], ['Làm hai phần bằng nhau', b > 1 && b === w]]} />
  );
}

export function LearnLab() {
  const [lr, setL] = useState(10), [d, setD] = useState(10), p = M.learn(106, lr, d);
  return (
    <Lab title="Làm càng nhiều càng rẻ" hint="Tấm pin mặt trời năm 1976 giá khoảng $106 mỗi watt (giá 2019). Mỗi lần tổng số tấm từng làm ra gấp đôi, giá giảm một tỉ lệ cố định, gọi là tỉ lệ học hỏi."
      plot={<Plot title="Giá theo số lần gấp đôi" xMax={30} yMax={125} xLabel="Số lần sản lượng cộng dồn gấp đôi" yLabel="Giá mỗi watt ($)" probe={(x) => [['lần gấp đôi', fmt(x, 0)], ['$ mỗi watt', fmt(M.learn(106, lr, x), 2)]]}>
        <Curve fn={(x) => M.learn(106, lr, x)} tone="c1" label="Giá" /><Dot x={d} y={p} tone="c1" label={`$${fmt(p, 2)}`} />
      </Plot>}
      controls={<><Slider label="Tỉ lệ học hỏi (%)" value={lr} set={setL} min={0} max={30} /><Slider label="Số lần gấp đôi" value={d} set={setD} min={0} max={30} /></>}
      stats={[['Giá', `$${fmt(p, 2)} mỗi watt`, 'c1'], ['Rẻ đi', `${fmt(100 * (1 - p / 106), 1)}%`]]}
      goals={[['Đặt tỉ lệ học hỏi 20% như số thật, tìm số lần gấp đôi để giá xuống khoảng $0,38 (sai 5 xu)', lr === 20 && Math.abs(p - 0.38) < 0.05], ['Cho 10 lần gấp đôi mà giá còn hơn một nửa', d === 10 && p > 53 && lr > 0], ['Làm giá giảm ít nhất 90% chỉ với 10 lần gấp đôi', d === 10 && p <= 10.6]]} />
  );
}
