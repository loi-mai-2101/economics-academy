// Đồ chơi dựng đồ thị: khung trục, đường, vùng, điểm, thanh trượt, số đọc, thử thách.
import { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { keep, keptOf, useKept } from '../engine/resume';

const W = 560, H = 360, M = { l: 48, r: 98, t: 26, b: 42 };
interface Scale { x: (v: number) => number; y: (v: number) => number; xMax: number; yMax: number }
const Ctx = createContext<Scale>(null!);

export const fmt = (n: number, d = 1) =>
  (Math.abs(n) < 0.05 && d <= 1 ? 0 : n).toLocaleString('vi-VN', { maximumFractionDigits: d });

function ticks(max: number) {
  const raw = max / 5, mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => s >= raw)!;
  const out: number[] = [];
  for (let v = 0; v <= max + 1e-9; v += step) out.push(v);
  return out;
}

export function Plot(props: {
  title: string; xMax: number; yMax: number; xLabel: string; yLabel: string; children: ReactNode;
  /** Trả về các dòng số đọc khi rê chuột tới x. */
  probe?: (x: number) => [string, string][] | null;
}) {
  const { xMax, yMax, probe } = props;
  const [hx, setHx] = useState<number | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const clip = useId();
  const s: Scale = {
    x: (v) => M.l + (v / xMax) * (W - M.l - M.r),
    y: (v) => H - M.b - (v / yMax) * (H - M.t - M.b), xMax, yMax,
  };
  // Sau mỗi lần vẽ: nhãn chạm nhau thì đẩy nhãn sau ra, nhãn vùng bị đè thì ẩn.
  useLayoutEffect(() => {
    const kept: DOMRect[] = [];
    const hit = (b: DOMRect, dy = 0) => kept.find((k) => Math.min(k.x + k.width, b.x + b.width) - Math.max(k.x, b.x) > 2 && Math.min(k.y + k.height, b.y + b.height + dy) - Math.max(k.y, b.y + dy) > 3);
    const all = <T extends string>(q: T) => [...svg.current!.querySelectorAll<SVGTextElement>(q)];
    for (const t of [...all('.lbl.strong'), ...all('.lbl:not(.strong)')]) {
      const b = t.getBBox();
      const dy = [0, 18, -18, 34, -34, 50].find((d) => !hit(b, d) && b.y + d >= 0 && b.y + b.height + d <= H - 20) ?? 0;
      t.style.transform = dy ? `translateY(${dy}px)` : '';
      kept.push(new DOMRect(b.x, b.y + dy, b.width, b.height));
    }
    for (const t of all('.area-lbl')) { const b = t.getBBox(), over = hit(b); t.style.visibility = over ? 'hidden' : ''; if (!over) kept.push(b); }
  });
  const rows = hx !== null && probe ? probe(hx) : null;
  const move = (e: React.PointerEvent) => {
    const r = svg.current!.getBoundingClientRect();
    const v = ((((e.clientX - r.left) / r.width) * W - M.l) / (W - M.l - M.r)) * xMax;
    setHx(v >= 0 && v <= xMax ? v : null);
  };
  return (
    <div className="plot">
      <svg ref={svg} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={props.title} onPointerMove={probe && move} onPointerLeave={() => setHx(null)}>
        <defs><clipPath id={clip}><rect x={M.l} y={M.t} width={W - M.l - M.r} height={H - M.t - M.b} /></clipPath></defs>
        {ticks(yMax).map((v) => <g key={`y${v}`}><line className="grid" x1={M.l} x2={W - M.r} y1={s.y(v)} y2={s.y(v)} /><text className="tick" x={M.l - 7} y={s.y(v) + 4} textAnchor="end">{fmt(v)}</text></g>)}
        {ticks(xMax).map((v) => <text key={`x${v}`} className="tick" x={s.x(v)} y={H - M.b + 17} textAnchor="middle">{fmt(v)}</text>)}
        <line className="axis" x1={M.l} x2={W - M.r} y1={H - M.b} y2={H - M.b} />
        <line className="axis" x1={M.l} x2={M.l} y1={M.t} y2={H - M.b} />
        <text className="axis-name" x={W - M.r} y={H - 7} textAnchor="end">{props.xLabel}</text>
        <text className="axis-name" x={6} y={15}>{props.yLabel}</text>
        <Ctx.Provider value={s}><ClipCtx.Provider value={`url(#${clip})`}>{props.children}</ClipCtx.Provider></Ctx.Provider>
        {rows && hx !== null && <line className="cross" x1={s.x(hx)} x2={s.x(hx)} y1={M.t} y2={H - M.b} />}
      </svg>
      {rows && hx !== null && (
        <div className="tip" style={hx > xMax / 2 ? { right: `${100 - (s.x(hx) / W) * 100 + 2}%` } : { left: `${(s.x(hx) / W) * 100 + 2}%` }}>
          {rows.map(([k, v]) => <div key={k}><b>{v}</b> {k}</div>)}
        </div>
      )}
    </div>
  );
}
const ClipCtx = createContext('');

export type Tone = 'c1' | 'c2' | 'c3' | 'c4' | 'bad' | 'mute';

/** Đường y = fn(x). Nhãn đặt ở điểm cuối còn nằm trong khung. */
export function Curve({ fn, tone, label, from = 0, to, dash, dy = 0 }: { fn: (x: number) => number; tone: Tone; label?: string; from?: number; to?: number; dash?: boolean; dy?: number }) {
  const s = useContext(Ctx), clip = useContext(ClipCtx), end = Math.min(to ?? s.xMax, s.xMax), n = 90;
  const pts = Array.from({ length: n + 1 }, (_, i) => from + ((end - from) * i) / n).map((x) => [x, fn(x)] as const).filter(([, y]) => Number.isFinite(y));
  const inside = pts.filter(([, y]) => y >= 0 && y <= s.yMax), last = inside[inside.length - 1];
  return (
    <g>
      <polyline clipPath={clip} className={`curve ${tone}${dash ? ' dash' : ''}`} points={pts.map(([x, y]) => `${s.x(x)},${s.y(y)}`).join(' ')} />
      {label && last && <text className="lbl" x={s.x(last[0]) + 6} y={Math.max(20, s.y(last[1]) + 4 + dy)}>{label}</text>}
    </g>
  );
}
/** Đường qua các điểm cho sẵn: dùng khi một x ứng với nhiều y (cung lao động bẻ ngược, đường biên hiệu quả…). */
export function Path({ pts, tone, label, dash, dx = 6, dy = 4 }: { pts: [number, number][]; tone: Tone; label?: string; dash?: boolean; dx?: number; dy?: number }) {
  const s = useContext(Ctx), clip = useContext(ClipCtx);
  const last = pts.filter(([x, y]) => x >= 0 && x <= s.xMax && y >= 0 && y <= s.yMax).at(-1);
  return <g><polyline clipPath={clip} className={`curve ${tone}${dash ? ' dash' : ''}`} points={pts.map(([x, y]) => `${s.x(x)},${s.y(y)}`).join(' ')} />{label && last && <text className="lbl" x={s.x(last[0]) + dx} y={s.y(last[1]) + dy}>{label}</text>}</g>;
}
export function VLine({ x, tone, label }: { x: number; tone: Tone; label?: string }) {
  const s = useContext(Ctx);
  return <g><line className={`curve ${tone}`} x1={s.x(x)} x2={s.x(x)} y1={s.y(0)} y2={s.y(s.yMax)} />{label && <text className="lbl" x={s.x(x) + 5} y={s.y(s.yMax) + 12}>{label}</text>}</g>;
}
export function Area({ pts, tone, label }: { pts: [number, number][]; tone: Tone; label?: string }) {
  const s = useContext(Ctx), clip = useContext(ClipCtx);
  if (pts.length < 3) return null;
  const px = pts.map(([x, y]) => [s.x(x), s.y(y)]);
  const size = Math.abs(px.reduce((a, [x, y], i) => { const [u, v] = px[(i + 1) % px.length]; return a + x * v - u * y; }, 0) / 2);
  const cx = px.reduce((a, b) => a + b[0], 0) / px.length, cy = px.reduce((a, b) => a + b[1], 0) / px.length;
  return <g><polygon clipPath={clip} className={`area ${tone}`} points={px.map((q) => q.join(',')).join(' ')} />{label && size > 900 && <text className="area-lbl" x={cx} y={cy + 4} textAnchor="middle">{label}</text>}</g>;
}
export function Dot({ x, y, label, tone = 'mute', guide = true }: { x: number; y: number; label?: string; tone?: Tone; guide?: boolean }) {
  const s = useContext(Ctx);
  if (x < 0 || y < 0 || x > s.xMax || y > s.yMax) return null;
  return (
    <g>
      {guide && <polyline className="guide" points={`${s.x(0)},${s.y(y)} ${s.x(x)},${s.y(y)} ${s.x(x)},${s.y(0)}`} />}
      <circle className={`dot ${tone}`} cx={s.x(x)} cy={s.y(y)} r={5.5} />
      {label && <text className="lbl strong" x={s.x(x) + 9} y={s.y(y) - 9}>{label}</text>}
    </g>
  );
}

/** Mã đồ thị ("micro1.ppf"), để thanh trượt, nút chọn và thử thách nhớ giá trị khi rời trang mà đồ thị không phải làm gì. */
export const LabId = createContext('');
/** Lúc mở lại: đặt về giá trị đã nhớ. Vài thanh chung một mảng thì `set` đè nhau, nên thử lại qua vài lần vẽ. */
export function useRestore<T extends number | string>(label: string, value: T, set: (v: T) => void, valid: (v: T) => boolean) {
  const lab = useContext(LabId), key = useRef(`${lab}/${label}`).current, tries = useRef(10); // giữ nhãn lúc mở: có nhãn đổi theo giá trị
  useLayoutEffect(() => {
    if (!tries.current) return;
    const old = keptOf(key) as T | undefined;
    if (typeof old !== typeof value || !valid(old!) || old === value) { tries.current = 0; return; }
    tries.current--; set(old!);
  });
  return (v: T) => { tries.current = 0; keep(key, v); set(v); };
}

export function Slider({ label, value, set, min, max, step = 1, unit = '' }: { label: string; value: number; set: (v: number) => void; min: number; max: number; step?: number; unit?: string }) {
  const put = useRestore(label, value, set, (v) => v >= min && v <= max);
  return (
    <label className="slider">
      <span>{label}<b>{fmt(value, 2)}{unit && ` ${unit}`}</b></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => put(Number(e.target.value))} />
    </label>
  );
}
export function Choice<T extends string>({ options, value, set, label }: { options: [T, string][]; value: T; set: (v: T) => void; label: string }) {
  const put = useRestore(label, value, set, (v) => options.some(([k]) => k === v));
  return <div className="choice" role="group" aria-label={label}>{options.map(([k, name]) => <button key={k} type="button" aria-pressed={k === value} onClick={() => put(k)}>{name}</button>)}</div>;
}
export const Stats = ({ items }: { items: [string, string, Tone?][] }) => (
  <dl className="stats" aria-live="polite">{items.map(([k, v, tone]) => <div key={k}><dt>{tone && <i className={`key ${tone}`} />}{k}</dt><dd>{v}</dd></div>)}</dl>
);
/** Thử thách tự đánh dấu khi đạt, và giữ dấu dù kéo tiếp. */
export function Goals({ items }: { items: [string, boolean][] }) {
  const [won, setWon] = useKept<string>(`${useContext(LabId)}/goals`, ''), done = Object.fromEntries(won.split(',').filter(Boolean).map((i) => [i, true])) as Record<number, true>;
  const hit = items.map(([, ok], i) => (ok ? i : -1)).filter((i) => i >= 0 && !done[i]).join();
  useEffect(() => { if (hit) setWon([won, hit].filter(Boolean).join()); }, [hit]);
  return (
    <div className="goals"><b>Thử thách</b>
      <ul>{items.map(([text], i) => <li key={text} className={done[i] ? 'done' : ''}><span aria-hidden>{done[i] ? '✓' : '○'}</span> {text}{done[i] && <span className="sr-only"> (đã đạt)</span>}</li>)}</ul>
    </div>
  );
}
export function Lab({ title, hint, plot, controls, stats, goals, children }: { title: string; hint: string; plot?: ReactNode; controls: ReactNode; stats?: [string, string, Tone?][]; goals: [string, boolean][]; children?: ReactNode }) {
  return (
    <section className="lab" aria-label={title}>
      <header><h4>{title}</h4><p>{hint}</p></header>
      <div className="lab-view">{plot}{children}</div>
      <div className="lab-side">
        <div className="controls">{controls}</div>
        {stats && <Stats items={stats} />}
        <Goals items={goals} />
      </div>
    </section>
  );
}
