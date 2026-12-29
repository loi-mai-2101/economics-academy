// Hình minh hoạ và hình bìa của Lịch sử tăng trưởng. Các đường theo năm vẽ từ số liệu Maddison thật (data.ts).
import type { ReactNode } from 'react';
import type { Pic } from '../../types';
import { MPD } from './data';

type C = keyof typeof MPD;
/** Khung nhỏ có trục năm và trục $ theo thang gấp đôi. */
function Years({ t0, t1, lo, hi, xs, ys, lines, h = 230, r = 96 }: { t0: number; t1: number; lo: number; hi: number; xs: number[]; ys: number[]; lines: [C, string, string, number?][]; h?: number; r?: number }) {
  const X = (t: number) => 56 + ((t - t0) / (t1 - t0)) * (480 - 56 - r), Y = (v: number) => h - 34 - (Math.log(v / lo) / Math.log(hi / lo)) * (h - 62);
  return <>
    <path className="ax" d={`M56 24V${h - 34}H${480 - r}`} />
    {ys.map((v) => <g key={v}><path className="gd" d={`M56 ${Y(v)}H${480 - r}`} /><text className="sm end" x="50" y={Y(v) + 5}>{v.toLocaleString('vi-VN')}</text></g>)}
    {xs.map((t) => <text key={t} className="sm mid-t" x={X(t)} y={h - 14}>{t}</text>)}
    <text className="sm" x="4" y="14">$ mỗi người, giá 2011 (mỗi vạch là gấp {ys[1] / ys[0] === 2 ? 'đôi' : 'bốn'})</text>
    {lines.map(([c, cls, name, dy = 0]) => { const p = (MPD[c] as readonly (readonly [number, number])[]).filter(([t]) => t >= t0 && t <= t1), e = p[p.length - 1]; return <g key={c}><path className={`s ${cls}`} style={{ strokeWidth: 2.4 }} d={'M' + p.map(([t, v]) => `${X(t).toFixed(1)} ${Y(v).toFixed(1)}`).join('L')} /><text className="b" x={X(e[0]) + 7} y={Y(e[1]) + 5 + dy}>{name}</text></g>; })}
  </>;
}

export const PICS: Record<string, Pic> = {
  band: { alt: 'Hai con số cho năm 1700 với khoảng sai số 25 phần trăm. Khoảng của Anh từ 1.809 tới 3.015, của Trung Quốc từ 1.157 tới 1.929, hai khoảng chồng lên nhau một đoạn nhỏ.', box: '0 0 480 170', body: <>
    <path className="ax" d="M60 130H460" />{[1000, 1500, 2000, 2500, 3000].map((v) => <text key={v} className="sm mid-t" x={60 + (v - 1000) * 0.19} y="150">{v.toLocaleString('vi-VN')}</text>)}
    <rect className="fl c1" x={60 + 809 * 0.19} y="32" width={1206 * 0.19} height="22" rx="11" /><circle className="s c1" cx={60 + 1412 * 0.19} cy="43" r="4" /><text className="b" x="4" y="48">Anh</text><text className="mid-t" x={60 + 1412 * 0.19} y="24">2.412</text>
    <rect className="fl c2" x={60 + 157 * 0.19} y="88" width={772 * 0.19} height="22" rx="11" /><circle className="s c2" cx={60 + 543 * 0.19} cy="99" r="4" /><text className="b" x="4" y="104">TQ</text><text className="mid-t" x={60 + 543 * 0.19} y="80">1.543</text>
    <path className="gd" d={`M${60 + 809 * 0.19} 32V130M${60 + 929 * 0.19} 88V130`} /><text className="sm" x={60 + 929 * 0.19 + 8} y="104">đoạn chồng nhau</text></> },
  paths: { alt: 'Cùng một cú sốc thiếu người. Ở Tây Âu, người làm có nơi khác để đi, chủ đất phải tăng lương và nông nô tan dần. Ở Đông Âu, chủ đất liên kết trói người lại, nông nô siết chặt hơn.', box: '0 0 480 200', body: <>
    <rect className="fl c4" x="10" y="78" width="120" height="46" rx="10" /><text className="b mid-t" x="70" y="98">Dịch hạch</text><text className="mid-t" x="70" y="115">thiếu người làm</text>
    <path className="arr" d="M134 92 184 54M184 54l-13 2M184 54l-6 12M134 110 184 148M184 148l-6-12M184 148l-13-2" />
    <rect className="fl c3" x="192" y="20" width="276" height="66" rx="10" /><text className="b" x="206" y="45">Phần lớn Tây Âu</text><text x="206" y="68">Đi được chỗ khác, lương lên</text>
    <rect className="fl bad" x="192" y="116" width="276" height="66" rx="10" /><text className="b" x="206" y="141">Phần lớn Đông Âu</text><text x="206" y="164">Bị trói vào đất, về sau càng chặt</text></> },
  little: { alt: 'Thu nhập mỗi người của Hà Lan, Anh, Pháp và Tây Ban Nha từ 1300 tới 1800. Lúc đầu gần bằng nhau. Hà Lan rồi Anh tách lên trên 3.000 đô la, Pháp và Tây Ban Nha vẫn dưới 2.000.', box: '0 0 480 250', body: <Years t0={1300} t1={1800} lo={900} hi={5000} xs={[1300, 1400, 1500, 1600, 1700, 1800]} ys={[1000, 2000, 4000]} h={250} lines={[['NLD', 'c3', 'Hà Lan', -4], ['GBR', 'c1', 'Anh', 4], ['FRA', 'c4', 'Pháp', -2], ['ESP', 'c2', 'Tây B. Nha', 8]]} /> },
  drive: { alt: 'Trái: nhà máy hơi nước, một động cơ lớn quay một trục dài, mọi máy phải đứng dọc theo trục. Phải: mỗi máy một động cơ điện, xếp theo đường đi của hàng.', box: '0 0 480 190', body: <>
    <text className="b" x="8" y="20">Hơi nước: một trục chung</text><circle className="s c2" cx="34" cy="62" r="18" /><path className="tk" d="M52 62H214" />{[84, 126, 168, 210].map((x) => <g key={x}><path className="gd" d={`M${x - 4} 62V110`} /><rect className="fl c1" x={x - 18} y="110" width="28" height="26" rx="4" /></g>)}<text className="sm" x="8" y="164">Máy phải xếp dọc theo trục,</text><text className="sm" x="8" y="182">trục quay suốt ngày</text>
    <path className="gd" d="M240 10V184" /><text className="b" x="256" y="20">Điện: mỗi máy một mô-tơ</text>{[[272, 48], [350, 48], [428, 48], [428, 112], [350, 112]].map(([x, y], i) => <g key={i}><rect className="fl c1" x={x} y={y} width="28" height="26" rx="4" /><circle className="s c3" cx={x + 14} cy={y - 9} r="4" /></g>)}<path className="arr" d="M304 61H346M382 61H424M442 78V98M424 125H382M382 125l8-5M382 125l8 5" /><text className="sm" x="256" y="164">Xếp theo đường đi của hàng,</text><text className="sm" x="256" y="182">máy nào chạy mới tốn điện</text></> },
  india: { alt: 'Thu nhập mỗi người của Anh, Nhật và Ấn Độ từ 1600 tới 2020. Ấn Độ giảm từ 1.264 xuống 850 vào năm 1870, đứng yên tới 1950, rồi tăng nhanh. Nhật bứt lên sau 1870 và nhất là sau 1950.', box: '0 0 480 250', body: <Years t0={1600} t1={2020} lo={700} hi={45000} xs={[1600, 1700, 1800, 1900, 2000]} ys={[1000, 4000, 16000]} h={250} r={76} lines={[['GBR', 'c1', 'Anh', -9], ['JPN', 'c3', 'Nhật', 12], ['IND', 'c2', 'Ấn Độ']]} /> },
  dag: { alt: 'Sơ đồ biến công cụ: tử vong của người định cư ảnh hưởng tới thể chế thời đầu, rồi thể chế hôm nay, rồi thu nhập. Yếu tố ẩn chạm cả thể chế và thu nhập. Đường tắt từ tử vong thẳng tới thu nhập phải không tồn tại.', box: '0 0 480 210', body: <>
    <rect className="fl c1" x="6" y="84" width="118" height="46" rx="10" /><text className="b mid-t" x="65" y="104">Tử vong của</text><text className="b mid-t" x="65" y="121">người định cư</text>
    <rect className="fl c3" x="186" y="84" width="104" height="46" rx="10" /><text className="b mid-t" x="238" y="112">Thể chế</text><rect className="fl c2" x="368" y="84" width="104" height="46" rx="10" /><text className="b mid-t" x="420" y="112">Thu nhập</text>
    <path className="arr" d="M128 107H180M180 107l-9-5M180 107l-9 5M294 107H362M362 107l-9-5M362 107l-9 5" /><rect className="fl c4" x="266" y="10" width="120" height="30" rx="10" /><text className="mid-t" x="326" y="30">Yếu tố ẩn</text><path className="arr" d="M300 42 256 80M256 80l12-3M256 80l3-12M352 42 400 80M400 80l-12-3M400 80l-3-12" />
    <path className="s bad dash" d="M65 134C100 196 380 196 420 134" /><text className="mid-t" x="240" y="203">Đường tắt này phải không có</text></> },
  korea: { alt: 'Thu nhập mỗi người của Hàn Quốc và Triều Tiên từ 1870 tới 2022. Trước 1945 gần như trùng nhau, có lúc Triều Tiên cao hơn. Sau đó Hàn Quốc lên 41.321, Triều Tiên còn 1.569.', box: '0 0 480 250', body: <Years t0={1870} t1={2022} lo={700} hi={45000} xs={[1870, 1910, 1950, 1990, 2020]} ys={[1000, 4000, 16000]} h={250} lines={[['KOR', 'c1', 'Hàn Quốc'], ['PRK', 'c2', 'Triều Tiên']]} /> },
  soviet: { alt: 'Thu nhập mỗi người của Liên Xô, Nhật và Mỹ từ 1900 tới 1989. Năm 1929 Liên Xô bằng 18 phần trăm nước Mỹ. Tới 1973 bằng 36 phần trăm rồi gần như đứng lại, còn Nhật vượt lên.', box: '0 0 480 250', body: <Years t0={1900} t1={1990} lo={800} hi={45000} xs={[1900, 1920, 1940, 1960, 1980]} ys={[1000, 4000, 16000]} h={250} lines={[['USA', 'c1', 'Mỹ'], ['JPN', 'c3', 'Nhật', 6], ['SUN', 'c2', 'Liên Xô']]} /> },
};

const A = 'M16 8V84H112';
const K = ({ children }: { children: ReactNode }) => <><path className="ax" d={A} />{children}</>;
export const COVERS: Record<number, ReactNode> = {
  1: <K><path className="s c1" d="M18 78H66C84 77 94 66 106 14" /></K>,
  2: <K><path className="s c3" d="M22 74 104 20" /><path className="s bad" d="M22 24 104 72" /><circle cx="63" cy="47" r="5" /></K>,
  3: <K><path className="s c2" d="M18 30H40V62C64 58 88 44 106 36" /><path className="s c1" d="M18 58H40V26C64 32 88 46 106 52" /></K>,
  4: <K><path className="s c1" d="M18 62C50 58 74 50 106 14" /><path className="s c2" d="M18 48C44 44 66 58 106 72" /></K>,
  5: <K><path className="a c2" d="M24 84V78H36V84ZM44 84V70H56V84ZM64 84V52H76V84ZM84 84V18H96V84Z" /></K>,
  6: <K><path className="s c1" d="M22 24 100 80" /><circle cx="40" cy="36" r="5" /><circle cx="90" cy="74" r="5" /></K>,
  7: <K><path className="s c1" d="M18 66C44 60 74 40 106 16" /><path className="s c2" d="M18 66H64C80 64 92 44 106 26" /></K>,
  8: <K><path className="s bad" d="M18 22H34C54 24 52 72 74 74H108" /><path className="s c3" d="M18 22H56C78 24 74 72 98 74H108" /></K>,
  9: <K><path className="s c1" d="M18 44 106 18" /><path className="s c2" d="M18 78 106 14" /></K>,
  10: <K><path className="s c1" d="M18 58C60 52 84 38 106 14" /><path className="s c2" d="M18 58C50 66 80 70 106 68" /></K>,
  11: <K><path className="gd" d="M64 10V84" /><path className="s c2" d="M22 70 62 58" /><path className="s c1" d="M66 38 106 24" /></K>,
  12: <K><path className="s c1" d="M18 76C46 74 60 40 106 12" /><path className="s c2" d="M18 76C44 60 66 52 106 50" /></K>,
  13: <K><path className="s c2" d="M22 14C34 60 60 74 106 78" /><path className="s c1" d="M20 78C50 72 84 62 104 30" /></K>,
};
