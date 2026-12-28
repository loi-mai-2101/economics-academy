// Khung vẽ cho phép cắt gốc trục đứng và dùng thang log (Plot chung luôn bắt đầu từ 0).
import { useId, useState, type ReactNode } from 'react';

export const W = 560, H = 360, L = 58, R = 98, T = 26, B = 42;
export interface Map2 { x: (v: number) => number; y: (v: number) => number; clip: string }
export function Frame({ title, x: [x0, x1], y: [y0, y1], log, xTicks, yTicks, tick = String, xTick = String, xLabel, yLabel, probe, children }: {
  title: string; x: [number, number]; y: [number, number]; log?: boolean; xTicks: number[]; yTicks: number[]; tick?: (v: number) => string; xTick?: (v: number) => string; xLabel: string; yLabel: string; probe?: (x: number) => [string, string][] | null; children: (s: Map2) => ReactNode;
}) {
  const id = useId(), [hx, setHx] = useState<number | null>(null), g = (v: number) => (log ? Math.log(v) : v);
  const x = (v: number) => L + ((v - x0) / (x1 - x0)) * (W - L - R), y = (v: number) => H - B - ((g(v) - g(y0)) / (g(y1) - g(y0))) * (H - T - B);
  const rows = hx !== null && probe ? probe(hx) : null;
  const move = (e: React.PointerEvent<SVGSVGElement>) => { const r = e.currentTarget.getBoundingClientRect(), v = x0 + ((((e.clientX - r.left) / r.width) * W - L) / (W - L - R)) * (x1 - x0); setHx(v >= x0 && v <= x1 ? v : null); };
  return (
    <div className="plot">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} onPointerMove={probe && move} onPointerLeave={() => setHx(null)}>
        <defs><clipPath id={id}><rect x={L} y={T} width={W - L - R} height={H - T - B} /></clipPath></defs>
        {yTicks.map((v) => <g key={v}><line className="grid" x1={L} x2={W - R} y1={y(v)} y2={y(v)} /><text className="tick" x={L - 7} y={y(v) + 4} textAnchor="end">{tick(v)}</text></g>)}
        {xTicks.map((v) => <text key={v} className="tick" x={x(v)} y={H - B + 17} textAnchor="middle">{xTick(v)}</text>)}
        <line className="axis" x1={L} x2={W - R} y1={H - B} y2={H - B} /><line className="axis" x1={L} x2={L} y1={T} y2={H - B} />
        <text className="axis-name" x={W - R} y={H - 7} textAnchor="end">{xLabel}</text><text className="axis-name" x={6} y={15}>{yLabel}</text>
        {children({ x, y, clip: `url(#${id})` })}
        {rows && hx !== null && <line className="cross" x1={x(hx)} x2={x(hx)} y1={T} y2={H - B} />}
      </svg>
      {rows && hx !== null && <div className="tip" style={hx > (x0 + x1) / 2 ? { right: `${100 - (x(hx) / W) * 100 + 2}%` } : { left: `${(x(hx) / W) * 100 + 2}%` }}>{rows.map(([k, v]) => <div key={k}><b>{v}</b> {k}</div>)}</div>}
    </div>
  );
}
/** Khoảng vạch chia đẹp giữa hai số. */
export function niceTicks(lo: number, hi: number, n = 5) {
  const raw = (hi - lo) / n, mag = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => s >= raw)!, out: number[] = [];
  for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + 1e-9; v += step) out.push(+v.toFixed(6));
  return out;
}
