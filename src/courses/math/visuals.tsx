// Hình minh hoạ và hình bìa của môn Toán.
import type { ReactNode } from 'react';
import type { Pic } from '../../types';

export const PICS: Record<string, Pic> = {
  inverse: { alt: 'Cùng một đường cầu đọc hai chiều: từ giá 20 sang lượng 60, hoặc từ lượng 60 sang giá 20.', box: '0 0 480 220', body: <>
    <path className="ax" d="M54 20V180H440" /><path className="s c1" d="M54 40 404 180" /><path className="gd" d="M54 124H264V180" /><circle className="fl c1" cx="264" cy="124" r="8" />
    <text className="end" x="46" y="129">20</text><text className="mid-t" x="264" y="200">60</text><text className="sm" x="62" y="20">Giá</text><text className="sm end" x="440" y="200">Lượng</text>
    <path className="arr" d="M80 112H130M130 112l-9-5M130 112l-9 5" /><text x="70" y="150">hỏi lượng</text><path className="arr" d="M282 168V138M282 138l-5 9M282 138l5 9" /><text x="296" y="116">hỏi giá</text></> },
  logscale: { alt: 'Hai khung cạnh nhau. Bên trái thang thường: tăng 5 phần trăm mỗi năm thành đường cong vọt lên. Bên phải thang logarit: cùng dữ liệu thành đường thẳng.', box: '0 0 480 210', body: <>
    <path className="ax" d="M44 24V160H220" /><path className="s c1" d="M44 145C120 140 180 105 214 25" /><text className="b" x="44" y="190">Thang thường</text><text className="sm end" x="38" y="150">1</text><text className="sm end" x="38" y="98">4</text><text className="sm end" x="38" y="30">8</text>
    <path className="ax" d="M294 24V160H470" /><path className="s c1" d="M294 145 464 25" /><text className="b" x="294" y="190">Thang log</text><text className="sm end" x="288" y="150">1</text><text className="sm end" x="288" y="110">2</text><text className="sm end" x="288" y="70">4</text><text className="sm end" x="288" y="30">8</text></> },
  square: { alt: 'Hình vuông cạnh x được nới thêm một chút h: mọc ra hai dải x nhân h và một góc rất nhỏ h nhân h.', box: '0 0 480 210', body: <>
    <rect className="fl c1" x="30" y="50" width="130" height="130" /><rect className="fl c2" x="160" y="50" width="26" height="130" /><rect className="fl c2" x="30" y="24" width="130" height="26" /><rect className="fl bad" x="160" y="24" width="26" height="26" />
    <text className="b mid-t" x="95" y="120">x²</text><text className="mid-t" x="95" y="42">x·h</text><text className="mid-t" x="95" y="200">cạnh x</text><text className="mid-t" x="174" y="200">h</text>
    <text x="214" y="60">Hai dải: 2 · x · h</text><text x="214" y="90">Góc nhỏ: h · h</text><text className="sm" x="214" y="124">h = 0,01 thì góc chỉ 0,0001</text><text className="sm" x="214" y="146">nên bỏ qua được</text></> },
  slopes: { alt: 'Khung trên là doanh thu hình vòm, khung dưới là độ dốc của nó. Doanh thu đi lên thì độ dốc dương, ở đỉnh độ dốc bằng 0, đi xuống thì âm.', box: '0 0 480 290', body: <>
    <path className="ax" d="M54 16V136H440" /><path className="s c1" d="M54 136Q234 -80 414 136" /><path className="gd" d="M234 28V274" /><text className="b" x="62" y="22">Doanh thu</text>
    <path className="tk" d="M196 28H272" /><text x="282" y="26">dốc 0</text>
    <path className="ax" d="M54 160V274M54 214H440" /><path className="s c4" d="M54 172 414 256" /><text className="b" x="66" y="162">Độ dốc (đạo hàm)</text><text x="90" y="208">dương</text><text x="350" y="206">âm</text></> },
  product: { alt: 'Doanh thu là hình chữ nhật giá nhân lượng. Bán thêm một chút: được thêm dải bên phải, nhưng mất dải trên cùng vì phải hạ giá.', box: '0 0 480 210', body: <>
    <path className="ax" d="M50 14V170H300" /><rect className="fl c1" x="50" y="62" width="150" height="108" /><rect className="fl bad" x="50" y="40" width="150" height="22" /><rect className="fl c3" x="200" y="62" width="34" height="108" />
    <text className="b mid-t" x="125" y="122">giữ nguyên</text><text className="mid-t" x="125" y="190">Q</text><text className="mid-t" x="217" y="190">ΔQ</text><text className="end" x="42" y="110">P</text>
    <text x="256" y="56">Mất: Q × phần hạ giá</text><path className="arr" d="M250 51H206" /><text x="256" y="120">Được: P × ΔQ</text><path className="arr" d="M250 115H238" /></> },
  concave: { alt: 'Bên trái hàm lõm hình vòm, các đường dốc xoay từ lên sang xuống. Bên phải hàm lồi hình bát, các đường dốc xoay từ xuống sang lên.', box: '0 0 480 200', body: <>
    <path className="s c3" d="M30 150C70 10 170 10 210 150" /><path className="tk" d="M50.8 92 88 50.3M90 45H150M152 50.3 189.2 92" /><text className="b mid-t" x="120" y="176">Lõm: f″ &lt; 0</text><text className="sm mid-t" x="120" y="196">dốc giảm dần</text>
    <path className="s c2" d="M270 30C310 170 410 170 450 30" /><path className="tk" d="M290.8 88 328 129.7M330 135H390M392 129.7 429.2 88" /><text className="b mid-t" x="360" y="176">Lồi: f″ &gt; 0</text><text className="sm mid-t" x="360" y="196">dốc tăng dần</text></> },
  gradient: { alt: 'Ba đường mức như bản đồ núi. Mũi tên gradient đi thẳng góc với đường mức, về phía cao hơn.', box: '0 0 480 220', body: <>
    <path className="ax" d="M50 14V184H420" /><path className="s c1 lo" d="M70 40Q84 150 250 170" /><path className="s c1 mid" d="M120 30Q136 120 320 142" /><path className="s c1" d="M180 22Q196 86 390 108" />
    <circle className="fl c2" cx="162" cy="93" r="8" /><path className="arr" d="M162 93 206 46M206 46l-13 4M206 46l-3 13" /><text className="b" x="226" y="44">gradient: lên nhanh nhất</text><path className="tk" d="M136 68 190 119" /><text x="250" y="70">vạch kia: cao như cũ</text><text className="sm" x="256" y="176">60</text><text className="sm" x="326" y="146">120</text><text className="sm" x="396" y="112">180</text></> },
  mrs: { alt: 'Trên một đường mức, đi sang phải thêm dx thì phải đi xuống dy để giữ nguyên hữu dụng.', box: '0 0 480 220', body: <>
    <path className="ax" d="M70 14V184H440" /><path className="s c2" d="M100 24Q120 150 410 168" /><path className="tk" d="M148 104V143H222" /><circle className="fl c1" cx="148" cy="104" r="7" /><circle className="fl c1" cx="222" cy="143" r="7" />
    <text className="end" x="140" y="140">bớt dy</text><text className="mid-t" x="186" y="164">thêm dx</text><text className="b" x="250" y="56">Được: (∂U/∂x) · dx</text><text className="b" x="250" y="82">Mất: (∂U/∂y) · dy</text><text className="sm" x="250" y="106">bằng nhau thì vui như cũ</text><text className="sm end" x="440" y="204">x</text><text className="sm" x="78" y="18">y</text></> },
  shadow: { alt: 'Trần công suất là một bức tường. Tường chặn trước đỉnh thì nới tường có giá trị. Tường nằm sau đỉnh thì nới tường vô ích.', box: '0 0 480 210', body: <>
    <path className="ax" d="M30 20V160H220" /><path className="s c3" d="M30 150Q120 -70 210 150" /><path className="s bad" d="M75 24V160" /><circle className="fl c1" cx="75" cy="68" r="8" /><text className="b" x="30" y="184">Tường chặn: λ &gt; 0</text><text className="sm" x="30" y="203">nới ra thì lãi thêm</text>
    <path className="ax" d="M270 20V160H460" /><path className="s c3" d="M270 150Q360 -70 450 150" /><path className="s bad" d="M414 24V160" /><circle className="fl c1" cx="360" cy="40" r="8" /><text className="b" x="270" y="184">Không chạm: λ = 0</text><text className="sm" x="270" y="203">nới ra cũng vậy</text></> },
  vector: { alt: 'Hai mũi tên cộng nối đuôi: giỏ của Anna 3 táo 1 bánh cộng giỏ của Ben 1 táo 2 bánh thành giỏ chung 4 táo 3 bánh.', box: '0 0 480 220', body: <>
    <path className="ax" d="M50 14V184H400" /><path className="s c1" d="M50 184 260 134M260 134l-14-3M260 134l-12 9" /><path className="s c2" d="M260 134 330 34M330 34l-12 8M330 34l0 14" /><path className="s c3 dash" d="M50 184 330 34" />
    <text x="170" y="178">Anna (3; 1)</text><text x="308" y="98">Ben (1; 2)</text><text className="b end" x="206" y="84">Chung (4; 3)</text><text className="sm end" x="400" y="204">táo</text><text className="sm" x="58" y="18">bánh</text></> },
  cases: { alt: 'Ba khung. Hai đường cắt nhau: một nghiệm. Hai đường song song: không có nghiệm. Hai đường trùng nhau: vô số nghiệm.', box: '0 0 480 170', body: <>
    <path className="ax" d="M20 14V120H140M180 14V120H300M340 14V120H460" /><path className="s c1" d="M28 24 132 112" /><path className="s c2" d="M28 104 132 30" /><circle className="fl c3" cx="76" cy="67" r="9" /><path className="s c1" d="M188 24 292 88" /><path className="s c2" d="M188 52 292 116" /><path className="s c1" d="M348 30 452 106" /><path className="s c2 dash" d="M348 30 452 106" />
    <text className="b mid-t" x="80" y="146">1 nghiệm</text><text className="b mid-t" x="240" y="146">0 nghiệm</text><text className="b mid-t" x="400" y="146">vô số</text></> },
  decay: { alt: 'Hai đường theo thời gian: một đường bám dần lên mức dừng từ dưới, một đường hạ dần từ trên xuống. Cách càng xa đổi càng nhanh.', box: '0 0 480 210', body: <>
    <path className="ax" d="M50 14V180H440" /><path className="gd" d="M50 96H430" /><path className="s c1" d="M50 164C110 106 230 100 430 98" /><path className="s c2" d="M50 28C110 86 230 92 430 94" /><text className="end" x="44" y="101">y*</text><text x="124" y="150">thấp hơn y*: đi lên</text><text x="124" y="54">cao hơn y*: đi xuống</text><text className="sm end" x="440" y="200">thời gian</text></> },
};

const AX = <path className="ax" d="M16 8V84H112" />;
export const COVERS: Record<number, ReactNode> = {
  1: <>{AX}<path className="s c2" d="M16 74 108 50" /><path className="s c1" d="M16 74C60 70 90 52 104 12" /></>,
  2: <>{AX}<path className="s c1" d="M18 82C40 30 74 20 108 22" /><path className="s c4" d="M24 61 82 11" /><circle cx="50" cy="38" r="5" /></>,
  3: <>{AX}<rect className="a c1" x="16" y="40" width="54" height="44" /><rect className="a bad" x="16" y="28" width="54" height="12" /><rect className="a c3" x="70" y="40" width="16" height="44" /><path className="s c1" d="M16 5 105 57" /></>,
  4: <>{AX}<path className="s c1" d="M16 72C56 68 82 48 98 10" /><path className="s c4" d="M46 82 104 26" /><circle cx="73" cy="55" r="5" /></>,
  5: <>{AX}<path className="s c3" d="M18 80Q62 -36 106 80" /><path className="s c4" d="M40 22H84" /><circle cx="62" cy="22" r="5" /></>,
  6: <>{AX}<path className="a c1" d="M20 84V56H34V84ZM38 84V40H52V84ZM56 84V30H70V84ZM74 84V25H88V84ZM92 84V22H106V84Z" /><path className="s c3" d="M16 16H110" /></>,
  7: <>{AX}<path className="a c2" d="M16 84V64C44 60 66 46 84 27V84Z" /><path className="s c2" d="M16 64C44 60 74 42 98 10" /></>,
  8: <><ellipse className="s c1" cx="62" cy="49" rx="48" ry="36" /><ellipse className="s c1" cx="66" cy="46" rx="31" ry="23" /><ellipse className="s c2" cx="70" cy="43" rx="14" ry="10" /><circle cx="70" cy="43" r="4" /></>,
  9: <>{AX}<path className="s c2" d="M24 12C30 56 60 72 108 76" /><path className="s c4" d="M22 30 74 84" /><circle cx="46" cy="55" r="5" /></>,
  10: <><path className="s c1" d="M12 20Q62 60 112 20M12 78Q62 38 112 78" /><path className="s bad" d="M30 10Q58 49 30 88M94 10Q66 49 94 88" /><circle cx="62" cy="49" r="5" /></>,
  11: <>{AX}<path className="a c1" d="M16 18 100 84H16Z" /><path className="s c1" d="M16 18 100 84" /><path className="s c2" d="M32 8C34 44 74 58 110 60" /><circle cx="54" cy="47" r="5" /></>,
  12: <><path className="a c3" d="M24 80 78 62 104 18 50 36Z" /><path className="s c1" d="M24 80 78 62" /><path className="s c2" d="M24 80 50 36" /><circle cx="24" cy="80" r="5" /></>,
  13: <><path className="s c1" d="M24 12H14V86H24M100 12H110V86H100" /><path className="a c2" d="M28 18H46V36H28ZM53 40H71V58H53ZM78 62H96V80H78Z" /><path className="a c1" d="M53 18H71V36H53ZM78 18H96V36H78ZM78 40H96V58H78Z" /></>,
  14: <>{AX}<path className="s dash" d="M16 44H110" /><path className="s c1" d="M16 80 32 20 48 62 64 33 80 50 96 41 108 45" /><circle cx="16" cy="80" r="4" /></>,
};
