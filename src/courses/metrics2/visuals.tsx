// Hình minh hoạ và hình bìa của Kinh tế lượng 2.
import type { ReactNode } from 'react';
import type { Pic } from '../../types';
import { ar, rng } from './model';

const c1 = { fill: 'var(--c1)' }, c2 = { fill: 'var(--c2)' };
const box = (x: number, y: number, w: number, s: string, tone = 'c1') => <g key={`${x}-${y}`}><rect className={`fl ${tone}`} x={x - w / 2} y={y - 17} width={w} height="34" rx="9" /><text className="b mid-t" x={x} y={y + 5}>{s}</text></g>;
/** Mũi tên từ (x1, y1) tới (x2, y2). */
const arrow = (x1: number, y1: number, x2: number, y2: number, cls = 'tk') => { const a = Math.atan2(y2 - y1, x2 - x1), h = (d: number) => `${(x2 - 9 * Math.cos(a + d)).toFixed(1)} ${(y2 - 9 * Math.sin(a + d)).toFixed(1)}`; return <path key={`${x1}${y1}${x2}${y2}`} className={cls} style={{ fill: 'none' }} d={`M${x1} ${y1}L${x2} ${y2}M${h(0.45)}L${x2} ${y2}L${h(-0.45)}`} />; };
const poly = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');

const still = ar(0.5, 90, rng(5)), roam = ar(1, 90, rng(26)), top = Math.max(...roam.map(Math.abs));
const series = (a: number[], y0: number, k: number) => poly(a.map((v, i): [number, number] => [34 + i * 4.7, y0 - v * k]));
const COUNTS = [44, 47, 46, 50, 48, 51, 26, 88, 58, 52, 54, 51];
const GAPS = [[0, 2, -1, 3, 1, 6, 4, 8, 5, 9], [0, -2, 1, 0, -3, -5, -9, -6, -11, -8], [0, 1, 3, -1, 2, 0, -4, 3, -2, 5], [0, 3, 0, -2, 1, 4, 9, 12, 8, 11], [0, -1, -3, 2, 0, -2, 2, -3, -7, -4], [0, 0, 2, 1, -2, 3, 1, 5, 2, -1]], CAL = [0, 1, -1, 1, 0, -9, -17, -25, -32, -39];

export const PICS: Record<string, Pic> = {
  backdoor: { alt: 'Ba kiểu nối X với Y qua một biến ở giữa. Trung gian: X chỉ tới kỹ năng, kỹ năng chỉ tới Y; đừng chặn. Nguyên nhân chung: gia cảnh chỉ tới cả X lẫn Y; phải chặn. Hậu quả chung: X và Y cùng chỉ tới biến thứ ba; đừng đụng vào.', box: '0 0 480 252', body: <>
    {[['Trung gian', 'M', 'chừa ra', 36], ['Nguyên nhân chung', 'W', 'phải chặn', 118], ['Hậu quả chung', 'C', 'đừng đụng vào', 200]].map(([name, mid, todo, y]) => { const v = y as number, k = mid as string; return <g key={k}>
      <text className="b" x="4" y={v + 0}>{name as string}</text><text className="sm" x="4" y={v + 20}>{todo as string}</text>
      {box(206, v + 5, 46, 'X', 'c2')}{box(326, v + 5, 46, k, k === 'M' ? 'c3' : k === 'W' ? 'bad' : 'c4')}{box(446, v + 5, 46, 'Y', 'c2')}
      {k === 'M' && <>{arrow(231, v + 5, 299, v + 5)}{arrow(351, v + 5, 419, v + 5)}</>}{k === 'W' && <>{arrow(301, v + 5, 233, v + 5)}{arrow(351, v + 5, 419, v + 5)}</>}{k === 'C' && <>{arrow(231, v + 5, 299, v + 5)}{arrow(421, v + 5, 353, v + 5)}</>}</g>; })}
    <path className="gd" d="M4 78H476M4 160H476" /></> },
  ivdag: { alt: 'Lá thăm Z chỉ tới việc đi học thêm X, X chỉ tới điểm thi Y. Biến ẩn gia đình chỉ tới cả X lẫn Y. Hai mũi tên bị gạch chéo: từ biến ẩn tới Z, và từ Z thẳng tới Y.', box: '0 0 480 236', body: <>
    {box(66, 120, 116, 'Lá thăm Z', 'c3')}{box(246, 120, 116, 'Học thêm X', 'c2')}{box(420, 120, 104, 'Điểm thi Y', 'c2')}{box(330, 32, 172, 'Gia đình (không đo)', 'bad')}
    {arrow(126, 120, 184, 120)}{arrow(306, 120, 364, 120)}{arrow(300, 51, 262, 100)}{arrow(366, 51, 408, 100)}
    <path className="gd" d="M66 140C100 212 380 212 414 146" /><path className="s bad" d="M232 184 252 204M252 184 232 204" /><text className="sm mid-t" x="242" y="228">không được có đường này</text>
    <path className="gd" d="M242 36 92 98" /><path className="s bad" d="M150 56 170 76M170 56 150 76" /><text className="sm" x="4" y="50">cũng không có</text><text className="sm mid-t" x="155" y="110">đẩy</text></> },
  forbid: { alt: 'Bên trái, so sánh tốt: nhóm vừa đổi luật tăng lên, nhóm chưa đổi nằm ngang. Bên phải, so sánh xấu: nhóm vừa đổi luật tăng ít, trong khi nhóm đã đổi từ trước vẫn đang tăng mạnh vì tác dụng của luật lớn dần.', box: '0 0 480 214', body: <>
    {[0, 246].map((x) => <path key={x} className="ax" d={`M${x + 10} 30V160H${x + 224}`} />)}
    <path className="gd" d="M117 34V160M363 34V160" /><path className="s c2" d="M20 104H117L214 62" /><path className="s c1" d="M20 140H214" /><text className="sm" x="24" y="96">vừa đổi luật</text><text className="sm" x="24" y="132">chưa đổi</text>
    <path className="s c2" d="M266 140H363L460 112" /><path className="s c1" d="M266 92 298 92 363 74 460 40" /><text className="sm" x="270" y="132">vừa đổi luật</text><text className="sm" x="268" y="66">đã đổi trước</text>
    <text className="b mid-t" x="117" y="184">Đối chứng sạch</text><text className="sm mid-t" x="117" y="204">nằm yên, trừ được</text><text className="b mid-t" x="363" y="184">Đối chứng bẩn</text><text className="sm mid-t" x="363" y="204">vẫn đang chịu tác dụng</text></> },
  manip: { alt: 'Biểu đồ số học sinh theo điểm từ 73 tới 84. Các cột đều quanh 50, riêng cột 79 điểm tụt còn khoảng 26 và cột 80 điểm vọt lên 88.', box: '0 0 480 214', body: <>
    <path className="ax" d="M36 14V174H470" />{COUNTS.map((n, i) => <rect key={i} className={`fl ${i === 6 || i === 7 ? 'bad' : 'c1'}`} style={{ fillOpacity: 0.6 }} x={44 + i * 35} y={174 - n * 1.6} width="31" height={n * 1.6} />)}
    <path className="tk" style={{ strokeDasharray: '5 5' }} d="M287 14V174" /><text className="sm end" x="280" y="26">ngưỡng 80</text>{COUNTS.map((_, i) => (i % 2 ? null : <text key={i} className="sm mid-t" x={59 + i * 35} y="192">{73 + i}</text>))}
    <text className="sm" x="328" y="42">79 thiếu người,</text><text className="sm" x="328" y="60">80 dư người</text><text className="sm end" x="470" y="210">điểm</text><text className="sm" x="42" y="20">số học sinh</text></> },
  placebo: { alt: 'Khoảng cách giữa mỗi bang và bang ghép của nó theo thời gian. Sáu đường xám của các bang giả vờ dao động quanh số 0 cả trước lẫn sau. Đường cam của bang có luật nằm sát 0 trước luật rồi tụt sâu hẳn xuống dưới mọi đường xám. Hình minh hoạ, số giả định.', box: '0 0 480 226', body: <>
    <path className="ax" d="M36 14V200" /><path className="gd" d="M36 82H380" /><path className="tk" style={{ strokeDasharray: '5 5' }} d="M192 14V200" /><text className="sm" x="199" y="24">có luật</text>
    {GAPS.map((g, i) => <path key={i} className="s mute" style={{ stroke: 'var(--mute, #9aa)', strokeWidth: 1.6, fill: 'none', opacity: 0.75 }} d={poly(g.map((v, t): [number, number] => [40 + t * 38, 82 - v * 2.7]))} />)}<path className="s c2" d={poly(CAL.map((v, t): [number, number] => [40 + t * 38, 82 - v * 2.7]))} />
    <text className="sm" x="388" y="58">bang giả vờ</text><text className="b" x="388" y="180">bang có</text><text className="b" x="388" y="198">luật thật</text><text className="sm end" x="30" y="87">0</text><text className="sm" x="42" y="222">khoảng cách với bang ghép, theo năm (số minh hoạ)</text></> },
  walk: { alt: 'Hai chuỗi mô phỏng 90 kỳ. Chuỗi trên, phi bằng 0,5, luôn quay về đường giữa. Chuỗi dưới, phi bằng 1, trôi xa và không quay lại mức cũ.', box: '0 0 480 250', body: <>
    <text className="b" x="4" y="16">Dừng (φ = 0,5): luôn bị kéo về</text><path className="gd" d="M34 66H456" /><path className="s c1" d={series(still, 66, 12)} />
    <text className="b" x="4" y="136">Bước ngẫu nhiên (φ = 1): không có chỗ để về</text><path className="gd" d="M34 194H456" /><path className="s c2" d={series(roam, 194, 46 / top)} /></> },
  folds: { alt: 'Năm hàng, mỗi hàng là dữ liệu học chia năm khúc. Ở hàng thứ nhất, khúc một được giấu để thi thử, bốn khúc còn lại để học. Ở hàng thứ hai giấu khúc hai, và cứ thế tới khúc năm. Bên phải là phần thi thật, cất riêng.', box: '0 0 480 206', body: <>
    {[0, 1, 2, 3, 4].map((r) => <g key={r}><text className="sm" x="2" y={40 + r * 30}>Lần {r + 1}</text>{[0, 1, 2, 3, 4].map((k) => <g key={k}><rect className={`fl ${k === r ? 'c2' : 'c1'}`} style={{ fillOpacity: k === r ? 0.75 : 0.28 }} x={56 + k * 60} y={22 + r * 30} width="55" height="24" rx="5" /><text className="sm mid-t" x={83 + k * 60} y={39 + r * 30}>{k === r ? 'thi' : 'học'}</text></g>)}</g>)}
    <rect className="fl c4" x="376" y="22" width="98" height="144" rx="8" /><text className="b mid-t" x="425" y="84">Phần thi</text><text className="sm mid-t" x="425" y="104">cất kỹ, mở</text><text className="sm mid-t" x="425" y="122">một lần cuối</text><text className="sm mid-t" x="203" y="192">phần học, chia năm khúc</text></> },
};

const Ax = () => <path className="ax" d="M16 8V84H112" />;
const dots = (a: [number, number][], st = c1, r = 4) => a.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} style={st} />);
const node = (x: number, y: number, t: string) => <circle key={`${x}${y}`} className={`a ${t}`} cx={x} cy={y} r="11" />;
export const COVERS: Record<number, ReactNode> = {
  1: <><path className="s" d="M40 74H84M34 62 56 32M90 62 70 32" />{node(63, 20, 'c4')}{node(28, 74, 'c1')}{node(98, 74, 'c2')}</>,
  2: <><path className="s c1" d="M16 80H112" /><path className="s c2" d="M24 80 92 18" /><path className="s" d="M92 18V80M92 70H82V80" style={{ strokeDasharray: '5 5' }} /><circle cx="92" cy="18" r="5" style={c2} /></>,
  3: <>{dots([[34, 20], [34, 42], [34, 64], [34, 82]], c2, 6)}{dots([[90, 24], [90, 40], [90, 68], [90, 80]], c1, 6)}<path className="s" d="M42 20 82 24M42 42 82 40M42 64 82 68M42 82 82 80" /></>,
  4: <><path className="s" d="M36 50H54M76 50H92" />{node(24, 50, 'c3')}{node(65, 50, 'c1')}{node(104, 50, 'c2')}<path className="s bad" d="M24 66C40 92 88 92 104 66" style={{ strokeDasharray: '4 5' }} /></>,
  5: <><rect className="a c1" x="14" y="34" width="24" height="50" /><rect className="a c2" x="40" y="18" width="44" height="66" /><rect className="a" x="86" y="56" width="24" height="28" /></>,
  6: <><Ax /><path className="s c1" d="M22 42 48 22" /><path className="s c2" d="M50 60 78 40" /><path className="s c3" d="M80 78 106 58" />{dots([[24, 40], [35, 32], [46, 24]])}{dots([[52, 59], [64, 50], [76, 41]], c2)}</>,
  7: <><Ax /><path className="s c1" d="M20 76 62 66 108 56" /><path className="s c2" d="M20 58 62 48 108 16" /><path className="s" d="M62 48 108 38" style={{ strokeDasharray: '4 5' }} /></>,
  8: <><Ax /><path className="s c1" d="M20 76 62 62" /><path className="s c2" d="M64 38 108 22" /><path className="s" d="M63 10V84" style={{ strokeDasharray: '4 5' }} /></>,
  9: <><Ax /><path className="s c1" d="M20 22 40 30 60 36 84 42 108 46" /><path className="s c2" d="M20 24 40 29 60 37 84 60 108 76" /></>,
  10: <><Ax /><path className="s c1" d="M18 80C62 80 58 16 110 16" />{dots([[24, 80], [36, 80], [52, 80]])}{dots([[72, 16], [88, 16], [104, 16]], c2)}</>,
  11: <><Ax /><path className="s c2" d="M18 62 26 54 34 58 42 44 50 48 58 34 66 38 74 26 82 32 90 18 98 24 108 14" /><path className="s c1" d="M18 70 28 76 38 68 48 76 58 70 68 77 78 69 88 76 98 70 108 74" /></>,
  12: <><Ax /><path className="s c1" d="M20 30C44 62 70 76 108 80" /><path className="s c2" d="M20 24C44 62 66 62 108 18" /></>,
  13: <><path className="ax" d="M26 8H98V90H26Z" /><path className="s" d="M38 26H86M38 40H78" /><path className="s c2" d="M38 72 54 60 68 66 86 48" /></>,
};
