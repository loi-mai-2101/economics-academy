import { defineModule, dir, flow, lab, m, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { REG, ols } from './model';

export default defineModule({
  id: 6, title: 'Hồi quy bội: giữ thứ khác cố định', refs: 'LSE EC1C1 (2026/27): hồi quy OLS · MIT 14.32 (2022): ghi chú bài giảng 5–6 · MIT 14.32 (2007): mục 10 · Mastering ’Metrics: chương 2 · Dale & Krueger (2002)',
  goal: 'Giải thích được "giữ cố định" nghĩa là gì, và máy tính làm điều đó ra sao.',
  lessons: [
    { title: 'So người giống nhau', idea: 'Muốn so công bằng: chia theo điểm thi, so trong từng nhóm, rồi gộp lại.', blocks: [
      p('20 người, học 12 hoặc 16 năm, điểm thi thấp hoặc cao (giả định). Mỗi ô ghi lương giờ trung bình và số người:'),
      table(['', 'Học 12 năm', 'Học 16 năm', 'Chênh lệch'], ['Điểm thi thấp', '$18 (8 người)', '$22 (2 người)', '**$4**'], ['Điểm thi cao', '$24 (2 người)', '$28 (8 người)', '**$4**'], ['Gộp chung', '$19,20', '$26,80', '**$7,60**']),
      steps('Vì sao gộp lại thì thành 7,60?', 'Nhóm 12 năm phần lớn là điểm thấp: (8 × 18 + 2 × 24) ÷ 10 = 19,20.', 'Nhóm 16 năm phần lớn là điểm cao: (2 × 22 + 8 × 28) ÷ 10 = 26,80.', 'So hai con số đó là so người học nhiều **và giỏi** với người học ít **và kém**.', 'So trong cùng mức điểm thì 4 năm học chỉ đi cùng $4, tức **$1 mỗi năm**, không phải $1,90.'),
      p('"Giữ điểm thi cố định" chính là việc này: chỉ so những người có điểm thi như nhau.'),
    ] },
    { title: 'Nhiều biến trong một phương trình', idea: 'Mỗi hệ số trả lời: đổi biến này, giữ nguyên các biến kia, thì Y dự đoán đổi bao nhiêu.', blocks: [
      m('Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + u', 'X₁ là số năm học, X₂ là điểm thi cao (1) hay thấp (0). OLS vẫn chọn các hệ số để tổng bình phương phần dư nhỏ nhất.'),
      p('Với 20 người ở trên, OLS cho: lương = 6 + 1 × số năm học + 6 × điểm cao. Thử lại: học 16 năm, điểm thấp: 6 + 16 + 0 = 22. Đúng ô trong bảng.'),
      p('Khi có hai, ba, mười biến thì không chia ô nổi: sẽ có ô chẳng có ai. Hồi quy vẫn làm được, vì nó giả sử tác động của mỗi năm học **như nhau** ở mọi ô. Đó là cái giá của sự tiện lợi.'),
      steps('Bộ 400 người, cột (3) ở chương 5', 'Lương = −9,57 + 1,36 × số năm học + 0,28 × kinh nghiệm + 0,14 × điểm thi.', 'Hai người cùng kinh nghiệm, cùng điểm thi, hơn nhau 2 năm học: lương dự đoán hơn 2 × 1,36 = **$2,72**.', 'Người học 16 năm, 10 năm kinh nghiệm, 70 điểm: −9,57 + 21,76 + 2,80 + 9,80 ≈ **$24,8**.'),
    ] },
    { title: 'Lọc rồi mới so', idea: 'Hệ số hồi quy bội chỉ dùng phần của X mà các biến khác không đoán được.', blocks: [
      p('Điểm thi cao thì thường học nhiều năm. Từ điểm thi của Ben ta đoán anh học 15 năm, nhưng thật ra anh học 17. Phần **dư 2 năm** đó không do điểm thi. Hồi quy bội nhìn xem người có phần dư dương có được trả cao hơn không.'),
      lab('partial'),
      steps('Định lý Frisch–Waugh, bằng lời', 'Hồi quy X₁ theo các biến khác, giữ lại phần dư. Đây là "X₁ đã lọc".', 'Hồi quy Y theo X₁ đã lọc, chỉ một biến.', 'Độ dốc ra **đúng bằng** hệ số của X₁ trong hồi quy đầy đủ.'),
      p('Vì sao đáng nhớ? Vì nó cho thấy mọi hồi quy bội đều là một đường thẳng trên đồ thị hai chiều. Muốn biết hệ số từ đâu ra, cứ vẽ đồ thị đó.'),
      warn('Nếu các biến khác đoán X₁ **gần hết**, phần dư còn rất ít và hệ số sẽ rất bấp bênh. Chương 11 quay lại chuyện này.'),
    ] },
    { title: 'Máy tính giải thế nào', idea: 'OLS nhiều biến là một hệ phương trình tuyến tính, viết gọn bằng ma trận.', blocks: [
      p('Quay lại năm nhân viên của Anna: kinh nghiệm 0, 1, 2, 3, 4 và lương 14, 16, 19, 18, 23. Tìm điểm cắt a và độ dốc b sao cho phần dư không còn "dính" gì với hằng số và với X.'),
      steps('Hai điều kiện, hai ẩn', 'Phần dư cộng lại bằng 0: 5a + 10b = 90 (5 người, tổng kinh nghiệm 10, tổng lương 90).', 'Phần dư nhân X cộng lại bằng 0: 10a + 30b = 200 (tổng X² là 30, tổng X × Y là 200).', 'Nhân dòng đầu với 2: 10a + 20b = 180. Trừ đi: 10b = 20, nên **b = 2**, a = 14.'),
      m('\\begin{pmatrix} 5 & 10 \\\\ 10 & 30 \\end{pmatrix} \\begin{pmatrix} a \\\\ b \\end{pmatrix} = \\begin{pmatrix} 90 \\\\ 200 \\end{pmatrix} \\qquad \\hat\\beta = (X^{\\top}X)^{-1}X^{\\top}Y', 'Bên trái là ví dụ vừa làm. Bên phải là cùng việc đó cho bao nhiêu biến cũng được. X là bảng số có cột đầu toàn số 1.'),
      p('Vì sao phần dư không được dính với X? Nếu còn dính, nghiêng đường thêm một chút sẽ giảm được sai số, tức là chưa phải đường tốt nhất.'),
    ] },
    { title: 'Ví dụ thật: có nên vào trường danh tiếng?', idea: 'So người từng nộp và được nhận vào cùng loại trường, nhưng rốt cuộc học khác nhau.', blocks: [
      p('Người học trường tuyển chọn gắt kiếm nhiều hơn. Do trường, hay do trường chọn sẵn người giỏi và tham vọng? Tham vọng thì không có trong dữ liệu nào cả.'),
      p('Stacy Dale và Alan Krueger (2002) có một mẹo: nhìn **danh sách trường mỗi người đã nộp, đã đậu và đã trượt**. Hai người nộp và đậu những trường ngang nhau thì tham vọng và năng lực chắc cũng gần nhau.'),
      flow(['study', 'Anna và Ben', 'cùng đậu hai trường ngang nhau'], ['shuffle', 'Chọn khác nhau', 'Anna trường gắt, Ben trường thường'], ['coins', 'So thu nhập', 'nhiều năm sau']),
      p('So kiểu đó, người học trường tuyển chọn gắt hơn **không kiếm nhiều hơn** đáng kể tính trung bình. Riêng sinh viên từ gia đình khó khăn thì có vẻ được lợi nhiều hơn.'),
      p('Nhưng vẫn phải hỏi: vì sao Ben bỏ trường gắt hơn? Nếu vì lý do cũng ảnh hưởng thu nhập thì so sánh lại lệch. Hồi quy bội tốt hơn so sánh thô, chưa phải là bốc thăm.'),
    ] },
  ],
  quiz: [
    num('Lương = 5 + 1,2 × năm học + 0,3 × kinh nghiệm. Hai người cùng kinh nghiệm, hơn nhau 4 năm học. Lương dự đoán hơn nhau bao nhiêu $?', 4 * 1.2, '$', '4 × 1,2. Phần kinh nghiệm triệt tiêu.'),
    num('Lương = 5 + 1,2 × năm học + 0,3 × kinh nghiệm. Người học 14 năm, 10 năm kinh nghiệm được dự đoán bao nhiêu $?', 5 + 1.2 * 14 + 0.3 * 10, '$', '5 + 16,8 + 3.'),
    num('Trong nhóm trẻ: người tập thể dục khoẻ hơn 3 điểm. Trong nhóm già: cũng hơn 3 điểm. Người trẻ hay tập hơn, và khoẻ hơn. Giữ tuổi cố định, chênh lệch là bao nhiêu?', 3, 'điểm', 'So trong từng nhóm tuổi đều là 3. So gộp sẽ lớn hơn 3 vì người tập phần lớn là người trẻ.'),
    mcq('"Giữ thu nhập cố định, nhà có con chi thêm $200 tiền ăn mỗi tháng." Nghĩa là gì?', 'So hai nhà cùng thu nhập, nhà có con chi hơn trung bình $200', ['Thu nhập của các nhà trong mẫu đều bằng nhau', 'Nếu có con thì thu nhập của nhà đó sẽ không đổi', 'Nhà có con chi đúng $200 tiền ăn mỗi tháng, bất kể thu nhập'], 'Không ai ép thu nhập đứng yên. Hồi quy chỉ so những nhà có thu nhập như nhau.'),
    num('Từ điểm thi, máy đoán Chloe học 13,5 năm. Thật ra Chloe học 16 năm. Phần số năm học "đã lọc điểm thi" của Chloe là bao nhiêu?', 16 - 13.5, 'năm', 'Phần dư: thật trừ dự đoán.'),
    mcq('Theo Frisch–Waugh, hệ số của X₁ trong hồi quy bội bằng gì?', 'Độ dốc của Y theo phần dư của X₁ sau khi lọc biến khác', ['Độ dốc của Y theo X₁, chia cho số biến trong mô hình', 'Trung bình các độ dốc khi hồi quy Y theo từng biến', 'Độ dốc của X₁ theo Y sau khi bỏ hết biến khác'], 'Chỉ phần của X₁ mà biến khác không đoán được mới góp vào hệ số.'),
    num('Có 4 quan sát: X = 0, 1, 2, 3 và Y = 1, 3, 4, 8. Giải 4a + 6b = 16 và 6a + 14b = 35. b bằng bao nhiêu?', ols([1, 3, 4, 8], [[0, 1, 2, 3]]).b[1], '', 'Nhân dòng đầu với 1,5: 6a + 9b = 24. Trừ đi: 5b = 11.'),
    dir('Thêm một biến bất kỳ vào hồi quy, vẫn cùng dữ liệu và biến đó có tương quan chút ít với phần dư. Điều gì xảy ra?', [['Tổng bình phương phần dư', 'down'], ['R²', 'up']], 'OLS có thêm một núm để vặn nên khớp hơn, dù biến đó có ích hay không. Chương 11 nói cách phạt việc này.'),
    multi('Hồi quy lương theo năm học và kinh nghiệm. Khi nào hệ số của năm học gần như không đổi so với lúc chỉ có một mình nó?', ['Kinh nghiệm không tương quan với năm học trong mẫu', 'Kinh nghiệm không liên quan tới lương khi đã cùng năm học'], ['Kinh nghiệm và năm học tương quan rất mạnh, và đều đi cùng lương', 'Kinh nghiệm được đo bằng tháng thay vì bằng năm'], 'Cần cả hai mắt xích thì con số mới dịch: biến thêm vào phải dính với X **và** với Y. Đơn vị đo không liên quan.'),
    mcq('Vì sao phần dư của OLS không tương quan với X trong chính mẫu đó?', 'Vì nếu còn, đổi độ dốc sẽ giảm được sai số', ['Vì X được bốc thăm trong mọi nghiên cứu', 'Vì u ngoài đời luôn không dính gì tới X', 'Vì ta đã bỏ hết các điểm nằm xa đường trước khi tính'], 'Đây là hệ quả của phép tính, luôn đúng. Nó **không** chứng minh u thật không dính X.'),
    num('Trong bộ 400 người, hệ số năm học là 1,24 khi có đủ biến ở cột (4). Người học 16 năm so với 12 năm, mọi biến khác như nhau, hơn bao nhiêu $? (làm tròn 2 chữ số)', 4 * Number(REG.c4.b[1].toFixed(2)), '$', '4 × 1,24.', 0.02),
    mcq('Dale và Krueger so ai với ai?', 'Người nộp và đậu các trường ngang nhau, nhưng học trường khác nhau', ['Người học trường gắt với tất cả những người học trường thường', 'Người đậu trường gắt với người trượt chính trường đó', 'Sinh viên nhà giàu với sinh viên nhà nghèo ở cùng một trường'], 'Danh sách nộp và đậu hé lộ năng lực và tham vọng mà dữ liệu không ghi.'),
  ],
  study: { title: 'Cà phê và đau tim', story: 'Khảo sát 1.000 người (giả định). Không hút thuốc: 400 người không uống cà phê, 5% đau tim; 200 người uống cà phê, 6% đau tim. Hút thuốc: 100 người không uống cà phê, 20% đau tim; 300 người uống cà phê, 21% đau tim.', steps: [
    num('Trong 500 người uống cà phê, bao nhiêu % đau tim?', (200 * 6 + 300 * 21) / 500, '%', '(12 + 63) ÷ 500.'),
    num('Trong 500 người không uống, bao nhiêu % đau tim?', (400 * 5 + 100 * 20) / 500, '%', '(20 + 20) ÷ 500.'),
    num('So thô, cà phê đi cùng thêm bao nhiêu điểm %?', 15 - 8, 'điểm %', '15 − 8.'),
    num('Giữ việc hút thuốc cố định thì chênh bao nhiêu điểm %?', 1, 'điểm %', '6 − 5 = 1 và 21 − 20 = 1. Sáu trong bảy điểm là do người uống cà phê hay hút thuốc.'),
    mcq('Còn 1 điểm %. Có chắc đó là tác dụng của cà phê?', 'Chưa: hai nhóm có thể còn khác ở giấc ngủ', ['Rồi: đã giữ việc hút thuốc cố định nên hết lệch', 'Rồi: 1.000 người là đủ nhiều để kết luận', 'Chưa: phải giữ cố định cả việc đau tim nữa'], 'Giữ cố định một biến chỉ xoá được khác biệt ở biến đó.'),
  ] },
  terms: [
    ['Hồi quy bội', 'Multiple regression', 'Hồi quy có từ hai biến giải thích trở lên.'],
    ['Giữ cố định', 'Holding constant, controlling for', 'Chỉ so những quan sát có cùng giá trị của biến đó.'],
    ['Lọc bỏ', 'Partialling out', 'Lấy đi phần của một biến mà các biến khác đoán được.'],
    ['Định lý Frisch–Waugh', 'Frisch–Waugh–Lovell theorem', 'Hệ số hồi quy bội bằng độ dốc của hồi quy một biến sau khi lọc.'],
    ['Phương trình chuẩn', 'Normal equations', 'Hệ phương trình mà các hệ số OLS phải thoả.'],
    ['Chọn lọc theo biến quan sát được', 'Selection on observables', 'Giả định rằng sau khi giữ các biến đo được, hai nhóm không còn khác nhau.'],
  ],
});
