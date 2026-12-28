import { bars, defineModule, dir, ex, flow, lab, list, m, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { coinP, normCdf } from './model';

export default defineModule({
  id: 12, title: 'Kiểm định giả thuyết', refs: 'MIT 14.30 (2009): bài 21–23 (kiểm định giả thuyết) · MIT 18.05 (2022): buổi 17–18 · LSE ST110: kiểm định giả thuyết',
  goal: 'Quyết định được một khác biệt là thật hay chỉ do may rủi, và biết mình có thể sai kiểu nào.',
  lessons: [
    { title: 'Nghĩ như một phiên toà', idea: 'Coi như bị cáo vô tội, rồi hỏi: nếu vô tội thật thì bằng chứng này có quá lạ không?', blocks: [
      p('Quán pizza nói giao trung bình 30 phút. Ben nghi là lâu hơn hoặc nhanh hơn. Anh ghi lại 36 lần giao: trung bình 32,5 phút, s = 6 phút. Quán nói sai, hay Ben chỉ gặp vài hôm xui?'),
      table(['Phiên toà', 'Thống kê'], ['Coi như vô tội', '**Giả thuyết không** H₀: μ = 30'], ['Cáo buộc', '**Đối thuyết** H₁: μ ≠ 30'], ['Bằng chứng quá lạ nếu vô tội', 'Bác bỏ H₀'], ['Chưa đủ bằng chứng', 'Không bác bỏ H₀']),
      p('H₀ thường là câu "không có gì đặc biệt": thuốc vô dụng, hai nhóm như nhau, đồng xu cân. Ta chọn nó làm điểm xuất phát vì với nó ta **tính được** dữ liệu sẽ trông thế nào.'),
      warn('Không bác bỏ H₀ không có nghĩa là H₀ đúng. Toà tuyên "không đủ bằng chứng", không tuyên "đã chứng minh vô tội". Có thể mẫu quá nhỏ nên chưa thấy.'),
    ] },
    { title: 'P-value: lạ tới mức nào', idea: 'Nếu không có gì đặc biệt, bao nhiêu phần trăm số lần ta vẫn thấy kết quả lạ cỡ này trở lên?', blocks: [
      p('Tung một đồng xu 100 lần được 60 ngửa. Xu có gian không? Giả sử xu cân. Khi đó tung 100 lần mà lệch khỏi 50 từ 10 lần trở lên, về bất cứ phía nào, xảy ra **5,7%** số lần. Con số 5,7% đó là **P-value**.'),
      lab('pval'),
      p('P-value nhỏ: hoặc ta vừa gặp chuyện hiếm, hoặc H₀ sai. Càng nhỏ, ta càng nghiêng về "H₀ sai".'),
      p('Ngưỡng hay dùng là 5%, gọi là **mức ý nghĩa** α. P-value dưới 5% thì bác bỏ H₀ và nói kết quả "có ý nghĩa thống kê". Con số 5% chỉ là thói quen từ đầu thế kỷ 20, không phải định luật tự nhiên.'),
      warn('P-value **không** phải xác suất H₀ đúng. Nó là P(dữ liệu lạ cỡ này | H₀ đúng), không phải P(H₀ đúng | dữ liệu). Đây chính là lỗi lật ngược điều kiện ở chương 3.'),
    ] },
    { title: 'Các bước của một kiểm định', idea: 'Đo khoảng cách từ dữ liệu tới H₀ bằng số sai số chuẩn, rồi xem khoảng cách đó có hiếm không.', blocks: [
      steps('Quán pizza', 'H₀: μ = 30. H₁: μ ≠ 30. Chọn α = 5% **trước** khi nhìn dữ liệu.', 'Sai số chuẩn: 6 ÷ √36 = 1 phút.', 'Dữ liệu cách con số 30 mấy sai số chuẩn? t = (32,5 − 30) ÷ 1 = 2,5.', 'Với 35 bậc tự do, |t| phải vượt 2,03 mới hiếm hơn 5%. 2,5 vượt qua.', 'Kết luận: bác bỏ H₀. P-value ≈ 1,7%. Dữ liệu cho thấy quán giao trung bình lâu hơn 30 phút.'),
      m('t = \\frac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}', 'μ₀ là con số mà H₀ nói. t đọc là: dữ liệu cách H₀ mấy sai số chuẩn.'),
      p('**Hai phía** hay **một phía**? H₁: μ ≠ 30 chia 5% cho hai đuôi. H₁: μ > 30 dồn cả 5% vào đuôi phải, nên ngưỡng thấp hơn và dễ bác bỏ hơn.'),
      warn('Chỉ dùng một phía khi phía kia thật sự không quan trọng, và phải quyết định trước. Thấy dữ liệu nghiêng phải rồi mới chọn một phía là ăn gian: nó cắt P-value đi một nửa.'),
      flow(['flag', 'Nêu H₀ và H₁'], ['target', 'Chọn α trước'], ['scale', 'Tính t'], ['chart', 'Tra P-value'], ['talk', 'Kết luận bằng lời']),
    ] },
    { title: 'Hai kiểu sai', idea: 'Báo động giả và bỏ sót là hai lỗi khác nhau, và bớt lỗi này thường làm tăng lỗi kia.', blocks: [
      table(['', 'H₀ thật sự đúng', 'H₀ thật sự sai'], ['**Bác bỏ H₀**', 'Sai lầm loại I: báo động giả. Xác suất α', 'Đúng. Xác suất 1 − β'], ['**Không bác bỏ**', 'Đúng', 'Sai lầm loại II: bỏ sót. Xác suất β']),
      ex('Chuông báo cháy. Loại I: kêu khi bạn nướng bánh mì. Loại II: im lặng khi nhà cháy thật. Chỉnh cho nhạy hơn thì bớt bỏ sót nhưng kêu bậy nhiều hơn.'),
      p('Ta tự chọn được α. Chọn 5% nghĩa là chấp nhận: trong những lần **không có gì**, 5% số lần vẫn báo có.'),
      p('Vậy chọn α bao nhiêu? Tuỳ lỗi nào đắt hơn. Kết tội oan người vô tội rất nặng nên toà hình sự đòi bằng chứng rất cao. Sàng lọc ung thư thì sợ bỏ sót hơn, nên chấp nhận báo động giả rồi kiểm tra lại.'),
    ] },
    { title: 'Năng lực: khả năng tìm ra điều có thật', idea: 'Thí nghiệm quá nhỏ giống như tìm chìa khoá trong phòng tối: không thấy không có nghĩa là không có.', blocks: [
      p('**Năng lực** (power) là xác suất bác bỏ H₀ khi H₀ thật sự sai, tức 1 − β. Anna thử một thực đơn mới. Nó thật sự giúp mỗi khách tiêu thêm $5, độ lệch chuẩn giữa các khách là $20. Mức $5 đó gọi là **cỡ hiệu ứng**. Hỏi bao nhiêu khách thì phát hiện được?'),
      lab('power'),
      p('Năng lực tăng khi: hiệu ứng lớn hơn, hỏi nhiều người hơn, dữ liệu ít nhiễu hơn, hoặc nới α. Người ta thường thiết kế để có năng lực ít nhất **80%**.'),
      bars('Năng lực khi hiệu ứng là $5, σ = $20, α = 5% (một phía)', '%', [['16 khách', 26], ['64 khách', 64], ['100 khách', 80]]),
      p('Vì sao phải tính trước? Nếu năng lực chỉ 26% thì gần ba phần tư khả năng là bạn mất công mà không thấy gì, rồi dễ kết luận nhầm rằng "thực đơn mới vô dụng".'),
      p('Có cách kiểm định nào mạnh nhất không? Khi H₀ và H₁ mỗi bên chỉ nêu một con số, **bổ đề Neyman–Pearson** nói: hãy so độ hợp lý của dữ liệu dưới hai giả thuyết. Với cùng α, không cách nào có năng lực cao hơn.'),
    ] },
    { title: 'Kiểm định và khoảng tin cậy là một', idea: 'Khoảng tin cậy 95% gom đúng những con số mà kiểm định 5% không bác bỏ được.', blocks: [
      steps('Quán pizza, nhìn bằng khoảng tin cậy', 'Khoảng 95%: 32,5 ± 2,03 × 1, tức từ 30,5 tới 34,5 phút.', 'Con số 30 của quán nằm **ngoài** khoảng, nên bị bác bỏ ở mức 5%.', 'Con số 32 nằm **trong** khoảng, nên không bị bác bỏ.'),
      p('Khoảng tin cậy cho nhiều thông tin hơn: không chỉ "khác 30", mà còn "chậm hơn từ nửa phút tới bốn phút rưỡi". Vì vậy hãy luôn ghi khoảng tin cậy, đừng chỉ ghi P-value.'),
      p('Hội Thống kê Mỹ (ASA) ra tuyên bố năm 2016 vì P-value bị hiểu sai quá nhiều. Gộp với những gì bạn vừa học:'),
      list('P-value không cho biết xác suất giả thuyết đúng.', 'P-value không cho biết hiệu ứng **lớn hay nhỏ**, có quan trọng hay không.', 'Đừng quyết định chỉ vì P-value vượt hay không vượt một ngưỡng. 4,9% và 5,1% gần như là cùng một bằng chứng.', 'Phải báo cáo đầy đủ mọi phép thử đã làm.'),
    ] },
  ],
  quiz: [
    mcq('Một nhà máy nói bao gạo nặng trung bình 5 kg. Bạn muốn kiểm tra. H₀ là gì?', 'μ = 5', ['μ ≠ 5', '`\\bar{x}` = 5', 'μ < 5'], 'H₀ là câu "đúng như đã nói", và luôn nói về tổng thể (μ), không nói về mẫu (`\\bar{x}`).'),
    num('n = 64, `\\bar{x}` = 103, s = 16. H₀: μ = 100. t bằng bao nhiêu?', 1.5, '', 'SE = 16 ÷ 8 = 2. (103 − 100) ÷ 2.'),
    num('Mẫu rất lớn, kiểm định hai phía, z = 1. P-value là bao nhiêu %? (làm tròn 1 chữ số, bên phải z = 1 là 15,9%)', 200 * (1 - normCdf(1)), '%', 'Hai đuôi: 2 × 15,87%. Quên nhân đôi là lỗi hay gặp.', 0.1),
    mcq('P-value = 0,03 nghĩa là gì?', 'Nếu H₀ đúng, kết quả lạ cỡ này trở lên xảy ra 3% số lần', ['Xác suất H₀ đúng là 3%', 'Xác suất H₁ đúng là 97%', 'Hiệu ứng chỉ lớn bằng 3% so với bình thường'], 'P-value được tính trong thế giới mà H₀ đúng. Nó không nói gì về xác suất của chính H₀ hay cỡ hiệu ứng.'),
    dir('Giữ nguyên cỡ mẫu, bạn siết α từ 5% xuống 1%. Điều gì xảy ra?', [['Khả năng báo động giả khi H₀ đúng', 'down'], ['Khả năng bỏ sót khi H₀ sai', 'up'], ['Năng lực', 'down']], 'Đòi bằng chứng mạnh hơn thì khó bác bỏ hơn trong cả hai trường hợp.'),
    dir('Bạn tăng cỡ mẫu và giữ nguyên α = 5%. Hiệu ứng thật khác 0. Điều gì xảy ra?', [['Khả năng báo động giả khi H₀ đúng', 'same'], ['Khả năng bỏ sót', 'down'], ['Năng lực', 'up']], 'α do bạn đặt nên không đổi. Thêm dữ liệu làm sai số chuẩn nhỏ đi, dễ thấy hiệu ứng hơn.'),
    mcq('Một nghiên cứu nhỏ cho P-value = 0,20. Kết luận đúng nhất?', 'Chưa đủ bằng chứng để nói có tác dụng', ['Đã chứng minh là không có tác dụng', 'Có 20% khả năng thuốc có tác dụng', 'Có 80% khả năng thuốc có tác dụng'], 'Không thấy bằng chứng khác với có bằng chứng là không. Nghiên cứu nhỏ hay bỏ sót.'),
    num('Khoảng tin cậy 95% cho μ là 12 tới 18. Trong các giá trị 10, 13, 15, 17, 20, có bao nhiêu giá trị bị bác bỏ ở mức 5% (hai phía)?', 2, 'giá trị', '10 và 20 nằm ngoài khoảng.'),
    num('β = 0,35. Năng lực của kiểm định là bao nhiêu %?', 65, '%', '1 − 0,35.'),
    num('Một người nói phân biệt được hai loại cola. Thử 10 ly, đúng 9 ly. Nếu chỉ đoán mò, xác suất đúng từ 9 ly trở lên là bao nhiêu %? (làm tròn 2 chữ số, có 1.024 khả năng dễ như nhau)', 100 * coinP(10, 9) / 2, '%', 'Đúng 9 ly có 10 cách, đúng cả 10 có 1 cách: 11 ÷ 1.024.', 0.02),
    multi('Điều nào làm P-value nhỏ đi, khi các thứ khác giữ nguyên?', ['Trung bình mẫu nằm xa con số của H₀ hơn', 'Cỡ mẫu lớn hơn'], ['Dữ liệu dao động nhiều hơn', 'Chọn α nhỏ hơn'], 'Cả hai làm |t| lớn hơn. Dao động nhiều làm sai số chuẩn to ra. α là ngưỡng để so, không tham gia tính P-value.'),
    mcq('Nhà nghiên cứu thấy kết quả nghiêng về phía dương, rồi mới đổi từ kiểm định hai phía sang một phía. Hậu quả?', 'Tỉ lệ báo động giả thật cao hơn 5% đã ghi', ['Kiểm định chính xác hơn vì khớp với dữ liệu', 'Không sao, vì P-value vẫn tính đúng công thức', 'Năng lực giảm nên kết quả đáng tin hơn'], 'Phía nào cũng được chọn theo dữ liệu thì mỗi bên 5%, tổng cộng báo động giả là 10%.'),
  ],
  study: { title: 'Cà phê mới có đáng đổi không?', story: 'Anna muốn đổi sang hạt cà phê đắt hơn. Hiện nay khách chấm trung bình 7,0 điểm. Cô cho 49 khách thử loại mới: trung bình 7,4 điểm, s = 1,4. (Số liệu giả định.)', steps: [
    mcq('H₀ nên là gì?', 'Điểm trung bình thật của loại mới là 7,0', ['Điểm trung bình thật của loại mới cao hơn 7,0', 'Điểm trung bình của 49 khách là 7,4', 'Loại mới và loại cũ đều được 7,4 điểm'], 'H₀ là "không có gì khác". Trung bình mẫu 7,4 là dữ liệu, không phải giả thuyết.'),
    num('Sai số chuẩn là bao nhiêu?', 0.2, 'điểm', '1,4 ÷ √49.'),
    num('t bằng bao nhiêu?', 0.4 / 0.2, '', '(7,4 − 7,0) ÷ 0,2.'),
    num('Ngưỡng hai phía 5% với 48 bậc tự do là 2,011. Đầu dưới của khoảng tin cậy 95% là bao nhiêu điểm? (làm tròn 2 chữ số)', 7.4 - 2.011 * 0.2, 'điểm', '7,4 − 0,402. Khoảng vừa chạm qua 7,0.', 0.02),
    mcq('t = 2 kém ngưỡng 2,011 một chút, P-value khoảng 5,1%. Anna nên làm gì?', 'Cân khoảng 7,0–7,8 với giá hạt, rồi làm một lần thử mới', ['Bỏ loại mới, vì đã chứng minh nó không ngon hơn', 'Đổi ngay sang kiểm định một phía để qua được ngưỡng', 'Bỏ bớt vài khách chấm thấp rồi tính lại'], '5,1% và 4,9% là cùng một mức bằng chứng. Quyết định cần cả cỡ hiệu ứng lẫn chi phí, và một lần thử mới với số khách định trước là cách trung thực. Cứ gom thêm khách tới khi qua ngưỡng thì lại là ăn gian (chương 14).'),
  ] },
  terms: [
    ['Giả thuyết không', 'Null hypothesis (H₀)', 'Câu "không có gì đặc biệt" mà ta đem ra thử.'],
    ['Đối thuyết', 'Alternative hypothesis (H₁)', 'Điều ta nghiêng về nếu H₀ bị bác bỏ.'],
    ['P-value', 'P-value', 'Xác suất thấy dữ liệu lạ cỡ này trở lên, nếu H₀ đúng.'],
    ['Mức ý nghĩa', 'Significance level (α)', 'Tỉ lệ báo động giả ta chấp nhận.'],
    ['Sai lầm loại I', 'Type I error', 'Bác bỏ một H₀ đúng: báo động giả.'],
    ['Sai lầm loại II', 'Type II error', 'Không bác bỏ một H₀ sai: bỏ sót.'],
    ['Năng lực', 'Power', 'Xác suất phát hiện một hiệu ứng có thật.'],
  ],
});
