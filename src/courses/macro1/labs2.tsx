// Đồ thị chính sách, dài hạn, kinh tế mở và khủng hoảng.
import { useState } from 'react';
import * as M from './model';
import { Area, Choice, Curve, Dot, Lab, Plot, Slider, fmt } from '../../labs/kit';
import { pct, series } from './labs';
import { ZPlot } from './zoom';

export function LoopLab() {
  const [shock, setShock] = useState<'demand' | 'supply'>('demand'), [phi, setPhi] = useState(1), [b, setB] = useState(0.5);
  const o = M.loop({ shock, phi, b }), pi = o.map((x) => x.pi), u = o.map((x) => x.u), i = o.map((x) => x.i), end = pi[10], maxU = Math.max(...u);
  return (
    <Lab title="Đặt luật cho ngân hàng trung ương" hint="Năm 2 có cú sốc. Bạn chọn trước: lạm phát tăng 1 điểm thì tăng lãi suất mấy điểm. Rồi xem 10 năm."
      plot={<Plot title="Lạm phát, lãi suất, thất nghiệp theo năm" xMax={10} yMax={12} xLabel="Năm" yLabel="%" probe={(t) => [['năm', fmt(t, 0)], ['lạm phát', pct(series(pi)(t))], ['lãi suất', pct(series(i)(t))], ['thất nghiệp', pct(Math.max(0, series(u)(t)))]]}>
        <Curve fn={() => 2} tone="mute" dash label="Mục tiêu" dy={10} />
        <Curve fn={series(u)} tone="c1" label="Thất nghiệp" /><Curve fn={series(i)} tone="c4" label="Lãi suất" /><Curve fn={series(pi)} tone="c2" label="Lạm phát" />
      </Plot>}
      controls={<><Choice label="Cú sốc" value={shock} set={setShock} options={[['demand', 'Chi tiêu nóng'], ['supply', 'Giá dầu']]} /><Slider label="Lạm phát tăng 1 điểm, lãi suất tăng" value={phi} set={setPhi} min={0.7} max={2} step={0.1} unit="điểm" /><Slider label="Sản lượng vượt 1%, lãi suất tăng thêm" value={b} set={setB} min={0} max={1} step={0.25} unit="điểm" /></>}
      stats={[['Lạm phát năm 10', end > 12 ? 'trên 12%' : pct(end), 'c2'], ['Thất nghiệp cao nhất', pct(maxU), 'c1']]}
      goals={[['Đưa lạm phát năm 10 về dưới 2,5%', end < 2.5], ['Tìm luật yếu quá: lạm phát năm 10 còn cao hơn năm 3', end > pi[3] + 0.5], ['Giá dầu tăng: về dưới 3% mà thất nghiệp không vượt 6%', shock === 'supply' && end < 3 && maxU <= 6]]} />
  );
}

export function DebtLab() {
  const [r, setR] = useState(2), [g, setG] = useState(4), [d, setD] = useState(1);
  const path = M.debtPath(100, r, g, d, 30), end = path[30];
  return (
    <Lab title="Quả cầu tuyết nợ công" hint="Nợ ban đầu bằng 100% GDP. Lãi suất làm nợ phình, tăng trưởng làm GDP phình. Bên nào nhanh hơn?"
      plot={<Plot title="Nợ công trên GDP" xMax={30} yMax={300} xLabel="Năm" yLabel="Nợ công (% GDP)" probe={(t) => [['năm', fmt(t, 0)], ['% GDP', fmt(series(path)(t), 0)]]}>
        <Curve fn={() => 100} tone="mute" dash label="Lúc đầu" dy={10} /><Curve fn={series(path)} tone="c3" label="Nợ/GDP" dy={-4} />
      </Plot>}
      controls={<><Slider label="Lãi suất nợ (r)" value={r} set={setR} min={0} max={8} step={0.5} unit="%" /><Slider label="Tăng trưởng GDP (g)" value={g} set={setG} min={0} max={6} step={0.5} unit="%" /><Slider label="Thâm hụt chưa kể tiền lãi" value={d} set={setD} min={-4} max={6} step={0.5} unit="% GDP" /></>}
      stats={[['Sau 30 năm', `${fmt(end, 0)}% GDP`, 'c3'], ['r so với g', r > g ? 'r lớn hơn: nợ tự phình' : r < g ? 'r nhỏ hơn: nợ tự co' : 'bằng nhau']]}
      goals={[['Năm nào cũng thâm hụt mà nợ/GDP vẫn giảm', d > 0 && end < 99], ['Lãi suất 5%, tăng trưởng 3%: giữ nợ gần như đứng yên', r === 5 && g === 3 && Math.abs(end - 100) < 5], ['Không thâm hụt chút nào mà nợ vẫn vượt 200%', d === 0 && end > 200]]} />
  );
}

export function SolowLab() {
  const [s, setS] = useState(20), [n, setN] = useState(0);
  const dep = 0.1 + n / 100, e = M.solow(s / 100, dep), X = 40;
  return (
    <Lab title="Máy móc tích tụ tới đâu thì dừng?" hint="Tiết kiệm mua thêm máy, hao mòn ăn bớt máy. Chỗ hai đường cắt nhau, số máy mỗi người đứng yên."
      plot={<Plot title="Mô hình Solow" xMax={X} yMax={7} xLabel="Vốn mỗi người (k)" yLabel="Mỗi người một năm" probe={(k) => [['vốn', fmt(k)], ['làm ra', fmt(Math.sqrt(k), 2)], ['mua thêm máy', fmt((s / 100) * Math.sqrt(k), 2)], ['cần để bù', fmt(dep * k, 2)]]}>
        <Curve fn={Math.sqrt} tone="c1" label="Sản lượng" /><Curve fn={(k) => (s / 100) * Math.sqrt(k)} tone="c3" label="Tiết kiệm" /><Curve fn={(k) => dep * k} tone="c2" label="Cần để bù" dy={-4} />
        <Dot x={e.k} y={e.i} label={`k* = ${fmt(e.k)}`} /><Dot x={e.k} y={e.y} tone="c1" guide={false} />
      </Plot>}
      controls={<><Slider label="Tỉ lệ tiết kiệm (s)" value={s} set={setS} min={5} max={60} step={5} unit="%" /><Slider label="Dân số tăng mỗi năm (n)" value={n} set={setN} min={0} max={5} step={0.5} unit="%" /></>}
      stats={[['Sản lượng mỗi người', fmt(e.y, 2), 'c1'], ['Tiêu dùng mỗi người', fmt(e.c, 2)], ['Vốn mỗi người', fmt(e.k)]]}
      goals={[['Đưa sản lượng mỗi người lên từ 4', e.y >= 4 - 1e-9], ['Tìm tỉ lệ tiết kiệm cho tiêu dùng cao nhất', s === 50 && n === 0], ['Giữ s = 20%, làm sản lượng mỗi người giảm', s === 20 && n > 0]]} />
  );
}

export function CatchLab() {
  const [s, setS] = useState(20), [lam, setLam] = useState(0);
  const o = M.catchUp(s / 100, lam), us = o.map((x) => x.us), lead = o.map((x) => x.lead), rel = (us[60] / lead[60]) * 100, g = ((us[60] / us[0]) ** (1 / 60) - 1) * 100;
  return (
    <Lab title="Đuổi kịp nước giàu" hint="Nước nghèo bắt đầu ở 20% thu nhập của nước dẫn đầu. Thử hai cách: để dành nhiều hơn, hoặc học công nghệ nhanh hơn."
      plot={<Plot title="Thu nhập mỗi người của hai nước" xMax={60} yMax={400} xLabel="Năm" yLabel="Thu nhập (nước dẫn đầu năm 0 = 100)" probe={(t) => [['năm', fmt(t, 0)], ['nước dẫn đầu', fmt(series(lead)(t), 0)], ['nước theo sau', fmt(series(us)(t), 0)]]}>
        <Curve fn={series(lead)} tone="mute" label="Dẫn đầu" dy={-6} /><Curve fn={series(us)} tone="c1" label="Theo sau" dy={8} />
      </Plot>}
      controls={<><Slider label="Tỉ lệ tiết kiệm" value={s} set={setS} min={10} max={40} step={5} unit="%" /><Slider label="Mỗi năm học được phần khoảng cách công nghệ" value={lam} set={setLam} min={0} max={8} unit="%" /></>}
      stats={[['Năm 60 bằng', `${fmt(rel, 0)}% nước dẫn đầu`, 'c1'], ['Tăng bình quân mỗi năm', pct(g)]]}
      goals={[['Không học công nghệ, chỉ để dành hết cỡ: vẫn chưa tới 40%', s === 40 && lam === 0], ['Giữ tiết kiệm 20% mà năm 60 đạt trên 80%', s === 20 && rel > 80], ['Tăng bình quân trên 4% một năm', g > 4]]} />
  );
}

export function UipLab() {
  const [i, setI] = useState(2), [f, setF] = useState(2), [ex, setEx] = useState(1);
  const E = M.uip(i, f, ex);
  return (
    <Lab title="Lãi suất kéo tỷ giá" hint="Vốn chạy về nơi lãi cao cho tới khi gửi hai nơi lời như nhau. Tỷ giá E là số euro đổi được 1 đô la."
      plot={<ZPlot title="Lãi suất và tỷ giá" x={[0.8, 1.2]} ticks={[0.8, 0.9, 1, 1.1, 1.2]} yMax={8} xLabel="Tỷ giá E (euro cho 1 $)" yLabel="Lãi suất Mỹ (%)" digits={2} probe="euro cho 1 $"
        lines={[...(f !== 2 || ex !== 1 ? [{ fn: (r: number) => M.uip(r, 2), tone: 'c1' as const, dash: true }] : []), { fn: (r) => M.uip(r, f, ex), tone: 'c1', label: 'Lời như nhau' }]}
        level={{ y: i, label: 'Lãi suất Mỹ' }} dots={[...(Math.abs(E - 1) > 0.004 ? [{ x: 1, y: 2, old: true }] : []), { x: E, y: i, label: `E = ${fmt(E, 3)}` }]} />}
      controls={<><Slider label="Lãi suất Mỹ" value={i} set={setI} min={0} max={6} step={0.5} unit="%" /><Slider label="Lãi suất khu vực euro" value={f} set={setF} min={0} max={6} step={0.5} unit="%" /><Slider label="Tỷ giá người ta đoán cho năm sau" value={ex} set={setEx} min={0.9} max={1.1} step={0.05} /></>}
      stats={[['Đô la', E > 1.004 ? 'lên giá' : E < 0.996 ? 'mất giá' : 'như cũ'], ['Năm tới đô la sẽ', ex / E > 1.0005 ? `lên ${pct((ex / E - 1) * 100)}` : ex / E < 0.9995 ? `xuống ${pct((1 - ex / E) * 100)}` : 'đứng yên']]}
      goals={[['Làm đô la lên giá mà không đụng tới lãi suất Mỹ', i === 2 && E > 1.01], ['Hai nước cùng tăng lãi suất, tỷ giá đứng yên', i === f && i > 2 && ex === 1], ['Lãi suất Mỹ cao hơn 2 điểm nhưng đô la vẫn mất giá', i - f >= 2 && E < 0.99]]} />
  );
}

export function MundellLab() {
  const [i, setI] = useState(2), [f, setF] = useState(2), [dG, setG] = useState(0);
  const o = M.mundell(i, f, dG);
  return (
    <Lab title="Chính sách trong nền kinh tế mở" hint="Tăng lãi suất giờ đánh hai lần: hãng bớt đầu tư, và đồng tiền lên giá làm khó hàng xuất khẩu."
      plot={<ZPlot title="IS trong nền kinh tế mở" x={[600, 1400]} ticks={[600, 800, 1000, 1200, 1400]} yMax={8} xLabel="Sản lượng (tỷ $)" yLabel="Lãi suất trong nước (%)" probe="tỷ $ sản lượng trên IS"
        lines={[...(dG !== 0 || f !== 2 ? [{ fn: (r: number) => M.mundell(r, 2).Y, tone: 'c1' as const, dash: true }] : []), { fn: (r) => M.mundell(r, f, dG).Y, tone: 'c1', label: 'IS' }]}
        level={{ y: i, label: 'LM' }} dots={[...(Math.abs(o.Y - 1000) > 3 || i !== 2 ? [{ x: 1000, y: 2, old: true }] : []), { x: o.Y, y: i, label: `Y = ${fmt(o.Y, 0)}` }]} />}
      controls={<><Slider label="Lãi suất trong nước" value={i} set={setI} min={0} max={6} step={0.5} unit="%" /><Slider label="Lãi suất nước ngoài" value={f} set={setF} min={0} max={6} step={0.5} unit="%" /><Slider label="Chính phủ mua thêm" value={dG} set={setG} min={-60} max={60} step={5} unit="tỷ $" /></>}
      stats={[['Sản lượng', fmt(o.Y, 0), 'c1'], ['Đồng nội tệ', o.E > 1.002 ? `lên giá ${pct((o.E - 1) * 100)}` : o.E < 0.998 ? `mất giá ${pct((1 - o.E) * 100)}` : 'như cũ'], ['Xuất khẩu ròng', fmt(o.nx, 0), 'c2']]}
      goals={[['Tăng chi công, xem xuất khẩu ròng xuống dưới −8', dG > 0 && i === f && o.nx < -8], ['Nước ngoài tăng lãi suất: để sản lượng trong nước vượt 1.030', f > 2 && i === 2 && dG === 0 && o.Y > 1030], ['Giữ nguyên tỷ giá khi nước ngoài lên lãi suất 4%', f === 4 && i === 4]]} />
  );
}

export function ZlbLab() {
  const [i, setI] = useState(4), [qe, setQe] = useState(0), [dG, setG] = useState(0);
  const Y = M.crisisY(i, qe, dG), u = M.UN - M.gapOf(Y) / 2;
  return (
    <Lab title="Khi lãi suất chạm đáy" hint="Khủng hoảng: dân và hãng cắt 80 tỷ chi tiêu. Sản lượng bình thường là 1.000. Lãi suất không xuống dưới 0 được."
      plot={<ZPlot title="Khủng hoảng và lãi suất bằng 0" x={[600, 1200]} ticks={[600, 800, 1000, 1200]} yMax={8} xLabel="Sản lượng (tỷ $)" yLabel="Lãi suất (%)" probe="tỷ $ sản lượng trên IS"
        lines={[{ fn: (r) => M.isY(r - M.TARGET), tone: 'mute', dash: true, label: 'IS trước', at: 6.4 }, { fn: (r) => M.crisisY(r, qe, dG), tone: 'c1', label: 'IS nay', at: 7.5 }]}
        level={{ y: i, label: 'LM' }} dots={[{ x: 1000, y: 4, old: true, label: 'Lúc đầu' }, { x: Y, y: i, label: `Y = ${fmt(Y, 0)}`, below: i > 1 }]} />}
      controls={<><Slider label="Lãi suất chính sách" value={i} set={setI} min={0} max={6} step={0.25} unit="%" /><Slider label="QE kéo lãi suất dài hạn xuống" value={qe} set={setQe} min={0} max={2} step={0.25} unit="điểm" /><Slider label="Chính phủ mua thêm" value={dG} set={setG} min={0} max={60} step={5} unit="tỷ $" /></>}
      stats={[['Sản lượng', fmt(Y, 0), 'c1'], ['Thất nghiệp', pct(u), 'c1'], ['Chính phủ vay thêm', `${fmt(dG, 0)} tỷ $`, 'c3']]}
      goals={[['Chỉ dùng lãi suất, hạ hết cỡ: vẫn còn hụt 100', i === 0 && qe === 0 && dG === 0], ['Đưa sản lượng về 1.000', Math.abs(Y - 1000) < 1], ['Về 1.000 mà chính phủ vay thêm không quá 20 tỷ', Math.abs(Y - 1000) < 1 && dG <= 20]]} />
  );
}

const CASES = { panic: ['Dân sợ, ngừng tiêu', 'c1'], oil: ['Giá dầu tăng vọt', 'c2'], boom: ['Chi tiêu quá nóng', 'c2'], tech: ['Công nghệ bứt phá', 'c1'] } as const;
export function RoomLab() {
  const [shock, setShock] = useState<M.Shock>('panic'), [i, setI] = useState(4), [dG, setG] = useState(0);
  const o = M.room(shock, i, dG), was = M.room(shock, 4, 0), y = (v: number) => Math.max(0.12, v), near = Math.abs(o.u - 5) < 0.3 && Math.abs(o.pi - 2) < 0.3;
  return (
    <Lab title="Phòng điều hành kinh tế" hint="Chọn một chuyện xảy ra. Kéo hai thanh để đưa chấm đen vào ô xanh: thất nghiệp 5%, lạm phát 2%."
      plot={<Plot title="Thất nghiệp và lạm phát" xMax={12} yMax={10} xLabel="Thất nghiệp (%)" yLabel="Lạm phát (%)">
        <Area tone="c3" pts={[[4.7, 1.7], [5.3, 1.7], [5.3, 2.3], [4.7, 2.3]]} />
        <Curve fn={(u) => o.pi - (u - o.u)} tone="c2" /><Curve fn={(u) => o.pi - (u - o.u)} to={1.2} tone="c2" label="Đường Phillips" dy={-6} />
        {(i !== 4 || dG !== 0) && <Dot x={was.u} y={y(was.pi)} tone="bad" guide={false} />}<Dot x={Math.max(0.1, o.u)} y={y(o.pi)} label={near ? 'Trúng đích' : i === 4 && dG === 0 ? 'Chưa làm gì' : 'Bây giờ'} />
      </Plot>}
      controls={<><Choice label="Chuyện xảy ra" value={shock} set={setShock} options={[['panic', 'Hoảng sợ'], ['oil', 'Giá dầu']]} /><Choice label="Chuyện xảy ra (tiếp)" value={shock} set={setShock} options={[['boom', 'Quá nóng'], ['tech', 'Công nghệ']]} /><Slider label="Lãi suất" value={i} set={setI} min={1} max={7} step={0.25} unit="%" /><Slider label="Chính phủ mua thêm" value={dG} set={setG} min={-30} max={30} step={2} unit="tỷ $" /></>}
      stats={[['Tình huống', CASES[shock][0]], ['Thất nghiệp', pct(o.u), 'c1'], ['Lạm phát', o.pi < -0.05 ? `${pct(o.pi)} (giá giảm)` : pct(o.pi), 'c2']]}
      goals={[['Hoảng sợ: về đúng ô xanh', shock === 'panic' && near], ['Giá dầu: đưa lạm phát về 2% và xem thất nghiệp ra sao', shock === 'oil' && Math.abs(o.pi - 2) < 0.25], ['Công nghệ bứt phá: về ô xanh mà không tăng chi công', shock === 'tech' && near && dG <= 0]]} />
  );
}
