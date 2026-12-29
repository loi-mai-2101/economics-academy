// Đồ thị chương 7–14: hãng, cân bằng tổng thể, chiến lược, thông tin, quyết định chung.
import { useState } from 'react';
import * as M from './model';
import { Area, Choice, Curve, Dot, Lab, Plot, Slider, fmt } from '../../labs/kit';

const eq = (a: number, b: number, tol = 1e-6) => Math.abs(a - b) <= tol;

export function IsocostLab() {
  const [L, setL] = useState(80), [w, setW] = useState(9);
  const K = 3600 / L, C = w * L + 4 * K;
  return (
    <Lab title="Ghép người và máy cho rẻ nhất" hint="Phải làm đủ 60 pallet nên bạn chỉ được đi trên đường đẳng lượng. Máy $4 mỗi giờ. Tìm chỗ tốn ít nhất."
      plot={<Plot title="Đẳng lượng và đẳng phí" xMax={130} yMax={250} xLabel="Thợ (L)" yLabel="Máy (K)" probe={(x) => (x < 14 ? null : [['thợ', fmt(x, 0)], ['máy cần có', fmt(3600 / x, 0)], ['chi phí', `$${fmt(w * x + 14400 / x, 0)}`]])}>
        <Curve fn={(x) => 3600 / x} from={10} tone="c2" label="60 pallet" dy={-6} /><Curve fn={(x) => (C - w * x) / 4} tone="c1" to={C / w} label={`tốn $${fmt(C, 0)}`} dy={-8} />
        <Dot x={L} y={K} label={`${fmt(L, 0)}; ${fmt(K, 0)}`} />
      </Plot>}
      controls={<><Slider label="Số thợ" value={L} set={setL} min={15} max={120} step={5} /><Slider label="Lương" value={w} set={setW} min={4} max={16} unit="$/giờ" /></>}
      stats={[['Chi phí', `$${fmt(C, 0)}`, 'c1'], ['Thêm 1 thợ thì bớt được (MRTS)', `${fmt(K / L, 2)} máy`, 'c2'], ['Lương ÷ giá máy', fmt(w / 4, 2)]]}
      goals={[['Lương $9: tìm cách ghép rẻ nhất', w === 9 && L === 40], ['Lương lên $16: tìm lại', w === 16 && L === 30], ['Lương chỉ $4: tìm lại', w === 4 && L === 60]]} />
  );
}

export function EnvelopeLab() {
  const [K, setK] = useState(90), [Q, setQ] = useState(100);
  const ac = (k: number) => (q: number) => (4 * k) / q + (9 * q) / k;
  return (
    <Lab title="Mỗi số máy hợp với một sản lượng" hint="Đường ngang là chi phí bình quân khi đổi được mọi thứ. Đường cong là khi số máy đã cố định."
      plot={<Plot title="Chi phí bình quân ngắn hạn và dài hạn" xMax={130} yMax={40} xLabel="Pallet mỗi ngày" yLabel="$ mỗi pallet" probe={(x) => (x < 8 ? null : [['pallet', fmt(x, 0)], ['ngắn hạn', fmt(ac(K)(x), 1)], ['dài hạn', '12']])}>
        {[45, 135].filter((k) => k !== K).map((k) => <Curve key={k} fn={ac(k)} from={4} tone="mute" dash label={`${k} máy`} />)}
        <Curve fn={() => 12} tone="c3" label="Dài hạn" dy={14} /><Curve fn={ac(K)} from={4} tone="c2" label={`${K} máy`} dy={-8} /><Dot x={Q} y={ac(K)(Q)} label={`$${fmt(ac(K)(Q))}`} />
      </Plot>}
      controls={<><Slider label="Số máy đã lắp" value={K} set={setK} min={30} max={180} step={15} /><Slider label="Đơn hàng" value={Q} set={setQ} min={20} max={120} step={10} unit="pallet" /></>}
      stats={[['Tốn thêm vì kẹt số máy', `$${fmt((ac(K)(Q) - 12) * Q, 0)}`], ['Số thợ phải thuê', fmt((Q * Q) / K, 0)]]}
      goals={[['Với 90 máy, tìm đơn hàng không tốn thêm đồng nào', K === 90 && Q === 60], ['Đơn 40 pallet: tìm số máy đúng nhất', Q === 40 && K === 60], ['Đơn 100 pallet: tìm số máy đúng nhất', Q === 100 && K === 150]]} />
  );
}

export function EntryLab() {
  const [n, setN] = useState(50), [A, setA] = useState(1400);
  const r = M.industry(n, A);
  return (
    <Lab title="Bao nhiêu trại táo thì dừng?" hint="Mỗi trại có chi phí 100 + q². Còn lãi thì người mới còn vào. Bạn làm thay thị trường: chỉnh số trại."
      plot={<Plot title="Ngành trồng táo" xMax={2000} yMax={80} xLabel="Thùng táo mỗi ngày" yLabel="Giá ($)" probe={(q) => [['thùng', fmt(q, 0)], ['người mua trả', fmt(Math.max(0, (A - q) / 10), 0)], ['các trại cần', fmt((2 * q) / n, 0)]]}>
        <Curve fn={(q) => (A - q) / 10} tone="c1" to={A} label="Cầu" dy={-10} /><Curve fn={(q) => (2 * q) / n} tone="c2" label="Cung" dy={-4} /><Curve fn={() => 20} tone="mute" dash label="ATC đáy" dy={12} />
        <Dot x={r.Q} y={r.p} label={`$${fmt(r.p)}`} />
      </Plot>}
      controls={<><Slider label="Số trại" value={n} set={setN} min={40} max={200} step={10} /><Slider label="Cầu ở giá 0" value={A} set={setA} min={800} max={2000} step={100} unit="thùng" /></>}
      stats={[['Mỗi trại bán', `${fmt(r.q)} thùng`], ['Lãi mỗi trại', `$${fmt(r.profit, 0)}/ngày`], ['Vậy sẽ có', r.profit > 0.5 ? 'người mới vào' : r.profit < -0.5 ? 'người bỏ đi' : 'không ai vào hay ra']]}
      goals={[['Cầu 1.400: tìm số trại mà không ai muốn vào hay ra', A === 1400 && n === 120], ['Cầu lên 1.800: tìm số trại dài hạn mới', A === 1800 && n === 160], ['Tạo ra một ngành đông quá, trại nào cũng lỗ', r.profit < -10]]} />
  );
}

export function EdgeworthLab() {
  const [x, setX] = useState(8), [y, setY] = useState(4);
  const ua = x * y, ub = (10 - x) * (10 - y), better = ua > 32 && ub > 12, xs = Array.from({ length: 21 }, (_, i) => 4 + i * 0.2);
  return (
    <Lab title="Đổi chác trong hộp Edgeworth" hint="Mỗi điểm là một cách chia 10 bánh và 10 táo. Vùng tô màu là những cách chia mà cả hai vui hơn lúc đầu."
      plot={<Plot title="Hộp Edgeworth" xMax={10} yMax={10} xLabel="Bánh của Anna (Ben có phần còn lại)" yLabel="Táo của Anna">
        <Area tone="c3" label="Cả hai lợi" pts={[...xs.map((v): [number, number] => [v, 32 / v]), ...[...xs].reverse().map((v): [number, number] => [v, 10 - 12 / (10 - v)])]} />
        <Curve fn={(v) => 32 / v} from={3} tone="c1" label="Anna vui 32" dy={-2} /><Curve fn={(v) => 10 - 12 / (10 - v)} to={8.75} tone="c2" label="Ben vui 12" dy={6} /><Curve fn={(v) => v} tone="mute" dash label="Hợp đồng" dy={6} />
        {(x !== 8 || y !== 4) && <Dot x={8} y={4} guide={false} label="lúc đầu" />}<Dot x={x} y={y} tone="c3" label={`Anna ${fmt(x)}; ${fmt(y)}`} />
      </Plot>}
      controls={<><Slider label="Bánh của Anna" value={x} set={setX} min={0.5} max={9.5} step={0.5} /><Slider label="Táo của Anna" value={y} set={setY} min={0.5} max={9.5} step={0.5} /></>}
      stats={[['Anna vui', fmt(ua, 2), 'c1'], ['Ben vui', fmt(ub, 2), 'c2'], ['MRS của Anna', fmt(y / x, 2)], ['MRS của Ben', fmt((10 - y) / (10 - x), 2)]]}
      goals={[['Tìm một cách chia cả hai cùng vui hơn lúc đầu (32 và 12)', better], ['Vẫn cả hai vui hơn, mà không còn gì để đổi nữa', better && x === y], ['Tìm cách chia hiệu quả nhưng Anna không đời nào đồng ý', x === y && ua < 32]]} />
  );
}

export function WalrasLab() {
  const [p, setP] = useState(2);
  const d = M.demands(p), say = (z: number) => (eq(z, 0) ? 'cân bằng' : `${z > 0 ? 'thiếu' : 'thừa'} ${fmt(Math.abs(z), 2)}`);
  return (
    <Lab title="Làm người gọi giá" hint="Giá táo bằng 1. Bạn hô giá bánh, Anna và Ben mỗi người chọn điểm mình muốn. Hai điểm trùng nhau thì chợ khớp."
      plot={<Plot title="Hộp Edgeworth với đường giá" xMax={10} yMax={10} xLabel="Bánh của Anna" yLabel="Táo của Anna">
        <Curve fn={(x) => 4 - p * (x - 8)} tone="c4" label="Đường giá" dy={-10} />
        <Curve fn={(x) => (d.xa * d.ya) / x} from={0.5} tone="c1" label="Anna" dy={-4} /><Curve fn={(x) => 10 - (d.xb * d.yb) / (10 - x)} to={9.9} tone="c2" label="Ben" dy={6} />
        <Dot x={8} y={4} guide={false} label="lúc đầu" /><Dot x={d.xa} y={d.ya} tone="c1" guide={false} label="Anna muốn" /><Dot x={10 - d.xb} y={10 - d.yb} tone="c2" guide={false} label="Ben muốn" />
      </Plot>}
      controls={<Slider label="Giá bánh (tính bằng táo)" value={p} set={setP} min={0.5} max={3} step={0.1} />}
      stats={[['Chợ bánh', say(d.zx)], ['Chợ táo', say(d.zy)], ['Giá bánh × dư cầu bánh + dư cầu táo', fmt(p * d.zx + d.zy, 2)]]}
      goals={[['Tìm giá làm chợ bánh khớp. Chợ táo khi đó ra sao?', eq(d.zx, 0)], ['Tìm giá làm thừa hơn 2,5 bánh', d.zx < -2.5], ['Tìm giá làm thiếu hơn 2,5 bánh', d.zx > 2.5]]} />
  );
}

export function MenuLab() {
  const [q, setQ] = useState(8), [ratio, setR] = useState(1);
  const r = M.menu(q, ratio);
  return (
    <Lab title="Cắt gói nhỏ tới đâu?" hint="Gói to luôn 12 giờ. Bạn chọn số giờ của gói nhỏ. Gói nhỏ càng hay, gói to càng phải rẻ."
      plot={<Plot title="Hai gói cho hai loại khách" xMax={14} yMax={14} xLabel="Giờ nghe nhạc" yLabel="$ mỗi giờ">
        <Area tone="c1" label="Giá gói nhỏ" pts={[[0, 0], [0, 8], [q, 8 - q], [q, 0]]} /><Area tone="bad" label="Khách giữ" pts={[[0, 8], [0, 12], [q, 12 - q], [q, 8 - q]]} /><Area tone="c3" label="Bán thêm" pts={[[q, 0], [q, 12 - q], [12, 0]]} />
        <Curve fn={(x) => 8 - x} to={8} tone="c1" label="Ít dùng" dy={-10} /><Curve fn={(x) => 12 - x} to={12} tone="c3" label="Dùng nhiều" dy={-10} />
      </Plot>}
      controls={<><Slider label="Gói nhỏ" value={q} set={setQ} min={0} max={8} step={0.5} unit="giờ" /><Slider label="Cứ 1 khách ít dùng thì có" value={ratio} set={setR} min={0.5} max={3} step={0.5} unit="khách dùng nhiều" /></>}
      stats={[['Giá gói nhỏ', `$${fmt(r.feeL)}`, 'c1'], ['Giá gói to', `$${fmt(r.feeH)}`], ['Khách dùng nhiều giữ được', `$${fmt(r.rent)}`, 'bad'], ['Tổng thu (tính trên 1 khách ít dùng)', `$${fmt(r.profit)}`]]}
      goals={[['Hai loại đông bằng nhau: tìm gói nhỏ thu nhiều tiền nhất', ratio === 1 && q === 4], ['Khách dùng nhiều chỉ bằng nửa: tìm lại', ratio === 0.5 && q === 6], ['Tìm tỉ lệ khách mà tốt nhất là bỏ hẳn gói nhỏ', ratio >= 2 && q === 0]]} />
  );
}

export function MixedLab() {
  const [p, setP] = useState(80), [q, setQ] = useState(50);
  const left = (x: number) => 80 - 0.3 * x, right = (x: number) => 40 + 0.5 * x, now = M.kick(p / 100, q / 100);
  const gl = M.kick(p / 100, 1), gr = M.kick(p / 100, 0), kl = M.kick(1, q / 100), kr = M.kick(0, q / 100);
  return (
    <Lab title="Chấm phạt đền" hint="Trục ngang là khả năng cầu thủ sút trái. Thủ môn luôn dồn về đường thấp hơn. Tìm chỗ không ai bắt bài được ai."
      plot={<Plot title="Tỉ lệ ghi bàn" xMax={100} yMax={100} xLabel="Sút trái (%)" yLabel="Ghi bàn (%)">
        <Curve fn={left} tone="c1" label="Đổ trái" /><Curve fn={right} tone="c2" label="Đổ phải" />
        <Curve fn={(x) => M.kick(x / 100, q / 100)} tone="mute" dash /><Dot x={p} y={now} label={`${fmt(now)}%`} />
      </Plot>}
      controls={<><Slider label="Cầu thủ sút trái" value={p} set={setP} min={0} max={100} step={5} unit="%" /><Slider label="Thủ môn đổ trái" value={q} set={setQ} min={0} max={100} step={2.5} unit="%" /></>}
      stats={[['Ghi bàn nếu đổ trái', `${fmt(gl)}%`, 'c1'], ['Ghi bàn nếu đổ phải', `${fmt(gr)}%`, 'c2'], ['Cầu thủ nên', eq(kl, kr) ? 'bên nào cũng vậy' : kl > kr ? 'sút trái' : 'sút phải'], ['Thủ môn nên', eq(gl, gr) ? 'bên nào cũng vậy' : gl < gr ? 'đổ trái' : 'đổ phải']]}
      goals={[['Tìm cách trộn làm thủ môn hết biết nên đổ bên nào', p === 50], ['Tìm cách đổ làm cầu thủ hết biết nên sút bên nào', q === 62.5], ['Cầu thủ sút trái 80%: bắt bài anh ta', p === 80 && q === 100]]} />
  );
}

export function RepeatLab() {
  const [d, setD] = useState(0.3), [T, setT] = useState(12);
  const need = (T - 8) / (T - 4), brk = (x: number) => T * (1 - x) + 4 * x, ok = d >= need - 1e-9;
  return (
    <Lab title="Giữ lời hay phá?" hint="Cùng giữ lời mỗi kỳ được 8. Phá thì được một cú lớn rồi chỉ còn 4 mãi mãi. Kéo độ kiên nhẫn δ."
      plot={<Plot title="Lãi trung bình mỗi kỳ, đã chiết khấu" xMax={1} yMax={20} xLabel="Độ kiên nhẫn δ" yLabel="Lãi trung bình mỗi kỳ">
        <Curve fn={() => 8} tone="c3" label="Giữ lời" /><Curve fn={brk} tone="bad" label="Phá" dy={6} /><Dot x={d} y={brk(d)} tone="bad" label={fmt(brk(d))} /><Dot x={d} y={8} tone="c3" guide={false} />
      </Plot>}
      controls={<><Slider label="Độ kiên nhẫn δ" value={d} set={setD} min={0.1} max={0.95} step={0.05} /><Slider label="Được khi phá một mình" value={T} set={setT} min={9} max={20} /></>}
      stats={[['Giữ lời mãi, tổng giá trị', fmt(8 / (1 - d)), 'c3'], ['Phá, tổng giá trị', fmt(brk(d) / (1 - d)), 'bad'], ['Vậy', ok ? 'hợp tác đứng vững' : 'sẽ có người phá']]}
      goals={[['Mồi phá là 12: tìm δ nhỏ nhất để giữ được hợp tác', T === 12 && eq(d, 0.5)], ['Mồi phá là 20: tìm δ nhỏ nhất', T === 20 && eq(d, 0.75)], ['δ chỉ 0,3: hạ mồi phá xuống tới khi hợp tác được', eq(d, 0.3) && ok]]} />
  );
}

export function CournotLab() {
  const [c1, setA] = useState(10), [c2, setB] = useState(10);
  const r = M.cournot(130, c1, c2), sh = r.q1 / (r.q1 + r.q2);
  return (
    <Lab title="Hai hàm phản ứng gặp nhau" hint="Mỗi đường là câu trả lời tốt nhất của một hãng cho mọi lượng của hãng kia. Đổi chi phí từng hãng, xem đường nào dịch."
      plot={<Plot title="Cân bằng Cournot" xMax={130} yMax={130} xLabel="Lượng hãng 1" yLabel="Lượng hãng 2">
        <Curve fn={(x) => 130 - c1 - 2 * x} to={(130 - c1) / 2} tone="c1" label="Hãng 1 đáp lại" dy={-10} /><Curve fn={(x) => (130 - c2 - x) / 2} to={130 - c2} tone="c2" label="Hãng 2 đáp lại" dy={-14} />
        <Dot x={r.q1} y={r.q2} label={`${fmt(r.q1)}; ${fmt(r.q2)}`} />
      </Plot>}
      controls={<><Slider label="Chi phí hãng 1" value={c1} set={setA} min={10} max={80} step={5} unit="$" /><Slider label="Chi phí hãng 2" value={c2} set={setB} min={10} max={80} step={5} unit="$" /></>}
      stats={[['Giá', `$${fmt(r.P)}`], ['Lãi hãng 1', `$${fmt(r.pi1, 0)}`, 'c1'], ['Lãi hãng 2', `$${fmt(r.pi2, 0)}`, 'c2'], ['Thị phần hãng 1', `${fmt(sh * 100, 0)}%`]]}
      goals={[['Giữ chi phí hãng 1 là 10, làm hãng 1 chiếm từ 2/3 tới dưới cả chợ', c1 === 10 && sh >= 2 / 3 && r.q2 > 0], ['Đẩy một hãng ra khỏi chợ', r.q1 === 0 || r.q2 === 0], ['Hai hãng như nhau: tìm chi phí để giá bằng $60', c1 === c2 && eq(r.P, 60)]]} />
  );
}

export function PricingLab() {
  const [a, setA] = useState(30), [b, setB] = useState(55);
  const pa = M.price.pi(a, b), pb = M.price.pi(b, a);
  return (
    <Lab title="Hai quán cà phê đua giá" hint="Bạn đặt giá cho cả hai quán. Ở điểm cân bằng, quán nào cũng đang nằm trên đường đáp lại của mình."
      plot={<Plot title="Hàm phản ứng khi đua giá" xMax={80} yMax={80} xLabel="Giá quán 1 ($)" yLabel="Giá quán 2 ($)">
        <Curve fn={(x) => 4 * x - 120} from={30} to={50} tone="c1" label="Quán 1 đáp lại" dy={-4} /><Curve fn={(x) => (120 + x) / 4} tone="c2" label="Quán 2" dy={0} />
        <Dot x={a} y={b} label={`${a}; ${b}`} />
      </Plot>}
      controls={<><Slider label="Giá quán 1" value={a} set={setA} min={25} max={65} unit="$" /><Slider label="Giá quán 2" value={b} set={setB} min={25} max={65} unit="$" /></>}
      stats={[['Lãi quán 1', `$${fmt(pa, 0)}`, 'c1'], ['Lãi quán 2', `$${fmt(pb, 0)}`, 'c2'], ['Giá tốt nhất cho quán 1 lúc này', `$${fmt(M.price.br(b), 2)}`], ['Giá tốt nhất cho quán 2 lúc này', `$${fmt(M.price.br(a), 2)}`]]}
      goals={[['Tìm cặp giá mà không quán nào muốn đổi', a === 40 && b === 40], ['Hai quán cùng một giá, tìm mức cả hai lãi nhất (bắt tay)', a === 55 && b === 55], ['Quán 2 giữ giá bắt tay, quán 1 lén hạ xuống mức lợi nhất', b === 55 && a === 44]]} />
  );
}

export function SignalLab() {
  const [e, setE] = useState(1), [g, setG] = useState(40);
  const s = M.signal(e), pool = 30 + 0.2 * g;
  return (
    <Lab title="Bao nhiêu năm học thì tách được?" hint="Có bằng thì lương 50, không bằng 30. Hai đường dốc là phần còn lại sau khi trừ công học. Kéo yêu cầu của bằng cấp."
      plot={<Plot title="Tín hiệu bằng cấp" xMax={7} yMax={60} xLabel="Số năm học để có bằng" yLabel="Lương trừ công học (nghìn $)">
        <Curve fn={(x) => 50 - 4 * x} tone="c1" label="Người giỏi" /><Curve fn={(x) => 50 - 8 * x} to={6.2} tone="c2" label="Người thường" /><Curve fn={() => 30} tone="mute" label="Lương 30" dy={4} /><Curve fn={() => pool} tone="c3" dash label="Bỏ bằng" dy={-8} />
        <Dot x={e} y={s.H} tone="c1" label={fmt(s.H)} guide={false} /><Dot x={e} y={s.L} tone="c2" label={fmt(s.L)} />
      </Plot>}
      controls={<><Slider label="Bằng đòi" value={e} set={setE} min={0} max={6} step={0.25} unit="năm" /><Slider label="Tỉ lệ người giỏi" value={g} set={setG} min={10} max={90} step={10} unit="%" /></>}
      stats={[['Người giỏi', s.hSend ? 'đi học' : 'không học', 'c1'], ['Người thường', s.lSend ? 'cũng đi học' : 'không học', 'c2'], ['Lương nếu không ai có bằng', `${fmt(pool)} nghìn $`, 'c3']]}
      goals={[['Tìm số năm ít nhất để người thường thôi bắt chước', e === 2.5], ['Đòi nhiều tới mức người giỏi cũng bỏ', !s.hSend], ['Bằng đòi 2,5 năm: tìm tỉ lệ người giỏi để chính họ thà bỏ hết bằng cấp', e === 2.5 && pool > s.H]]} />
  );
}

export function ContractLab() {
  const [ws, setS] = useState(49), [wf, setF] = useState(48);
  const r = M.contract(ws, wf);
  return (
    <Lab title="Viết hợp đồng cho người quản lý" hint="Chăm thì 80% thành công, lười 40%. Bạn thu $500 khi thành công. Chọn hai mức lương sao cho anh chịu làm, chịu chăm, mà rẻ nhất."
      plot={<Plot title="Hai ràng buộc của hợp đồng" xMax={100} yMax={230} xLabel="Lương khi thất bại ($)" yLabel="Lương khi thành công ($)">
        <Curve fn={(x) => (Math.sqrt(x) + 5) ** 2} tone="c1" label="Chịu chăm" dy={0} /><Curve fn={(x) => ((10 - 0.2 * Math.sqrt(x)) / 0.8) ** 2} tone="c2" label="Chịu nhận" dy={0} />
        <Dot x={wf} y={ws} tone={r.accept && r.work ? 'c3' : 'bad'} label={!r.accept ? 'từ chối' : r.work ? 'chăm' : 'lười'} />
      </Plot>}
      controls={<><Slider label="Lương khi thành công" value={ws} set={setS} min={1} max={225} step={4} unit="$" /><Slider label="Lương khi thất bại" value={wf} set={setF} min={0} max={100} step={4} unit="$" /></>}
      stats={[['Vui nếu chăm', fmt(r.hi, 2)], ['Vui nếu lười', fmt(r.lo, 2)], ['Lương trung bình', r.accept ? `$${fmt(r.pay)}` : '—'], ['Lãi của bạn', r.accept ? `$${fmt(r.profit, 0)}` : '$0']]}
      goals={[['Làm anh nhận việc (cần 8 điểm vui) và chịu chăm', r.accept && r.work], ['Vẫn vậy, nhưng lương trung bình không quá $104', r.accept && r.work && r.pay <= 104.01], ['Tìm hợp đồng anh nhận mà vẫn lười', r.accept && !r.work]]} />
  );
}

export function PublicLab() {
  const [G, setG] = useState(5), [mc, setM] = useState(45);
  const v = [40, 30, 20].map((a) => (x: number) => Math.max(0, a - x)), sum = (x: number) => v.reduce((s, f) => s + f(x), 0);
  return (
    <Lab title="Cộng dọc cho cái đèn ngõ" hint="Ba đường thấp là giá trị của đèn kế tiếp với từng nhà. Đường cao là tổng của cả ba tại cùng số đèn."
      plot={<Plot title="Hàng hoá công" xMax={40} yMax={100} xLabel="Số đèn (G)" yLabel="$ cho đèn kế tiếp" probe={(x) => [['đèn', fmt(x, 0)], ['cả ngõ', fmt(sum(x), 0)], ['nhà 1', fmt(v[0](x), 0)]]}>
        <Curve fn={sum} tone="c3" label="Cả ngõ" dy={-22} /><Curve fn={v[0]} tone="c1" to={39} /><Curve fn={v[1]} tone="c1" dash to={29} /><Curve fn={v[2]} tone="c1" dash to={19} /><Curve fn={() => mc} tone="c2" label="Giá đèn" />
        <Dot x={G} y={sum(G)} tone="c3" label={fmt(sum(G), 0)} />{v.map((f, i) => <Dot key={i} x={G} y={f(G)} tone="c1" guide={false} label={i === 0 ? 'nhà 1' : undefined} />)}
      </Plot>}
      controls={<><Slider label="Số đèn" value={G} set={setG} min={0} max={30} /><Slider label="Giá mỗi đèn" value={mc} set={setM} min={15} max={75} step={15} unit="$" /></>}
      stats={[['Đèn kế tiếp đáng với nhà 1, 2, 3', v.map((f) => fmt(f(G), 0)).join(' + ')], ['Cả ngõ', `$${fmt(sum(G), 0)}`, 'c3'], ['Vậy', sum(G) > mc ? 'nên thêm đèn' : sum(G) < mc ? 'thừa đèn rồi' : 'vừa đủ']]}
      goals={[['Đèn $45: tìm số đèn tốt nhất cho cả ngõ', mc === 45 && G === 15], ['Đèn $30: tìm lại', mc === 30 && G === 20], ['Đèn $30: tìm số đèn mà riêng nhà 1 chịu tự mua', mc === 30 && G === 10]]} />
  );
}

export function AuctionLab() {
  const [kind, setK] = useState<'first' | 'second'>('first'), [v, setV] = useState(80), [b, setB] = useState(70);
  const r = M.auction(v, b, kind);
  return (
    <Lab title="Ghi bao nhiêu vào phong bì?" hint="Có một đối thủ, giá trị của họ rải đều từ 0 tới 100. Giá nhất: họ ghi một nửa giá trị. Giá nhì: họ ghi đúng giá trị."
      plot={<Plot title="Lãi trung bình theo số bạn ghi" xMax={100} yMax={60} xLabel="Số bạn ghi ($)" yLabel="Lãi trung bình ($)" probe={(x) => [['ghi', `$${fmt(x, 0)}`], ['khả năng thắng', `${fmt(M.auction(v, x, kind).win * 100, 0)}%`], ['lãi trung bình', `$${fmt(M.auction(v, x, kind).gain)}`]]}>
        <Curve fn={(x) => M.auction(v, x, kind).gain} tone="c1" label="Lãi" dy={-6} /><Curve fn={() => 0} tone="mute" /><Dot x={b} y={Math.max(0, r.gain)} label={`$${fmt(r.gain)}`} />
      </Plot>}
      controls={<><Choice label="Kiểu đấu giá" options={[['first', 'Trả giá mình ghi'], ['second', 'Trả giá cao nhì']]} value={kind} set={setK} /><Slider label="Món hàng đáng với bạn" value={v} set={setV} min={20} max={100} step={10} unit="$" /><Slider label="Bạn ghi" value={b} set={setB} min={0} max={100} step={5} unit="$" /></>}
      stats={[['Khả năng thắng', `${fmt(r.win * 100, 0)}%`], ['Lãi trung bình', `$${fmt(r.gain)}`, 'c1']]}
      goals={[['Trả giá mình ghi, món đáng $80: tìm số nên ghi', kind === 'first' && v === 80 && b === 40], ['Trả giá cao nhì, món đáng $80: tìm số nên ghi', kind === 'second' && v === 80 && b === 80], ['Trả giá cao nhì mà ghi quá giá trị thật: lãi có tăng không?', kind === 'second' && b > v]]} />
  );
}
