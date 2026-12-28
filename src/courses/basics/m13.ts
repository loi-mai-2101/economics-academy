import { defineModule, ex, f, flow, lab, list, m, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { round, sigma, sum } from './model';

const SALES = [12, 15, 9, 20, 14];
export default defineModule({
  id: 13, title: 'Đọc và viết tiếng Toán', refs: 'Warwick Refresher 4.2: ký hiệu tổng · OpenLearn Succeed with maths 1: tuần 1 (giải bài toán), tuần 8 (đọc và viết toán)',
  goal: 'Đọc trôi một dòng ký hiệu, biến câu chuyện thành phương trình và tự kiểm đáp số.',
  lessons: [
    { title: 'Số nhỏ ở chân và chữ Δ', idea: 'x₁, x₂ là tên của từng con số. Δx là "x thay đổi bao nhiêu".', blocks: [
      p('Quán bán 12 ly hôm thứ nhất, 15 ly hôm thứ hai, 9 ly hôm thứ ba. Gọi hết là x thì lẫn. Thêm số nhỏ ở chân: x₁ = 12, x₂ = 15, x₃ = 9. Số nhỏ đó gọi là **chỉ số dưới**. Nó chỉ là tên, không tính toán gì.'),
      table(['Viết', 'Nghĩa là'], ['x₂', 'Giá trị thứ hai của x'], ['`x_i`', 'Giá trị thứ i, với i là số thứ tự bất kỳ'], ['x²', 'x nhân x. Số ở **trên** thì có tính toán'], ['`P_t`', 'Giá ở thời điểm t'], ['`P_{t-1}`', 'Giá ở kỳ ngay trước đó']),
      p('**Δ** (đọc là "đen-ta") nghĩa là phần thay đổi: mới trừ cũ. Giá từ 20 lên 23 thì ΔP = 23 − 20 = 3. Lượng từ 100 xuống 85 thì ΔQ = −15.'),
      f('Độ dốc = Δy ÷ Δx'),
      warn('ΔP không phải Δ nhân P. Hai chữ dính liền thành **một** con số.'),
    ] },
    { title: 'Σ: cộng tất cả lại', idea: 'Σ là lệnh "cộng dồn": cho i chạy từ số ở dưới tới số ở trên.', blocks: [
      p('Năm ngày bán được 12, 15, 9, 20, 14 ly. Viết x₁ + x₂ + x₃ + x₄ + x₅ thì dài. Với 365 ngày thì không viết nổi. Nên người ta dùng chữ Hy Lạp Σ, đọc là "xích-ma":'),
      m('\\sum_{i=1}^{5} x_i = 12 + 15 + 9 + 20 + 14 = 70', 'Dưới chữ Σ: i bắt đầu từ 1. Trên chữ Σ: dừng ở 5. Bên phải: thứ đem cộng.'),
      lab('sigma'),
      steps('Tính `\\sum_{i=1}^{4} (2i + 1)`', 'i = 1 cho 3. i = 2 cho 5. i = 3 cho 7. i = 4 cho 9.', 'Cộng lại: 3 + 5 + 7 + 9 = **24**.'),
      p('Trung bình cộng viết gọn là `\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i`: cộng hết n số rồi chia cho n. Ở quán trên: 70 ÷ 5 = 14 ly mỗi ngày.'),
      warn('Σ của bình phương khác bình phương của Σ. Với 1 và 2: 1² + 2² = 5, còn (1 + 2)² = 9.'),
    ] },
    { title: 'Các dấu nối: ∈, ⇒, ⇔', idea: 'Mỗi dấu là một cụm từ quen thuộc được viết tắt.', blocks: [
      table(['Dấu', 'Đọc là', 'Ví dụ'], ['∈', 'thuộc, nằm trong', 'x ∈ [0, 10]: x nằm từ 0 tới 10'], ['⇒', 'suy ra, nếu… thì', 'x = 3 ⇒ x² = 9'], ['⇔', 'khi và chỉ khi', '2x = 6 ⇔ x = 3'], ['≈', 'xấp xỉ', '√2 ≈ 1,414'], ['≡ hoặc :=', 'được đặt là', 'π ≡ R − C: gọi tiền lãi R − C là π (không phải 3,14)'], ['∀', 'với mọi', '∀x: x² ≥ 0'], ['ℝ', 'mọi số trên trục số', 'x ∈ ℝ']),
      p('Dấu ⇒ chỉ đi **một chiều**. Trời mưa ⇒ đường ướt. Nhưng đường ướt chưa chắc trời mưa: có thể có người vừa rửa xe. Tương tự, x = 3 ⇒ x² = 9, nhưng x² = 9 còn có thể do x = −3.'),
      p('Dấu ⇔ đi được cả hai chiều: hai câu cùng đúng hoặc cùng sai. Cộng, trừ cùng một số, hay nhân, chia hai vế cho cùng một số khác 0 đều là những bước ⇔.'),
      warn('Bình phương hai vế chỉ là ⇒, không phải ⇔. Nó có thể đẻ thêm nghiệm sai, nên phải thử lại nghiệm.'),
    ] },
    { title: 'Từ câu chuyện tới phương trình', idea: 'Đặt tên cho thứ chưa biết, rồi dịch từng câu, từng câu một.', blocks: [
      flow(['ask', 'Đặt tên', 'hỏi gì thì gọi là x'], ['talk', 'Dịch', 'mỗi câu một dòng'], ['tool', 'Giải', 'gỡ từng lớp'], ['check', 'Thử lại', 'vào câu chuyện gốc']),
      table(['Lời', 'Toán'], ['hơn x là 5', 'x + 5'], ['gấp ba x', '3x'], ['kém y là 4', 'y − 4'], ['20% của x', '0,2x'], ['x tăng 20%', '1,2x'], ['cả hai cộng lại là 90', 'x + y = 90'], ['là, bằng, vừa đủ', '='], ['ít nhất, tối đa', '≥, ≤']),
      steps('Ben kiếm hơn Anna $300 mỗi tháng. Hai người cộng lại $5.100. Anna kiếm bao nhiêu?', 'Đặt tên: lương Anna là x.', 'Dịch câu đầu: lương Ben là x + 300.', 'Dịch câu sau: x + (x + 300) = 5.100.', 'Giải: 2x = 4.800, nên **x = 2.400**.', 'Thử vào câu chuyện: Ben 2.700, tổng 5.100. Đúng.'),
      warn('"Số khách gấp 5 lần số nhân viên": gọi K là số khách, N là số nhân viên, viết K = 5N, không phải 5K = N. Thử một ví dụ: 2 nhân viên thì 10 khách.'),
    ] },
    { title: 'Tự kiểm đáp số', idea: 'Bốn câu hỏi ngắn bắt được phần lớn lỗi mà không cần xem lời giải.', blocks: [
      list('**Cỡ có hợp lý không?** Nhẩm bằng số tròn trước', '**Đơn vị có khớp không?** $ mỗi giờ × giờ = $', '**Thử trường hợp dễ**: thay 0 hoặc 1 vào xem có vô lý không', '**Thay ngược** đáp số vào câu chuyện gốc'),
      steps('Có người bảo: đi 180 km, tốc độ 60 km/giờ, mất 10.800 giờ', 'Cỡ: hơn một năm trời cho một chuyến xe. Vô lý.', 'Đơn vị: km × km/giờ không ra giờ. Phải là km ÷ (km/giờ).', 'Sửa: 180 ÷ 60 = **3 giờ**.'),
      ex('Công thức tiền điện là 12 + 0,15x. Thử x = 0: còn $12. Hợp lý, vì đó là phí thuê bao. Nếu công thức cho ra số âm khi x = 0 thì phải xem lại.'),
      p('Đơn vị là người gác cổng tốt nhất. Chỉ cộng được hai thứ **cùng đơn vị**. Đô cộng với đô thì được, đô cộng với phần trăm thì không.'),
    ] },
    { title: 'Đọc trọn một câu toán', idea: 'Gặp dòng ký hiệu dài thì đọc chậm, từng cụm, rồi thử với vài con số.', blocks: [
      p('Đây là kiểu câu bạn sẽ gặp trong sách kinh tế: "Với `P_t > 0`, doanh thu cả năm là"'),
      m('R = \\sum_{t=1}^{12} P_t\\,Q_t'),
      steps('Đọc từng cụm', '"Với `P_t > 0`": giá tháng nào cũng dương.', '`P_t Q_t`: giá nhân lượng của tháng t, tức doanh thu tháng đó.', 'Σ từ t = 1 tới 12: cộng doanh thu của 12 tháng.', 'Cả câu: **doanh thu năm là tổng doanh thu các tháng**.', 'Thử với 2 tháng, giá 5 và 6, lượng 10 và 20: 5 × 10 + 6 × 20 = $170.'),
      p('Sách toán không đọc như tiểu thuyết. Một dòng mất năm phút là bình thường, với cả người trong nghề. Hãy cầm bút, thay số nhỏ vào và xem điều gì xảy ra.'),
      p('Từ đây bạn đã đủ công cụ cho môn **Toán cho kinh tế**. Câu hỏi mở đầu của môn đó: khi đồ thị là đường cong, độ dốc tại **một điểm** là gì?'),
    ] },
  ],
  quiz: [
    num('x₁ = 4, x₂ = 7, x₃ = 1. Tính x₁ + 2x₃.', 4 + 2, '', 'Số nhỏ ở chân chỉ là tên. x₃ = 1, nên 4 + 2 × 1.'),
    num('Giá từ $45 xuống $38. ΔP bằng mấy? (nhớ dấu)', 38 - 45, '$', 'Mới trừ cũ: 38 − 45. Dấu trừ nói rằng giá giảm.'),
    num('Khi x từ 2 lên 6 thì y từ 10 lên 34. Tính Δy ÷ Δx.', (34 - 10) / (6 - 2), '', '24 ÷ 4. Đó chính là độ dốc.'),
    num('Tính `\\sum_{i=1}^{5} i`.', sigma(1, 5, (i) => i), '', '1 + 2 + 3 + 4 + 5.'),
    num('Tính `\\sum_{i=1}^{3} i^2`.', sigma(1, 3, (i) => i * i), '', '1 + 4 + 9 = 14. Cộng trước rồi bình phương ra 36, sai.'),
    num('Tính `\\sum_{i=3}^{6} 2i`.', sigma(3, 6, (i) => 2 * i), '', 'i bắt đầu từ 3: 6 + 8 + 10 + 12. Có 4 số hạng.'),
    num('x₁ = 5, x₂ = 9, x₃ = 7, x₄ = 3. Tính trung bình `\\bar{x}`.', sum([5, 9, 7, 3]) / 4, '', '24 ÷ 4.'),
    num('`\\sum_{i=1}^{10} 3` bằng mấy?', 30, '', 'Cộng số 3 mười lần. Thứ đem cộng không có i nên lần nào cũng là 3.'),
    mcq('x ∈ [2, 5) đọc là gì?', 'x từ 2 tới dưới 5, có lấy 2', ['x từ 2 tới 5, lấy cả hai đầu', 'x là số 2 hoặc số 5', 'x lớn hơn 2 và không quá 5'], 'Ngoặc vuông lấy đầu mút, ngoặc tròn thì không.'),
    mcq('Câu nào đúng?', 'x = −4 ⇒ x² = 16', ['x² = 16 ⇒ x = 4', 'x² = 16 ⇔ x = 4', 'x² = 16 ⇒ x = 8'], 'Từ x² = 16 chỉ suy được x = 4 **hoặc** x = −4, nên không quay ngược về một số duy nhất.'),
    mcq('"Giá vé trẻ em t bằng một nửa giá vé người lớn a, bớt thêm $2". Viết thế nào?', '`t = \\frac{a}{2} - 2`', ['`t = \\frac{a - 2}{2}`', '`t = 2a - 2`', '`a = \\frac{t}{2} - 2`'], 'Chia đôi trước, bớt 2 sau. (a − 2)/2 là bớt 2 rồi mới chia đôi.'),
    mcq('Mỗi giáo viên có 20 học sinh. G là số giáo viên, H là số học sinh. Phương trình nào đúng?', 'H = 20G', ['G = 20H', '20H = G', 'H = G + 20'], 'Thử G = 3: phải có 60 học sinh. Viết theo thứ tự chữ trong câu dễ ra 20H = G, sai.'),
    num('Ba người góp $1.900. Ben góp gấp đôi Anna. Chloe góp hơn Anna $300. Anna góp bao nhiêu?', (1900 - 300) / 4, '$', 'x + 2x + (x + 300) = 1.900 → 4x = 1.600.'),
    num('Một số tăng 25% rồi bớt đi 10 thì còn 65. Số đó là mấy?', (65 + 10) / 1.25, '', '1,25x − 10 = 65 → 1,25x = 75.'),
    mcq('Lương $18 mỗi giờ, làm 35 giờ mỗi tuần, 50 tuần. Ai đó tính ra $315.000 một năm. Nhẩm nhanh cho thấy?', 'Sai khoảng 10 lần, phải cỡ $30.000', ['Hợp lý, vì có ba số nhân nhau', 'Sai khoảng 2 lần, phải cỡ $150.000', 'Sai khoảng 100 lần, phải cỡ $3.000'], '20 × 30 × 50 = 30.000. Con số đúng là 31.500, người kia gõ thừa một số 0.'),
    multi('Phép tính nào cho đơn vị là đô?', ['($ mỗi kg) × kg', '$ ÷ (số không có đơn vị)'], ['$ ÷ kg', '($ mỗi giờ) ÷ giờ'], 'kg ở mẫu và kg ở tử triệt tiêu. $ ÷ kg vẫn là "đô mỗi kg", chưa phải đô.'),
    num('Giá hai tháng: P₁ = 10, P₂ = 12. Lượng: Q₁ = 30, Q₂ = 25. Tính `\\sum_{t=1}^{2} P_t Q_t`.', sum([10 * 30, 12 * 25]), '', 'Nhân từng tháng rồi cộng: 300 + 300. Cộng giá, cộng lượng rồi nhân ra 1.210, sai.'),
  ],
  study: { title: 'Đọc báo cáo tuần của quán cà phê', story: 'Báo cáo ghi: `x_i` là số ly bán ngày i, với i = 1,…,5: 12, 15, 9, 20, 14. Mỗi ly lãi $3. Tiền thuê quán $100 mỗi tuần. Lãi tuần: `L = 3\\sum_{i=1}^{5} x_i - 100`.', steps: [
    num('Lãi tuần này là bao nhiêu?', 3 * sum(SALES) - 100, '$', 'Tổng 70 ly: 3 × 70 − 100.'),
    num('Trung bình `\\bar{x}` là 14. Ngày lệch xa trung bình nhất thì lệch bao nhiêu ly?', Math.max(...SALES.map((x) => Math.abs(x - 14))), 'ly', 'Tính |xᵢ − 14|: 2, 1, 5, 6, 0. Ngày thứ tư lệch 6.'),
    num('Tính `\\sum_{i=1}^{5} (x_i - 14)`.', 0, '', '−2 + 1 − 5 + 6 + 0 = 0. Tổng độ lệch so với trung bình luôn bằng 0. Môn Thống kê sẽ dùng lại điều này.'),
    num('Tuần sau chủ quán muốn L ≥ 200. Cần bán tối thiểu mấy ly cả tuần?', (200 + 100) / 3, 'ly', 'Gọi S là tổng số ly: 3S − 100 ≥ 200 → 3S ≥ 300 → S ≥ 100.'),
    num('Số ly cả tuần đang là 70, tăng 5% mỗi tuần. Bao nhiêu tuần thì đạt 100? (làm tròn 1 chữ số lẻ)', round(Math.log(100 / 70) / Math.log(1.05), 1), 'tuần', '70 × 1,05 mũ t = 100 → t = ln(100 ÷ 70) ÷ ln 1,05 = 0,3567 ÷ 0,0488 ≈ 7,3.', 0.06),
  ] },
  terms: [
    ['Chỉ số dưới', 'Subscript', 'Số nhỏ ở chân để đặt tên: x₁, x₂.'],
    ['Delta', 'Delta (Δ)', 'Phần thay đổi: mới trừ cũ.'],
    ['Ký hiệu tổng', 'Summation (Σ)', 'Cộng dồn khi i chạy từ số dưới tới số trên.'],
    ['Suy ra', 'Implies (⇒)', 'Nếu câu trước đúng thì câu sau đúng, không có chiều ngược lại.'],
    ['Khi và chỉ khi', 'If and only if (⇔)', 'Hai câu cùng đúng hoặc cùng sai.'],
    ['Trung bình cộng', 'Mean', 'Tổng chia cho số lượng.'],
  ],
});
