// Hình minh hoạ và hình bìa của Thống kê.
import type { ReactNode } from 'react';
import type { Pic } from '../../types';
import { normPdf, tPdf } from './model';

/** Đường cong y = f(x) đặt vào khung SVG: x0 → px, cao h ở giá trị top. */
const path = (f: (x: number) => number, a: number, b: number, px: (x: number) => number, base: number, k: number) => Array.from({ length: 81 }, (_, i) => a + ((b - a) * i) / 80).map((x, i) => `${i ? 'L' : 'M'}${px(x).toFixed(1)} ${(base - k * f(x)).toFixed(1)}`).join('');
const bell = (cx: number, w: number, base: number, h: number, from = -3, to = 3) => path((x) => Math.exp((-x * x) / 2), from, to, (x) => cx + x * w, base, h);
const area = (d: string, x0: number, x1: number, base: number) => `M${x0} ${base}L${d.slice(1)}L${x1} ${base}Z`;
const seg = (cx: number, w: number, base: number, h: number, a: number, b: number) => area(bell(cx, w, base, h, a, b), cx + a * w, cx + b * w, base);
const skew = (x: number) => (x <= 0 ? 0 : x * Math.exp(1 - x));

export const PICS: Record<string, Pic> = {
  skew: { alt: 'Hai hình phân phối. Bên trái cân đối, trung bình và trung vị trùng nhau. Bên phải có đuôi dài về phía phải, trung bình nằm bên phải trung vị.', box: '0 0 480 214', body: <>
    <path className="fl c1" d={seg(110, 32, 160, 112, -3, 3)} /><path className="s c1" d={bell(110, 32, 160, 112)} /><path className="ax" d="M10 160H212" /><path className="tk" d="M110 160V40" /><text className="mid-t" x="110" y="30">hai số trùng nhau</text><text className="b mid-t" x="110" y="190">Cân đối</text>
    <path className="fl c1" d={`${path(skew, 0, 6.6, (x) => 256 + x * 32, 160, 112)}V160H256Z`} /><path className="s c1" d={path(skew, 0, 6.6, (x) => 256 + x * 32, 160, 112)} /><path className="ax" d="M250 160H474" /><path className="tk" d="M310 160V40M334 160V66" /><text className="end" x="318" y="30">trung vị</text><text x="342" y="64">trung bình</text><text className="b mid-t" x="362" y="190">Đuôi dài bên phải</text></> },
  axis: { alt: 'Hai biểu đồ cột cùng số liệu 50 và 52. Bên trái trục bắt đầu từ 49 nên cột 52 cao gấp ba cột 50. Bên phải trục bắt đầu từ 0 nên hai cột gần bằng nhau.', box: '0 0 480 236', body: <>
    <path className="ax" d="M44 30V170H214" /><rect className="fl c2" x="66" y="130" width="50" height="40" /><rect className="fl c2" x="142" y="50" width="50" height="120" /><text className="mid-t b" x="91" y="122">50</text><text className="mid-t b" x="167" y="42">52</text><text className="sm end" x="38" y="174">49</text><text className="sm end" x="38" y="54">52</text><text className="b" x="44" y="198">Trục từ 49</text><text className="sm" x="44" y="220">trông như gấp ba</text>
    <path className="ax" d="M294 30V170H464" /><rect className="fl c3" x="316" y="55" width="50" height="115" /><rect className="fl c3" x="392" y="50" width="50" height="120" /><text className="mid-t b" x="341" y="47">50</text><text className="mid-t b" x="417" y="42">52</text><text className="sm end" x="288" y="174">0</text><text className="sm end" x="288" y="54">52</text><text className="b" x="294" y="198">Trục từ 0</text><text className="sm" x="294" y="220">thật ra hơn 4%</text></> },
  venn: { alt: 'Hai vòng tròn chồng lên nhau trong khung 100 khách: 40 người chỉ mua cà phê, 20 người mua cả hai, 10 người chỉ mua bánh, 30 người không mua gì.', box: '0 0 480 210', body: <>
    <rect className="ax" x="10" y="8" width="460" height="194" rx="10" /><circle className="fl c1" cx="196" cy="112" r="76" /><circle className="fl c2" cx="278" cy="112" r="58" /><circle className="s c1" cx="196" cy="112" r="76" /><circle className="s c2" cx="278" cy="112" r="58" />
    <text className="b end" x="126" y="52">Cà phê 60</text><text className="b" x="338" y="68">Bánh 30</text><text className="b mid-t" x="166" y="118">40</text><text className="b mid-t" x="246" y="110">20</text><text className="sm mid-t" x="246" y="129">cả hai</text><text className="b mid-t" x="306" y="118">10</text><text x="338" y="188">không gì: 30</text></> },
  tree: { alt: 'Cây xác suất: 1.000 cốc chia thành 600 cốc xưởng A và 400 cốc xưởng B. A có 12 cốc nứt, B có 20 cốc nứt. Tổng 32 cốc nứt.', box: '0 0 480 236', body: <>
    <path className="s" d="M84 118 172 62M84 118 172 174" /><path className="s bad" d="M262 62 344 34M262 174 344 146" /><path className="s" d="M262 62 344 90M262 174 344 202" />
    <text className="b mid-t" x="42" y="114">1.000</text><text className="mid-t" x="42" y="132">cốc</text><text className="end" x="126" y="78">60%</text><text className="end" x="126" y="170">40%</text>
    <text className="b mid-t" x="216" y="58">Xưởng A</text><text className="mid-t" x="216" y="77">600 cốc</text><text className="b mid-t" x="216" y="170">Xưởng B</text><text className="mid-t" x="216" y="189">400 cốc</text>
    <text className="end" x="302" y="36">2%</text><text className="end" x="302" y="148">5%</text><text className="b" x="352" y="39">nứt: 12 cốc</text><text x="352" y="95">lành: 588 cốc</text><text className="b" x="352" y="151">nứt: 20 cốc</text><text x="352" y="207">lành: 380 cốc</text></> },
  density: { alt: 'Ba bước: biểu đồ ô rộng, biểu đồ ô hẹp, rồi đường cong trơn. Phần diện tích tô đậm giữa hai điểm a và b là xác suất.', box: '0 0 480 190', body: <>
    {[0, 1, 2, 3, 4].map((i) => { const h = 108 * Math.exp(-((i - 2) ** 2) / 2.2); return <rect key={i} className="fl c1" x={12 + i * 26} y={140 - h} width="24" height={h} />; })}<path className="ax" d="M8 140H146" /><text className="b mid-t" x="77" y="168">Ô rộng</text>
    {Array.from({ length: 13 }, (_, i) => { const h = 108 * Math.exp(-((i - 6) ** 2) / 15); return <rect key={i} className="fl c1" x={176 + i * 10} y={140 - h} width="9" height={h} />; })}<path className="ax" d="M170 140H312" /><text className="b mid-t" x="241" y="168">Ô hẹp dần</text>
    <path className="fl c2" d={seg(405, 24, 140, 108, -0.3, 1.3)} style={{ fillOpacity: 0.5 }} /><path className="s c1" d={bell(405, 24, 140, 108, -2.8, 2.8)} /><path className="ax" d="M334 140H476" /><text className="sm mid-t" x="397" y="156">a</text><text className="sm mid-t" x="437" y="156">b</text><text className="b mid-t" x="405" y="180">Đường cong</text></> },
  bell: { alt: 'Đường chuông. 68% nằm trong một độ lệch chuẩn quanh trung bình, 95% trong hai, 99,7% trong ba.', box: '0 0 480 236', body: <>
    <path className="fl c1" d={seg(240, 62, 150, 130, -3, 3)} style={{ fillOpacity: 0.12 }} /><path className="fl c1" d={seg(240, 62, 150, 130, -2, 2)} style={{ fillOpacity: 0.18 }} /><path className="fl c1" d={seg(240, 62, 150, 130, -1, 1)} style={{ fillOpacity: 0.3 }} /><path className="s c1" d={bell(240, 62, 150, 130, -3.3, 3.3)} /><path className="ax" d="M20 150H460" />
    <text className="b mid-t" x="240" y="100">68%</text>{([['μ−3σ', 54], ['μ−2σ', 116], ['μ−σ', 178], ['μ', 240], ['μ+σ', 302], ['μ+2σ', 364], ['μ+3σ', 426]] as const).map(([s, x]) => <text key={s} className="sm mid-t" x={x} y="168">{s}</text>)}
    <path className="tk" d="M116 184H364M116 179V189M364 179V189M54 212H426M54 207V217M426 207V217" /><text className="b" x="374" y="190">95%</text><text className="b mid-t" x="240" y="230">99,7%</text></> },
  nonlinear: { alt: 'Ba đám điểm. Đám thứ nhất dốc lên, tương quan 0,9. Đám thứ hai không hình dạng, tương quan 0. Đám thứ ba hình chữ U ngược rất rõ nhưng tương quan cũng bằng 0.', box: '0 0 480 184', body: <>
    {[0, 164, 328].map((x) => <path key={x} className="ax" d={`M${x + 8} 12V132H${x + 146}`} />)}
    {Array.from({ length: 19 }, (_, i) => { const u = i / 18, e = [5, -9, 3, -4, 10, -7, 6, -2, -10, 8, -5, 9, -8, 2, 7, -9, 4, -6, 3][i], v = [0.2, 0.75, 0.45, 0.9, 0.1, 0.6, 0.35, 0.82, 0.55, 0.15, 0.7, 0.4, 0.95, 0.25, 0.65, 0.12, 0.5, 0.86, 0.3][i], c = { fill: 'var(--c1)' }; return <g key={i} style={c}><circle cx={18 + u * 118} cy={116 - u * 88 + e} r="4" /><circle cx={182 + u * 118} cy={124 - v * 104} r="4" /><circle cx={346 + u * 118} cy={30 + 340 * (u - 0.5) ** 2 + e * 0.5} r="4" /></g>; })}
    <text className="b mid-t" x="77" y="158">Dốc lên</text><text className="sm mid-t" x="77" y="177">tương quan 0,9</text><text className="b mid-t" x="241" y="158">Không liên quan</text><text className="sm mid-t" x="241" y="177">gần 0</text><text className="b mid-t" x="405" y="158">Rất liên quan</text><text className="sm mid-t" x="405" y="177">cũng gần 0</text></> },
  target: { alt: 'Ba bia bắn. Bia một: các mũi tên quây quanh tâm nhưng tản rộng, không chệch mà tản. Bia hai: các mũi chụm nhưng lệch tâm, chệch mà ổn định. Bia ba: chụm ngay tâm, tốt nhất.', box: '0 0 480 208', body: <>
    {[80, 240, 400].map((x) => <g key={x}><circle className="fl c1" cx={x} cy="80" r="70" style={{ fillOpacity: 0.1 }} /><circle className="fl c1" cx={x} cy="80" r="44" style={{ fillOpacity: 0.14 }} /><circle className="fl c1" cx={x} cy="80" r="16" style={{ fillOpacity: 0.35 }} /></g>)}
    {([[-38, -20], [30, -36], [44, 22], [-22, 40], [6, -8], [-48, 14], [16, 46], [2, -52]] as const).map(([a, b], i) => <circle key={i} cx={80 + a} cy={80 + b} r="5" style={{ fill: 'var(--c2)' }} />)}
    {([[34, -30], [42, -22], [28, -20], [38, -38], [46, -32], [32, -40], [24, -30], [40, -12]] as const).map(([a, b], i) => <circle key={i} cx={240 + a} cy={80 + b} r="5" style={{ fill: 'var(--c2)' }} />)}
    {([[-5, -8], [8, 3], [-9, 5], [3, 11], [12, -7], [0, 0], [-14, -3], [5, -14]] as const).map(([a, b], i) => <circle key={i} cx={400 + a} cy={80 + b} r="5" style={{ fill: 'var(--c2)' }} />)}
    <text className="b mid-t" x="80" y="176">Không chệch</text><text className="mid-t" x="80" y="196">nhưng tản</text><text className="b mid-t" x="240" y="176">Chệch</text><text className="mid-t" x="240" y="196">nhưng ổn định</text><text className="b mid-t" x="400" y="176">Chụm đúng tâm</text><text className="mid-t" x="400" y="196">tốt nhất</text></> },
  tz: { alt: 'Hai đường cong chồng lên nhau. Phân phối t với 3 bậc tự do thấp hơn ở giữa và dày hơn ở hai đuôi so với phân phối chuẩn.', box: '0 0 480 210', body: <>
    <path className="s c1" d={path(normPdf, -4.2, 4.2, (x) => 240 + x * 50, 168, 350)} /><path className="s c2" d={path((x) => tPdf(x, 3), -4.2, 4.2, (x) => 240 + x * 50, 168, 350)} /><path className="ax" d="M24 168H456" />
    <text className="b" x="292" y="46">đường chuông</text><path className="gd" d="M288 42 256 38" /><text className="b" x="350" y="118">phân phối t</text><text className="sm" x="350" y="136">đuôi dày hơn</text><path className="gd" d="M366 140 358 156" />
    {[-4, -2, 0, 2, 4].map((v) => <text key={v} className="sm mid-t" x={240 + v * 50} y="186">{String(v).replace('-', '−')}</text>)}</> },
  line: { alt: 'Đám điểm số năm học và thu nhập, đường thẳng khớp nhất đi qua giữa, các đoạn đứt dọc nối từ điểm tới đường là phần dư.', box: '0 0 480 236', body: <>
    <path className="ax" d="M44 16V196H440" /><path className="s c2" d="M60 170 424 44" />
    {([[84, 140], [120, 172], [152, 118], [188, 146], [216, 92], [250, 124], [284, 74], [316, 104], [346, 50], [392, 78]] as const).map(([x, y], i) => <g key={i}><path className="gd" d={`M${x} ${y}V${(170 - ((x - 60) * 126) / 364).toFixed(1)}`} /><circle cx={x} cy={y} r="5" style={{ fill: 'var(--c1)' }} /></g>)}
    <text className="b" x="352" y="30">ŷ = a + bX</text><text className="sm" x="4" y="13">Thu nhập</text><text className="sm end" x="440" y="216">Số năm đi học</text><text x="128" y="190">đoạn đứt: phần dư</text></> },
};

const Ax = () => <path className="ax" d="M16 8V84H112" />;
const b2 = (cx: number, w: number, h: number, a = -3, b = 3) => bell(cx, w, 84, h, a, b);
export const COVERS: Record<number, ReactNode> = {
  1: <><Ax /><path className="a c1" d="M20 66H32V84H20ZM34 40H46V84H34ZM48 18H60V84H48ZM62 36H74V84H62ZM76 58H88V84H76ZM90 72H102V84H90Z" /></>,
  2: <><circle className="a c1" cx="48" cy="48" r="32" /><circle className="a c2" cx="78" cy="48" r="28" /><circle className="s c1" cx="48" cy="48" r="32" style={{ fill: 'none' }} /><circle className="s c2" cx="78" cy="48" r="28" style={{ fill: 'none' }} /></>,
  3: <><path className="s" d="M16 48 56 24M16 48 56 74" /><path className="s bad" d="M56 24 102 12M56 74 102 62" /><path className="s" d="M56 24 102 38M56 74 102 88" /><circle cx="16" cy="48" r="5" /></>,
  4: <><path className="a c1" d="M22 50H36V68H22ZM52 18H66V68H52ZM84 38H98V68H84Z" /><path className="s c2" d="M14 70H108" /><path className="a c2" d="M62 72 52 90H72Z" /></>,
  5: <><Ax /><path className="a c1" d="M20 74H28V84H20ZM31 54H39V84H31ZM42 28H50V84H42ZM53 18H61V84H53ZM64 30H72V84H64Z" /><path className="a bad" d="M75 54H83V84H75ZM86 70H94V84H86ZM97 79H105V84H97Z" /></>,
  6: <><Ax /><path className="a c1" d={seg(64, 15, 84, 66, -1, 1)} /><path className="s c1" d={b2(64, 15, 66)} /></>,
  7: <><Ax /><path className="s c2" d="M24 76 104 18" /><g style={{ fill: 'var(--c1)' }}>{[[30, 62], [38, 74], [46, 52], [54, 60], [62, 40], [70, 52], [78, 28], [88, 40], [96, 20]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.5" style={{ fill: 'inherit' }} />)}</g></>,
  8: <><circle className="a c1" cx="42" cy="48" r="34" /><circle className="a c2" cx="50" cy="40" r="12" /><path className="s c2" d="M64 40H98M90 32 98 40 90 48" /><circle cx="108" cy="40" r="5" /></>,
  9: <><Ax /><path className="s c4 dash" d="M16 46H112" /><path className="s c1" d="M18 14 24 70 31 26 38 58 46 36 54 52 64 42 76 48 90 45 110 46" /></>,
  10: <><circle className="a c1" cx="62" cy="48" r="38" /><circle className="a c1" cx="62" cy="48" r="22" /><g>{[[58, 44], [68, 52], [60, 56], [70, 42]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4.5" />)}</g></>,
  11: <><path className="s c4 dash" d="M62 8V90" /><path className="s c3" d="M36 18H80M46 32H92M30 46H74M42 74H86" /><path className="s bad" d="M70 60H108" /></>,
  12: <><Ax /><path className="a bad" d={seg(54, 13, 84, 64, 1.5, 3)} /><path className="s c1" d={b2(54, 13, 64)} /><path className="s c4 dash" d="M73.5 14V84" /></>,
  13: <><Ax /><path className="a c1" d={seg(46, 10, 84, 60, -3, 3)} /><path className="a c2" d={seg(78, 10, 84, 60, -3, 3)} /><path className="s c1" d={b2(46, 10, 60)} /><path className="s c2" d={b2(78, 10, 60)} /></>,
  14: <><g>{Array.from({ length: 20 }, (_, i) => <rect key={i} className={`a ${i === 13 ? 'bad' : 'c1'}`} style={i === 13 ? { fillOpacity: 0.9 } : undefined} x={14 + (i % 5) * 20} y={10 + Math.floor(i / 5) * 20} width="16" height="16" rx="3" />)}</g></>,
};
