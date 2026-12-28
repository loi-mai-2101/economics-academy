// Đồ thị kéo thử, chương 1–6.
import { useState } from 'react';
import { Area, Choice, Curve, Dot, Lab, Plot, Slider, fmt } from '../../labs/kit';
import { Frame, niceTicks } from './frame';
import * as M from './model';

export function DisagreeLab() {
  const [la, setLa] = useState(2), [wa, setWa] = useState(3), [lb, setLb] = useState(10), [wb, setWb] = useState(2);
  const a = M.support(la, wa) > 0, b = M.support(lb, wb) > 0, say = (x: boolean) => (x ? 'ủng hộ' : 'phản đối');
  const line = Array.from({ length: 61 }, (_, i) => 1.54 * (20 / 1.54) ** (i / 60)).map((l) => [l, Math.min(6, M.breakEvenW(l))] as [number, number]);
  const pad = Array.from({ length: 40 }, (_, i) => [0, i * 0.03] as [number, number]); // thêm đỉnh ở cạnh trái để nhãn nằm trong vùng
  return (
    <Lab title="Anna và Ben cãi nhau chuyện gì?" hint="Cùng một đề xuất tăng lương tối thiểu. Lệch ngang là khác niềm tin về sự thật. Lệch dọc là khác giá trị."
      plot={<Plot title="Niềm tin và giá trị của hai người" xMax={20} yMax={6} xLabel="Tin rằng bao nhiêu người mất việc (trong 100)" yLabel="Coi nặng phần thiệt của người mất việc (lần)">
        <Area tone="c3" label="Ủng hộ" pts={[...pad, [0, 6], ...line, [20, 0]]} />
        <Curve fn={M.breakEvenW} from={1.6} tone="mute" label="Hoà" />
        <Dot x={la} y={wa} tone="c1" guide={false} label="Anna" /><Dot x={lb} y={wb} tone="c2" guide={false} label="Ben" />
      </Plot>}
      controls={<><Slider label="Anna tin: số người mất việc" value={la} set={setLa} min={0} max={20} step={2} /><Slider label="Anna coi nặng phần thiệt" value={wa} set={setWa} min={0.5} max={5} step={0.5} unit="lần" /><Slider label="Ben tin: số người mất việc" value={lb} set={setLb} min={0} max={20} step={2} /><Slider label="Ben coi nặng phần thiệt" value={wb} set={setWb} min={0.5} max={5} step={0.5} unit="lần" /></>}
      stats={[['Anna', say(a), 'c1'], ['Ben', say(b), 'c2']]}
      goals={[['Hai người tin cùng một con số mà vẫn trái ý nhau', la === lb && a !== b], ['Hai người cùng giá trị mà vẫn trái ý nhau', wa === wb && a !== b], ['Khác cả niềm tin lẫn giá trị mà lại đồng ý với nhau', la !== lb && wa !== wb && a === b]]} />
  );
}

export function AssumeLab() {
  const [kind, setK] = useState<M.Hiring>('many'), [min, setMin] = useState(0);
  const free = M.hiring(kind, 0), r = M.hiring(kind, min), d = r.l - free.l, one = kind === 'one';
  return (
    <Lab title="Đổi một giả định, đổi cả kết luận" hint="Cùng một mức lương tối thiểu. Chỉ đổi câu trả lời cho: trong vùng có nhiều hãng tuyển người hay chỉ có một?"
      plot={<Plot title="Thị trường lao động" xMax={24} yMax={32} xLabel="Số người có việc (trăm người)" yLabel="Lương ($/giờ)">
        <Curve fn={M.VMP} tone="c1" label="Làm ra" dy={-4} /><Curve fn={M.WAGE} tone="c2" label="Lương cần" to={23} />
        {min > free.w && <Curve fn={() => min} tone="c3" label="Tối thiểu" dy={-6} />}
        {min > free.w && <Dot x={free.l} y={free.w} guide={false} label="Lúc đầu" />}
        <Dot x={r.l} y={r.w} tone="c4" label={`${fmt(r.l * 100, 0)} người, $${fmt(r.w, 0)}`} />
      </Plot>}
      controls={<><Choice label="Giả định về người tuyển" value={kind} set={setK} options={[['many', 'Nhiều hãng'], ['one', 'Một hãng']]} /><Slider label="Lương tối thiểu (0 là không có)" value={min} set={setMin} min={0} max={26} unit="$" /></>}
      stats={[['Việc làm so với lúc đầu', d > 0 ? `+${fmt(d * 100, 0)}` : fmt(d * 100, 0), 'c4'], ['Lương', `$${fmt(r.w, 0)}`]]}
      goals={[['Một hãng: đưa số người có việc lên cao nhất', one && min === 18], ['Nhiều hãng: làm mất đúng 400 việc', !one && min === 22], ['Một hãng: tìm mức làm việc làm tụt lại đúng bằng lúc đầu', one && min === 22]]}>
      <p className="lab-note">Đường xanh: một người làm thêm tạo ra bao nhiêu mỗi giờ. Đường cam: lương cần trả để kéo thêm người tới làm.</p>
    </Lab>
  );
}

export function RegressLab() {
  const [n, setN] = useState(10), [eff, setE] = useState(20), [pick, setP] = useState<M.Pick>('worst'), [seed, setS] = useState(3);
  const r = M.cameras(seed, n, eff / 100, pick), pc = (x: number) => `${x > 0 ? '+' : ''}${fmt(x * 100, 0)}%`;
  return (
    <Lab title="Camera có tác dụng không?" hint="60 nút giao, tai nạn mỗi năm có phần may rủi. Chọn nút để gắn camera rồi so hai năm. Chấm cam là nút có camera."
      plot={<Plot title="Tai nạn năm trước và năm sau" xMax={24} yMax={24} xLabel="Tai nạn năm trước khi gắn" yLabel="Tai nạn năm sau khi gắn">
        <Curve fn={(x) => x} tone="mute" dash label="Như cũ" />
        {r.pts.filter((q) => !q.on).map((q, i) => <Dot key={`a${i}`} x={q.y1} y={q.y2} tone="c1" guide={false} />)}
        {r.pts.filter((q) => q.on).map((q, i) => <Dot key={`b${i}`} x={q.y1} y={q.y2} tone="c2" guide={false} />)}
      </Plot>}
      controls={<><Choice label="Cách chọn nút" value={pick} set={setP} options={[['worst', 'Nút tệ nhất'], ['draw', 'Bốc thăm']]} /><Slider label="Số nút gắn camera" value={n} set={setN} min={5} max={50} step={5} /><Slider label="Tác dụng thật của camera" value={eff} set={setE} min={0} max={50} step={10} unit="%" /><button type="button" className="btn" onClick={() => setS(seed + 1)}>Thử thành phố khác</button></>}
      stats={[['Nút có camera', `${fmt(r.before)} → ${fmt(r.after)} (${pc(r.change)})`, 'c2'], ['Nút không camera', `${fmt(r.otherBefore)} → ${fmt(r.otherAfter)}`, 'c1']]}
      goals={[['Camera vô dụng (0%) mà tai nạn vẫn “giảm” từ 25% trở lên', eff === 0 && r.change <= -0.25], ['Camera vô dụng và con số cũng nói vậy (lệch dưới 6%)', eff === 0 && Math.abs(r.change) < 0.06], ['Tác dụng thật 30% nhưng trông như 45% trở lên', eff === 30 && r.change <= -0.45]]} />
  );
}

export function RentLab() {
  const [cap, setC] = useState(20), [yr, setY] = useState(0), r = M.rentCap(cap, yr);
  return (
    <Lab title="Trần giá thuê: năm đầu và mười năm sau" hint="Ngay hôm nay số nhà đã xây xong, không đổi được. Qua nhiều năm, chủ nhà có thể bán đi hoặc thôi xây."
      plot={<Plot title="Thị trường nhà cho thuê" xMax={100} yMax={40} xLabel="Nhà cho thuê (nghìn căn)" yLabel="Tiền thuê (trăm $/tháng)">
        <Curve fn={(q) => (100 - q) / 2} from={20} tone="c1" label="Cầu" dy={-4} />
        {r.e > 0 ? <Curve fn={(q) => 20 + (q - 60) / r.e} from={Math.max(0, 60 - 20 * r.e)} tone="c2" label="Cung" /> : <Curve fn={(q) => (q - 59.9) * 200} from={59.9} to={60.1} tone="c2" label="Cung" />}
        {cap < 20 && <Curve fn={() => cap} tone="c3" label="Trần" />}
        <Dot x={r.homes} y={r.p} label={`${fmt(r.homes, 0)} nghìn căn`} />{r.gap > 0.5 && <Dot x={r.wanted} y={r.p} tone="c1" guide={false} />}
      </Plot>}
      controls={<><Slider label="Trần giá thuê" value={cap} set={setC} min={10} max={26} unit="trăm $" /><Slider label="Đã bao nhiêu năm" value={yr} set={setY} min={0} max={10} unit="năm" /></>}
      stats={[['Người thuê được trả ít hơn', `$${fmt((20 - r.p) * 100, 0)}/tháng`, 'c3'], ['Số căn biến mất', `${fmt(r.lost)} nghìn`, 'c2'], ['Người muốn mà không có nhà', `${fmt(r.gap)} nghìn`, 'c1']]}
      goals={[['Trần có tác dụng mà không mất căn nhà nào', cap < 20 && yr === 0], ['Giữ trần 15, tìm lúc số căn mất vượt 10 nghìn', cap === 15 && r.lost > 10], ['Đặt một mức trần chẳng thay đổi gì sau 10 năm', cap >= 20 && yr === 10]]} />
  );
}

export function RoadLab() {
  const [k, setK] = useState(100), [t, setT] = useState(40), r = M.commute(k / 100, t);
  return (
    <Lab title="Mở rộng đường có hết kẹt xe?" hint="10 nghìn người chọn lái xe hoặc đi tàu. Ai cũng đổi sang cách nhanh hơn, cho tới khi hai cách mất thời gian như nhau."
      plot={<Plot title="Thời gian đi đường theo số xe" xMax={10} yMax={70} xLabel="Số xe trên đường (nghìn)" yLabel="Phút mỗi chuyến">
        {k !== 100 && <Curve fn={(x) => M.roadTime(x, 1)} tone="c2" dash />}
        <Curve fn={(x) => M.roadTime(x, k / 100)} tone="c2" label="Đường bộ" /><Curve fn={() => t} tone="c1" label="Tàu" dy={r.cars >= 10 ? -6 : 0} />
        <Dot x={r.cars} y={r.road} label={r.cars > 9 ? undefined : `${fmt(r.cars)} nghìn xe`} />
      </Plot>}
      controls={<><Slider label="Độ rộng của đường" value={k} set={setK} min={50} max={300} step={10} unit="%" /><Slider label="Thời gian đi tàu" value={t} set={setT} min={25} max={50} unit="phút" /></>}
      stats={[['Lái xe mất', `${fmt(r.road)} phút`, 'c2'], ['Số xe', `${fmt(r.cars)} nghìn`], ['Người đi tàu', `${fmt(r.riders)} nghìn`, 'c1']]}
      goals={[['Mở đường rộng thêm một nửa mà lái xe vẫn mất đúng 40 phút', k === 150 && t === 40], ['Giữ nguyên đường, làm chuyến lái xe nhanh hơn 10 phút', k === 100 && t === 30], ['Tàu 40 phút: mở đường tới mức cuối cùng cũng bớt kẹt', t === 40 && r.road < 39.5]]} />
  );
}

export function DidLab() {
  const c = M.CK, [cf, setCf] = useState(20.4), [show, setShow] = useState<'nj' | 'both'>('nj');
  const eff = c.nj1 - cf, par = c.nj0 + c.pa1 - c.pa0;
  return (
    <Lab title="New Jersey nếu không tăng lương thì sao?" hint="Kéo điểm “nếu không có luật”. Tác động là khoảng cách từ điểm đó tới số thật. Rồi bật Pennsylvania để có căn cứ mà đoán."
      plot={<Frame title="Số người làm mỗi quán, trước và sau khi tăng lương tối thiểu" x={[-0.15, 1.15]} y={[15, 25]} xTicks={[0, 1]} yTicks={niceTicks(15, 25)} xTick={(v) => (v ? 'Tháng 11–12/1992' : 'Tháng 2–3/1992')} xLabel="" yLabel="Người làm mỗi quán (trục bắt đầu từ 15)">
        {(s) => <>
          {show === 'both' && <><line className="curve c1" x1={s.x(0)} y1={s.y(c.pa0)} x2={s.x(1)} y2={s.y(c.pa1)} /><circle className="dot c1" cx={s.x(0)} cy={s.y(c.pa0)} r={5.5} /><circle className="dot c1" cx={s.x(1)} cy={s.y(c.pa1)} r={5.5} /><text className="lbl" x={s.x(0.3)} y={s.y(23.35)}>Pennsylvania: 23,33 → 21,17</text></>}
          <line className="curve mute dash" x1={s.x(0)} y1={s.y(c.nj0)} x2={s.x(1)} y2={s.y(cf)} />
          <line className="curve bad" x1={s.x(1)} y1={s.y(cf)} x2={s.x(1)} y2={s.y(c.nj1)} />
          <line className="curve c2" x1={s.x(0)} y1={s.y(c.nj0)} x2={s.x(1)} y2={s.y(c.nj1)} /><circle className="dot c2" cx={s.x(0)} cy={s.y(c.nj0)} r={5.5} /><circle className="dot c2" cx={s.x(1)} cy={s.y(c.nj1)} r={5.5} />
          <text className="lbl" x={s.x(0) - 2} y={s.y(c.nj0) - (cf > 21 ? -22 : 14)}>New Jersey</text><circle className="dot mute" cx={s.x(1)} cy={s.y(cf)} r={5.5} />
          <text className="lbl strong" x={s.x(1) - 12} textAnchor="end" y={s.y(Math.min(cf, 20.2)) + 24}>Nếu không có luật: {fmt(cf)}</text>
        </>}
      </Frame>}
      controls={<><Choice label="Hiện" value={show} set={setShow} options={[['nj', 'Chỉ New Jersey'], ['both', 'Thêm Pennsylvania']]} /><Slider label="New Jersey nếu không có luật" value={cf} set={setCf} min={16} max={24} step={0.1} unit="người" /></>}
      stats={[['Tác động của luật', `${eff > 0 ? '+' : ''}${fmt(eff, 1)} người/quán`, 'bad']]}
      goals={[['Cho New Jersey đi song song với Pennsylvania', show === 'both' && Math.abs(cf - par) < 0.06], ['Đặt điểm này ở chỗ luật chẳng có tác động gì', Math.abs(eff) < 0.06], ['Muốn kết luận luật làm mất 2 người mỗi quán thì phải tin điều gì?', Math.abs(eff + 2) < 0.06]]} />
  );
}
