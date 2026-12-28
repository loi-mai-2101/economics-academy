// Nhóm đồ thị cung – cầu.
import { useKept } from '../engine/resume';
import * as E from '../engine/econ';
import { Area, Choice, Curve, Dot, Lab, Plot, Slider, fmt } from './kit';

const BASE: E.Market = { a: 100, b: 1, c: 20, d: 1 }; // cân bằng gốc: Q = 40, P = 60
const X = 'Lượng (nghìn đôi/tuần)', Y = 'Giá ($)';
const probe = (m: E.Market) => (q: number): [string, string][] => [['nghìn đôi', fmt(q, 0)], ['giá người mua chịu trả', fmt(Math.max(0, E.demandP(m, q)), 0)], ['giá người bán cần', fmt(E.supplyP(m, q), 0)]];
const D = ({ m, label = 'Cầu' }: { m: E.Market; label?: string }) => <Curve fn={(q) => E.demandP(m, q)} to={m.a / m.b} tone="c1" label={label} dy={-6} />;
const S = ({ m, label = 'Cung' }: { m: E.Market; label?: string }) => <Curve fn={(q) => E.supplyP(m, q)} tone="c2" label={label} />;

export function MarketLab() {
  const [dd, setD] = useKept('market.dd', 0), [ds, setS] = useKept('market.ds', 0);
  const m = { ...BASE, a: BASE.a + dd, c: BASE.c - ds }, e = E.equilibrium(m), o = E.equilibrium(BASE);
  const up = (v: number, base: number) => (v > base + 0.4 ? 'tăng ▲' : v < base - 0.4 ? 'giảm ▼' : 'như cũ');
  return (
    <Lab title="Thị trường giày chạy bộ" hint="Dịch đường cầu và đường cung. Xem điểm cân bằng chạy đi đâu."
      plot={<Plot title="Cung cầu giày chạy bộ" xMax={100} yMax={130} xLabel={X} yLabel={Y} probe={probe(m)}>
        {dd !== 0 && <Curve fn={(q) => E.demandP(BASE, q)} to={100} tone="c1" dash />}
        {ds !== 0 && <Curve fn={(q) => E.supplyP(BASE, q)} tone="c2" dash />}
        <D m={m} /><S m={m} />
        {(dd !== 0 || ds !== 0) && <Dot x={o.q} y={o.p} guide={false} />}
        <Dot x={e.q} y={e.p} label={`Cân bằng ${fmt(e.q, 0)} · ${fmt(e.p, 0)}`} />
      </Plot>}
      controls={<><Slider label="Cầu (thu nhập, sở thích…)" value={dd} set={setD} min={-30} max={30} /><Slider label="Cung (công nghệ, giá đầu vào…)" value={ds} set={setS} min={-30} max={30} /></>}
      stats={[['Giá so với ban đầu', up(e.p, o.p)], ['Lượng so với ban đầu', up(e.q, o.q)]]}
      goals={[['Làm cho giá tăng nhưng lượng giảm', e.p > o.p + 2 && e.q < o.q - 2], ['Làm cho lượng tăng mà giá giữ nguyên', e.q > o.q + 5 && Math.abs(e.p - o.p) < 0.6], ['Làm cho cả giá và lượng cùng giảm', e.p < o.p - 2 && e.q < o.q - 2]]} />
  );
}

export function ElasticityLab() {
  const [price, setP] = useKept('elasticity.price', 20);
  const m = { ...BASE }, q = E.demandQ(m, price), e = E.pointElasticity(m, price), rev = price * q;
  return (
    <Lab title="Tăng giá có thu thêm tiền?" hint="Diện tích hình chữ nhật chính là doanh thu. Kéo giá để tìm chỗ nó lớn nhất."
      plot={<Plot title="Doanh thu dọc theo đường cầu" xMax={100} yMax={110} xLabel="Lượng bán" yLabel="Giá" probe={(x) => { const pr = 100 - x; return [['lượng', fmt(x, 0)], ['giá', fmt(pr, 0)], ['doanh thu', fmt(pr * x, 0)]]; }}>
        <Area tone="c3" label="Doanh thu" pts={[[0, 0], [0, price], [q, price], [q, 0]]} />
        <D m={m} /><Dot x={q} y={price} label={`|E| = ${fmt(e, 2)}`} />
      </Plot>}
      controls={<Slider label="Giá" value={price} set={setP} min={5} max={95} />}
      stats={[['Doanh thu', fmt(rev, 0), 'c3'], ['Độ co giãn |E|', fmt(e, 2)], ['Vùng', Math.abs(e - 1) < 0.03 ? 'Co giãn đơn vị' : e > 1 ? 'Co giãn: nên giảm giá' : 'Ít co giãn: nên tăng giá']]}
      goals={[['Tìm mức giá cho doanh thu lớn nhất', price === 50], ['Tìm chỗ |E| lớn hơn 3', e > 3], ['Tìm chỗ |E| nhỏ hơn 0,2', e < 0.2]]} />
  );
}

export function SurplusLab() {
  const [q, setQ] = useKept('surplus.q', 20);
  const m = BASE, e = E.equilibrium(m), t = E.surplus(m, q, e.p), dwl = (m.b + m.d) * (e.q - q) ** 2 / 2;
  const total = t.cs + t.ps, dq = E.demandP(m, q), sq = E.supplyP(m, q);
  return (
    <Lab title="Chiếc bánh lợi ích" hint="Kéo lượng giao dịch. Giá giữ ở 60. Xem tổng lợi ích lớn nhất ở đâu."
      plot={<Plot title="Thặng dư" xMax={100} yMax={110} xLabel={X} yLabel={Y} probe={probe(m)}>
        <Area tone="c1" label="Người mua" pts={[[0, 60], [0, 100], [Math.min(q, 40), Math.max(dq, 60)], [Math.min(q, 40), 60]]} />
        <Area tone="c2" label="Người bán" pts={[[0, 60], [0, 20], [Math.min(q, 40), Math.min(sq, 60)], [Math.min(q, 40), 60]]} />
        <Area tone="bad" label="Mất trắng" pts={[[q, dq], [40, 60], [q, sq]]} />
        <D m={m} /><S m={m} /><Dot x={40} y={60} guide={false} label="Cân bằng" />
      </Plot>}
      controls={<Slider label="Lượng giao dịch" value={q} set={setQ} min={0} max={70} unit="nghìn đôi" />}
      stats={[['Tổng thặng dư', fmt(total, 0)], ['Tổn thất vô ích', fmt(dwl, 0), 'bad']]}
      goals={[['Đạt tổng thặng dư lớn nhất', q === 40], ['Cho thấy làm quá nhiều cũng gây tổn thất', q >= 55]]} />
  );
}

export function ControlLab() {
  const [kind, setK] = useKept<'ceiling' | 'floor'>('control.kind', 'ceiling'), [price, setP] = useKept('control.price', 60);
  const m = BASE, r = E.priceControl(m, kind, price), e = E.equilibrium(m);
  const dq = E.demandP(m, r.q), sq = E.supplyP(m, r.q);
  return (
    <Lab title="Giá trần và giá sàn" hint="Đặt mức giá nhà nước quy định. Chỉ khi nó cản được giá cân bằng (60) thì mới có tác dụng."
      plot={<Plot title="Kiểm soát giá" xMax={100} yMax={110} xLabel="Lượng" yLabel="Giá" probe={probe(m)}>
        <Area tone="c1" label="Người mua" pts={[[0, r.p], [0, 100], [r.q, dq], [r.q, r.p]]} />
        <Area tone="c2" label="Người bán" pts={[[0, r.p], [0, 20], [r.q, sq], [r.q, r.p]]} />
        <Area tone="bad" label="Mất trắng" pts={[[r.q, dq], [e.q, e.p], [r.q, sq]]} />
        <D m={m} /><S m={m} /><Curve fn={() => price} tone="c3" label={kind === 'ceiling' ? 'Trần' : 'Sàn'} dy={price === 60 ? 14 : 0} />
        {r.binding && <><Dot x={r.qd} y={r.p} tone="c1" guide={false} /><Dot x={r.qs} y={r.p} tone="c2" guide={false} /></>}
      </Plot>}
      controls={<><Choice label="Loại kiểm soát" value={kind} set={setK} options={[['ceiling', 'Giá trần'], ['floor', 'Giá sàn']]} /><Slider label="Mức giá quy định" value={price} set={setP} min={25} max={95} /></>}
      stats={[['Tác dụng', r.binding ? 'Có' : 'Không'], [kind === 'ceiling' ? 'Thiếu hụt' : 'Dư thừa', fmt(r.gap, 0)], ['Tổn thất vô ích', fmt(r.dwl, 0), 'bad']]}
      goals={[['Tạo thiếu hụt đúng 40', kind === 'ceiling' && Math.abs(r.gap - 40) < 0.5], ['Tạo dư thừa đúng 20', kind === 'floor' && Math.abs(r.gap - 20) < 0.5], ['Đặt giá trần nhưng vô tác dụng', kind === 'ceiling' && price > 60]]} />
  );
}

export function TaxLab() {
  const [t, setT] = useKept('tax.t', 20), [b, setB] = useKept('tax.b', 1);
  const m: E.Market = { a: 60 + 40 * b, b, c: 20, d: 1 }; // luôn cân bằng ở (40, 60)
  const r = E.tax(m, t), e = E.equilibrium(m);
  return (
    <Lab title="Ai thực sự trả thuế?" hint="Đánh thuế mỗi đôi, rồi đổi độ dốc của cầu. Bên nào khó né thì gánh nhiều hơn."
      plot={<Plot title="Tác động của thuế" xMax={80} yMax={140} xLabel="Lượng" yLabel="Giá" probe={probe(m)}>
        <Area tone="c3" label="Tiền thuế" pts={[[0, r.ps], [0, r.pb], [r.q, r.pb], [r.q, r.ps]]} />
        <Area tone="bad" pts={[[r.q, r.pb], [e.q, e.p], [r.q, r.ps]]} />
        <D m={m} /><S m={m} />
        <Dot x={r.q} y={r.pb} tone="c1" label={`Mua trả ${fmt(r.pb)}`} /><Dot x={r.q} y={r.ps} tone="c2" />
      </Plot>}
      controls={<><Slider label="Thuế mỗi đôi ($)" value={t} set={setT} min={0} max={50} /><Slider label="Độ dốc của cầu (càng dốc càng ít co giãn)" value={b} set={setB} min={0.25} max={2} step={0.25} /></>}
      stats={[['Người mua gánh', `${fmt(r.buyerShare * 100, 0)}%`, 'c1'], ['Người bán gánh', `${fmt(t ? 100 - r.buyerShare * 100 : 0, 0)}%`, 'c2'], ['Tiền thuế thu được', fmt(r.revenue, 0), 'c3'], ['Tổn thất vô ích', fmt(r.dwl, 0), 'bad']]}
      goals={[['Để người mua gánh trên 60% thuế', t > 0 && r.buyerShare > 0.6], ['Để người bán gánh từ 80% trở lên', t > 0 && r.buyerShare <= 0.2 + 1e-9], ['Cầu dốc 1: tìm mức thuế thu được nhiều tiền nhất', b === 1 && t === 40]]} />
  );
}

export function TariffLab() {
  const [pw, setW] = useKept('tariff.pw', 35), [t, setT] = useKept('tariff.t', 0);
  const m = BASE, r = E.tariff(m, pw, t);
  return (
    <Lab title="Mở cửa nhập khẩu" hint="Giá thế giới thấp hơn giá trong nước (60). Thử đánh thuế nhập khẩu."
      plot={<Plot title="Thuế nhập khẩu" xMax={100} yMax={110} xLabel="Lượng" yLabel="Giá" probe={probe(m)}>
        <Area tone="c3" label="Thuế" pts={r.revenue > 0 ? [[r.qs, pw], [r.qs, r.price], [r.qd, r.price], [r.qd, pw]] : []} />
        <Area tone="bad" pts={[[r.free.qs, pw], [r.qs, r.price], [r.qs, pw]]} /><Area tone="bad" pts={[[r.qd, pw], [r.qd, r.price], [r.free.qd, pw]]} />
        <D m={m} /><S m={m} />
        <Curve fn={() => pw} tone="c4" label="Giá TG" dy={6} />{t > 0 && r.price > pw && <Curve fn={() => r.price} tone="c4" dash label="+ thuế" dy={-2} />}
        <Dot x={r.qs} y={r.price} tone="c2" guide={false} /><Dot x={r.qd} y={r.price} tone="c1" guide={false} />
      </Plot>}
      controls={<><Slider label="Giá thế giới" value={pw} set={setW} min={25} max={55} /><Slider label="Thuế nhập khẩu" value={t} set={setT} min={0} max={35} /></>}
      stats={[['Trong nước sản xuất', fmt(r.qs, 0), 'c2'], ['Trong nước mua', fmt(r.qd, 0), 'c1'], ['Nhập khẩu', fmt(r.imports, 0)], ['Tiền thuế', fmt(r.revenue, 0), 'c3'], ['Tổn thất vô ích', fmt(r.dwl, 0), 'bad']]}
      goals={[['Đánh thuế cao tới mức không còn nhập khẩu', t > 0 && r.imports < 0.01], ['Giữ nhập khẩu đúng 20 khi giá thế giới là 40', pw === 40 && Math.abs(r.imports - 20) < 0.01]]} />
  );
}

export function ExternalityLab() {
  const [e, setE] = useKept('externality.e', 20), [t, setT] = useKept('externality.t', 0);
  const m = BASE, r = E.externality(m, e, t);
  const top = E.supplyP(m, r.q) + e, dq = E.demandP(m, r.q);
  return (
    <Lab title="Nhà máy xả khói" hint="Mỗi đơn vị hàng gây hại cho người xung quanh. Dùng thuế để thị trường tự tính cả phần hại đó."
      plot={<Plot title="Ngoại ứng tiêu cực" xMax={70} yMax={120} xLabel="Lượng" yLabel="Giá, chi phí" probe={(q) => [['lượng', fmt(q, 0)], ['chi phí tư nhân', fmt(E.supplyP(m, q), 0)], ['chi phí xã hội', fmt(E.supplyP(m, q) + e, 0)]]}>
        <Area tone="bad" label="Mất trắng" pts={[[r.best, E.demandP(m, r.best)], [r.q, top], [r.q, dq]]} />
        <D m={m} /><S m={m} label="CP tư nhân" /><Curve fn={(q) => E.supplyP(m, q) + e} tone="c3" label="CP xã hội" dy={-6} />
        <Dot x={r.q} y={dq} label="Thị trường" /><Dot x={r.best} y={E.demandP(m, r.best)} tone="c3" guide={false} label={r.q - r.best > 4 ? 'Tối ưu' : undefined} />
      </Plot>}
      controls={<><Slider label="Thiệt hại mỗi đơn vị" value={e} set={setE} min={0} max={40} step={2} /><Slider label="Thuế mỗi đơn vị" value={t} set={setT} min={0} max={50} step={2} /></>}
      stats={[['Lượng thị trường', fmt(r.q, 0)], ['Lượng tốt nhất cho xã hội', fmt(r.best, 0), 'c3'], ['Tổn thất vô ích', fmt(r.dwl, 0), 'bad']]}
      goals={[['Thiệt hại 30: tìm mức thuế xoá hết tổn thất', e === 30 && t === 30], ['Cho thấy đánh thuế quá tay cũng gây tổn thất', t > e + 4 && r.dwl > 1]]} />
  );
}
