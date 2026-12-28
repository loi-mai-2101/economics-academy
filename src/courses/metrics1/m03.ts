import { bars, defineModule, dir, ex, f, lab, list, m, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { STAFF, line } from './model';

const s = line(STAFF.x, STAFF.y), t = line([1, 2, 3, 4], [3, 5, 4, 8]);
export default defineModule({
  id: 3, title: 'Đường thẳng qua đám mây', refs: 'LSE EC1C1 (2026/27): hồi quy OLS · MIT 14.32 (2007): mục 6 và 9 · MIT 14.32 (2022): ghi chú bài giảng 5 và 8',
  goal: 'Tự tính một đường hồi quy bằng tay, đọc đúng độ dốc, phần dư và R².',
  lessons: [
    { title: 'Kẻ đường nào là hợp nhất?', idea: 'Chọn đường làm cho tổng bình phương các khoảng cách dọc nhỏ nhất.', blocks: [
      p('Năm nhân viên quán của Anna có số năm kinh nghiệm và lương giờ như sau (giả định). Kinh nghiệm thêm một năm thì lương đi cùng cao hơn bao nhiêu?'),
      table(['Kinh nghiệm (năm)', '0', '1', '2', '3', '4'], ['Lương giờ ($)', '14', '16', '19', '18', '23']),
      lab('fit'),
      p('Vì sao phải **bình phương**? Vì cộng khoảng cách có dấu thì phần âm và phần dương triệt tiêu nhau, đường rất tệ cũng ra 0. Bình phương làm mọi sai lệch thành dương, và phạt nặng sai lệch lớn.'),
      p('Cách chọn này tên là **bình phương nhỏ nhất thông thường**, viết tắt **OLS**. Kẻ được đường đó gọi là chạy một **hồi quy**.'),
    ] },
    { title: 'Tính bằng tay', idea: 'Độ dốc là mức X và Y cùng lệch khỏi trung bình, chia cho mức X tự lệch.', blocks: [
      p('Trung bình kinh nghiệm là 2 năm, trung bình lương là $18. Ghi mỗi người lệch bao nhiêu so với hai số đó.'),
      table(['X − 2', 'Y − 18', 'Nhân nhau', '(X − 2)²'], ['−2', '−4', '8', '4'], ['−1', '−2', '2', '1'], ['0', '1', '0', '0'], ['1', '0', '0', '1'], ['2', '5', '10', '4'], ['', '**Cộng**', '**20**', '**10**']),
      steps('Từ bảng ra đường', 'Độ dốc: 20 ÷ 10 = **2**. Mỗi năm kinh nghiệm đi cùng lương cao hơn $2.', 'Đường luôn đi qua điểm trung bình (2 năm, $18).', 'Lùi về 0 năm: 18 − 2 × 2 = **14**. Đó là điểm cắt.'),
      m('\\hat\\beta_1 = \\frac{\\sum (X_i - \\bar{X})(Y_i - \\bar{Y})}{\\sum (X_i - \\bar{X})^2} \\qquad \\hat\\beta_0 = \\bar{Y} - \\hat\\beta_1 \\bar{X}', 'Tử số cho biết X và Y có cùng cao cùng thấp không. Dấu mũ nghĩa là "tính được từ mẫu". Đây chính là công thức b = Cov ÷ Var ở môn Thống kê.'),
    ] },
    { title: 'Đọc độ dốc thành lời', idea: 'X tăng một đơn vị thì Y trung bình cao hơn bao nhiêu đơn vị. Phải nói đủ cả hai đơn vị.', blocks: [
      f('Lương dự đoán = 14 + 2 × kinh nghiệm'),
      list('**Độ dốc 2**: so hai người hơn nhau một năm kinh nghiệm, người nhiều hơn được trả cao hơn trung bình $2 mỗi giờ.', '**Điểm cắt 14**: người chưa có kinh nghiệm được dự đoán $14.', '**Dự đoán** cho 3 năm: 14 + 6 = $20.'),
      p('Đổi đơn vị thì con số đổi, quan hệ không đổi. Đo kinh nghiệm bằng **tháng** thì độ dốc là 2 ÷ 12 ≈ 0,17 $ mỗi tháng. Độ dốc nhỏ chưa chắc là ảnh hưởng yếu.'),
      warn('Đừng kéo đường ra ngoài vùng có dữ liệu. Ở đây dữ liệu dừng ở 4 năm. Người 40 năm kinh nghiệm được $94 một giờ? Không có gì bảo đảm đường còn thẳng tới đó.'),
      warn('Nói "đi cùng", chưa nói "làm tăng". Người ở lại lâu có thể vốn giỏi hơn, nên lương cao không chỉ vì kinh nghiệm.'),
    ] },
    { title: 'Phần dư và R²', idea: 'Mỗi lệch khỏi trung bình tách làm hai: phần đường đoán được và phần còn dư.', blocks: [
      pic('parts'),
      p('Người 4 năm kinh nghiệm được trả 23, đường đoán 22. **Phần dư** là 23 − 22 = 1. Phần dư của năm người: 0, 0, 1, −2, 1. Cộng lại luôn bằng 0.'),
      steps('Đường giải thích được bao nhiêu?', 'Lương lệch khỏi 18: tổng bình phương là 16 + 4 + 1 + 0 + 25 = **46**.', 'Phần dư: 0 + 0 + 1 + 4 + 1 = **6**. Đây là phần đường không đoán được.', 'Phần đoán được: 46 − 6 = 40.', 'R² = 40 ÷ 46 = **0,87**.'),
      m('R^2 = 1 - \\frac{\\sum \\hat u_i^2}{\\sum (Y_i - \\bar{Y})^2}', 'Đi từ 0 (đường chẳng hơn gì đoán trung bình) tới 1 (mọi điểm nằm trên đường).'),
      warn('R² cao không có nghĩa là quan hệ nhân quả, R² thấp không có nghĩa là vô dụng. Trong thí nghiệm bốc thăm, R² có thể chỉ 0,01 mà tác dụng vẫn đo đúng.'),
    ] },
    { title: 'Đường hồi quy bám theo các trung bình', idea: 'Hồi quy tóm tắt trung bình của Y ở từng mức X, không nói về từng người.', blocks: [
      p('Cả môn này dùng chung một bộ số liệu: **400 nhân viên giả định**, do máy tính sinh ra. Chia họ theo số năm đi học rồi lấy lương trung bình:'),
      bars('Lương giờ trung bình theo số năm học', '$', [['12 năm trở xuống', 17.05], ['13–15 năm', 21.87], ['16 năm trở lên', 26.9]]),
      p('Trung bình đi lên khá đều. OLS vẽ một đường thẳng bám theo các trung bình đó: lương = −2,04 + 1,73 × số năm học. Quanh đường, từng người vẫn cao thấp rất khác nhau, R² chỉ 0,23.'),
      steps('Trường hợp đặc biệt: X chỉ là 0 hoặc 1', 'Trong thí nghiệm, đặt D = 1 nếu được can thiệp, D = 0 nếu không.', 'Ở D = 0 đường đi qua trung bình nhóm đối chứng, ở D = 1 qua trung bình nhóm can thiệp.', 'D tăng từ 0 lên 1, nên **độ dốc chính là chênh lệch hai trung bình**.'),
      p('Vậy phân tích một thí nghiệm cũng là chạy một hồi quy. Từ đây mọi thứ dùng chung một công cụ.'),
    ] },
    { title: 'Một điểm có thể kéo cả đường', idea: 'Điểm nằm xa về phía X có sức kéo lớn, như người ngồi đầu bập bênh.', blocks: [
      lab('drag'),
      p('Chấm ở **giữa** đám mây, kéo cao mấy cũng chỉ nâng đường lên, độ dốc gần như cũ. Chấm ở **rìa** thì xoay cả đường, vì công thức nhân với X − trung bình của X.'),
      p('Gặp một điểm lạ: trước hết kiểm có nhập sai không (lương 180 thay vì 18). Nếu số đúng, báo kết quả cả khi có và khi không có nó. Đừng lặng lẽ xoá.'),
      ex('Hồi quy tài sản theo học vấn mà trong mẫu có một tỉ phú bỏ học: một mình người đó có thể làm độ dốc đổi dấu.'),
    ] },
  ],
  quiz: [
    num('X: 1, 2, 3, 4. Y: 3, 5, 4, 8. Độ dốc OLS là bao nhiêu?', t.b, '', 'Trung bình 2,5 và 5. Tử: 3 + 0 − 0,5 + 4,5 = 7. Mẫu: 2,25 + 0,25 + 0,25 + 2,25 = 5. 7 ÷ 5.'),
    num('X: 1, 2, 3, 4. Y: 3, 5, 4, 8. Độ dốc OLS là 1,4. Điểm cắt là bao nhiêu?', t.a, '', 'Trung bình Y trừ độ dốc nhân trung bình X: 5 − 1,4 × 2,5.'),
    mcq('Tiền thuê nhà ($/tháng) = 400 + 12 × diện tích (m²). Đọc số 12 thế nào?', 'Nhà rộng hơn 1 m² có tiền thuê cao hơn trung bình $12', ['Mỗi m² có giá thuê là $12, kể cả phần 400', 'Tăng diện tích 1% thì tiền thuê tăng 12%', 'Diện tích giải thích được 12% khác biệt về tiền thuê'], 'Độ dốc so hai căn hơn nhau 1 m². Giá bình quân mỗi m² còn gồm cả 400, và 12% là chuyện của R².'),
    num('Tiền thuê ($/tháng) = 400 + 12 × diện tích (m²). Một căn 50 m² cho thuê $1.050. Phần dư là bao nhiêu?', 1050 - (400 + 12 * 50), '$', 'Thật trừ dự đoán: 1.050 − 1.000. Căn này đắt hơn mức thường gặp.'),
    num('Tổng bình phương phần dư là 30, tổng bình phương độ lệch của Y là 120. R² bằng bao nhiêu?', 1 - 30 / 120, '', '1 − 30 ÷ 120.'),
    num('Độ dốc của lương ($) theo kinh nghiệm (năm) là 1,8. Nếu đo lương bằng xu (1 $ = 100 xu), độ dốc là bao nhiêu?', 180, 'xu mỗi năm', '1,8 $ = 180 xu. Quan hệ không đổi, chỉ đơn vị đổi.'),
    mcq('Trong một thí nghiệm, D = 1 là nhận học bổng. Hồi quy điểm thi theo D ra: điểm = 61 + 4D. Nhóm nhận học bổng được trung bình bao nhiêu điểm?', '65', ['4', '61', '57'], 'Thay D = 1: 61 + 4. Số 61 là trung bình nhóm đối chứng, 4 là chênh lệch.'),
    dir('Trong đám điểm dốc lên, bạn kéo điểm có X **lớn nhất** xuống rất thấp. Đường OLS mới so với cũ?', [['Độ dốc', 'down'], ['Trung bình của Y', 'down']], 'Điểm ở rìa phải kéo đầu đường xuống. Đường vẫn đi qua điểm trung bình, mà trung bình của Y cũng vừa giảm.'),
    mcq('Điều nào luôn đúng với đường OLS có điểm cắt?', 'Phần dư cộng lại bằng 0', ['Một nửa số điểm nằm đúng trên đường', 'Số điểm phía trên bằng số điểm phía dưới', 'Phần dư nào cũng nhỏ hơn độ dốc'], 'Đường đi qua điểm trung bình nên lệch trên và lệch dưới bù nhau về tổng, không phải về số lượng điểm.'),
    mcq('Nghiên cứu A có R² = 0,85, nghiên cứu B có R² = 0,02 nhưng B bốc thăm. Cái nào đáng tin hơn về nhân quả?', 'B, vì bốc thăm loại được khác biệt có sẵn', ['A, vì đường khớp dữ liệu tốt hơn nhiều', 'A, vì R² = 0,85 nghĩa là 85% khả năng đúng', 'Như nhau, vì cả hai đều dùng OLS'], 'R² nói đường khớp cỡ nào, không nói X có gây ra Y không.'),
    multi('Hồi quy số giờ ngủ theo số tách cà phê, dữ liệu từ 0 tới 5 tách: giờ ngủ = 7,8 − 0,3 × số tách. Câu nào đúng?', ['Người uống 2 tách ngủ ít hơn người không uống trung bình 0,6 giờ', 'Người không uống được dự đoán ngủ 7,8 giờ'], ['Uống 20 tách thì ngủ 1,8 giờ', 'Bớt một tách chắc chắn ngủ thêm 0,3 giờ'], '20 tách nằm ngoài dữ liệu. Câu cuối là câu nhân quả: có thể người mất ngủ mới phải uống nhiều.'),
    num('Lương dự đoán = 14 + 2 × năm kinh nghiệm. Hai người hơn nhau 5 năm thì lương dự đoán hơn nhau bao nhiêu $?', 5 * s.b, '$', '5 × 2. Điểm cắt triệt tiêu khi trừ.'),
  ],
  study: { title: 'Quán kem của Ben', story: 'Ben ghi nhiệt độ (°C) và số kem bán được trong 4 ngày: 20° bán 50, 24° bán 70, 28° bán 74, 32° bán 106. (Số liệu giả định.)', steps: [
    num('Nhiệt độ trung bình là 26°. Số kem trung bình mỗi ngày là bao nhiêu?', (50 + 70 + 74 + 106) / 4, 'cây', '300 ÷ 4.'),
    num('Độ lệch của nhiệt độ là −6, −2, 2, 6. Độ dốc OLS là bao nhiêu?', line([20, 24, 28, 32], [50, 70, 74, 106]).b, 'cây mỗi độ', 'Độ lệch của kem: −25, −5, −1, 31. Tử: 150 + 10 − 2 + 186 = 344. Mẫu: 36 + 4 + 4 + 36 = 80. 344 ÷ 80.'),
    num('Điểm cắt là bao nhiêu? (giữ 1 chữ số lẻ)', line([20, 24, 28, 32], [50, 70, 74, 106]).a, 'cây', '75 − 4,3 × 26. Số âm vì 0°C nằm quá xa dữ liệu, đừng đọc thành lời.', 0.05),
    num('Dự đoán cho ngày 30°C?', -36.8 + 4.3 * 30, 'cây', '−36,8 + 129.', 0.1),
    mcq('Ben muốn đoán doanh số ngày 45°C bằng đường này. Bạn khuyên gì?', 'Không nên: 45° quá xa vùng 20–32° đã có dữ liệu', ['Được, vì R² của đường này cao', 'Được, miễn là làm tròn kết quả', 'Không nên: OLS chỉ mô tả quá khứ, không dự đoán'], 'Nóng quá thì người ta có khi ở nhà. Đường thẳng chỉ được kiểm trong vùng đã thấy.'),
  ] },
  terms: [
    ['Bình phương nhỏ nhất thông thường', 'Ordinary least squares (OLS)', 'Chọn đường có tổng bình phương phần dư nhỏ nhất.'],
    ['Hệ số góc, độ dốc', 'Slope coefficient', 'X tăng một đơn vị thì Y dự đoán đổi bao nhiêu.'],
    ['Điểm cắt', 'Intercept', 'Y dự đoán khi mọi X bằng 0.'],
    ['Giá trị dự đoán', 'Fitted value', 'Y mà đường đoán cho một mức X.'],
    ['Phần dư', 'Residual', 'Y thật trừ Y dự đoán.'],
    ['Hệ số xác định R²', 'R-squared', 'Phần dao động của Y mà đường đoán được, từ 0 tới 1.'],
  ],
});
