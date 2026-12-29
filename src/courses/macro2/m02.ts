import { defineModule, dir, ex, f, lab, m, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { kNext, kStar, round, solowPath } from './model';

const y3 = (s: number, dep: number) => kStar(s, dep, 1 / 3) ** (1 / 3);
export default defineModule({
  id: 2, title: 'Solow có đủ toán', refs: 'Kurlat và Garin–Lester–Sims: chương về mô hình Solow · MIT 14.05 (2013): bài 2',
  goal: 'Tự giải mô hình Solow với mọi giá trị α, vẽ được đường đi theo năm, và tìm mức tiết kiệm tốt nhất.',
  lessons: [
    { title: 'Một phương trình kể cả câu chuyện', idea: 'Máy năm sau bằng máy năm nay, trừ phần hỏng, cộng phần mới mua.', blocks: [
      p('Vĩ mô 1 đã kể mô hình Solow bằng lời. Giờ ta viết nó thành **phương trình sai phân**, rồi để toán trả lời: đi về đâu, nhanh cỡ nào, nên để dành bao nhiêu.'),
      ex('Norland: `y = \\sqrt{k}`, để dành s = 30%, máy hỏng δ = 10%. Hôm nay k = 4. Làm ra 2, mua máy 0,6, máy hỏng 0,4. Năm sau k = 4 − 0,4 + 0,6 = **4,2**.'),
      m('k_{t+1} = s\\,k_t^{\\alpha} + (1-\\delta)\\,k_t', '`k_t` là vốn mỗi người ở năm t, α là số mũ của vốn. Tạm cho công nghệ A = 1 và dân số đứng yên.'),
      p('Trừ `k_t` ở hai vế thì thấy rõ hơn: phần tăng thêm bằng đầu tư trừ hao mòn.'),
      m('k_{t+1} - k_t = s\\,k_t^{\\alpha} - \\delta\\,k_t'),
      table(['Năm', 'k', 'Mua máy 0,3 × √k', 'Máy hỏng', 'Tăng thêm'], ['0', '4,00', '0,60', '0,40', '+0,20'], ['1', '4,20', '0,61', '0,42', '+0,19'], ['2', '4,39', '0,63', '0,44', '+0,19'], ['…', '…', '…', '…', 'nhỏ dần'], ['Rất lâu', '9,00', '0,90', '0,90', '0']),
    ] },
    { title: 'Trạng thái dừng: có một và chỉ một', idea: 'Đầu tư cong xuống còn hao mòn đi thẳng, nên chúng chỉ gặp nhau một lần.', blocks: [
      ex('Norland để dành 30%, máy hỏng 10%, `y = \\sqrt{k}`. Dừng khi mua thêm bằng máy hỏng: `0{,}3\\sqrt{k} = 0{,}1k`. Chia hai vế cho `0{,}1\\sqrt{k}`: `\\sqrt{k} = 3`, nên k = **9**, y = 3. Để dành 40% thì `\\sqrt{k} = 4`, k = **16**, y = 4.'),
      steps('Làm y như vậy với α bất kỳ', 'Dừng nghĩa là không tăng không giảm: `s\\,k^{\\alpha} = \\delta\\,k`.', 'Chia hai vế cho `k^{\\alpha}`: `s = \\delta\\,k^{1-\\alpha}`.', 'Chia cho δ: `k^{1-\\alpha} = s/\\delta`.', 'Mũ hai vế với `\\frac{1}{1-\\alpha}` để k đứng một mình.'),
      m('k^* = \\left(\\frac{s}{\\delta}\\right)^{\\frac{1}{1-\\alpha}} \\qquad y^* = \\left(\\frac{s}{\\delta}\\right)^{\\frac{\\alpha}{1-\\alpha}}', 'Với α = 1/2 thì `y^* = s/\\delta`, đúng công thức ở Vĩ mô 1.'),
      lab('solow'),
      p('Vì sao luôn đi về đó? Khi k nhỏ, MPK rất lớn nên đầu tư vượt hao mòn, vốn tăng. Khi k quá lớn thì ngược lại. Bước đi ngắn dần vì khoảng hở giữa hai đường hẹp dần.'),
      warn('Lập luận này cần **lợi suất giảm dần** (α nhỏ hơn 1). Nếu α = 1 thì hai đường đều thẳng, không cắt nhau, và vốn có thể tăng mãi. Chương 4 sẽ dùng đúng trường hợp đó.'),
    ] },
    { title: 'α lớn hay nhỏ thì khác gì', idea: 'α càng lớn, chênh lệch tiết kiệm càng tạo ra chênh lệch giàu nghèo lớn.', blocks: [
      ex('Hai nước cùng `y = \\sqrt{k}`, máy hỏng 10%. Nước để dành 20% dừng ở y = 2, nước để dành 40% dừng ở y = 4. Để dành gấp đôi thì giàu **gấp đôi**. Nhưng đó là với α = 1/2. Với α = 1/3 thì sao?'),
      p('Muốn trả lời cho mọi α, lấy công thức `y^*` của hai nước chia cho nhau. δ triệt tiêu:'),
      m('\\frac{y^*_1}{y^*_2} = \\left(\\frac{s_1}{s_2}\\right)^{\\frac{\\alpha}{1-\\alpha}}'),
      table(['α', 'Số mũ α ÷ (1 − α)', 'Để dành gấp đôi thì giàu gấp'], ['1/3', '1/2', '1,41 lần'], ['1/2', '1', '2 lần'], ['2/3', '2', '4 lần']),
      p('Với α = 1/3 như đo được ở chương 1, để dành gấp đôi chỉ giàu thêm 41%. Mà nước giàu nhất thu nhập gấp hàng chục lần nước nghèo nhất. Vậy **riêng tiết kiệm không giải thích nổi**. Đây là manh mối quan trọng cho chương 3.'),
    ] },
    { title: 'Mức vàng, tự suy ra', idea: 'Nên thêm máy chừng nào máy đó còn làm ra nhiều hơn tiền sửa nó.', blocks: [
      table(['Để dành (y = √k, δ = 10%)', 'Vốn lúc dừng', 'Làm ra', 'Tiêu được'], ['30%', '9', '3', '2,1'], ['40%', '16', '4', '2,4'], ['**50%**', '25', '5', '**2,5**'], ['60%', '36', '6', '2,4']),
      p('Để dành ít thì nghèo máy, để dành quá nhiều thì chẳng còn gì để tiêu. Chỗ tốt nhất nằm giữa. Lúc dừng, đầu tư vừa bằng hao mòn, nên phần được tiêu là sản lượng trừ hao mòn: `c = k^{\\alpha} - \\delta k`. Muốn c lớn nhất thì lấy đạo hàm theo k và cho bằng 0.'),
      steps('Tìm tỉ lệ tiết kiệm vàng', 'Đạo hàm: `\\alpha k^{\\alpha-1} - \\delta = 0`, tức **MPK = δ**.', 'Nhân hai vế với k: `\\alpha k^{\\alpha} = \\delta k`.', 'Vế trái là α lần sản lượng. Vế phải là hao mòn, bằng đầu tư lúc dừng, tức s lần sản lượng.', 'Vậy `s = \\alpha`. Tỉ lệ tiết kiệm vàng đúng bằng số mũ của vốn.'),
      f('Mức vàng: MPK = δ, tức là s = α'),
      lab('golden'),
      p('Bên dưới mức vàng, để dành thêm là **đánh đổi**: nay nhịn, sau hưởng. Trên mức vàng thì khác hẳn: bớt để dành là được lợi **ở mọi năm**. Nước như vậy gọi là **kém hiệu quả động**: nuôi quá nhiều máy, chỉ sửa máy cũng hết của.'),
      warn('Mức vàng **không** có nghĩa là nên để dành chừng đó. Nó chỉ tính tiêu dùng lâu dài, bỏ qua cái giá của mấy năm thắt lưng buộc bụng. Chương 6 sẽ cân cả hai.'),
    ] },
    { title: 'Lương và lãi trên đường đi', idea: 'Khi vốn dày lên, máy bớt quý nên lãi giảm, còn người quý hơn nên lương tăng.', blocks: [
      p('Norland lúc k = 4: mỗi $1 máy thêm làm ra $0,25 một năm, nhưng hỏng mất $0,10. Người bỏ tiền mua máy còn lời $0,15, tức **15%**. Đó là **lãi suất thực**:'),
      f('Lãi suất thực r = MPK − δ'),
      steps('Norland đi từ k = 4 tới k = 9 (y = √k, δ = 10%)', '`MPK = \\frac{1}{2\\sqrt{k}}`. Lúc k = 4: 1/4 = 25%, nên r = **15%**.', 'Lúc k = 9: 1/6 = 16,7%, nên r = **6,7%**.', 'Lương = một nửa sản lượng: từ 1 lên **1,5**.', 'Người làm công được lợi, người sống bằng tiền lãi thì mỗi đồng vốn sinh lời ít đi.'),
      p('Điều này nối với chính sách: thu hút vốn vào nước nghèo làm lương ở đó tăng, kể cả khi chủ vốn là người nước ngoài.'),
      ex('Tại mức vàng, MPK = δ nên **r = 0**. Trong mô hình này (dân số và công nghệ đứng yên), lãi suất thực dương nghĩa là nước đó còn dưới mức vàng. Phần lớn các nước được cho là như vậy, dù cách đo còn tranh cãi.'),
    ] },
  ],
  quiz: [
    num('y = √k, s = 40%, δ = 10%, hôm nay k = 9. Vốn mỗi người năm sau?', kNext(9, 0.4), '', '0,4 × 3 = 1,2 mua thêm; hỏng 0,9. Vậy 9 + 0,3.'),
    num('`y = k^{1/3}`, s = 27%, δ = 3%. Vốn mỗi người ở trạng thái dừng? (k* = (s/δ) mũ 1,5)', kStar(0.27, 0.03, 1 / 3), '', 's/δ = 9, mũ 1/(1 − 1/3) = 1,5 được 27.'),
    num('`y = k^{1/3}`, s = 27%, δ = 3%. Sản lượng mỗi người ở trạng thái dừng?', y3(0.27, 0.03), '', '9 mũ 0,5 = 3. Kiểm: 27 mũ 1/3 cũng bằng 3.'),
    num('α = 1/3. Nước A để dành 32%, nước B để dành 8%, mọi thứ khác giống nhau. Về lâu dài A giàu gấp mấy lần B?', 4 ** 0.5, 'lần', 'Tỉ lệ tiết kiệm gấp 4, mũ α/(1 − α) = 1/2, được 2 lần.'),
    num('`y = k^{0{,}4}`, δ = 8%, dân số và công nghệ đứng yên. Tỉ lệ tiết kiệm cho tiêu dùng lâu dài cao nhất?', 40, '%', 'Tỉ lệ vàng bằng α, không phụ thuộc δ.', 0.1),
    num('y = √k, δ = 5%. Vốn mỗi người ở mức vàng? (giải MPK = δ)', (1 / (2 * 0.05)) ** 2, '', '1/(2√k) = 0,05 nên √k = 10, k = 100.'),
    dir('Một nước đang ở trạng thái dừng, dưới mức vàng. Dân tăng hẳn tỉ lệ tiết kiệm. Ngay trong năm đầu (vốn chưa kịp đổi):', [['Sản lượng mỗi người', 'same'], ['Tiêu dùng mỗi người', 'down'], ['Đầu tư mỗi người', 'up']], 'Sản lượng tuỳ số máy đang có, mà máy thì chưa thêm. Chỉ có cách chia chiếc bánh là đổi ngay.'),
    dir('Một nước dưới mức vàng tăng hẳn tỉ lệ tiết kiệm. Khi đã tới trạng thái dừng mới (vẫn dưới mức vàng), so với trước khi đổi:', [['Tiêu dùng mỗi người', 'up'], ['Lãi suất thực', 'down'], ['Lương thực', 'up']], 'Nhiều máy hơn: MPK thấp hơn nên lãi giảm, MPL cao hơn nên lương tăng. Dưới mức vàng thì tiêu dùng lâu dài tăng.'),
    mcq('Nước Z đang ở trạng thái dừng, để dành 60%, số mũ của vốn là 1/3, dân số và công nghệ đứng yên. Nếu Z bớt để dành xuống 1/3 thì:', 'Tiêu dùng cao hơn cũ ở mọi năm từ đó về sau', ['Tiêu dùng cao hơn lúc đầu, thấp hơn cũ về sau', 'Tiêu dùng thấp hơn lúc đầu, cao hơn cũ về sau', 'Sản lượng về sau cao hơn cũ'], 'Z ở trên mức vàng. Bớt để dành thì ăn bớt số máy thừa, và về sau cũng đỡ tốn sửa máy.'),
    mcq('Điều gì trong mô hình bảo đảm vốn không tăng mãi?', 'Mỗi máy thêm làm ra ít hơn máy trước', ['Dân giàu lên thì để dành tỉ lệ thấp hơn', 'Máy mới hỏng nhanh hơn máy cũ', 'Chính phủ chặn đầu tư khi đủ máy'], 'Đầu tư theo k mũ α nên chậm dần, hao mòn thì tăng đều. Tỉ lệ để dành và hao mòn trong mô hình là cố định.'),
    multi('Lúc nào thì chắc chắn vốn mỗi người đang **giảm** (mô hình Solow, không tăng dân số)?', ['Hao mòn lớn hơn đầu tư', 'Vốn hiện tại lớn hơn k*'], ['Vốn hiện tại lớn hơn mức vàng', 'Lãi suất thực đang giảm'], 'k giảm khi ở bên phải k*. Mức vàng là chuyện khác: nước để dành nhiều có thể vượt mức vàng mà vẫn đang tăng vốn.'),
    num('y = √k, δ = 10%, k = 16. Lãi suất thực là bao nhiêu phần trăm?', (1 / 8 - 0.1) * 100, '%', 'MPK = 1/(2 × 4) = 12,5%, trừ 10% hao mòn.', 0.05),
  ],
  study: { title: 'Kế hoạch mười năm của Norland', story: 'Norland có y = √k, máy hỏng 10% mỗi năm, dân số và công nghệ đứng yên. Nước đang ở trạng thái dừng với tỉ lệ tiết kiệm 20%. Chính phủ muốn nâng lên 40% bằng ưu đãi thuế.', steps: [
    num('Vốn mỗi người lúc đang đứng yên?', kStar(0.2), '', '√k = 0,2 ÷ 0,1 = 2.'),
    num('Tiêu dùng mỗi người trước khi đổi?', 0.8 * 2, '', '80% của 2.'),
    num('Ngay năm đầu sau khi nâng lên 40%, tiêu dùng còn bao nhiêu?', 0.6 * 2, '', 'Sản lượng vẫn 2, tiêu 60%. Mất một phần tư.'),
    num('Vốn mỗi người sau hai năm? (2 chữ số lẻ)', round(solowPath(4, 0.4, 2)[2], 2), '', 'Năm 1: 4 − 0,4 + 0,8 = 4,4. Năm 2: 0,9 × 4,4 + 0,4 × 2,098 = 4,80.', 0.01),
    num('Về lâu dài, tiêu dùng mỗi người bằng bao nhiêu?', 0.6 * 4, '', 'y* = 0,4 ÷ 0,1 = 4, tiêu 60%.'),
    mcq('Bộ trưởng nói: "Tiêu dùng cuối cùng tăng một nửa, nên chính sách này chắc chắn tốt cho mọi người dân". Chỗ yếu nhất là gì?', 'Người già hôm nay phải nhịn mà có thể không sống tới lúc hưởng', ['Tiêu dùng lâu dài thật ra giảm chứ không tăng', '40% đã vượt mức vàng nên về sau ai cũng thiệt', 'Tỉ lệ tiết kiệm chỉ ảnh hưởng tới sản lượng, không hề ảnh hưởng tới tiêu dùng'], 'Mức vàng ở đây là 50%, nên 40% vẫn là đánh đổi giữa nay và sau. So các thế hệ với nhau là phán đoán giá trị, không chỉ là toán.'),
  ] },
  terms: [
    ['Phương trình chuyển động của vốn', 'Law of motion of capital', 'Công thức tính vốn năm sau từ vốn năm nay.'],
    ['Trạng thái dừng', 'Steady state', 'Mức vốn mà đầu tư vừa đủ bù hao mòn, nên không đổi nữa.'],
    ['Đường chuyển tiếp', 'Transition path', 'Chặng đường từ mức hiện tại về trạng thái dừng.'],
    ['Mức vàng', 'Golden rule', 'Mức vốn cho tiêu dùng lâu dài cao nhất, nơi MPK bằng δ khi dân số và công nghệ đứng yên.'],
    ['Kém hiệu quả động', 'Dynamic inefficiency', 'Có quá nhiều vốn: bớt để dành thì mọi năm đều tiêu được nhiều hơn.'],
    ['Lãi suất thực', 'Real interest rate', 'Phần vốn sinh thêm sau khi trừ hao mòn.'],
  ],
});
