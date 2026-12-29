// Khung vẽ của môn Lịch sử tăng trưởng (cùng kiểu với môn Kinh tế lượng 1): trục tuỳ ý, nhãn tự tránh nhau. Thêm: tự đặt vạch (năm, thang log).
import { useRestore } from '../../labs/kit';
import { useId, useLayoutEffect, useRef, type ReactNode } from 'react';
import { fmt, type Tone } from '../../labs/kit';

export interface Pen {
  X: (v: number) => number; Y: (v: number) => number; clip: string;
  /** Đường nối các điểm. */
  line: (pts: [number, number][], tone: Tone, dash?: boolean) => ReactNode;
  curve: (f: (x: number) => number, tone: Tone, o?: { from?: number; to?: number; dash?: boolean }) => ReactNode;
  /** Vùng dưới đường cong giữa hai điểm. */
  under: (f: (x: number) => number, from: number, to: number, tone: Tone) => ReactNode;
  /** Cột đứng từ x tới x + w. */
  bar: (key: string | number, x: number, w: number, h: number, tone: Tone, gap?: number) => ReactNode;
  vline: (x: number, tone: Tone, label?: string, o?: { dash?: boolean; at?: number; left?: boolean }) => ReactNode;
  dot: (key: string | number, x: number, y: number, tone: Tone, r?: number, label?: string, o?: { left?: boolean; faint?: boolean }) => ReactNode;
  text: (x: number, y: number, s: string, strong?: boolean, anchor?: 'start' | 'middle' | 'end') => ReactNode;
}
export function Frame({ title, x, y, xLabel, yLabel, sx, sy, dx = 1, dy = 1, h = 330, noY, xt, yt, right = 20, children }: { title: string; x: [number, number]; y: [number, number]; xLabel: string; yLabel?: string; sx?: number; sy?: number; dx?: number; dy?: number; h?: number; noY?: boolean; /** Vạch tự đặt: [vị trí, chữ]. */ xt?: [number, string][]; yt?: [number, string][]; right?: number; children: (p: Pen) => ReactNode }) {
  const W = 560, L = noY ? 18 : 48, R = right, T = 28, B = 42, id = useId(), clip = `url(#${id})`, svg = useRef<SVGSVGElement>(null);
  const X = (v: number) => L + ((v - x[0]) / (x[1] - x[0])) * (W - L - R), Y = (v: number) => h - B - ((v - y[0]) / (y[1] - y[0])) * (h - T - B);
  const str = (a: [number, number][]) => a.map(([u, v]) => `${X(u).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
  const marks = ([a, b]: [number, number], s: number) => { const from = Math.ceil(a / s - 1e-9) * s; return Array.from({ length: Math.floor((b - from) / s + 1e-9) + 1 }, (_, i) => +(from + i * s).toFixed(6)); };
  const grid = (f: (x: number) => number, a: number, b: number) => Array.from({ length: 121 }, (_, i): [number, number] => { const u = a + ((b - a) * i) / 120; return [u, f(u)]; });
  // Nhãn viết trước được ưu tiên. Nhãn sau bị đè hoặc ra ngoài khung thì thử nhích, hết chỗ mới ẩn.
  useLayoutEffect(() => {
    const kept: DOMRect[] = [];
    for (const t of svg.current!.querySelectorAll<SVGTextElement>('.lbl')) {
      const b = t.getBBox(), sh = b.x < 2 ? 2 - b.x : b.x + b.width > W - 2 ? W - 2 - b.x - b.width : 0;
      const dyy = [0, 18, -18, 34, -34, 52].find((d) => b.y + d >= 0 && b.y + b.height + d <= h - 22 && !kept.some((k) => Math.min(k.x + k.width, b.x + sh + b.width) - Math.max(k.x, b.x + sh) > 2 && Math.min(k.y + k.height, b.y + d + b.height) - Math.max(k.y, b.y + d) > 3));
      t.style.visibility = dyy === undefined ? 'hidden' : ''; t.style.transform = dyy || sh ? `translateY(${dyy ?? 0}px) translateX(${sh}px)` : '';
      if (dyy !== undefined) kept.push(new DOMRect(b.x + sh, b.y + dyy, b.width, b.height));
    }
  });
  const pen: Pen = {
    X, Y, clip,
    line: (a, tone, dash) => <polyline clipPath={clip} className={`curve ${tone}${dash ? ' dash' : ''}`} points={str(a)} />,
    curve: (f, tone, o = {}) => <polyline clipPath={clip} className={`curve ${tone}${o.dash ? ' dash' : ''}`} points={str(grid(f, o.from ?? x[0], o.to ?? x[1]))} />,
    under: (f, from, to, tone) => { const a = Math.max(from, x[0]), b = Math.min(to, x[1]); return b <= a ? null : <polygon clipPath={clip} className={`area ${tone}`} style={{ fillOpacity: 0.4 }} points={str([[a, 0], ...grid(f, a, b), [b, 0]])} />; },
    bar: (key, u, w, v, tone, gap = 1) => <rect key={key} clipPath={clip} className={`area ${tone}`} style={{ fillOpacity: 0.62, ...(tone === 'mute' ? { fill: 'var(--ink-faint)' } : {}) }} x={X(u) + gap / 2} width={Math.max(0.6, X(u + w) - X(u) - gap)} y={Y(v)} height={Math.max(0, Y(0) - Y(v))} />,
    vline: (u, tone, label, o = {}) => u < x[0] - 1e-9 || u > x[1] + 1e-9 ? null : <g><line className={`curve ${tone}${o.dash ? ' dash' : ''}`} x1={X(u)} x2={X(u)} y1={T} y2={h - B} />{label && <text className="lbl strong" x={X(u) + (o.left ? -7 : 7)} y={Y(o.at ?? y[1]) + 12} textAnchor={o.left ? 'end' : 'start'}>{label}</text>}</g>,
    dot: (key, u, v, tone, r = 5.5, label, o = {}) => u < x[0] || u > x[1] || v < y[0] || v > y[1] ? null : <g key={key}><circle className={`dot ${tone}`} style={{ ...(r < 5 ? { strokeWidth: 0.8 } : {}), ...(o.faint ? { fillOpacity: 0.5 } : {}) }} cx={X(u)} cy={Y(v)} r={r} />{label && <text className="lbl strong" x={X(u) + (o.left ? -10 : 10)} y={Y(v) - 9} textAnchor={o.left ? 'end' : 'start'}>{label}</text>}</g>,
    text: (u, v, s, strong, anchor = 'start') => <text className={`lbl${strong ? ' strong' : ''}`} x={X(u)} y={Y(v)} textAnchor={anchor}>{s}</text>,
  };
  return (
    <div className="plot">
      <svg ref={svg} viewBox={`0 0 ${W} ${h}`} role="img" aria-label={title}>
        <defs><clipPath id={id}><rect x={L} y={T} width={W - L - R} height={h - T - B} /></clipPath></defs>
        {!noY && (yt ?? marks(y, sy ?? 1).map((v): [number, string] => [v, fmt(v, dy)])).map(([v, name]) => <g key={`y${v}`}><line className="grid" x1={L} x2={W - R} y1={Y(v)} y2={Y(v)} /><text className="tick" x={L - 7} y={Y(v) + 4} textAnchor="end">{name}</text></g>)}
        {(xt ?? marks(x, sx ?? 1).map((v): [number, string] => [v, fmt(v, dx)])).map(([v, name]) => <text key={`x${v}`} className="tick" x={X(v)} y={h - B + 17} textAnchor="middle">{name}</text>)}
        <line className="axis" x1={L} x2={W - R} y1={h - B} y2={h - B} />{!noY && <line className="axis" x1={L} x2={L} y1={T} y2={h - B} />}
        <text className="axis-name" x={W - R} y={h - 6} textAnchor="end">{xLabel}</text>{yLabel && <text className="axis-name" x={6} y={15}>{yLabel}</text>}
        {children(pen)}
      </svg>
    </div>
  );
}

/** Thanh trượt cho năm: hiện 1900 chứ không phải 1.900. */
export function Year({ label, value, set, min, max, step = 1 }: { label: string; value: number; set: (v: number) => void; min: number; max: number; step?: number }) {
  const put = useRestore(label, value, set, (v) => v >= min && v <= max);
  return <label className="slider"><span>{label}<b>{value}</b></span><input type="range" min={min} max={max} step={step} value={value} onChange={(e) => put(Number(e.target.value))} /></label>;
}
