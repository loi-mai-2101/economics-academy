// Khung vẽ có trục ngang không bắt đầu từ 0, để thấy rõ thay đổi vài phần trăm quanh mức bình thường (Plot chung luôn bắt đầu từ 0).
import { useId, useState } from 'react';
import { fmt, type Tone } from '../../labs/kit';

const W = 560, H = 360, L = 48, R = 98, T = 26, B = 42;
export interface ZLine { fn: (y: number) => number; tone: Tone; label?: string; dash?: boolean; at?: number }
export interface ZDot { x: number; y: number; label?: string; old?: boolean; below?: boolean }

/** `lines`: x là hàm của độ cao y (đường gần thẳng đứng như IS). `level`: đường ngang, thường là lãi suất. */
export function ZPlot({ title, x: [x0, x1], ticks, yMax, xLabel, yLabel, lines, level, dots, digits = 0, probe }: { title: string; x: [number, number]; ticks: number[]; yMax: number; xLabel: string; yLabel: string; lines: ZLine[]; level: { y: number; label: string }; dots: ZDot[]; digits?: number; probe: string }) {
  const clip = useId(), [hy, setHy] = useState<number | null>(null);
  const sx = (v: number) => L + ((v - x0) / (x1 - x0)) * (W - L - R), sy = (v: number) => H - B - (v / yMax) * (H - T - B), main = lines[lines.length - 1];
  const move = (e: React.PointerEvent<SVGSVGElement>) => { const r = e.currentTarget.getBoundingClientRect(), v = ((H - B - ((e.clientY - r.top) / r.height) * H) / (H - T - B)) * yMax; setHy(v >= 0 && v <= yMax ? v : null); };
  return (
    <div className="plot">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} onPointerMove={move} onPointerLeave={() => setHy(null)}>
        <defs><clipPath id={clip}><rect x={L} y={T} width={W - L - R} height={H - T - B} /></clipPath></defs>
        {[0, 2, 4, 6, 8].filter((v) => v <= yMax).map((v) => <g key={v}><line className="grid" x1={L} x2={W - R} y1={sy(v)} y2={sy(v)} /><text className="tick" x={L - 7} y={sy(v) + 4} textAnchor="end">{v}</text></g>)}
        {ticks.map((v) => <text key={v} className="tick" x={sx(v)} y={H - B + 17} textAnchor="middle">{fmt(v, digits)}</text>)}
        <line className="axis" x1={L} x2={W - R} y1={H - B} y2={H - B} /><line className="axis" x1={L} x2={L} y1={T} y2={H - B} />
        <text className="axis-name" x={W - R} y={H - 7} textAnchor="end">{xLabel}</text><text className="axis-name" x={6} y={15}>{yLabel}</text>
        {lines.map((l, i) => <polyline key={i} clipPath={`url(#${clip})`} className={`curve ${l.tone}${l.dash ? ' dash' : ''}`} points={`${sx(l.fn(0))},${sy(0)} ${sx(l.fn(yMax))},${sy(yMax)}`} />)}
        <line className="curve c4" x1={L} x2={W - R} y1={sy(level.y)} y2={sy(level.y)} /><text className="lbl" x={W - R + 6} y={sy(level.y) + 4}>{level.label}</text>
        {lines.map((l, i) => l.label && <text key={i} className="lbl" x={sx(l.fn(l.at ?? 7.5)) + 8} y={sy(l.at ?? 7.5) + 4}>{l.label}</text>)}
        {dots.filter((d) => d.x >= x0 && d.x <= x1).map((d, i) => <g key={i}>
          {!d.old && <line className="guide" x1={sx(d.x)} x2={sx(d.x)} y1={sy(d.y)} y2={sy(0)} />}
          <circle className={`dot ${d.old ? 'c1' : 'mute'}`} style={d.old ? { fillOpacity: 0.45 } : undefined} cx={sx(d.x)} cy={sy(d.y)} r={5.5} />
          {d.label && <text className={d.old ? 'lbl' : 'lbl strong'} x={sx(d.x) + (d.below ? -10 : 9)} textAnchor={d.below ? 'end' : 'start'} y={sy(d.y) + (d.below ? 20 : -9)}>{d.label}</text>}
        </g>)}
        {hy !== null && <line className="cross" x1={L} x2={W - R} y1={sy(hy)} y2={sy(hy)} />}
      </svg>
      {hy !== null && <div className="tip" style={{ left: '10%' }}><div><b>{fmt(hy)}%</b> lãi suất</div><div><b>{fmt(main.fn(hy), digits)}</b> {probe}</div></div>}
    </div>
  );
}
