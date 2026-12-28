// Hình minh hoạ và hình bìa của Kinh tế lượng 1.
import type { ReactNode } from 'react';
import type { Pic } from '../../types';
import { W } from './data';

const c1 = { fill: 'var(--c1)' }, c2 = { fill: 'var(--c2)' };
const NOISE = [5, -9, 3, -4, 10, -7, 6, -2, -10, 8, -5, 9, -8, 2, 7, -9, 4, -6, 3, -3];
const box = (x: number, y: number, w: number, s: string, tone = 'c1') => <g key={`${x}${y}`}><rect className={`fl ${tone}`} x={x - w / 2} y={y - 17} width={w} height="34" rx="9" /><text className="b mid-t" x={x} y={y + 5}>{s}</text></g>;
/** Mũi tên từ (x1, y1) tới (x2, y2). */
const arrow = (x1: number, y1: number, x2: number, y2: number, cls = 'tk') => { const a = Math.atan2(y2 - y1, x2 - x1), h = (d: number) => `${(x2 - 9 * Math.cos(a + d)).toFixed(1)} ${(y2 - 9 * Math.sin(a + d)).toFixed(1)}`; return <path key={`${x1}${y1}${x2}${y2}`} className={cls} style={{ fill: 'none' }} d={`M${x1} ${y1}L${x2} ${y2}M${h(0.45)}L${x2} ${y2}L${h(-0.45)}`} />; };

export const PICS: Record<string, Pic> = {
  potential: { alt: 'Ben đứng ở ngã rẽ. Nhánh trên: Ben đi học, thu nhập 52 nghìn $, ta thấy được. Nhánh dưới nét đứt: Ben không đi học, thu nhập 47 nghìn $, không ai thấy được. Khoảng cách giữa hai nhánh, 5 nghìn $, là tác dụng của khoá học lên Ben.', box: '0 0 480 216', body: <>
    {box(50, 106, 76, 'Ben')}{arrow(90, 98, 172, 54)}<path className="gd" d="M90 114 172 158" />{box(236, 46, 122, 'Đi học', 'c2')}{box(236, 166, 122, 'Không học')}
    {arrow(300, 46, 334, 46)}<path className="gd" d="M300 166H334" /><text className="b" x="342" y="43">52 nghìn $</text><text className="sm" x="342" y="62">ta thấy</text><text className="b" x="342" y="163">47 nghìn $</text><text className="sm" x="342" y="182">không ai thấy</text>
    <path className="s bad" d="M378 74V140" /><text className="b" x="390" y="104">tác dụng:</text><text className="b" x="390" y="123">5 nghìn $</text></> },
  parts: { alt: 'Một điểm nằm trên đường hồi quy. Khoảng cách từ mức trung bình tới điểm được chia làm hai: từ trung bình tới đường là phần đường giải thích được, từ đường tới điểm là phần dư.', box: '0 0 480 236', body: <>
    <path className="ax" d="M40 14V204H456" /><path className="gd" d="M40 150H440" /><text className="sm end" x="456" y="168">mức trung bình: 18</text><path className="s c2" d="M60 192 430 52" /><circle cx="300" cy="44" r="7" style={c1} />
    <path className="s c2" d="M292 150V104" /><path className="s bad" d="M300 101V52" /><text x="312" y="134">đường đoán được</text><text x="312" y="66">phần dư</text><text className="b" x="312" y="34">lương thật: 23</text><text className="b" x="396" y="96">đường: 22</text><text className="sm" x="4" y="14">Lương</text><text className="sm end" x="456" y="224">Kinh nghiệm</text></> },
  spread: { alt: 'Hai đám điểm cùng độ nhiễu. Bên trái X chỉ nằm trong một khoảng hẹp, nhiều đường dốc rất khác nhau đều có vẻ khớp. Bên phải X trải rộng, chỉ còn một ít đường khớp.', box: '0 0 480 204', body: <>
    {[0, 246].map((x) => <path key={x} className="ax" d={`M${x + 10} 12V148H${x + 226}`} />)}
    <path className="gd" d="M20 36 220 124M20 128 220 32M20 92 220 68" />{NOISE.map((e, i) => <circle key={i} cx={102 + i * 1.8} cy={80 + e * 1.9 - (i - 10) * 0.4} r="4" style={c1} />)}
    <path className="gd" d="M262 128 464 38M262 116 464 50" />{NOISE.map((e, i) => <circle key={i} cx={270 + i * 9.6} cy={122 - i * 4.1 + e * 1.9} r="4" style={c1} />)}
    <text className="b mid-t" x="118" y="172">X quanh quẩn một chỗ</text><text className="mid-t" x="118" y="192">đường nào cũng có vẻ được</text><text className="b mid-t" x="362" y="172">X trải rộng</text><text className="mid-t" x="362" y="192">độ dốc hết đường xê dịch</text></> },
  anatomy: { alt: 'Một cột của bảng hồi quy với chú thích. Dòng đầu: biến kết quả là lương giờ. Số năm học: 1,36 ba sao, là hệ số. Số trong ngoặc 0,17 là sai số chuẩn. Dưới cùng là số quan sát 400 và R bình phương 0,42.', box: '0 0 480 262', body: <>
    <path className="ax" d="M12 10H270M12 44H270M12 178H270M12 246H270" /><text className="b" x="16" y="33">Y: lương giờ ($)</text><text className="b mid-t" x="226" y="33">(3)</text>
    <text x="16" y="72">Số năm học</text><text className="b mid-t" x="226" y="72">1,36∗∗∗</text><text className="mid-t" x="226" y="93">(0,17)</text><text x="16" y="126">Kinh nghiệm</text><text className="b mid-t" x="226" y="126">0,28∗∗∗</text><text className="mid-t" x="226" y="147">(0,03)</text>
    <text x="16" y="204">Số quan sát</text><text className="mid-t" x="226" y="204">400</text><text x="16" y="232">R²</text><text className="mid-t" x="226" y="232">0,42</text>
    {([[33, '1  kết quả là gì, đơn vị gì'], [67, '2  hệ số: cỡ tác động'], [89, '3  sai số chuẩn'], [122, '4  biến giữ cố định'], [200, '5  bao nhiêu dữ liệu'], [228, '6  đường khớp cỡ nào']] as const).map(([y, s]) => <g key={y}><path className="gd" d={`M262 ${y}H284`} /><text x="290" y={y + 5}>{s}</text></g>)}</> },
  dags: { alt: 'Ba sơ đồ mũi tên. Gây nhiễu: W chỉ tới cả X và Y, nên đưa W vào. Trung gian: X chỉ tới M rồi M chỉ tới Y, đưa M vào sẽ chặn mất một phần tác dụng. Va chạm: cả X và Y cùng chỉ tới C, đưa C vào sẽ tạo quan hệ giả.', box: '0 0 480 236', body: <>
    {([[80, 'Gây nhiễu', 'nên đưa W vào', 'W', 'c3'], [240, 'Trung gian', 'đừng đưa M vào', 'M', 'bad'], [400, 'Va chạm', 'đừng đưa C vào', 'C', 'bad']] as const).map(([x, a, b, k, tone]) => <g key={x}>{box(x, 44, 40, k, tone)}{box(x - 48, 138, 40, 'X')}{box(x + 48, 138, 40, 'Y', 'c2')}{k === 'C' ? null : arrow(x - 24, 138, x + 22, 138)}<text className="b mid-t" x={x} y="188">{a}</text><text className="mid-t" x={x} y="209">{b}</text></g>)}
    {arrow(70, 64, 42, 116)}{arrow(90, 64, 118, 116)}{arrow(202, 116, 230, 65)}{arrow(250, 64, 278, 116)}{arrow(362, 116, 390, 65)}{arrow(438, 116, 410, 65)}<path className="gd" d="M376 138H424" /></> },
  resid: { alt: 'Ba hình phần dư theo X. Hình một: dải đều quanh số 0, ổn. Hình hai: loe ra như cái quạt, cần sai số chuẩn vững. Hình ba: cong như chữ U ngược, mô hình thiếu dạng cong.', box: '0 0 480 190', body: <>
    {[0, 164, 328].map((x) => <g key={x}><path className="ax" d={`M${x + 8} 10V138H${x + 146}`} /><path className="gd" d={`M${x + 8} 74H${x + 146}`} /></g>)}
    {NOISE.map((e, i) => { const u = i / 19; return <g key={i} style={c1}><circle cx={16 + u * 124} cy={74 + e * 3.4} r="4" /><circle cx={180 + u * 124} cy={74 + (i % 2 ? 1 : -1) * (3 + 54 * u) * [1, 0.35, 0.7][i % 3]} r="4" /><circle cx={344 + u * 124} cy={44 + 300 * (u - 0.5) ** 2 + e * 1.2} r="4" /></g>; })}
    <text className="b mid-t" x="77" y="162">Dải đều</text><text className="mid-t" x="77" y="182">ổn</text><text className="b mid-t" x="241" y="162">Loe ra</text><text className="mid-t" x="241" y="182">dùng SE vững</text><text className="b mid-t" x="405" y="162">Cong</text><text className="mid-t" x="405" y="182">thiếu X² hoặc log</text></> },
  pyplot: { alt: 'Biểu đồ điểm 400 nhân viên: trục ngang số năm học từ 9 tới 19, trục dọc lương giờ. Đám mây dốc lên, đường hồi quy đi từ khoảng 14 $ ở 9 năm học tới khoảng 31 $ ở 19 năm học.', box: '0 0 480 262', body: <>
    <path className="ax" d="M42 14V222H466" />{W.hoc.map((h, i) => <circle key={i} cx={(66 + (h - 9) * 35 + ((i * 37) % 17) - 8).toFixed(1)} cy={(222 - W.luong[i] * 4.2).toFixed(1)} r="2.6" style={{ ...c1, fillOpacity: 0.55 }} />)}<path className="s c2" d={`M66 ${222 - 4.2 * (-2.0377 + 1.7253 * 9)}L416 ${222 - 4.2 * (-2.0377 + 1.7253 * 19)}`} />
    {[9, 12, 15, 18].map((v) => <text key={v} className="sm mid-t" x={66 + (v - 9) * 35} y="240">{v}</text>)}{[10, 20, 30, 40].map((v) => <text key={v} className="sm end" x="36" y={226 - v * 4.2}>{v}</text>)}<text className="sm" x="48" y="14">Lương giờ ($)</text><text className="sm end" x="466" y="257">Số năm học</text></> },
  designs: { alt: 'Ba thiết kế. Biến công cụ: một cú hích ngẫu nhiên đẩy X, X đẩy Y. Khác biệt kép: hai đường song song, một đường gãy lên sau chính sách. Ngắt quãng: đường lương nhảy bậc đúng tại ngưỡng điểm.', box: '0 0 480 214', body: <>
    {box(34, 74, 44, 'Z', 'c3')}{box(100, 74, 36, 'X')}{box(150, 74, 30, 'Y', 'c2')}{arrow(57, 74, 80, 74)}{arrow(119, 74, 133, 74)}
    {[184, 336].map((x) => <path key={x} className="ax" d={`M${x} 14V130H${x + 136}`} />)}<path className="gd" d="M252 14V130M252 74 312 56" /><path className="s c1" d="M190 118 312 82" /><path className="s c2" d="M190 92 252 74 312 30" />
    <path className="gd" d="M404 14V130" /><path className="s c1" d="M342 112 404 92" /><path className="s c2" d="M404 62 466 40" />
    <text className="b mid-t" x="84" y="158">Biến công cụ</text><text className="sm mid-t" x="84" y="180">mượn cú hích</text><text className="sm mid-t" x="84" y="198">ngẫu nhiên</text><text className="b mid-t" x="250" y="158">Khác biệt kép</text><text className="sm mid-t" x="250" y="180">so thay đổi</text><text className="sm mid-t" x="250" y="198">với thay đổi</text><text className="b mid-t" x="404" y="158">Ngắt quãng</text><text className="sm mid-t" x="404" y="180">so ngay trên và</text><text className="sm mid-t" x="404" y="198">ngay dưới ngưỡng</text></> },
};

const Ax = () => <path className="ax" d="M16 8V84H112" />;
const dots = (a: readonly (readonly [number, number])[], s = c1) => a.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.6" style={s} />);
const UP = [[26, 72], [34, 60], [44, 66], [52, 50], [62, 54], [70, 38], [80, 44], [90, 26], [100, 30]] as const;
const node = (x: number, y: number, k: string) => <circle className={`a ${k}`} cx={x} cy={y} r="13" />;
export const COVERS: Record<number, ReactNode> = {
  1: <><path className="s c2" d="M14 50 52 50 100 22" /><path className="s c1" d="M52 50 100 78" style={{ strokeDasharray: '5 5' }} /><circle className="a c2" cx="102" cy="21" r="9" /><circle className="a c1" cx="102" cy="78" r="9" /></>,
  2: <><g>{dots([[26, 24], [42, 24], [26, 40], [42, 40], [26, 56], [42, 56], [26, 72], [42, 72]])}{dots([[80, 24], [96, 24], [80, 40], [96, 40], [80, 56], [96, 56], [80, 72], [96, 72]], c2)}</g><path className="s" d="M61 12V86" /></>,
  3: <><Ax /><path className="s c2" d="M20 76 108 22" />{dots(UP)}</>,
  4: <><Ax /><path className="a c1" d="M22 78H32V84H22ZM34 62H44V84H34ZM46 36H56V84H46ZM58 20H68V84H58ZM70 38H80V84H70ZM82 64H92V84H82ZM94 78H104V84H94Z" /><path className="s c2" d="M63 10V84" /></>,
  5: <><path className="ax" d="M14 14H112M14 30H112M14 70H112M14 88H112" /><path className="s" d="M20 42H50M20 58H44M20 79H40" /><path className="s c1" d="M62 42H78M62 58H78M62 79H76" /><path className="s c2" d="M90 42H106M90 58H106M90 79H104" /></>,
  6: <><Ax /><path className="s c1" d="M22 52 66 28" /><path className="s c2" d="M54 78 104 50" />{dots([[26, 44], [36, 50], [46, 34], [58, 38]])}{dots([[62, 68], [72, 74], [82, 56], [96, 60]], c2)}</>,
  7: <><path className="s" d="M56 28 34 62M70 28 92 62M42 74H84" />{node(63, 20, 'c3')}{node(28, 74, 'c1')}{node(98, 74, 'c2')}</>,
  8: <><Ax /><path className="s c1" d="M16 72 108 52" /><path className="s c2" d="M16 56 108 14" /></>,
  9: <><Ax /><path className="s c1" d="M18 80C40 20 78 8 108 40" /><path className="s c2" d="M48 20H98" style={{ strokeDasharray: '5 5' }} /></>,
  10: <><Ax /><path className="a c1" d="M20 60 108 10V82Z" /><path className="s c2" d="M20 60 108 46" /></>,
  11: <><circle className="a c1" cx="50" cy="48" r="32" /><circle className="a c2" cx="68" cy="48" r="32" /></>,
  12: <><path className="ax" d="M12 14H112V84H12Z" /><path className="s c2" d="M24 32 36 42 24 52" /><path className="s c1" d="M44 54H70M24 68H92" /></>,
  13: <><Ax /><path className="s c1" d="M20 74 62 60" /><path className="s c2" d="M62 36 108 20" /><path className="s" d="M62 10V84" style={{ strokeDasharray: '4 5' }} /></>,
};
