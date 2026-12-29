// Hình minh hoạ và hình bìa của Vi mô 2.
import type { ReactNode } from 'react';
import type { Pic } from '../../types';

const Ax = ({ x, y = 0 }: { x: number; y?: number }) => <path className="ax" d={`M${x + 16} ${y + 24}V${y + 124}H${x + 216}`} />;
export const PICS: Record<string, Pic> = {
  fourkinds: { alt: 'Bốn khung đường bàng quan. Cobb–Douglas: cong đều. Thay thế hoàn hảo: đường thẳng. Bổ sung hoàn hảo: gãy vuông góc. Tựa tuyến tính: các đường cùng hình, chỉ dời lên dời xuống.', box: '0 0 480 330', body: <>
    <Ax x={0} /><path className="s c2 mid" d="M34 40Q44 100 190 114" /><path className="s c2" d="M64 28Q78 78 204 92" /><text className="b" x="16" y="152">Cobb–Douglas</text>
    <Ax x={250} /><path className="s c2 mid" d="M266 66 354 124" /><path className="s c2" d="M266 34 402 124" /><text className="b" x="266" y="152">Thay thế hoàn hảo</text>
    <Ax x={0} y={164} /><path className="s c2 mid" d="M60 196V264H206" /><path className="s c2" d="M104 190V232H206" /><text className="b" x="16" y="316">Bổ sung hoàn hảo</text>
    <Ax x={250} y={164} /><path className="s c2 mid" d="M282 212Q304 262 440 278" /><path className="s c2" d="M282 178Q304 228 440 244" /><path className="gd" d="M330 218V288" /><text className="sm" x="338" y="212">cùng độ dốc</text><text className="b" x="266" y="316">Tựa tuyến tính</text></> },
  kink: { alt: 'Đường ngân sách của gói dữ liệu gãy tại 10 GB: trước đó thoải vì giá 1 đô mỗi GB, sau đó dốc vì giá 3 đô. Đường bàng quan chạm đúng chỗ gãy.', box: '0 0 480 230', body: <>
    <path className="ax" d="M50 20V190H440" /><path className="s c1" d="M50 60 210 100 300 190" /><path className="s c2" d="M130 34Q160 84 210 100T390 128" /><circle className="fl c2" cx="210" cy="100" r="9" /><path className="gd" d="M210 100V190" />
    <text className="mid-t" x="210" y="210">10 GB</text><text x="70" y="118">$1 mỗi GB</text><text x="274" y="162">$3 mỗi GB</text><text className="b" x="226" y="82">nhiều người dừng ở đây</text><text className="sm end" x="440" y="210">Dữ liệu</text><text className="sm" x="10" y="14">Tiền còn lại</text></> },
  dualmap: { alt: 'Sơ đồ bốn hàm nối nhau. Bài vui nhất cho cầu Marshall và V. Bài rẻ nhất cho cầu Hicks và e. V và e đảo ngược nhau. Roy đi từ V về Marshall, Shephard đi từ e về Hicks, Slutsky nối hai loại cầu.', box: '0 0 480 260', body: <>
    <rect className="fl c1" x="10" y="36" width="170" height="54" rx="8" /><rect className="fl c1" x="10" y="160" width="170" height="54" rx="8" /><rect className="fl c3" x="300" y="36" width="170" height="54" rx="8" /><rect className="fl c3" x="300" y="160" width="170" height="54" rx="8" />
    <text className="b mid-t" x="95" y="20">Vui nhất với M</text><text className="b mid-t" x="385" y="20">Rẻ nhất để vui u</text>
    <text className="mid-t" x="95" y="68">Cầu Marshall x</text><text className="mid-t" x="385" y="68">Cầu Hicks h</text><text className="mid-t" x="95" y="192">Vui tối đa V</text><text className="mid-t" x="385" y="192">Chi ít nhất e</text>
    <path className="arr" d="M95 156V96M95 96l-5 9M95 96l5 9" /><text x="106" y="130">Roy</text><path className="arr" d="M385 156V96M385 96l-5 9M385 96l5 9" /><text className="end" x="374" y="130">Shephard</text>
    <path className="arr" d="M186 63H294M186 63l9-5M186 63l9 5M294 63l-9-5M294 63l-9 5" /><text className="mid-t" x="240" y="52">Slutsky</text><path className="arr" d="M186 187H294M186 187l9-5M186 187l9 5M294 187l-9-5M294 187l-9 5" /><text className="mid-t" x="240" y="176">đảo nhau</text><text className="sm mid-t" x="240" y="244">Biết một ô là đi được tới ba ô kia</text></> },
  voucher: { alt: 'Hai đường ngân sách trùng nhau ở phần nhiều thức ăn. Với phiếu 60 đô, phần ngân sách ứng với ăn ít hơn 60 đô bị cắt ngang. Nhà Ben muốn điểm nằm trong phần bị cắt nên phải dừng ở góc.', box: '0 0 480 240', body: <>
    <path className="ax" d="M56 14V200H440" /><path className="s c1 dash" d="M56 40 176 100" /><path className="s c1" d="M56 100H176L376 200" /><path className="gd" d="M176 100V200" />
    <circle className="fl c2" cx="136" cy="80" r="8" /><circle className="fl bad" cx="176" cy="100" r="8" /><circle className="fl c3" cx="256" cy="140" r="8" />
    <text x="150" y="70">Ben muốn: ăn $40</text><text x="192" y="98">Ben phải dừng ở $60</text><text x="270" y="138">Anna: ăn $80</text><text className="mid-t" x="176" y="220">$60</text><text className="sm end" x="440" y="220">Thức ăn</text><text className="sm" x="4" y="104">$100</text><text className="sm" x="4" y="44">$160</text><text className="sm" x="64" y="18">Thứ khác</text><text className="sm" x="70" y="122">có phiếu</text></> },
  box: { alt: 'Hộp vuông 10 bánh nhân 10 táo. Phần của Anna đo từ góc dưới trái: 8 bánh, 4 táo. Phần của Ben đo từ góc trên phải: 2 bánh, 6 táo. Cùng một điểm.', box: '0 0 480 280', body: <>
    <rect className="ax" x="110" y="34" width="260" height="200" /><rect className="fl c1" x="110" y="154" width="208" height="80" /><rect className="fl c2" x="318" y="34" width="52" height="120" /><circle className="fl bad" cx="318" cy="154" r="8" /><path className="gd" d="M110 154H370M318 34V234" />
    <text className="b end" x="102" y="250">Anna</text><text className="b" x="378" y="30">Ben</text><text className="mid-t" x="214" y="254">8 bánh</text><text className="end" x="102" y="198">4 táo</text><text className="mid-t" x="344" y="24">2 bánh</text><text x="378" y="98">6 táo</text><text x="196" y="142">điểm lúc đầu</text><text className="sm mid-t" x="240" y="274">rộng 10 bánh, cao 10 táo</text></> },
  trade: { alt: 'Đường giới hạn khả năng sản xuất hình cung. Tự cung tự cấp dừng ở (7,07; 7,07). Mở cửa thì sản xuất ở (8; 6) và tiêu dùng ở (6,25; 8,33), nằm ngoài đường giới hạn.', box: '0 0 480 270', body: <>
    <path className="ax" d="M60 14V230H440" /><path className="s c1" d="M60 30A200 200 0 0 1 260 230" /><path className="s c4" d="M155.5 24 310 230" />
    <circle className="fl c1" cx="201.4" cy="88.6" r="7" /><circle className="fl c2" cx="220" cy="110" r="8" /><circle className="fl c3" cx="185" cy="63.3" r="8" />
    <text x="236" y="114">làm ở đây: 8 cá, 6 dừa</text><text x="200" y="58">ăn ở đây: 6,25 cá, 8,33 dừa</text><text x="236" y="88">tự cung tự cấp</text><path className="gd" d="M208 88H232" /><text className="sm" x="318" y="214">giá thế giới</text><text className="sm end" x="440" y="250">Cá</text><text className="sm" x="20" y="24">Dừa</text></> },
  tree: { alt: 'Cây trò chơi. Anna chọn ở ngoài: Anna 0, Ben 5. Anna vào, Ben đánh: cả hai âm 1. Anna vào, Ben chung sống: mỗi bên 2.', box: '0 0 480 250', body: <>
    <path className="tk" d="M70 120 200 50M70 120 200 180M200 180 350 130M200 180 350 220" /><circle className="fl c1" cx="70" cy="120" r="12" /><circle className="fl c2" cx="200" cy="180" r="12" />
    <text className="b mid-t" x="52" y="98">Anna</text><text className="b mid-t" x="196" y="214">Ben</text><text x="78" y="68">ở ngoài</text><text x="86" y="172">vào</text><text x="242" y="144">đánh</text><text x="232" y="232">chung sống</text>
    <text x="210" y="54">Anna 0 · Ben 5</text><text x="360" y="128">−1 · −1</text><text className="b" x="360" y="226">2 · 2</text><path className="s c3" d="M212 184 344 218" /></> },
  hotelling: { alt: 'Bãi biển dài 1 km với hai xe kem ở hai đầu. Khách ở giữa bãi thấy hai xe ngang nhau. Chi phí của khách tăng dần theo quãng đường, hai đường chi phí cắt nhau ở giữa.', box: '0 0 480 220', body: <>
    <path className="ax" d="M50 180H430" /><path className="s c1" d="M50 130 430 30" /><path className="s c2" d="M430 130 50 30" /><path className="gd" d="M240 80V180" /><path className="tk" d="M50 130V180M430 130V180" />
    <text className="b mid-t" x="56" y="204">Xe 1</text><text className="b mid-t" x="424" y="204">Xe 2</text><text className="mid-t" x="240" y="204">khách đứng giữa</text><text className="mid-t" x="240" y="60">giá + công đi</text><text className="sm" x="60" y="164">giá kem</text><text className="sm end" x="420" y="164">giá kem</text><text className="sm mid-t" x="145" y="150">mua xe 1</text><text className="sm mid-t" x="335" y="150">mua xe 2</text></> },
  cycle: { alt: 'Ba lựa chọn xếp thành vòng tròn: công viên thắng đường, đường thắng trường, trường thắng công viên, trận nào cũng 2 phiếu chống 1.', box: '0 0 480 210', body: <>
    <rect className="fl c3" x="170" y="14" width="140" height="42" rx="8" /><rect className="fl c1" x="320" y="146" width="140" height="42" rx="8" /><rect className="fl c2" x="20" y="146" width="140" height="42" rx="8" />
    <text className="b mid-t" x="240" y="40">Công viên</text><text className="b mid-t" x="390" y="172">Đường</text><text className="b mid-t" x="90" y="172">Trường</text>
    <path className="arr" d="M300 62 372 138M372 138l-11-5M372 138l-4-11" /><path className="arr" d="M314 167H168M168 167l10-5M168 167l10 5" /><path className="arr" d="M106 138 178 62M178 62l-11 5M178 62l-4 11" />
    <text x="350" y="100">thắng 2–1</text><text className="mid-t" x="240" y="156">thắng 2–1</text><text className="end" x="130" y="100">thắng 2–1</text></> },
};

const A = 'M16 8V84H112';
export const COVERS: Record<number, ReactNode> = {
  1: <><path className="ax" d={A} /><path className="s c2" d="M22 34C26 62 44 76 72 80" /><path className="s c2" d="M38 20C42 52 62 66 96 70" /><path className="s c2" d="M58 12C62 38 80 50 108 54" /><circle cx="68" cy="37" r="5" /></>,
  2: <><path className="ax" d={A} /><path className="a c1" d="M16 24V84H70Z" /><path className="s c1" d="M16 24 70 84" /><path className="s c2" d="M44 30C50 60 60 78 104 82" /><circle cx="68" cy="81" r="5" /></>,
  3: <><path className="ax" d={A} /><path className="s c1" d="M26 12C34 54 60 68 110 74" /><path className="s c3" d="M34 10C40 50 52 66 76 82" /><circle cx="51" cy="56" r="5" /></>,
  4: <><path className="ax" d={A} /><path className="s" d="M16 16 46 84" /><path className="s c1" d="M16 16 110 78" /><path className="s c1 dash" d="M16 44 78 84" /><circle cx="32" cy="50" r="4" /><circle cx="48" cy="64" r="4" /><circle cx="70" cy="51" r="4" /></>,
  5: <><path className="ax" d={A} /><path className="s c1" d="M34 82C74 72 92 56 86 40C80 26 64 18 52 12" /><path className="gd" d="M16 47H87V84" /><circle cx="87" cy="47" r="5" /></>,
  6: <><path className="ax" d={A} /><path className="s c2" d="M18 82C28 40 60 20 110 14" /><path className="s dash" d="M30 54 96 16" /><circle cx="63" cy="35" r="5" /><circle cx="46" cy="35" r="5" /></>,
  7: <><path className="ax" d={A} /><path className="s c2" d="M26 12C32 54 56 72 110 76" /><path className="s c1" d="M16 32 82 84" /><circle cx="50" cy="59" r="5" /></>,
  8: <><path className="ax" d={A} /><path className="s c1" d="M20 14 108 72" /><path className="s c2" d="M18 82 70 12" /><path className="s c2 mid" d="M18 82 108 26" /><path className="s dash" d="M16 60H112" /><circle cx="52" cy="36" r="5" /><circle cx="78" cy="45" r="5" /></>,
  9: <><rect className="ax" x="14" y="10" width="98" height="78" /><path className="a c3" d="M36 38C46 58 66 68 88 66C82 46 60 32 36 38Z" /><path className="s c1" d="M30 16C36 52 62 68 104 68" /><path className="s c2" d="M22 36C60 30 88 50 94 82" /><circle cx="63" cy="51" r="5" /></>,
  10: <><path className="ax" d={A} /><path className="a c1" d="M16 40V84H50V64Z" /><path className="a c3" d="M50 34V84H100Z" /><path className="s c1" d="M16 40 76 84" /><path className="s c3" d="M16 10 104 84" /></>,
  11: <><path className="s" d="M18 48 58 22M18 48 58 74M58 74 100 56M58 74 100 90" /><path className="s c3" d="M18 48 58 74 100 90" /><circle cx="18" cy="48" r="6" /><circle cx="58" cy="74" r="6" /><circle cx="100" cy="90" r="4" /></>,
  12: <><path className="ax" d={A} /><path className="s c1" d="M28 12 66 84" /><path className="s c2" d="M16 42 110 78" /><circle cx="50" cy="55" r="5" /></>,
  13: <><path className="ax" d={A} /><path className="s c1" d="M16 14 110 46" /><path className="s c2" d="M16 14 80 84" /><path className="s dash" d="M16 50H112" /><circle cx="49" cy="50" r="5" /></>,
  14: <><path className="ax" d={A} /><path className="s c3" d="M18 10 70 70H104" /><path className="s c1" d="M18 48 60 82" /><path className="s c1 mid" d="M18 60 46 82" /><path className="s c2" d="M16 42H112" /><circle cx="46" cy="42" r="5" /></>,
};
