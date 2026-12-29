// Hình minh hoạ và hình bìa của Nguyên lý tài chính.
import type { ReactNode } from 'react';
import type { Pic } from '../../types';
import { SP_BINS } from './model';

const ev = [[24, 118], [48, 113], [72, 117], [96, 110], [120, 112], [144, 104], [168, 107], [192, 101], [216, 103], [232, 99]];
export const PICS: Record<string, Pic> = {
  timeline: { alt: 'Trục thời gian: 100 đô nhận sau một năm đáng 95,2 hôm nay, sau hai năm đáng 90,7, sau ba năm đáng 86,4. Cộng lại được 272,3.', box: '0 0 480 200', body: <>
    <path className="tk" d="M50 60H440M50 52V68M180 52V68M310 52V68M440 52V68" /><text className="b mid-t" x="50" y="40">Hôm nay</text>{[180, 310, 440].map((x, i) => <g key={x}><text className="b mid-t" x={x} y="40">$100</text><text className="sm mid-t" x={x} y="22">năm {i + 1}</text></g>)}
    <path className="s c1" d="M180 74V98H76M310 74V128H76M440 74V158H76M86 92 76 98 86 104M86 122 76 128 86 134M86 152 76 158 86 164" style={{ strokeWidth: 2 }} />
    <text className="end" x="68" y="103">95,2</text><text className="end" x="68" y="133">90,7</text><text className="end" x="68" y="163">86,4</text><text className="b" x="26" y="192">Cộng lại: $272,3</text><text className="sm end" x="472" y="192">lãi suất 5%</text></> },
  curves: { alt: 'Ba dạng đường lãi suất: dốc lên, phẳng và dốc xuống theo số năm.', box: '0 0 480 180', body: <>
    {[[20, 'Dốc lên', 'hay gặp nhất', 'M34 116C60 70 90 56 140 50'], [178, 'Phẳng', '', 'M192 78H298'], [336, 'Dốc xuống', 'dài rẻ hơn ngắn', 'M350 48C376 72 410 96 456 104']].map(([x, a, b, d]) => <g key={a as string}><path className="ax" d={`M${x} 24V130H${(x as number) + 130}`} /><path className="s c1" d={d as string} /><text className="b mid-t" x={(x as number) + 65} y="152">{a}</text><text className="sm mid-t" x={(x as number) + 65} y="171">{b}</text></g>)}
    <text className="sm" x="20" y="15">Lãi suất</text><text className="sm end" x="474" y="124">số năm</text></> },
  hist: { alt: `Biểu đồ đếm số năm theo lợi suất của S&P 500, 1928 tới 2025. Từ mức âm 50 phần trăm trở lên, mỗi ô rộng 10 điểm: ${SP_BINS.join(', ')} năm. 26 năm lỗ.`, box: '0 0 480 236', body: <>
    {SP_BINS.map((n, i) => <g key={i}><rect className={`fl ${i < 5 ? 'bad' : 'c1'}`} x={20 + i * 40} y={196 - n * 7.6} width="36" height={n * 7.6} rx="3" /><text className="sm mid-t" x={38 + i * 40} y={190 - n * 7.6}>{n}</text></g>)}
    <path className="ax" d="M14 196H466" />{[-50, -20, 0, 20, 40].map((v) => <text key={v} className="mid-t" x={20 + (v + 50) * 4 - 2} y="215">{v < 0 ? `−${-v}` : v}</text>)}<path className="tk" d="M218 196V60" /><text className="b end" x="206" y="58">26 năm lỗ</text><text className="sm end" x="474" y="232">lợi suất cả năm (%)</text><text className="sm" x="14" y="16">Số năm</text></> },
  scatter: { alt: 'Mỗi chấm là một tháng: lợi suất thị trường ở trục ngang, lợi suất cổ phiếu ở trục dọc. Độ dốc của đường kẻ qua các chấm là beta 1,5. Khoảng cách từ chấm tới đường là phần riêng của công ty.', box: '0 0 480 230', body: <>
    <path className="ax" d="M40 112H440M240 14V168" />{[[80, 196], [110, 158], [132, 190], [150, 150], [172, 172], [188, 128], [206, 142], [222, 108], [246, 126], [262, 84], [278, 104], [296, 62], [318, 80], [336, 46], [360, 60], [388, 20]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4.5" className="fl c1" style={{ fillOpacity: 0.8 }} />)}
    <path className="s c2" d="M84 210 382 12" /><text className="b end" x="474" y="58">dốc = beta</text><text className="sm end" x="474" y="130">thị trường</text><text className="sm" x="248" y="24">cổ phiếu</text><path className="gd" d="M172 152V167" /><text className="sm" x="184" y="190">phần riêng của công ty</text></> },
  event: { alt: 'Tin tốt ra ngày 0. Thị trường hiệu quả: giá nhảy một phát rồi đi ngang. Phản ứng chậm: giá bò lên dần. Phản ứng quá đà: giá vọt lên rồi tụt lại.', box: '0 0 480 220', body: <>
    <path className="ax" d="M24 20V186H470" /><path className="gd" d="M232 24V186" /><path className="s c1" d={`M${ev.map((q) => q.join(' ')).join('L')}V64L256 66 290 63 330 65 380 62`} /><path className="s c2 dash" d="M232 99C270 92 330 74 380 66" /><path className="s bad dash" d="M232 99 246 28C290 30 330 56 380 60" />
    <text className="mid-t" x="232" y="206">tin ra</text><text className="b" x="386" y="70">giá đúng</text><text className="sm" x="286" y="28">quá đà</text><text className="sm" x="300" y="112">chậm chạp</text><text className="sm" x="24" y="14">Giá</text></> },
  forward: { alt: 'Hai đường lãi lỗ thẳng, đối xứng nhau. Người mua kỳ hạn lời khi giá lên trên 52, người bán kỳ hạn lời khi giá dưới 52.', box: '0 0 480 210', body: <>
    <path className="ax" d="M40 104H440M40 20V190" /><path className="s c1" d="M80 180 400 28" /><path className="s c2" d="M80 28 400 180" /><circle cx="240" cy="104" r="5" className="fl c4" style={{ fillOpacity: 1 }} /><text className="b mid-t" x="240" y="134">$52</text><text className="b end" x="474" y="22">bên mua</text><text className="b end" x="474" y="198">bên bán</text><text className="sm end" x="474" y="98">giá cuối kỳ</text><text className="sm" x="4" y="14">Lãi lỗ</text></> },
  pie: { alt: 'Hai chiếc bánh cùng to 1.000. Một chiếc toàn vốn chủ. Chiếc kia chia 500 nợ, 500 vốn chủ. Đổi cách cắt không làm bánh to ra.', box: '0 0 480 190', body: <>
    <circle className="fl c1" cx="120" cy="84" r="66" /><text className="b mid-t" x="120" y="80">Vốn chủ</text><text className="mid-t" x="120" y="100">1.000</text><path className="fl c1" d="M360 18A66 66 0 0 1 360 150Z" /><path className="fl c2" d="M356 18A66 66 0 0 0 356 150Z" /><text className="b mid-t" x="326" y="80">Nợ</text><text className="mid-t" x="326" y="100">500</text><text className="b mid-t" x="393" y="74">Vốn</text><text className="b mid-t" x="393" y="92">chủ</text><text className="mid-t" x="393" y="112">500</text>
    <text className="b mid-t" x="240" y="92">=</text><text className="sm mid-t" x="120" y="176">không vay</text><text className="sm mid-t" x="360" y="176">vay một nửa</text></> },
  rounds: { alt: 'Phần của người sáng lập giảm dần qua các vòng: 100%, rồi 80%, rồi 60%. Giá trị phần đó tăng từ 4 lên 12 triệu đô.', box: '0 0 480 190', body: <>
    {[['Trước khi gọi vốn', 100, 0, 0], ['Sau vòng 1', 80, 20, 0], ['Sau vòng 2', 60, 15, 25]].map(([n, a, b, c], i) => { const y = 14 + i * 58, k = 2.7; return <g key={i}><text className="sm" x="10" y={y + 8}>{n}</text><rect className="fl c1" x="10" y={y + 14} width={(a as number) * k} height="26" rx="4" />{(b as number) > 0 && <rect className="fl c2" x={12 + (a as number) * k} y={y + 14} width={(b as number) * k - 2} height="26" rx="4" />}{(c as number) > 0 && <rect className="fl c4" x={12 + ((a as number) + (b as number)) * k} y={y + 14} width={(c as number) * k - 2} height="26" rx="4" />}<text className="b" x="20" y={y + 32}>Sáng lập {a}%</text>{(b as number) > 0 && <text className="mid-t" x={11 + ((a as number) + (b as number) / 2) * k} y={y + 32}>{b}%</text>}{(c as number) > 0 && <text className="mid-t" x={11 + ((a as number) + (b as number) + (c as number) / 2) * k} y={y + 32}>{c}%</text>}<text className="b" x="300" y={y + 32}>{['$4 triệu', '$4 triệu', '$12 triệu'][i]}</text></g>; })}</> },
};

const ax = <path className="ax" d="M16 8V84H112" />;
export const COVERS: Record<number, ReactNode> = {
  1: <>{ax}<path className="s c2" d="M16 84 58 44H108" /><path className="s c1" d="M16 84H58L104 38" /><circle cx="58" cy="84" r="5" /></>,
  2: <>{ax}<path className="a c1" d="M22 20H36V84H22ZM42 34H56V84H42ZM62 46H76V84H62ZM82 56H96V84H82Z" /><path className="s c1" d="M22 18C48 34 70 48 106 58" /></>,
  3: <>{ax}<path className="s c1" d="M20 14C34 52 60 68 108 74" /><path className="s dash" d="M22 38 82 80" /><circle cx="50" cy="57" r="5" /></>,
  4: <>{ax}<path className="s c1" d="M18 74C60 70 84 58 92 12" /><path className="s dash" d="M100 10V84" /><circle cx="70" cy="62" r="5" /></>,
  5: <><path className="ax" d="M16 8V88M16 58H112" /><path className="s c1" d="M16 26C44 42 70 54 108 66" /><path className="s c2" d="M16 10C40 44 66 66 108 80" /><circle cx="84" cy="58" r="5" /></>,
  6: <><path className="ax" d="M14 84H112" /><path className="a bad" d="M18 78H28V84H18ZM30 72H40V84H30ZM42 56H52V84H42Z" /><path className="a c1" d="M54 44H64V84H54ZM66 22H76V84H66ZM78 34H88V84H78ZM90 66H100V84H90Z" /></>,
  7: <>{ax}<path className="s c1" d="M96 16C40 32 32 52 62 74" /><path className="s c2" d="M16 64 100 8" /><circle cx="54" cy="38" r="5" /></>,
  8: <>{ax}<path className="s c1" d="M16 66 106 18" /><path className="s dash" d="M62 84V42" /><circle cx="62" cy="42" r="5" /><circle cx="84" cy="50" r="4" /></>,
  9: <>{ax}<path className="s c1" d="M16 70 104 14" /><path className="s c2" d="M16 48H104" /><path className="s c3" d="M50 48V48" /><circle cx="50" cy="48" r="5" /></>,
  10: <>{ax}<path className="s c1" d="M18 64 28 58 36 66 46 52 54 60 62 40 72 48 80 30 90 38 106 18" /></>,
  11: <><path className="ax" d="M16 8V88M16 48H112" /><path className="s c1" d="M24 82 104 14" /><path className="s c2" d="M24 14 104 82" /><circle cx="64" cy="48" r="5" /></>,
  12: <>{ax}<path className="s dash" d="M16 84H62L106 34" /><path className="s c1" d="M16 82C46 80 62 70 104 26" /><circle cx="62" cy="84" r="5" /></>,
  13: <>{ax}<path className="s dash" d="M16 50H108" /><path className="s c1" d="M16 50C50 26 70 18 84 34 94 46 100 62 106 78" /><circle cx="72" cy="25" r="5" /></>,
  14: <>{ax}<path className="s c2 lo" d="M16 16 106 40" /><path className="s c1" d="M16 16 62 84" /><circle cx="44" cy="57" r="5" /></>,
};
