import { bars, defineModule, dir, ex, f, lab, m, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { annuity, geo, loanPay, round } from './model';

export default defineModule({
  id: 6, title: 'Dãy số, tổng và giá trị hiện tại', refs: 'LSE MA107: dãy số và giới hạn · MIT 18.01 (2006): buổi 36',
  goal: 'Cộng nhanh một chuỗi tiền dài, và quy tiền tương lai về hôm nay.',
  lessons: [
    { title: 'Hai kiểu dãy số', idea: 'Dãy cộng thêm một lượng cố định, hoặc nhân với một số cố định.', blocks: [
      p('Hai lời mời làm việc, lương khởi điểm đều $40.000. Nơi thứ nhất tăng $2.000 mỗi năm. Nơi thứ hai tăng 4% mỗi năm.'),
      table(['Năm', '1', '2', '3', '20'], ['Cộng 2.000', '40.000', '42.000', '44.000', '78.000'], ['Nhân 1,04', '40.000', '41.600', '43.264', '84.274']),
      p('Dãy đầu là **cấp số cộng**, dãy sau là **cấp số nhân**. Lúc đầu cộng có thể nhanh hơn. Về lâu dài nhân luôn thắng, miễn là hệ số lớn hơn 1.'),
      m('a_n = a_1 + (n-1)d \\qquad\\qquad a_n = a_1\\,k^{\\,n-1}', 'Trái: cộng d mỗi bước. Phải: nhân k mỗi bước. Số hạng thứ n đi qua n − 1 bước.'),
      ex('Lương năm 20 ở nơi thứ hai: 40.000 × 1,04 mũ **19**, không phải mũ 20, vì năm đầu chưa tăng lần nào.'),
    ] },
    { title: 'Cộng một cấp số nhân', idea: 'Nhân cả tổng với hệ số rồi trừ đi: gần như mọi thứ triệt tiêu.', blocks: [
      p('Cuối mỗi năm Anna gửi $1.000, lãi 5%, gửi 4 lần. Ngay sau lần gửi cuối, cô có bao nhiêu? Lần cuối chưa có lãi, lần trước đó có lãi một năm, cứ thế ngược về đầu.'),
      m('S = 1000\\,(1 + 1{,}05 + 1{,}05^2 + 1{,}05^3)'),
      steps('Cộng 1 + k + k² + k³ không cần tính từng số', 'Gọi tổng là s. Nhân cả hai vế với k: `ks = k + k^2 + k^3 + k^4`.', 'Trừ hai dòng: `s - ks = 1 - k^4`. Các số ở giữa mất hết.', 'Chia: `s = \\frac{1-k^4}{1-k}`.', 'Với k = 1,05: s = 0,2155/0,05 = 4,3101. Anna có **$4.310,13**.'),
      m('1 + k + k^2 + \\dots + k^{n-1} = \\frac{1-k^n}{1-k}', 'Có n số hạng, k khác 1.'),
      p('Viết gọn bằng ký hiệu **Σ** đã gặp ở Toán nền tảng: `\\sum_{j=0}^{3} k^j` nghĩa là cho j chạy từ 0 tới 3 rồi cộng các `k^j` lại.'),
    ] },
    { title: 'Cộng mãi mãi mà vẫn hữu hạn', idea: 'Mỗi lần cộng thêm một phần nhỏ dần, tổng tiến về một giới hạn.', blocks: [
      p('Nhà nước chi $100. Người nhận tiêu lại 80%, tức $80. Người tiếp theo tiêu $64. Cứ thế mãi. Tổng chi tiêu của cả chuỗi là bao nhiêu?'),
      lab('series'),
      p('Khi số vòng rất lớn, `0{,}8^n` co về 0. Công thức ở bài trước chỉ còn lại 1/(1 − k).'),
      m('1 + k + k^2 + \\dots = \\frac{1}{1-k}', 'Chỉ đúng khi k nằm giữa −1 và 1.'),
      ex('100 × 1/(1 − 0,8) = **$500**. Trong kinh tế vĩ mô, số 5 này gọi là **số nhân chi tiêu**.'),
      warn('Nếu k = 1 hoặc lớn hơn, mỗi số hạng không nhỏ đi nên tổng lớn mãi. Dùng công thức khi đó sẽ ra đáp số vô nghĩa.'),
    ] },
    { title: 'Giá trị hiện tại', idea: 'Tiền năm sau đáng giá ít hơn tiền hôm nay, vì tiền hôm nay sinh lãi được.', blocks: [
      p('Lãi 5%. Gửi $1.000 hôm nay thì năm sau có $1.050. Vậy lời hứa trả $1.050 năm sau chỉ đáng $1.000 hôm nay. Đi tới thì nhân 1,05, đi lùi thì **chia** 1,05.'),
      m('PV = \\frac{A}{(1+r)^t}', 'Giá trị hôm nay của số tiền A nhận sau t năm, lãi suất r.'),
      bars('$1.000 nhận sau nhiều năm, lãi 5%, đáng giá hôm nay', '$', [['Nhận ngay', 1000], ['Sau 5 năm', 784], ['Sau 10 năm', 614], ['Sau 30 năm', 231]]),
      steps('Lấy $1.000 ngay, hay $1.200 sau 3 năm?', 'Lãi 5%: 1.200 / 1,05³ = 1.200 / 1,1576 = **$1.036,60**. Nên chờ.', 'Lãi 7%: 1.200 / 1,07³ = **$979,56**. Nên lấy ngay.', 'Lãi càng cao thì tiền tương lai càng mất giá, vì bỏ lỡ nhiều lãi hơn.'),
    ] },
    { title: 'Trả góp và dòng tiền đều', idea: 'Khoản vay bằng tổng giá trị hiện tại của mọi lần trả.', blocks: [
      p('Một dòng tiền A đô mỗi năm, trong n năm, chính là một cấp số nhân: mỗi năm sau lại chia thêm cho 1 + r. Cộng lại bằng công thức đã có:'),
      m('PV = A\\,\\frac{1-(1+r)^{-n}}{r}', 'Lần trả đầu tiên là một năm sau hôm nay.'),
      steps('Vay $10.000, lãi 5%, trả đều trong 5 năm', 'Tính phân số: `(1 - 1{,}05^{-5})/0{,}05 = 4{,}3295`.', 'Khoản vay = tổng giá trị các lần trả: 10.000 = A × 4,3295.', 'A = 10.000 / 4,3295 = **$2.309,75** mỗi năm.', 'Tổng trả $11.548,74, tức khoảng $1.549 tiền lãi.'),
      p('Nếu tiền chảy **mãi mãi**, phần mũ co về 0, chỉ còn A/r. Nếu lần đầu nhận A rồi mỗi năm tăng thêm g thì là A/(r − g), với r lớn hơn g.'),
      ex('Trái phiếu trả $50 mỗi năm mãi mãi, lãi suất 4%: đáng 50/0,04 = **$1.250**. Kiểm lại: gửi $1.250 với lãi 4% thì mỗi năm nhận đúng $50.'),
      f('Lãi suất tăng thì giá trái phiếu giảm', 'Vì r nằm dưới mẫu. Lãi lên 5% thì trái phiếu trên chỉ còn $1.000.'),
    ] },
  ],
  quiz: [
    num('Lương $30.000, tăng $1.500 mỗi năm. Lương năm thứ 9?', 30000 + 8 * 1500, '$', 'Từ năm 1 tới năm 9 chỉ có 8 lần tăng.'),
    num('Tính `1 + 0{,}5 + 0{,}5^2` bằng công thức tổng cấp số nhân.', geo(0.5, 3), '', '(1 − 0,125)/0,5 = 1,75.', 0.001),
    num('Cuối mỗi năm gửi $2.000, lãi 6%, gửi 3 lần. Ngay sau lần gửi thứ ba có bao nhiêu?', 2000 * geo(1.06, 3), '$', '2.000 × (1 + 1,06 + 1,1236).', 1),
    num('Người dân tiêu lại 75% số tiền nhận được. Nhà nước chi thêm $200. Tổng chi tiêu tăng tối đa bao nhiêu?', 200 / (1 - 0.75), '$', '200 × 1/(1 − 0,75) = 200 × 4.'),
    mcq('Tổng `1 + 1{,}02 + 1{,}02^2 + \\dots` cộng mãi mãi thì sao?', 'Lớn mãi, không có giới hạn', ['Tiến về 1/(1 − 1,02) = −50', 'Tiến về 50', 'Tiến về 1,02'], 'Mỗi số hạng lớn hơn số trước. Công thức 1/(1 − k) chỉ dùng khi k nằm giữa −1 và 1.'),
    num('Giá trị hôm nay của $5.000 nhận sau 4 năm, lãi 8%? (làm tròn tới $1)', round(5000 / 1.08 ** 4), '$', '5.000 ÷ 1,3605.', 1),
    dir('Lãi suất tăng từ 3% lên 6%. Điều gì xảy ra với…', [['Giá trị hôm nay của $1.000 nhận sau 10 năm', 'down'], ['Giá trái phiếu trả lãi cố định', 'down'], ['Tiền trả mỗi năm cho khoản vay mới, cùng số tiền và số năm', 'up']], 'Lãi cao thì chia cho số lớn hơn nên tiền tương lai mất giá. Người vay thì phải trả nhiều hơn.'),
    num('Quỹ học bổng muốn trao $8.000 mỗi năm mãi mãi, lần đầu sau một năm. Lãi 4%. Cần bao nhiêu tiền hôm nay?', 8000 / 0.04, '$', '8.000 ÷ 0,04.', 1),
    num('Nhận $100 mỗi năm trong 5 năm, lần đầu sau một năm, lãi 6%. Giá trị hôm nay? (làm tròn 1 chữ số lẻ)', round(annuity(100, 0.06, 5), 1), '$', '100 × (1 − 1,06⁻⁵)/0,06 = 100 × 4,2124.', 0.1),
    mcq('Hoá đơn trả góp gồm 5 lần $2.309,75, cộng lại $11.548,74. Vì sao khoản vay chỉ là $10.000?', 'Vì mỗi lần trả sau được quy về hôm nay thì nhỏ hơn', ['Vì ngân hàng thu thêm phí mở hồ sơ', 'Vì tiền trả được làm tròn lên mỗi năm', 'Vì lạm phát làm khoản vay lớn dần'], 'Cộng các giá trị hiện tại thì đúng $10.000. Phần chênh là tiền lãi, trả cho việc được dùng tiền trước.'),
    multi('Điều nào làm giá trị hiện tại của một khoản tiền tương lai tăng?', ['Nhận tiền sớm hơn', 'Lãi suất giảm'], ['Lãi suất tăng', 'Nhận tiền muộn hơn'], 'Cả hai đều làm mẫu số (1 + r) mũ t nhỏ đi.'),
    num('Cổ phiếu trả $3 vào năm tới, rồi mỗi năm tăng 2%, mãi mãi. Lãi suất 8%. Giá trị hôm nay?', 3 / (0.08 - 0.02), '$', 'A/(r − g) = 3 ÷ 0,06 = 50. Chia cho 0,08 sẽ ra 37,5, bỏ quên phần tăng.'),
  ],
  study: { title: 'Mua hay thuê máy pha cà phê?', story: 'Anna cần một máy pha dùng trong 4 năm. Mua: trả $3.600 ngay, sau 4 năm bán lại được $800. Thuê: trả $900 vào cuối mỗi năm, trong 4 năm. Lãi suất 5%.', steps: [
    num('Giá trị hôm nay của $800 bán máy sau 4 năm? (làm tròn tới $1)', round(800 / 1.05 ** 4), '$', '800 ÷ 1,2155.', 1),
    num('Chi phí thật của việc mua, tính theo tiền hôm nay? (làm tròn tới $1)', round(3600 - 800 / 1.05 ** 4), '$', '3.600 − 658.', 1),
    num('Giá trị hôm nay của 4 lần trả tiền thuê? (làm tròn tới $1)', round(annuity(900, 0.05, 4)), '$', '900 × 3,5460.', 1),
    mcq('Anna nên làm gì?', 'Mua, vì rẻ hơn khoảng $250', ['Thuê, vì 4 × 900 đúng bằng 3.600', 'Thuê, vì không phải trả tiền ngay', 'Hai cách như nhau vì tổng tiền bằng nhau'], '2.942 so với 3.191. So tổng $3.600 với $3.600 là bỏ quên cả tiền bán lại lẫn thời gian.'),
    num('Nếu vay $3.600 để mua, trả đều 4 năm, lãi 5% thì mỗi năm trả bao nhiêu? (làm tròn tới $1)', round(loanPay(3600, 0.05, 4)), '$', '3.600 ÷ 3,5460.', 1),
  ] },
  terms: [
    ['Cấp số cộng', 'Arithmetic sequence', 'Mỗi số bằng số trước cộng một lượng cố định.'],
    ['Cấp số nhân', 'Geometric sequence', 'Mỗi số bằng số trước nhân một hệ số cố định.'],
    ['Chuỗi hội tụ', 'Convergent series', 'Cộng mãi mà tổng tiến về một con số.'],
    ['Giá trị hiện tại', 'Present value (PV)', 'Tiền tương lai quy về hôm nay.'],
    ['Niên kim', 'Annuity', 'Dòng tiền đều trong một số năm.'],
    ['Niên kim vĩnh viễn', 'Perpetuity', 'Dòng tiền đều không bao giờ dừng.'],
  ],
});
