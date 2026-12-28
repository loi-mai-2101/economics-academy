// Nhóm đồ thị doanh nghiệp, tiêu dùng, lao động.
import { useKept } from '../engine/resume';
import * as E from '../engine/econ';
import { Area, Curve, Dot, Lab, Plot, Slider, fmt } from './kit';

export function PpfLab() {
  const [x, setX] = useKept('ppf.x', 30), [tech, setT] = useKept('ppf.tech', 0);
  const X = 100, Ym = 80 * (1 + tech / 100), y = (v: number) => Ym * Math.sqrt(Math.max(0, 1 - (v / X) ** 2));
  const give = y(x) - y(Math.min(X, x + 10));
  return (
    <Lab title="Được cái này, mất cái kia" hint="Kéo dọc theo đường giới hạn. Xem 10 tấn gạo tiếp theo tốn bao nhiêu điện thoại."
      plot={<Plot title="Đường giới hạn khả năng sản xuất" xMax={110} yMax={130} xLabel="Gạo (tấn)" yLabel="Điện thoại (chiếc)" probe={(v) => (v > X ? null : [['tấn gạo', fmt(v, 0)], ['điện thoại tối đa', fmt(y(v), 0)]])}>
        {tech > 0 && <Curve fn={(v) => 80 * Math.sqrt(Math.max(0, 1 - (v / X) ** 2))} to={X} tone="c1" dash />}
        <Area tone="c1" label="Làm được" pts={[[0, 0], ...Array.from({ length: 41 }, (_, i): [number, number] => [(i * X) / 40, y((i * X) / 40)])]} />
        <Curve fn={y} to={X} tone="c1" /><Dot x={x} y={y(x)} label={`${fmt(x, 0)} gạo · ${fmt(y(x), 0)} máy`} />
      </Plot>}
      controls={<><Slider label="Gạo sản xuất" value={x} set={setX} min={0} max={90} step={5} unit="tấn" /><Slider label="Công nghệ điện thoại tốt hơn" value={tech} set={setT} min={0} max={50} step={10} unit="%" /></>}
      stats={[['Giá của 10 tấn gạo kế tiếp', `${fmt(give)} điện thoại`]]}
      goals={[['Tìm chỗ 10 tấn gạo tốn dưới 2 điện thoại', give < 2], ['Tìm chỗ 10 tấn gạo tốn trên 20 điện thoại', give > 20], ['Mở rộng đường giới hạn', tech >= 30]]} />
  );
}

export function TradeLab() {
  const [r, setR] = useKept('trade.r', 1.5);
  const an = 10 - 5 * r, binh = 5 * r - 5;
  const Row = ({ who, before, after, unit }: { who: string; before: number; after: number; unit: string }) => (
    <div className="hb"><span className="hb-n">{who}</span>
      {([['Tự làm hết', before, 'mute'], ['Có trao đổi', after, 'c1']] as const).map(([k, v, c]) => <div key={k} className="hb-r"><span>{k}</span><i className={`bar ${c}`} style={{ width: `${v * 1.6}%` }} /><b>{fmt(v)} {unit}</b></div>)}
    </div>
  );
  return (
    <Lab title="Anna và Ben đổi hàng" hint="Ben chỉ câu cá, bán 5 kg cá cho Anna lấy gạo. Kéo tỉ giá để cả hai cùng lợi. Lượng cá mỗi người ăn không đổi."
      controls={<Slider label="1 kg cá đổi được" value={r} set={setR} min={0.5} max={2.5} step={0.1} unit="kg gạo" />}
      stats={[['Anna được thêm', `${fmt(an)} kg gạo`], ['Ben được thêm', `${fmt(binh)} kg gạo`]]}
      goals={[['Tìm tỉ giá cho cả hai lợi như nhau', Math.abs(an - binh) < 0.01], ['Tìm tỉ giá khiến Anna không muốn đổi', an < -0.01], ['Tìm tỉ giá khiến Ben không muốn đổi', binh < -0.01]]}>
      <div className="hbars"><Row who="Gạo Anna ăn" before={20} after={20 + an} unit="kg" /><Row who="Gạo Ben ăn" before={5} after={5 + binh} unit="kg" /></div>
    </Lab>
  );
}

export function CostLab() {
  const [q, setQ] = useKept('cost.q', 6), [fc, setF] = useKept('cost.fc', 40);
  const c = E.cost, qMin = Array.from({ length: 191 }, (_, i) => 1 + i / 10).reduce((a, b) => (c.atc(b, fc) < c.atc(a, fc) ? b : a));
  return (
    <Lab title="Chi phí của xưởng xay bột mì" hint="Kéo sản lượng. Để ý: MC luôn cắt AVC và ATC đúng ở đáy của chúng."
      plot={<Plot title="Các đường chi phí" xMax={20} yMax={30} xLabel="Sản lượng (tấn/ngày)" yLabel="Trăm đô/tấn" probe={(v) => (v < 1 ? null : [['tấn', fmt(v)], ['MC', fmt(c.mc(v))], ['ATC', fmt(c.atc(v, fc))], ['AVC', fmt(c.avc(v))]])}>
        <Curve fn={(v) => c.atc(v, fc)} from={0.6} tone="c1" label="ATC" dy={-8} /><Curve fn={c.avc} from={0.2} tone="c3" label="AVC" dy={8} /><Curve fn={c.mc} from={0.2} tone="c2" label="MC" />
        <Dot x={q} y={c.atc(q, fc)} tone="c1" /><Dot x={q} y={c.avc(q)} tone="c3" guide={false} /><Dot x={q} y={c.mc(q)} tone="c2" guide={false} />
      </Plot>}
      controls={<><Slider label="Sản lượng" value={q} set={setQ} min={1} max={18} step={0.5} unit="tấn" /><Slider label="Chi phí cố định" value={fc} set={setF} min={10} max={80} step={10} unit="trăm đô" /></>}
      stats={[['MC (thêm 1 tấn)', fmt(c.mc(q), 2), 'c2'], ['ATC (bình quân)', fmt(c.atc(q, fc), 2), 'c1'], ['AVC (biến đổi bq.)', fmt(c.avc(q), 2), 'c3'], ['ATC đang', q < qMin - 0.3 ? 'giảm vì MC < ATC' : q > qMin + 0.3 ? 'tăng vì MC > ATC' : 'ở đáy: MC ≈ ATC']]}
      goals={[['Tìm sản lượng cho AVC thấp nhất', q === 10], ['Đưa ATC về đáy', Math.abs(q - qMin) <= 0.3], ['Đổi chi phí cố định và xem MC có nhúc nhích không', fc !== 40]]} />
  );
}

export function FirmLab() {
  const [price, setP] = useKept('firm.price', 14);
  const c = E.cost, r = E.firmChoice(price), atc = r.q ? c.atc(r.q) : 0;
  return (
    <Lab title="Xưởng nhỏ trước giá thị trường" hint="Xưởng không đặt được giá, chỉ chọn làm bao nhiêu. Kéo giá thị trường."
      plot={<Plot title="Quyết định của doanh nghiệp cạnh tranh" xMax={20} yMax={30} xLabel="Sản lượng (tấn/ngày)" yLabel="Trăm đô/tấn" probe={(v) => (v < 1 ? null : [['tấn', fmt(v)], ['MC', fmt(c.mc(v))], ['ATC', fmt(c.atc(v))]])}>
        {r.q > 0 && <Area tone={r.profit >= 0 ? 'c3' : 'bad'} label={r.profit >= 0 ? 'Lãi' : 'Lỗ'} pts={[[0, price], [0, atc], [r.q, atc], [r.q, price]]} />}
        <Curve fn={(v) => c.atc(v)} from={0.6} tone="c1" label="ATC" dy={-8} /><Curve fn={c.avc} from={0.2} tone="c1" dash label="AVC" dy={8} /><Curve fn={c.mc} from={0.2} tone="c2" label="MC" />
        <Curve fn={() => price} tone="c4" label="Giá = MR" />{r.q > 0 && <Dot x={r.q} y={price} label="P = MC" />}
      </Plot>}
      controls={<Slider label="Giá thị trường" value={price} set={setP} min={4} max={24} step={0.5} unit="trăm đô/tấn" />}
      stats={[['Nên sản xuất', `${fmt(r.q)} tấn`], ['Lợi nhuận/ngày', `${fmt(r.profit)} trăm đô`], ['Quyết định', r.state === 'shut' ? 'Tạm đóng cửa' : r.state === 'loss' ? 'Lỗ nhưng vẫn làm' : r.state === 'even' ? 'Hoà vốn' : 'Có lãi']]}
      goals={[['Tìm mức giá hoà vốn', r.state === 'even'], ['Tìm mức giá bị lỗ nhưng vẫn nên làm', r.state === 'loss'], ['Tìm mức giá phải tạm đóng cửa', r.state === 'shut']]} />
  );
}

export function MonopolyLab() {
  const [q, setQ] = useKept('monopoly.q', 15), [mc, setM] = useKept('monopoly.mc', 20);
  const best = E.monopoly(100, 1, mc), price = 100 - q, profit = (price - mc) * q, qc = best.qc;
  return (
    <Lab title="Một mình một chợ" hint="Bạn là người bán duy nhất. Chọn lượng bán để lãi nhất, rồi xem xã hội mất gì."
      plot={<Plot title="Độc quyền" xMax={100} yMax={110} xLabel="Lượng" yLabel="Giá, chi phí" probe={(v) => [['lượng', fmt(v, 0)], ['giá bán được', fmt(100 - v, 0)], ['doanh thu biên', fmt(100 - 2 * v, 0)]]}>
        <Area tone="c3" label="Lợi nhuận" pts={[[0, mc], [0, price], [q, price], [q, mc]]} />
        {q < qc && <Area tone="bad" label="Mất trắng" pts={[[q, price], [qc, mc], [q, mc]]} />}
        <Curve fn={(v) => 100 - v} tone="c1" to={100} label="Cầu" dy={-6} /><Curve fn={(v) => 100 - 2 * v} to={50} tone="c4" label="MR" dy={-6} /><Curve fn={() => mc} tone="c2" label="MC" />
        <Dot x={q} y={price} label={`Giá ${fmt(price, 0)}`} />
      </Plot>}
      controls={<><Slider label="Lượng bán" value={q} set={setQ} min={0} max={80} /><Slider label="Chi phí biên" value={mc} set={setM} min={10} max={50} step={10} /></>}
      stats={[['Lợi nhuận', fmt(profit, 0), 'c3'], ['MR so với MC', 100 - 2 * q > mc ? 'MR > MC: bán thêm' : 100 - 2 * q < mc ? 'MR < MC: bán bớt' : 'MR = MC: vừa đẹp'], ['Tổn thất vô ích', fmt(q < qc ? ((price - mc) * (qc - q)) / 2 : 0, 0), 'bad']]}
      goals={[['Đạt lợi nhuận lớn nhất', q === best.q], ['Đưa về mức cạnh tranh: giá bằng chi phí biên', price === mc]]} />
  );
}

export function BudgetLab() {
  const [inc, setI] = useKept('budget.inc', 400), [px, setX] = useKept('budget.px', 20), [s, setS] = useKept('budget.s', 0.5);
  const py = 40, r = E.consumer(inc, px, py, s), ic = (x: number) => (r.u / x ** s) ** (1 / (1 - s));
  return (
    <Lab title="Phim hay hoà nhạc?" hint="Đường thẳng là những gì bạn mua được. Đường cong nối các giỏ khiến bạn vui như nhau."
      plot={<Plot title="Lựa chọn tiêu dùng" xMax={40} yMax={20} xLabel="Vé xem phim (vé/tháng)" yLabel="Vé hoà nhạc" probe={(x) => { const y = (inc - px * x) / py; return y < 0 ? null : [['vé phim', fmt(x)], ['vé hoà nhạc còn mua được', fmt(y)]]; }}>
        <Area tone="c1" label="Mua được" pts={[[0, 0], [0, inc / py], [inc / px, 0]]} />
        <Curve fn={(x) => (inc - px * x) / py} to={inc / px} tone="c1" label="Ngân sách" dy={-8} /><Curve fn={ic} from={0.5} tone="c2" label="Bàng quan" dy={-6} />
        <Dot x={r.x} y={r.y} label={`${fmt(r.x)} phim · ${fmt(r.y)} hoà nhạc`} />
      </Plot>}
      controls={<><Slider label="Ngân sách tháng" value={inc} set={setI} min={200} max={600} step={50} unit="$" /><Slider label="Giá vé phim (hoà nhạc luôn $40)" value={px} set={setX} min={10} max={50} step={5} unit="$" /><Slider label="Mức thích xem phim" value={s} set={setS} min={0.2} max={0.8} step={0.1} /></>}
      stats={[['Chọn', `${fmt(r.x)} phim, ${fmt(r.y)} hoà nhạc`], ['Độ dốc ngân sách', `1 phim = ${fmt(px / py, 2)} hoà nhạc`]]}
      goals={[['Làm đường ngân sách dịch song song ra ngoài', inc > 400 && px === 20], ['Làm đường ngân sách xoay vào trong', px > 20 && inc === 400], ['Mua ít nhất 20 vé phim', r.x >= 20]]} />
  );
}

export function GameLab() {
  const [g, setG] = useKept<E.Game>('game.g', [[[8, 8], [2, 12]], [[12, 2], [4, 4]]]);
  const eq = E.nash(g), names = ['Giữ giá', 'Giảm giá'], is = (r: number, c: number) => eq.some(([a, b]) => a === r && b === c);
  const edit = (r: number, c: number, who: 0 | 1, v: number) => setG(g.map((row, i) => row.map((cell, j) => (i === r && j === c ? cell.map((o, k) => (k === who ? v : o)) : cell))) as unknown as E.Game);
  const orig = is(1, 1) && eq.length === 1;
  return (
    <Lab title="Hai hãng bay cùng đường bay" hint="Mỗi ô là lợi nhuận (triệu đô/tháng) của hãng A và hãng B. Bấm + − để đổi số rồi xem cân bằng Nash."
      controls={<button type="button" className="btn" onClick={() => setG([[[8, 8], [2, 12]], [[12, 2], [4, 4]]])}>Đặt lại số ban đầu</button>}
      stats={[['Cân bằng Nash', eq.length ? eq.map(([r, c]) => `A ${names[r].toLowerCase()}, B ${names[c].toLowerCase()}`).join(' · ') : 'Không có (chiến lược thuần)']]}
      goals={[['Sửa số để cả hai cùng giữ giá', is(0, 0) && !is(1, 1)], ['Tạo ra hai cân bằng', eq.length === 2], ['Làm mất hết cân bằng thuần', eq.length === 0]]}>
      <div className="game-scroll"><table className="game"><thead><tr><th /><th>B giữ giá</th><th>B giảm giá</th></tr></thead>
        <tbody>{[0, 1].map((r) => <tr key={r}><th>A {names[r].toLowerCase()}</th>{[0, 1].map((c) => (
          <td key={c} className={is(r, c) ? 'nash' : ''}>{([0, 1] as const).map((w) => (
            <div key={w} className="pay"><span><i className={`key ${w ? 'c2' : 'c1'}`} />{w ? 'B' : 'A'}</span>
              <button type="button" aria-label={`Giảm lợi nhuận ${w ? 'B' : 'A'}`} onClick={() => edit(r, c, w, Math.max(0, g[r][c][w] - 1))}>−</button><b>{g[r][c][w]}</b>
              <button type="button" aria-label={`Tăng lợi nhuận ${w ? 'B' : 'A'}`} onClick={() => edit(r, c, w, Math.min(20, g[r][c][w] + 1))}>+</button></div>))}
            {is(r, c) && <em>★ Nash</em>}</td>))}</tr>)}</tbody></table></div>
      {orig && <p className="lab-note">Cả hai giữ giá thì mỗi hãng lãi {g[0][0][0]}, nhưng hãng nào cũng bị cám dỗ giảm giá.</p>}
    </Lab>
  );
}

export function LabourLab() {
  const [price, setP] = useKept('labour.price', 20), [w, setW] = useKept('labour.w', 160);
  const l = E.hire(price, w);
  return (
    <Lab title="Thuê bao nhiêu người?" hint="Mỗi người làm thêm tạo ra ít hơn người trước. Tiệm bánh thuê tới khi giá trị họ làm ra bằng lương."
      plot={<Plot title="Cầu lao động" xMax={10} yMax={600} xLabel="Số nhân viên" yLabel="$/ngày" probe={(v) => [['người', fmt(v)], ['giá trị người cuối làm ra', fmt(price * E.mpl(v), 0)]]}>
        <Curve fn={(v) => price * E.mpl(v)} tone="c1" label="VMPL" dy={-6} /><Curve fn={() => w} tone="c2" label="Lương" />
        <Dot x={l} y={w} label={`Thuê ${fmt(l)}`} />
      </Plot>}
      controls={<><Slider label="Giá mỗi chiếc bánh" value={price} set={setP} min={10} max={30} unit="$" /><Slider label="Lương một ngày" value={w} set={setW} min={80} max={320} step={20} unit="$" /></>}
      stats={[['Số người nên thuê', fmt(l)], ['Người thứ 1 làm ra', `${fmt(E.mpl(1), 0)} bánh`], ['Người thứ 5 làm ra', `${fmt(E.mpl(5), 0)} bánh`]]}
      goals={[['Giữ lương 160, làm tiệm muốn thuê thêm', w === 160 && l > 6.5], ['Làm tiệm chỉ thuê tối đa 2 người', l <= 2]]} />
  );
}

export function LorenzLab() {
  const [inc, setInc] = useKept('lorenz.inc', [15, 35, 60, 95, 250]);
  const r = E.gini(inc);
  return (
    <Lab title="Chia bánh có đều không?" hint="Năm nhóm dân, mỗi nhóm 20%. Đổi thu nhập từng nhóm. Đường càng võng thì càng bất bình đẳng."
      plot={<Plot title="Đường Lorenz" xMax={100} yMax={100} xLabel="% dân số, nghèo → giàu" yLabel="% thu nhập cộng dồn" probe={(x) => { const i = Math.min(4, Math.floor(x / 20)), k = x / 20 - i; return [['% dân nghèo nhất', fmt(x, 0)], ['% thu nhập họ có', fmt((r.cum[i] + (r.cum[i + 1] - r.cum[i]) * k) * 100, 0)]]; }}>
        <Area tone="c1" label="Khoảng cách" pts={[...r.cum.map((v, i): [number, number] => [i * 20, v * 100])]} />
        <Curve fn={(x) => x} tone="mute" dash label="Đều nhau" dy={-8} /><Curve fn={(x) => { const i = Math.min(4, Math.floor(x / 20)); return (r.cum[i] + (r.cum[i + 1] - r.cum[i]) * (x / 20 - i)) * 100; }} tone="c1" label="Lorenz" dy={12} />
      </Plot>}
      controls={inc.map((v, i) => <Slider key={i} label={`Nhóm ${i + 1}`} value={v} set={(n) => setInc(inc.map((o, j) => (j === i ? n : o)))} min={1} max={300} unit="nghìn đô/năm" />)}
      stats={[['Hệ số Gini', fmt(r.gini, 2)], ['Phần của nhóm giàu nhất', `${fmt((1 - r.cum[4]) * 100, 0)}%`]]}
      goals={[['Đưa Gini về đúng 0', r.gini < 0.0005], ['Đẩy Gini lên trên 0,6', r.gini > 0.6]]} />
  );
}

export function LemonsLab() {
  const [k, setK] = useKept('lemons.k', 1.5), [price, setP] = useKept('lemons.price', 80);
  const r = E.lemons(100, k, price);
  return (
    <Lab title="Chợ xe cũ" hint="Chủ xe biết xe tốt hay xấu (giá trị 0–100 trăm đô, trải đều). Người mua thì không. Kéo giá xuống dần."
      plot={<Plot title="Lựa chọn ngược ở chợ xe cũ" xMax={100} yMax={150} xLabel="Giá trên chợ (trăm đô)" yLabel="Trăm đô" probe={(x) => [['giá', fmt(x, 0)], ['xe rao bán đáng giá trung bình với người mua', fmt((k * x) / 2, 0)]]}>
        <Curve fn={(x) => x} tone="c2" label="Giá" dy={-4} /><Curve fn={(x) => (k * x) / 2} tone="c1" label="Đáng giá" dy={10} />
        <Dot x={price} y={r.worth} tone="c1" /><Dot x={price} y={price} tone="c2" guide={false} />
      </Plot>}
      controls={<><Slider label="Giá trên chợ" value={price} set={setP} min={5} max={100} step={5} unit="trăm đô" /><Slider label="Người mua quý xe hơn chủ cũ" value={k} set={setK} min={1} max={2.6} step={0.1} unit="lần" /></>}
      stats={[['Xe được rao bán', `giá trị 0–${fmt(r.top, 0)} trăm đô`], ['Trung bình đáng giá với người mua', `${fmt(r.worth)} trăm đô`], ['Có ai mua không?', r.trade ? 'Có' : 'Không: đắt hơn giá trị']]}
      goals={[['Giữ mức quý xe 1,5 và thử hạ giá xuống 20: vẫn không ai mua', k === 1.5 && price <= 20], ['Làm cho chợ hoạt động được', r.trade]]} />
  );
}
