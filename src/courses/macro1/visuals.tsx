// Hình minh hoạ và hình bìa của Vĩ mô 1. Đường số liệu thật vẽ từ FRED và World Bank, tải tháng 12/2026.
import type { ReactNode } from 'react';
import type { Pic } from '../../types';

const Axes = ({ x = 0, w = 200, h = 150 }: { x?: number; w?: number; h?: number }) => <path className="ax" d={`M${x + 24} 22V${h}H${x + w}`} />;
/** Trục thời gian: nhãn ở các năm đã cho, vạch ngang ở các mức đã cho. */
const Years = ({ from, to, right, years, max, levels }: { from: number; to: number; right: number; years: number[]; max: number; levels: [number, string][] }) => <>
  <path className="ax" d={`M40 20V190H${right}`} />
  {years.map((y) => <text key={y} className="sm mid-t" x={40 + ((y - from) / (to - from)) * (right - 40)} y="212">{y}</text>)}
  {levels.map(([v, s]) => <g key={v}><path className="gd" d={`M40 ${190 - (v / max) * 165}H${right}`} /><text className="sm end" x="35" y={195 - (v / max) * 165}>{s}</text></g>)}
</>;
const Box = ({ x, y, w, h = 44, tone, name, sub }: { x: number; y: number; w: number; h?: number; tone: string; name: string; sub?: string }) => <g>
  <rect className={`fl ${tone}`} style={tone === 'c4' ? { fill: 'var(--c4)' } : undefined} x={x} y={y} width={w} height={h} rx="7" /><text className="b mid-t" x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 5)}>{name}</text>{sub && <text className="sm mid-t" x={x + w / 2} y={y + h / 2 + 16}>{sub}</text>}
</g>;

export const PICS: Record<string, Pic> = {
  circular: { alt: 'Vòng tròn kinh tế. Hộ gia đình trả tiền mua hàng cho hãng. Hãng trả lương và lãi lại cho hộ gia đình. Hai dòng tiền bằng nhau.', box: '0 0 480 200', body: <>
    <Box x={14} y={72} w={130} h={56} tone="c1" name="Hộ gia đình" /><Box x={336} y={72} w={130} h={56} tone="c2" name="Hãng" />
    <path className="arr" d="M84 66C130 20 350 20 396 62M396 62l-14-5M396 62l1-15M396 134C350 180 130 180 84 138M84 138l14 5M84 138l-1 15" />
    <text className="b mid-t" x="240" y="60">Tiền mua hàng $100</text><text className="b mid-t" x="240" y="148">Lương và lãi $100</text></> },
  labour: { alt: 'Mỹ, tháng 11 năm 2026: 275,8 triệu người từ 16 tuổi. 163,6 triệu đang làm, 6,9 triệu thất nghiệp, 105,3 triệu đứng ngoài lực lượng lao động.', box: '0 0 480 196', body: <>
    <Box x={90} y={6} w={300} tone="c3" name="Từ 16 tuổi: 275,8 triệu" /><path className="ax" d="M170 50V74M390 50V74" />
    <Box x={8} y={74} w={300} tone="c1" name="Lực lượng lao động: 170,5" /><Box x={318} y={74} w={154} h={112} tone="bad" name="Đứng ngoài" sub="105,3 triệu" />
    <path className="ax" d="M80 118V136M234 118V136" /><Box x={8} y={136} w={144} h={50} tone="c1" name="Có việc" sub="163,6 triệu" /><Box x={164} y={136} w={144} h={50} tone="c2" name="Thất nghiệp" sub="6,9 triệu" /></> },
  mint: { alt: 'Trước khi vay, ngân hàng có dự trữ 20, nợ tiền gửi 10 và vốn chủ 10. Sau khi cho Anna vay 5, hai bên cùng tăng 5: thêm khoản cho vay, thêm tiền gửi.', box: '0 0 480 216', body: <>
    <text className="b" x="10" y="20">Trước</text><text className="b" x="262" y="20">Sau khi Anna vay 5</text>
    <text className="sm" x="10" y="44">Có</text><text className="sm" x="112" y="44">Nợ</text><text className="sm" x="262" y="44">Có</text><text className="sm" x="372" y="44">Nợ</text>
    <Box x={10} y={90} w={94} h={120} tone="c4" name="Dự trữ 20" /><Box x={112} y={90} w={102} h={58} tone="c1" name="Tiền gửi 10" /><Box x={112} y={152} w={102} h={58} tone="c3" name="Vốn chủ 10" />
    <Box x={262} y={54} w={102} h={32} tone="c2" name="Cho vay 5" /><Box x={262} y={90} w={102} h={120} tone="c4" name="Dự trữ 20" /><Box x={372} y={54} w={102} h={94} tone="c1" name="Tiền gửi 15" /><Box x={372} y={152} w={102} h={58} tone="c3" name="Vốn chủ 10" />
    <path className="arr" d="M224 134H250M250 134l-9-6M250 134l-9 6" /></> },
  uspi: { alt: 'Lạm phát và thất nghiệp ở Mỹ, trung bình năm, 1960 tới 2025. Lạm phát lên tới 13,5% năm 1980 rồi hạ. Thất nghiệp lên gần 10% năm 1982. Năm 2022 lạm phát lên lại 8%.', box: '0 0 480 224', body: <>
    <Years from={1960} to={2025} right={460} years={[1960, 1980, 2000, 2020]} max={15} levels={[[5, '5%'], [10, '10%']]} />
    <path className="s c1" style={{ strokeWidth: 2 }} d="M40 129 46 116 53 129 59 128 66 133 72 140 79 148 85 148 92 151 98 152 105 135 111 125 118 128 124 137 130 128 137 97 143 105 150 112 156 123 163 126 169 111 176 106 182 83 189 84 195 107 202 111 208 113 214 122 221 130 227 132 234 128 240 115 247 108 253 114 260 123 266 128 273 131 279 136 286 140 292 144 298 146 305 138 311 126 318 124 324 129 331 134 337 139 344 139 350 126 357 88 363 84 370 92 376 101 382 109 389 122 395 132 402 136 408 142 415 147 421 150 428 101 434 131 441 150 447 150 454 146 460 143" /><path className="s c2" style={{ strokeWidth: 2 }} d="M40 174 46 178 53 177 59 176 66 176 72 173 79 157 85 159 92 143 98 130 105 126 111 143 118 154 124 122 130 68 137 89 143 127 150 118 156 106 163 66 169 41 176 76 182 123 189 155 195 143 202 151 208 169 214 150 221 145 227 137 234 131 240 143 247 157 253 158 260 161 266 159 273 158 279 164 286 173 292 166 298 153 305 159 311 173 318 165 324 161 331 153 337 155 344 159 350 148 357 194 363 172 370 155 376 167 382 174 389 172 395 189 402 176 408 167 415 163 421 170 428 176 434 138 441 102 447 145 454 158 460 161" />
    <text className="b" x="182" y="38">Lạm phát</text><path className="gd" d="M179 36 172 40" /><text className="b" x="206" y="100">Thất nghiệp</text></> },
  pcshift: { alt: 'Hai đường Phillips dốc xuống. Khi dân đoán lạm phát 2%, đường thấp. Khi dân đoán 4%, cả đường dịch lên. Ở thất nghiệp tự nhiên, lạm phát đúng bằng mức dân đoán.', box: '0 0 480 232', body: <>
    <Axes w={400} h={196} /><path className="s c2 mid" d="M60 84 330 188" /><path className="s c2" d="M60 24 330 128" /><path className="gd" d="M195 22V196M24 136H195M24 76H195" />
    <circle cx="195" cy="136" r="5" /><circle cx="195" cy="76" r="5" /><text className="end sm" x="20" y="141">2</text><text className="end sm" x="20" y="81">4</text>
    <text x="338" y="133">dân đoán 4%</text><text x="338" y="186">dân đoán 2%</text><path className="arr" d="M112 98V54M112 54l-5 9M112 54l5 9" /><text className="sm mid-t" x="195" y="214">uₙ = 5%</text><text className="sm end" x="400" y="214">Thất nghiệp</text><text className="sm" x="4" y="14">Lạm phát (%)</text></> },
  debtus: { alt: 'Nợ công liên bang Mỹ so với GDP, 1966 tới 2025. Giảm còn 31% giữa thập niên 1970, khoảng 62% năm 2007, vọt lên sau 2008 và năm 2020, khoảng 120% năm 2025.', box: '0 0 480 224', body: <>
    <Years from={1966} to={2025} right={460} years={[1970, 1990, 2010, 2025]} max={140} levels={[[50, '50'], [100, '100']]} />
    <path className="s c3" d="M40 143 47 144 54 146 61 148 68 149 76 149 83 150 90 152 97 153 104 152 111 151 118 151 125 152 133 153 140 153 147 154 154 151 161 147 168 145 175 141 182 136 189 133 197 132 204 131 211 127 218 121 225 117 232 115 239 114 246 114 254 114 261 116 268 118 275 120 282 124 289 125 296 123 303 121 311 119 318 118 325 118 332 117 339 111 346 95 353 85 360 79 367 74 375 72 382 71 389 72 396 67 403 69 410 68 417 67 424 46 432 48 439 51 446 51 453 49 460 48" /><text className="sm mid-t" x="104" y="172">31%</text><text className="sm end" x="334" y="106">2008: khủng hoảng</text><text className="sm end" x="418" y="38">2020: Covid</text><text className="b" x="52" y="40">Nợ công Mỹ (% GDP)</text></> },
  korea: { alt: 'GDP thực mỗi người của Hàn Quốc và Ghana. Năm 1960 đều khoảng 1.000 đô. Năm 2024 Hàn Quốc khoảng 37.000 đô, Ghana khoảng 2.200 đô.', box: '0 0 480 224', body: <>
    <Years from={1960} to={2024} right={440} years={[1960, 1980, 2000, 2020]} max={40000} levels={[[10000, '10'], [20000, '20'], [30000, '30']]} />
    <path className="s c1" d="M40 186 46 186 52 186 59 185 65 185 71 185 78 184 84 184 90 183 96 182 102 182 109 181 115 181 121 179 128 179 134 178 140 176 146 175 152 174 159 172 165 173 171 172 178 171 184 168 190 166 196 165 202 162 209 159 215 155 221 153 228 150 234 146 240 144 246 141 252 137 259 133 265 129 271 125 278 129 284 122 290 117 296 114 302 108 309 106 315 102 321 99 328 94 334 89 340 87 346 87 352 80 359 77 365 75 371 71 378 68 384 66 390 62 396 58 402 54 409 52 415 53 421 46 428 42 434 40 440 37" /><path className="s c2" d="M40 185 46 185 52 185 59 185 65 185 71 185 78 186 84 186 90 186 96 186 102 185 109 185 115 185 121 185 128 185 134 186 140 186 146 186 152 186 159 186 165 186 171 187 178 187 184 187 190 187 196 187 202 187 209 187 215 187 221 186 228 186 234 186 240 186 246 186 252 186 259 186 265 186 271 186 278 186 284 186 290 186 296 186 302 186 309 186 315 185 321 185 328 185 334 185 340 185 346 185 352 184 359 184 365 183 371 183 378 183 384 183 390 183 396 182 402 182 409 182 415 182 421 182 428 181 434 181 440 181" /><text className="b" x="222" y="88">Hàn Quốc</text><text className="b" x="372" y="172">Ghana</text><text className="sm" x="52" y="16">GDP thực mỗi người (nghìn $, giá năm 2015)</text></> },
  trilemma: { alt: 'Tam giác ba điều mong muốn: tỷ giá cố định, vốn tự do, tự chọn lãi suất. Mỗi cạnh là một cách chọn hai bỏ một: khu vực euro, Mỹ, và nước kiểm soát vốn.', box: '0 0 480 250', body: <>
    <path className="s" d="M240 44 100 204H380Z" /><text className="b mid-t" x="240" y="30">Vốn ra vào tự do</text><text className="b mid-t" x="100" y="228">Tỷ giá cố định</text><text className="b mid-t" x="380" y="228">Tự chọn lãi suất</text>
    <text className="end" x="156" y="112">Các nước</text><text className="end" x="150" y="130">dùng euro</text><text x="326" y="112">Mỹ, Anh:</text><text x="334" y="130">tỷ giá thả nổi</text><text className="mid-t" x="240" y="190">Kiểm soát dòng vốn</text></> },
  curve3: { alt: 'Ba dáng đường lãi suất theo kỳ hạn: dốc lên khi người ta chờ lãi suất tăng, phẳng, và dốc xuống khi chờ lãi suất giảm.', box: '0 0 480 200', body: <>
    <Axes w={330} h={166} /><path className="s c4" d="M36 140C100 96 200 60 320 48" /><path className="s c1" d="M36 102H320" /><path className="s c2" d="M36 58C110 90 200 126 320 142" />
    <text x="328" y="50">chờ lãi tăng</text><text x="328" y="107">chờ lãi đứng yên</text><text x="328" y="147">chờ lãi giảm</text><text className="sm end" x="330" y="188">Kỳ hạn dài dần</text><text className="sm" x="4" y="15">Lãi suất trái phiếu</text></> },
};

/** Hình bìa chương: đồ thị đặc trưng của chính chương đó. */
const A = <path className="ax" d="M16 8V84H112" />;
export const COVERS: Record<number, ReactNode> = {
  1: <>{A}<path className="s c2" d="M18 78C50 70 84 48 106 12" /><path className="s c1" d="M18 78C50 74 84 62 106 46" /></>,
  2: <>{A}<path className="a c2" d="M22 66H38V84H22ZM46 54H62V84H46ZM70 38H86V84H70ZM94 18H110V84H94Z" /><path className="s c2" d="M22 58C56 46 84 28 106 10" /></>,
  3: <>{A}<path className="s c1" d="M20 14C48 34 76 56 106 74" /><path className="s c2" d="M16 46H108" /><circle cx="63" cy="46" r="5" /></>,
  4: <>{A}<path className="s dash" d="M16 84 100 10" /><path className="s c2" d="M16 60 108 28" /><circle cx="62" cy="44" r="5" /></>,
  5: <><rect className="a c2" x="16" y="34" width="44" height="50" /><rect className="a c3" x="16" y="14" width="44" height="17" /><rect className="a c1" x="66" y="26" width="44" height="58" /><rect className="a c3" x="66" y="14" width="44" height="9" /><path className="ax" d="M10 86H116" /></>,
  6: <>{A}<path className="s c1" d="M22 14 104 80" /><path className="s c4" d="M16 48H108" /><circle cx="64" cy="48" r="5" /></>,
  7: <>{A}<path className="s c2 mid" d="M20 40C42 62 70 74 106 78" /><path className="s c2" d="M34 10C52 36 78 48 108 52" /></>,
  8: <>{A}<path className="s c2" d="M16 60H34C44 14 56 16 66 40S92 60 110 60" /><path className="s dash" d="M16 60H110" /><path className="s c4" d="M16 48H40C50 26 62 22 74 36S96 48 110 48" /></>,
  9: <>{A}<path className="a c3" d="M16 70C54 66 86 46 106 10V84H16Z" /><path className="s c3" d="M16 70C54 66 86 46 106 10" /></>,
  10: <>{A}<path className="s c1" d="M16 84C24 40 60 20 108 14" /><path className="s c3" d="M16 84C26 60 60 48 108 44" /><path className="s c2" d="M16 84 108 30" /><circle cx="76" cy="49" r="5" /></>,
  11: <>{A}<path className="s" d="M16 40 108 12" /><path className="s c1" d="M16 78C50 74 74 50 108 20" /><path className="s c2" d="M16 78 108 66" /></>,
  12: <>{A}<path className="s c1" d="M22 80 104 14" /><path className="s c4" d="M16 40H108" /><circle cx="72" cy="40" r="5" /></>,
  13: <>{A}<path className="s bad" d="M18 56C34 50 46 14 58 14S66 76 84 78 100 72 108 68" /><path className="s c4" d="M16 34H54V83H108" /></>,
  14: <>{A}<rect className="a c3" x="44" y="33" width="22" height="20" /><path className="s c2" d="M22 16 104 82" /><circle cx="55" cy="43" r="5" /></>,
};
