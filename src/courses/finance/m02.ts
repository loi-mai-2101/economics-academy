import { bars, defineModule, dir, ex, f, lab, m, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { annuity, ear, growing, npv, payment } from './model';

export default defineModule({
  id: 2, title: 'Giá trị hiện tại', refs: 'MIT 15.401: bài 2–4 (Present Value Relations)',
  goal: 'Quy mọi dòng tiền về hôm nay, tính tiền trả góp, và không bị lừa bởi cách niêm yết lãi suất.',
  lessons: [
    { title: 'Kéo từng khoản về hôm nay rồi cộng lại', idea: 'Tiền ở hai thời điểm khác nhau không cộng thẳng được, giống như không cộng $ với £.', blocks: [
      p('Vi mô 1 (chương 10) và Toán (chương 6) đã dạy cách quy một khoản tiền về hôm nay: chia cho (1 + r) một lần cho mỗi năm phải chờ. Một hợp đồng trả nhiều lần thì quy **từng khoản**, rồi cộng.'),
      pic('timeline'),
      p('Vì sao tổng đó phải là **giá** của hợp đồng? Vì bạn tự làm được một hợp đồng giống hệt: gửi ngân hàng $272,3 với lãi 5%, mỗi năm rút $100, sau ba lần rút là vừa hết. Theo luật một giá (chương 1), hai thứ giống hệt phải cùng giá.'),
      m('PV = \\frac{C_1}{1+r} + \\frac{C_2}{(1+r)^2} + \\dots + \\frac{C_n}{(1+r)^n}', 'C là tiền nhận mỗi kỳ. r là lãi suất của một khoản khác có cùng rủi ro.'),
      p('r được gọi là **lãi suất chiết khấu**. Nó là chi phí cơ hội: thứ bạn bỏ lỡ khi chôn tiền vào đây thay vì vào một nơi rủi ro tương đương. Tiền càng bấp bênh thì r càng cao. Cao bao nhiêu là chuyện của chương 8.'),
    ] },
    { title: 'Lãi niêm yết và lãi sau khi ghép', idea: 'Cùng "12% một năm", ghép lãi càng dày thì số tiền thật càng lớn.', blocks: [
      p('Thẻ tín dụng ghi 12% một năm, tính lãi hằng tháng. Nghĩa là mỗi tháng 1%. Nợ $100 sau 12 tháng thành 100 × 1,01¹² = **$112,68**, không phải $112. Lãi cả năm sau khi ghép là 12,68%.'),
      f('EAR = (1 + APR ÷ m)ᵐ − 1', 'm là số lần ghép lãi trong năm.'),
      bars('Lãi cả năm sau khi ghép, nếu niêm yết 12%', '%', [['Ghép 1 lần/năm', 12], ['4 lần', 12.55], ['12 lần', 12.68], ['Ghép liên tục', 12.75]]),
      p('Ghép dày vô hạn thì `(1 + 0{,}12/m)^m` tiến về `e^{0{,}12}` (Toán, chương 1). Phái sinh ở chương 12 dùng kiểu **liên tục** này vì tính toán gọn hơn.'),
      warn('Đừng đem lãi tháng nhân 12 rồi so với lãi năm của nơi khác. Đổi cả hai ra EAR rồi mới so.'),
    ] },
    { title: 'Dòng tiền đều và dòng tiền tăng dần', idea: 'Dòng tiền kéo dài mãi vẫn có giá hữu hạn, vì các khoản xa đáng giá gần bằng 0.', blocks: [
      p('Bắt đầu từ thứ dễ nhất. Gửi $1.000 lãi 5%, mỗi năm rút $50, gốc còn mãi. Vậy một dòng $50 **mãi mãi** đáng đúng $1.000, tức 50 ÷ 0,05. Đây là **niên kim vĩnh viễn**: C ÷ r.'),
      steps('Dòng tiền chỉ có n năm: lấy hai dòng vĩnh viễn trừ nhau', 'Dòng thứ nhất trả C từ năm 1 tới mãi mãi. Hôm nay đáng C ÷ r.', 'Dòng thứ hai cũng thế nhưng bắt đầu từ năm n + 1. Tới năm n nó đáng C ÷ r, kéo về hôm nay phải chia cho (1 + r)ⁿ.', 'Lấy dòng thứ nhất trừ dòng thứ hai: chỉ còn n khoản đầu tiên.', '`PV = \\frac{C}{r}\\left(1 - \\frac{1}{(1+r)^n}\\right)`'),
      ex('Trúng số "một triệu đô": $40.000 mỗi năm trong 25 năm. Lãi 5%: PV = 40.000 × 14,094 = **$563.758**, chỉ hơn nửa triệu.'),
      ex('Giờ cho dòng $50 mãi mãi kia tăng 2% mỗi năm: 50; 51; 52,02… Quy về hôm nay ở lãi 5%: 47,62; 46,26; 44,94… Mỗi khoản bằng khoản trước nhân 1,02 ÷ 1,05. Cộng tới vô tận được **$1.666,67**, đúng bằng 50 ÷ (0,05 − 0,02).'),
      p('Tổng quát, khoản tiền tăng g mỗi năm thì mỗi khoản quy về hôm nay bằng khoản trước nhân (1 + g) ÷ (1 + r). Đó là cấp số nhân, cộng lại ra:'),
      m('\\begin{gathered} PV = \\frac{C}{r-g} \\quad \\text{(mãi mãi)} \\\\[6pt] PV = \\frac{C}{r-g}\\left[1 - \\left(\\frac{1+g}{1+r}\\right)^n\\right] \\quad \\text{(n năm)} \\end{gathered}', 'C là khoản đầu tiên, nhận sau một năm. Dòng vĩnh viễn cần r lớn hơn g, không thì tổng là vô hạn.'),
    ] },
    { title: 'Bên trong một khoản vay trả góp', idea: 'Mỗi lần trả đều gồm lãi của số nợ còn lại, phần dư mới bớt vào gốc. Lúc đầu lãi ăn gần hết.', blocks: [
      p('Vay $300.000 mua nhà, 30 năm, lãi 6% một năm tính theo tháng, tức 0,5% mỗi tháng. Trả 360 lần đều nhau thì mỗi lần bao nhiêu?'),
      steps('Tính tiền trả hằng tháng', 'Người cho vay đưa ra $300.000 để nhận lại 360 khoản. Giá phải bằng giá: 300.000 = PV của 360 khoản.', 'Mỗi $1 trả hằng tháng đáng `(1 - 1{,}005^{-360})/0{,}005 = 166{,}79` hôm nay.', 'Vậy mỗi tháng trả 300.000 ÷ 166,79 = **$1.798,65**.', 'Tháng đầu: lãi là 0,5% × 300.000 = $1.500. Chỉ còn $298,65 bớt vào gốc.', 'Tháng sau nợ ít hơn một chút nên lãi ít hơn một chút, phần trả gốc nhiều hơn một chút. Cứ thế tới hết.'),
      lab('loan'),
      p('Với khoản vay này, phải tới tháng 223, tức hơn 18 năm, phần gốc mới vượt phần lãi trong mỗi lần trả. Không phải ngân hàng gian lận: lãi luôn tính trên số còn nợ, mà lúc đầu còn nợ nhiều.'),
      warn('So hai khoản vay bằng "tổng tiền lãi" dễ sai, vì nó cộng thẳng tiền của các năm khác nhau. Vay ngắn hơn trả ít lãi hơn, nhưng mỗi tháng bạn cũng mất nhiều tiền hơn cho việc khác.'),
    ] },
    { title: 'Lạm phát: đừng trộn hai loại tiền', idea: 'Tiền danh nghĩa đi với lãi danh nghĩa, tiền thực đi với lãi thực. Trộn hai loại là sai.', blocks: [
      p('Gửi $100, lãi 8%, năm sau có $108. Giá cả tăng 3% nên $108 chỉ mua được chừng 108 ÷ 1,03 = $104,85 theo giá hôm nay. Sức mua chỉ tăng **4,85%**: đó là lãi suất **thực**.'),
      f('1 + lãi thực = (1 + lãi danh nghĩa) ÷ (1 + lạm phát)', 'Nói gọn: lãi thực gần bằng lãi danh nghĩa trừ lạm phát.'),
      table(['Khoản tiền năm sau', 'Chiết khấu bằng', 'PV'], ['$108 danh nghĩa', '8%', '108 ÷ 1,08 = $100'], ['$104,85 theo giá hôm nay', '4,85%', '104,85 ÷ 1,0485 = $100'], ['$104,85 theo giá hôm nay', '8% (trộn, **sai**)', '$97,09']),
      p('Hai dòng đầu ra cùng một số, vì cả tử và mẫu cùng chia cho 1,03. Dòng cuối trừ lạm phát hai lần, làm các dự án dài hạn trông tệ hơn thật.'),
    ] },
  ],
  quiz: [
    num('Nhận $500 sau 1 năm và $500 sau 2 năm, lãi suất 10%. Giá trị hôm nay? (làm tròn 2 chữ số)', npv([0, 500, 500], 0.1), '$', '500 ÷ 1,1 + 500 ÷ 1,21 = 454,55 + 413,22.', 0.02),
    num('Thẻ tín dụng niêm yết 24% một năm, ghép lãi hằng tháng. Lãi cả năm sau khi ghép là bao nhiêu phần trăm? (làm tròn 1 chữ số)', ear(0.24, 12) * 100, '%', '1,02¹² − 1. Lớn hơn 24% vì lãi đẻ ra lãi.', 0.06),
    mcq('Ngân hàng 1: 6% ghép hằng tháng. Ngân hàng 2: 6,1% ghép một lần mỗi năm. Gửi ở đâu lợi hơn, nếu rủi ro như nhau?', 'Ngân hàng 1, vì sau khi ghép là 6,17%', ['Ngân hàng 2, vì 6,1% lớn hơn 6%', 'Như nhau, vì ghép lãi không đổi lãi năm', 'Ngân hàng 2, vì ghép ít lần thì ít phí'], '1,005¹² − 1 = 6,17% lớn hơn 6,1%.'),
    num('Một quỹ trả $3.000 mỗi năm mãi mãi, lần đầu sau một năm, lãi suất 4%. Giá hôm nay?', 3000 / 0.04, '$', '3.000 ÷ 0,04. Gửi 75.000 với lãi 4% thì mỗi năm rút đúng 3.000.', 1),
    num('Một dòng tiền bắt đầu $3.000 vào năm sau, tăng 2% mỗi năm mãi mãi, lãi suất 4%. Giá hôm nay?', 3000 / (0.04 - 0.02), '$', '3.000 ÷ (0,04 − 0,02). Tăng có 2% mỗi năm mà giá gấp đôi dòng tiền đều.', 1),
    num('Nhận $10.000 mỗi năm trong 20 năm, lần đầu sau một năm, lãi 6%. Giá trị hôm nay? (làm tròn tới $1)', 10000 * annuity(0.06, 20), '$', '10.000 × (1 − 1,06⁻²⁰) ÷ 0,06 = 10.000 × 11,4699.', 2),
    num('Vay $20.000, lãi 1% mỗi tháng, trả đều 24 tháng. Mỗi tháng trả bao nhiêu? (làm tròn 2 chữ số)', payment(20000, 0.01, 24), '$', 'Hệ số niên kim là (1 − 1,01⁻²⁴) ÷ 0,01 = 21,2434. 20.000 ÷ 21,2434.', 0.05),
    num('Còn nợ $150.000, lãi 0,5% mỗi tháng, mỗi tháng trả $1.200. Tháng này bao nhiêu tiền đi vào trả gốc?', 1200 - 150000 * 0.005, '$', 'Lãi tháng này là 750. Phần còn lại 450 bớt vào nợ.', 0.5),
    num('Lãi danh nghĩa 9%, lạm phát 4%. Lãi thực chính xác là bao nhiêu phần trăm? (làm tròn 2 chữ số)', (1.09 / 1.04 - 1) * 100, '%', '1,09 ÷ 1,04 − 1. Phép trừ 9 − 4 = 5 chỉ là gần đúng.', 0.02),
    mcq('Tiền thuê nhà dự báo "theo giá hôm nay, đã bỏ lạm phát". Chiết khấu bằng lãi suất nào?', 'Lãi suất thực', ['Lãi suất danh nghĩa', 'Tỉ lệ lạm phát', 'Lãi danh nghĩa cộng lạm phát'], 'Tiền thực đi với lãi thực. Dùng lãi danh nghĩa là trừ lạm phát hai lần.'),
    dir('Giữ nguyên số tiền vay và lãi suất, kéo thời hạn vay từ 15 năm lên 30 năm. Điều gì xảy ra?', [['Tiền trả mỗi tháng', 'down'], ['Tổng tiền lãi đã trả', 'up'], ['Phần lãi trong lần trả đầu tiên, tính bằng $', 'same']], 'Lãi tháng đầu bằng lãi suất nhân số vay, không phụ thuộc thời hạn. Trả ít gốc hơn nên nợ lâu hơn và tổng lãi nhiều hơn.'),
    multi('Công thức C ÷ (r − g) chỉ dùng được khi nào?', ['r lớn hơn g', 'Khoản đầu tiên C nhận sau một kỳ'], ['g phải dương', 'Dòng tiền dừng sau ít nhất 30 năm'], 'Dòng tiền giảm dần (g âm) vẫn tính được. Dòng tiền phải kéo dài mãi mãi.'),
  ],
  study: { title: 'Anna tính chuyện nghỉ hưu', story: 'Anna 30 tuổi, muốn nghỉ năm 65. Cô định tiêu $40.000 mỗi năm từ 66 tới 90 tuổi (25 lần, theo giá hôm nay). Quỹ của cô được giả định lãi thực 4% mỗi năm, chắc chắn.', steps: [
    num('Ở tuổi 65 cô cần có bao nhiêu tiền? (làm tròn tới $1)', 40000 * annuity(0.04, 25), '$', '40.000 × (1 − 1,04⁻²⁵) ÷ 0,04 = 40.000 × 15,6221.', 3),
    num('Số đó quy về tuổi 30 là bao nhiêu? (làm tròn tới $1)', (40000 * annuity(0.04, 25)) / 1.04 ** 35, '$', 'Chia cho 1,04³⁵ = 3,9461.', 20),
    num('Mỗi năm từ 31 tới 65 tuổi (35 lần) cô để dành đều nhau. Mỗi năm bao nhiêu? (làm tròn tới $1)', (40000 * annuity(0.04, 25)) / 1.04 ** 35 / annuity(0.04, 35), '$', 'Tiền để dành phải có cùng PV: 158.355 ÷ 18,6646.', 5),
    num('Nếu lần đầu tuổi 31 cô để dành $7.000 rồi mỗi năm tăng 2%, PV ở tuổi 30 của 35 lần là bao nhiêu? (làm tròn tới $1)', growing(7000, 0.04, 0.02, 35), '$', '7.000 ÷ (0,04 − 0,02) × [1 − (1,02 ÷ 1,04)³⁵].', 30),
    mcq('Kế hoạch tăng dần đó có đủ không?', 'Đủ, vì PV của nó lớn hơn PV cần có', ['Không, vì $7.000 nhỏ hơn mức để dành đều', 'Không, vì tổng số tiền góp nhỏ hơn số cần ở tuổi 65', 'Không so được vì hai dòng tiền có hình dạng khác nhau'], 'PV khoảng 172.600 so với 158.355 cần có. Mọi dòng tiền so được với nhau sau khi quy về cùng một ngày. Nhưng lãi 4% chắc chắn chỉ là giả định.'),
  ] },
  terms: [
    ['Lãi suất chiết khấu', 'Discount rate', 'Lãi suất dùng để kéo tiền tương lai về hôm nay, bằng lợi suất của nơi khác cùng rủi ro.'],
    ['Lãi suất niêm yết', 'Annual percentage rate (APR)', 'Lãi mỗi kỳ nhân số kỳ, chưa tính lãi mẹ đẻ lãi con.'],
    ['Lãi suất hiệu dụng', 'Effective annual rate (EAR)', 'Lãi của cả năm sau khi đã ghép lãi.'],
    ['Niên kim', 'Annuity', 'Dòng tiền đều trong một số kỳ.'],
    ['Niên kim vĩnh viễn', 'Perpetuity', 'Dòng tiền không bao giờ dừng.'],
    ['Trả dần', 'Amortization', 'Trả nợ dần bằng các khoản gồm cả lãi và gốc.'],
    ['Lãi suất thực', 'Real interest rate', 'Lãi suất đo bằng sức mua.'],
  ],
});
