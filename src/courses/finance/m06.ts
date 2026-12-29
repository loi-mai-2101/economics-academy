import { bars, defineModule, dir, ex, lab, list, m, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { ncdf } from './model';

export default defineModule({
  id: 6, title: 'Rủi ro và lợi suất trong lịch sử', refs: 'MIT 15.401: bài 12–13 (Risk and Return) · Số liệu: Damodaran, NYU Stern, 1928–2025',
  goal: 'Đọc đúng một bảng lợi suất lịch sử, đo rủi ro, và biết số liệu quá khứ nói được gì, không nói được gì.',
  lessons: [
    { title: '98 năm trong một bảng', idea: 'Ở Mỹ từ 1928, cổ phiếu trung bình lãi nhiều nhất và cũng lên xuống mạnh nhất.', blocks: [
      table(['1928–2025', 'Trung bình cộng', 'Trung bình nhân', 'Độ lệch chuẩn'], ['Cổ phiếu lớn (S&P 500)', '11,9%', '10,0%', '19,4%'], ['Trái phiếu chính phủ 10 năm', '4,8%', '4,5%', '7,9%'], ['Tín phiếu 3 tháng', '3,4%', '3,4%', '3,0%']),
      p('Đã gồm cổ tức và tiền lãi, **chưa** trừ lạm phát, phí và thuế. **Tín phiếu** là giấy vay nợ rất ngắn của chính phủ, thứ gần với "an toàn" nhất ta có. Độ lệch chuẩn (Thống kê, chương 4) đo lợi suất thường lệch khỏi trung bình bao xa.'),
      p('Cổ phiếu tệ nhất năm 1931: **−43,8%**. Tốt nhất năm 1954: **+52,6%**. Năm 2008 cổ phiếu mất 36,6% còn trái phiếu lãi 20,1%. Nhưng năm 2022 cả hai cùng mất khoảng 18%: trái phiếu không phải lúc nào cũng đỡ cho cổ phiếu.'),
      warn('Đây là Mỹ, một trong những thị trường thành công nhất thế kỷ 20. Có nước mà sàn chứng khoán bị đóng cửa hay xoá sổ. Lấy riêng người thắng cuộc làm mẫu là thiên lệch sống sót (Thống kê, chương 8). Quá khứ không hứa gì cho tương lai.'),
    ] },
    { title: 'Hình dạng của rủi ro', idea: 'Độ lệch chuẩn tóm gọn được những năm thường, nhưng nói quá nhẹ về những ngày thảm hoạ.', blocks: [
      p('Đếm xem có bao nhiêu năm rơi vào từng khoảng 10 điểm phần trăm:'),
      pic('hist'),
      p('26 trong 98 năm là năm lỗ, chừng một trên bốn. 65 năm nằm trong khoảng một độ lệch chuẩn quanh trung bình (từ −7,5% tới 31,3%), sát với mức 68% của đường chuông.'),
      p('Tính theo **ngày** thì đường chuông gãy. Ngày 19/10/1987, S&P 500 rơi khoảng 20%. Một ngày bình thường chỉ lệch chừng 1%, nên theo đường chuông, chuyện này coi như không thể xảy ra dù chờ từ khi có vũ trụ. Nó vẫn xảy ra: thị trường có **đuôi dày**.'),
      list('Độ lệch chuẩn đếm cả lệch lên lẫn lệch xuống, trong khi người ta chỉ sợ lệch xuống.', 'Nó cũng không nói các năm xấu có dồn cục hay không. 1929 tới 1932 là bốn năm lỗ liền: ai giữ cổ phiếu mất **65%** số tiền.'),
    ] },
    { title: 'Phần thưởng cho việc chịu rủi ro', idea: 'Cổ phiếu từng lãi hơn tín phiếu 8,4 điểm mỗi năm. Con số tương lai thì không ai biết chắc.', blocks: [
      p('Lấy lợi suất cổ phiếu trừ lãi suất an toàn được **phần bù rủi ro**: thứ người ta đòi để chịu mất ngủ. Trung bình 1928–2025: 11,9 − 3,4 = **8,4 điểm %** mỗi năm (tính từ số chưa làm tròn).'),
      steps('Con số 8,4 chắc tới đâu? Dùng sai số chuẩn (Thống kê, chương 8)', 'Phần chênh mỗi năm có độ lệch chuẩn khoảng 19,7 điểm.', 'Có 98 năm, nên sai số chuẩn là 19,7 ÷ √98 ≈ 2,0 điểm.', 'Khoảng tin cậy 95%: 8,4 ± 3,9, tức từ **4,5 tới 12,3**.', 'Gần một thế kỷ số liệu mà vẫn chưa phân biệt được 5% với 12%.'),
      p('Đó còn là khi coi mức thưởng không đổi suốt 98 năm. Nhiều nhà kinh tế nghĩ phần bù tương lai **thấp hơn** quá khứ: đầu tư nay rẻ và dễ hơn, còn nước Mỹ thế kỷ 20 thì gặp may. Người khác vẫn dùng gần mức lịch sử. Chưa ngã ngũ.'),
      p('Vì sao phần bù lớn thế cũng là một câu đố. Mức ghét rủi ro thông thường chỉ giải thích được một phần nhỏ. Các hướng giải thích: người ta sợ thảm hoạ hiếm, sợ lỗ hơn thích lời (Vi mô 1, chương 15), hoặc chỉ do số liệu may mắn.'),
    ] },
    { title: 'Vì sao dao động làm chậm túi tiền', idea: 'Cùng trung bình cộng, khoản nào lên xuống mạnh hơn thì cuối cùng ít tiền hơn.', blocks: [
      table(['', 'Năm 1', 'Năm 2', 'Trung bình cộng', '$100 thành'], ['Quỹ êm', '+10%', '+10%', '10%', '$121'], ['Quỹ lắc', '+30%', '−10%', '10%', '$117'], ['Quỹ rất lắc', '+60%', '−40%', '10%', '$96']),
      p('Mất rồi phải lãi **nhiều phần trăm hơn** mới về chỗ cũ: mất 40% cần lãi 67%. Dao động càng mạnh, cái giá này càng đắt. Có một ước lượng gọn:'),
      m('\\text{trung bình nhân} \\approx \\mu - \\frac{\\sigma^2}{2}', 'μ là trung bình cộng, σ là độ lệch chuẩn, đều viết dạng số thập phân. Ước lượng này đến từ khai triển ln(1 + x) ≈ x − x²/2.'),
      ex('S&P 500: 0,119 − 0,194² ÷ 2 = 0,119 − 0,019 = **0,100**. Đúng 10,0% trong bảng ở bài đầu.'),
      bars('$100 đầu năm 1928 thành bao nhiêu cuối năm 2025 (nghìn $, chưa trừ lạm phát)', 'nghìn $', [['Cổ phiếu', 1157.6], ['Trái phiếu', 7.75], ['Tín phiếu', 2.58]]),
      p('Chênh lệch 10% với 4,5% mỗi năm nghe nhỏ, qua 98 năm thành gấp 150 lần. Nhưng không ai giữ 98 năm, và người ở năm 1932 không biết đoạn sau.'),
    ] },
    { title: 'Để lâu thì hết rủi ro?', idea: 'Để lâu thường ít khả năng lỗ hơn, nhưng khoảng cách giữa ca xấu và ca tốt càng doãng rộng.', blocks: [
      p('Trong số liệu trên, 26 trong 98 năm lỗ. Xét mọi quãng 10 năm liền: 5 trong 89 quãng lỗ. Quãng 20 năm: 0 trong 79. Nghe như để lâu là hết lo.'),
      p('Hãy cẩn thận hai chỗ. Các quãng **chồng lên nhau**, nên 79 quãng 20 năm thật ra chỉ chứa chưa tới 5 quãng riêng biệt. Và "không lỗ" ở đây chưa trừ lạm phát.'),
      lab('horizon'),
      ex('Lấy σ = 20% mỗi năm. Sau 4 năm, lợi suất **trung bình mỗi năm** chỉ lệch chừng 20 ÷ √4 = 10 điểm. Nhưng **tổng** bốn năm lệch chừng 20 × √4 = 40 điểm.'),
      list('**Lợi suất trung bình mỗi năm** gom lại quanh μ, độ lệch chuẩn là σ ÷ √T (Thống kê, chương 8).', '**Tổng số tiền** thì tản ra: rủi ro từng năm cộng dồn, độ lệch chuẩn của tổng (theo log) là σ × √T.', 'Bạn tiêu số tiền, không tiêu lợi suất trung bình. Nên "thời gian xoá rủi ro" là hiểu lầm.'),
      p('Vậy người trẻ có nên chịu rủi ro nhiều hơn? Phía ủng hộ: họ còn nhiều năm lương để bù. Phía dè dặt: lương cũng có thể mất đúng lúc thị trường rơi. Dù theo phía nào, lý do nằm ở lương, không nằm ở phép màu của thời gian.'),
    ] },
  ],
  quiz: [
    num('Lợi suất ba năm: 12%, −6%, 18%. Trung bình cộng là bao nhiêu phần trăm?', (12 - 6 + 18) / 3, '%', '24 ÷ 3.'),
    num('Lợi suất ba năm: 12%, −6%, 18%. Trung bình nhân là bao nhiêu phần trăm? (làm tròn 1 chữ số)', ((1.12 * 0.94 * 1.18) ** (1 / 3) - 1) * 100, '%', '1,12 × 0,94 × 1,18 = 1,2423, lấy căn bậc ba. Thấp hơn 8% vì có dao động.', 0.06),
    num('Một quỹ có trung bình cộng 9%, độ lệch chuẩn 20%. Ước lượng trung bình nhân là bao nhiêu phần trăm?', (0.09 - 0.2 ** 2 / 2) * 100, '%', '0,09 − 0,04 ÷ 2 = 0,07.', 0.05),
    num('Bạn mất 60%. Phải lãi bao nhiêu phần trăm mới về chỗ cũ?', (1 / 0.4 - 1) * 100, '%', '100 → 40. Từ 40 lên 100 là gấp 2,5 lần.', 0.5),
    num('Phần bù rủi ro đo được 6 điểm %, độ lệch chuẩn mỗi năm 20 điểm, có 64 năm số liệu. Sai số chuẩn là bao nhiêu điểm?', 20 / 8, 'điểm %', '20 ÷ √64. Khoảng tin cậy 95% đi từ khoảng 1 tới 11: rất rộng.', 0.02),
    mcq('Muốn ước lượng phần bù rủi ro chính xác gấp đôi thì cần bao nhiêu năm số liệu?', 'Gấp bốn', ['Gấp đôi', 'Gấp rưỡi', 'Gấp mười'], 'Sai số chuẩn giảm theo √(số năm). Và trong mấy trăm năm đó thế giới đã đổi.'),
    num('Lợi suất năm theo đường chuông, trung bình 8%, độ lệch chuẩn 16%. Khả năng một năm lỗ là bao nhiêu phần trăm? (làm tròn tới 1%)', ncdf(-0.5) * 100, '%', 'z = (0 − 8) ÷ 16 = −0,5. Phần bên trái là 30,9%.', 0.6),
    mcq('"Cổ phiếu Mỹ chưa từng lỗ trong 20 năm liền nào từ 1928, nên giữ 20 năm là an toàn." Chỗ yếu nhất của câu này?', 'Chỉ có chưa tới 5 quãng 20 năm riêng biệt, ở một nước gặp may', ['Vì trung bình nhân luôn thấp hơn trung bình cộng', 'Vì cổ phiếu lỗ trong 26 trên 98 năm', 'Vì số liệu dùng tín phiếu chứ không dùng trái phiếu'], 'Mẫu quá ít và bị chọn lọc. Lỗ 26 trong 98 năm là đúng, nhưng đó là chuyện từng năm, không bác được kết luận về 20 năm.'),
    dir('Lợi suất các năm độc lập nhau. Kéo dài thời gian giữ từ 5 lên 30 năm thì:', [['Độ lệch chuẩn của lợi suất trung bình mỗi năm', 'down'], ['Độ lệch chuẩn của tổng (theo log)', 'up'], ['Phần bù rủi ro kỳ vọng của mỗi năm', 'same']], 'Trung bình thì chia cho √T, tổng thì nhân với √T. Hai câu này nói về hai con số khác nhau.'),
    mcq('Đuôi dày nghĩa là gì?', 'Biến động cực lớn hay xảy ra hơn đường chuông dự đoán', ['Lợi suất trung bình cao hơn đường chuông dự đoán', 'Số năm lỗ nhiều hơn số năm lãi', 'Độ lệch chuẩn thay đổi theo từng năm'], 'Đuôi dày nói về hai rìa của phân phối, không nói về trung bình.'),
    multi('Bảng lợi suất 1928–2025 trong bài **chưa** tính tới điều gì?', ['Lạm phát', 'Phí và thuế của nhà đầu tư'], ['Cổ tức của cổ phiếu', 'Tiền lãi của trái phiếu'], 'Lợi suất trong bảng đã gồm cổ tức và lãi. Trừ thêm lạm phát, phí, thuế thì người thật nhận ít hơn hẳn.'),
    num('$100 lớn đều 7% mỗi năm trong 30 năm thành bao nhiêu? (làm tròn tới $1)', 100 * 1.07 ** 30, '$', '100 × 1,07³⁰ = 100 × 7,612.', 1),
  ],
  study: { title: 'Quỹ khuyến học của thị trấn', story: 'Quỹ có $1 triệu. Người ta giả định cổ phiếu có trung bình cộng 9%, độ lệch chuẩn 18% mỗi năm, còn tín phiếu cho chắc 3%. Các năm độc lập nhau.', steps: [
    num('Phần bù rủi ro giả định là bao nhiêu điểm %?', 9 - 3, 'điểm %', '9 − 3.'),
    num('Ước lượng trung bình nhân của cổ phiếu là bao nhiêu phần trăm? (làm tròn 2 chữ số)', (0.09 - 0.18 ** 2 / 2) * 100, '%', '0,09 − 0,0324 ÷ 2 = 0,0738.', 0.02),
    num('Nếu tăng đều theo mức đó, sau 10 năm $1 triệu thành bao nhiêu triệu? (làm tròn 2 chữ số)', 1.0738 ** 10, 'triệu $', '1,0738¹⁰.', 0.02),
    num('Độ lệch chuẩn của lợi suất **trung bình mỗi năm** trong 9 năm là bao nhiêu điểm %?', 18 / 3, 'điểm %', '18 ÷ √9.'),
    mcq('Quỹ phải trả $400.000 học bổng năm sau, chắc chắn. Nhận xét nào về phần tiền đó là đúng?', 'Dao động 18% có thể làm quỹ thiếu tiền đúng lúc phải trả', ['Dao động không đáng ngại, vì trung bình 9% cao hơn 3%', 'Dao động không đáng ngại, vì về lâu dài cổ phiếu ít khi lỗ', 'Độ lệch chuẩn không cho biết gì về chuyện của một năm'], 'Một năm lỗ 20% chỉ cách trung bình khoảng 1,6 độ lệch chuẩn, không hiếm. Trung bình dài hạn không cứu được hoá đơn năm sau.'),
  ] },
  terms: [
    ['Phần bù rủi ro', 'Risk premium', 'Lợi suất kỳ vọng vượt trên lãi suất an toàn.'],
    ['Tín phiếu kho bạc', 'Treasury bill', 'Giấy vay nợ ngắn hạn của chính phủ, dưới một năm.'],
    ['Biến động', 'Volatility', 'Độ lệch chuẩn của lợi suất, thường tính theo năm.'],
    ['Đuôi dày', 'Fat tails', 'Biến động cực lớn xảy ra nhiều hơn đường chuông dự đoán.'],
    ['Trung bình nhân', 'Geometric average', 'Tốc độ tăng đều cho cùng số tiền cuối cùng.'],
    ['Câu đố phần bù cổ phiếu', 'Equity premium puzzle', 'Cổ phiếu từng thưởng nhiều hơn mức các mô hình đơn giản giải thích được.'],
  ],
});
