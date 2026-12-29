// Mặt phẳng toạ độ có cả phần âm, dùng cho các đồ thị mà Plot chung (bắt đầu từ 0) không vẽ được.
import { useId, useLayoutEffect, useRef, type ReactNode } from 'react';
import { fmt, type Tone } from '../../labs/kit';

export interface Pen {
  X: (v: number) => number; Y: (v: number) => number;
  line: (pts: [number, number][], tone: Tone, dash?: boolean) => ReactNode;
  curve: (f: (x: number) => number, tone: Tone, from: number, to: number, dash?: boolean) => ReactNode;
  area: (pts: [number, number][], tone: Tone) => ReactNode;
  dot: (x: number, y: number, tone: Tone, label?: string, side?: 'left' | 'right') => ReactNode;
  text: (x: number, y: number, s: string, strong?: boolean, anchor?: 'start' | 'middle' | 'end') => ReactNode;
  arrow: (x: number, y: number, tone: Tone) => ReactNode;
}
export interface Line { data: number[]; tone: Tone; label?: string; dash?: boolean }
/** Đường theo thời gian, có phần âm. Nhãn ở cuối đường, tự giãn ra khi sát nhau. `from`: thời điểm của số đầu tiên. */
export function Time({ title, lines, y, sy, sx, xLabel, yLabel, from = 0, to, marks }: { title: string; lines: Line[]; y: [number, number]; sy: number; sx: number; xLabel: string; yLabel: string; from?: number; to: number; marks?: (p: Pen) => ReactNode }) {
  return (
    <Plane title={title} x={[from, to]} y={y} sx={sx} sy={sy} xLabel={xLabel} yLabel={yLabel} right={112}>{(p) => {
      const ends = lines.filter((l) => l.label).map((l) => { const n = Math.min(l.data.length - 1, to - from); return { l, n, at: Math.min(p.Y(y[0]) - 4, Math.max(p.Y(y[1]) + 6, p.Y(l.data[n]))) }; }).sort((a, b) => a.at - b.at);
      ends.forEach((e, i) => { if (i && e.at < ends[i - 1].at + 19) e.at = ends[i - 1].at + 19; });
      const over = ends.length ? ends[ends.length - 1].at - (p.Y(y[0]) - 2) : 0; if (over > 0) ends.forEach((e) => { e.at -= over; });
      return <>{marks?.(p)}{lines.map((l, i) => <g key={i}>{p.line(l.data.slice(0, to - from + 1).map((v, t): [number, number] => [from + t, v]), l.tone, l.dash)}</g>)}
        {ends.map(({ l, at, n }) => <text key={l.label} className="lbl" x={p.X(from + n) + 8} y={at + 4}>{l.label}</text>)}</>;
    }}</Plane>
  );
}
export function Plane({ title, x, y, xLabel, yLabel, h = 360, right = 26, sx, sy, children }: { title: string; x: [number, number]; y: [number, number]; xLabel: string; yLabel: string; h?: number; right?: number; sx: number; sy: number; children: (p: Pen) => ReactNode }) {
  const W = 560, L = 48, R = right, T = 28, B = 40, id = useId(), clip = `url(#${id})`, svg = useRef<SVGSVGElement>(null);
  const X = (v: number) => L + ((v - x[0]) / (x[1] - x[0])) * (W - L - R), Y = (v: number) => h - B - ((v - y[0]) / (y[1] - y[0])) * (h - T - B);
  const pts = (a: [number, number][]) => a.map(([u, v]) => `${X(u).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
  const marks = ([a, b]: [number, number], s: number) => { const from = Math.ceil(a / s - 1e-9) * s; return Array.from({ length: Math.floor((b - from) / s + 1e-9) + 1 }, (_, i) => +(from + i * s).toFixed(6)); };
  // Nhãn trước được ưu tiên; nhãn sau bị đè thì ẩn
  useLayoutEffect(() => {
    const kept: DOMRect[] = [];
    for (const t of svg.current!.querySelectorAll<SVGTextElement>('.lbl')) {
      const b = t.getBBox(), over = kept.some((k) => Math.min(k.x + k.width, b.x + b.width) - Math.max(k.x, b.x) > 2 && Math.min(k.y + k.height, b.y + b.height) - Math.max(k.y, b.y) > 3) || b.x < 0 || b.x + b.width > W || b.y < 0 || b.y + b.height > h;
      t.style.visibility = over ? 'hidden' : ''; if (!over) kept.push(b);
    }
  });
  const text: Pen['text'] = (u, v, s, strong, anchor = 'start') => <text className={`lbl${strong ? ' strong' : ''}`} x={X(u)} y={Y(v)} textAnchor={anchor}>{s}</text>;
  const pen: Pen = {
    X, Y, text,
    line: (a, tone, dash) => <polyline clipPath={clip} className={`curve ${tone}${dash ? ' dash' : ''}`} points={pts(a)} />,
    curve: (f, tone, from, to, dash) => <polyline clipPath={clip} className={`curve ${tone}${dash ? ' dash' : ''}`} points={pts(Array.from({ length: 121 }, (_, i): [number, number] => { const u = from + ((to - from) * i) / 120; return [u, f(u)]; }))} />,
    area: (a, tone) => <polygon clipPath={clip} className={`area ${tone}`} points={pts(a)} />,
    dot: (u, v, tone, label, side = 'right') => u < x[0] || u > x[1] || v < y[0] || v > y[1] ? null : <g><circle className={`dot ${tone}`} cx={X(u)} cy={Y(v)} r={5.5} />{label && <text className="lbl strong" x={X(u) + (side === 'left' ? -10 : 10)} y={Y(v) - 9} textAnchor={side === 'left' ? 'end' : 'start'}>{label}</text>}</g>,
    arrow: (u, v, tone) => { const a = Math.atan2(Y(v) - Y(0), X(u) - X(0)), k = (t: number) => `${X(u) - 12 * Math.cos(a + t)},${Y(v) - 12 * Math.sin(a + t)}`; return Math.hypot(u, v) < 1e-9 ? null : <g><line className={`curve ${tone}`} style={{ strokeWidth: 3.5 }} x1={X(0)} y1={Y(0)} x2={X(u)} y2={Y(v)} /><polyline className={`curve ${tone}`} style={{ strokeWidth: 3.5 }} points={`${k(0.45)} ${X(u)},${Y(v)} ${k(-0.45)}`} /></g>; },
  };
  const ax = Math.min(Math.max(0, x[0]), x[1]), ay = Math.min(Math.max(0, y[0]), y[1]);
  return (
    <div className="plot">
      <svg ref={svg} viewBox={`0 0 ${W} ${h}`} role="img" aria-label={title}>
        <defs><clipPath id={id}><rect x={L} y={T} width={W - L - R} height={h - T - B} /></clipPath></defs>
        {marks(y, sy).map((v) => <g key={`y${v}`}><line className="grid" x1={L} x2={W - R} y1={Y(v)} y2={Y(v)} /><text className="tick" x={L - 7} y={Y(v) + 4} textAnchor="end">{fmt(v)}</text></g>)}
        {marks(x, sx).map((v) => <text key={`x${v}`} className="tick" x={X(v)} y={h - B + 17} textAnchor="middle">{fmt(v)}</text>)}
        <line className="axis" x1={L} x2={W - R} y1={Y(ay)} y2={Y(ay)} /><line className="axis" x1={X(ax)} x2={X(ax)} y1={T} y2={h - B} />
        <text className="axis-name" x={W - R} y={h - 5} textAnchor="end">{xLabel}</text><text className="axis-name" x={6} y={15}>{yLabel}</text>
        {children(pen)}
      </svg>
    </div>
  );
}
