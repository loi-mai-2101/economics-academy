import { defineModule, dir, ex, f, lab, m, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { round } from './model';

export default defineModule({
  id: 11, title: 'Tối ưu có ràng buộc', refs: 'MIT 18.02 (2007): bài 13 · LSE MA108: phương pháp Lagrange',
  goal: 'Tìm lựa chọn tốt nhất trong giới hạn cho trước, và biết nới giới hạn thêm một chút thì đáng bao nhiêu.',
  lessons: [
    { title: 'Tốt nhất trong tầm tay', idea: 'Đỉnh núi nằm ngoài hàng rào thì ta tìm chỗ cao nhất dọc theo hàng rào.', blocks: [
      p('Anna có $40. Vé phim $2, cà phê $1. Cô thích cả hai: U = xy. Càng nhiều càng vui nên không có đỉnh nào cả. Chỉ có túi tiền chặn lại: 2x + y = 40.'),
      steps('Cách 1: thay ràng buộc vào', 'Tiêu hết tiền thì y = 40 − 2x.', 'Hữu dụng chỉ còn một biến: `U = x(40 - 2x) = 40x - 2x^2`.', 'Đạo hàm bằng 0: 40 − 4x = 0, nên x = **10**, y = **20**.', 'U = **200**.'),
      p('Cách này tốt khi ràng buộc dễ chuyển vế. Khi ràng buộc phức tạp hoặc có nhiều biến, ta cần cách khác, và cách đó còn cho thêm một thông tin quý.'),
    ] },
    { title: 'Chạm vừa đủ', idea: 'Ở chỗ tốt nhất, đường mức vừa chạm hàng rào, không cắt qua.', blocks: [
      lab('tangency'),
      p('Nếu đường mức còn **cắt** đường ngân sách, bạn có thể trượt dọc ngân sách để leo lên đường mức cao hơn. Hết trượt được là khi hai đường **tiếp xúc**: cùng một độ dốc.'),
      m('\\frac{U_x}{U_y} = \\frac{P_x}{P_y} \\quad\\iff\\quad \\frac{U_x}{P_x} = \\frac{U_y}{P_y}', 'Trái: đánh đổi trong lòng bằng đánh đổi ngoài chợ. Phải: đô cuối cùng tiêu vào đâu cũng vui thêm như nhau.'),
      ex('Tại x = 4, y = 32: đô tiêu cho vé thêm 32/2 = 16 vui, đô tiêu cho cà phê chỉ thêm 4/1 = 4. Vậy nên bớt cà phê, mua thêm vé.'),
    ] },
    { title: 'Phương pháp Lagrange', idea: 'Biến bài có hàng rào thành bài không có hàng rào, bằng cách đặt giá cho việc vượt rào.', blocks: [
      p('Tưởng tượng tiêu lố một đô thì bị phạt λ đơn vị vui (λ đọc là "lam-đa"). Ghép tiền phạt vào mục tiêu:'),
      m('ℒ = xy + λ\\,(40 - 2x - y)', 'Chữ hoa kiểu viết tay ở đầu là tên của cả biểu thức, gọi là **hàm Lagrange**. Trong ngoặc là số tiền còn lại.'),
      steps('Giải', 'Theo x: `y - 2λ = 0`, nên y = 2λ.', 'Theo y: `x - λ = 0`, nên x = λ.', 'Theo λ: `40 - 2x - y = 0`, chính là ràng buộc.', 'Thay vào: 40 − 2λ − 2λ = 0, nên **λ = 10**.', 'x = 10, y = 20. Khớp với cách 1.'),
      p('Chọn đúng mức phạt thì Anna tự dừng ở đúng $40, như thể hàng rào không cần thiết.'),
      table(['Bước', 'Làm gì'], ['1', 'Viết ràng buộc thành dạng "… = 0"'], ['2', 'Hàm Lagrange = mục tiêu + λ × (phần trong ràng buộc)'], ['3', 'Cho đạo hàm theo từng biến và theo λ bằng 0'], ['4', 'Khử λ, tìm x và y, rồi tính lại λ']),
      warn('Lagrange cho **ứng viên**. Nếu mục tiêu có đường mức cong về phía gốc như xy, ứng viên là đỉnh. Trường hợp lạ thì phải so với các điểm hai đầu.'),
    ] },
    { title: 'λ là giá bóng', idea: 'λ cho biết nới hàng rào thêm một đơn vị thì mục tiêu tăng bao nhiêu.', blocks: [
      p('Ở bài trên λ = 10. Thử cho Anna thêm $1, thành $41, rồi giải lại: x = 10,25, y = 20,5, U = 210,1. Tăng khoảng **10**. Đúng bằng λ.'),
      steps('Kiểm bằng công thức', 'Ngân sách M bất kỳ: x = M/4, y = M/2.', 'Hữu dụng tốt nhất: `U^* = \\frac{M^2}{8}`.', 'Đạo hàm theo M: M/4. Tại M = 40 là **10**. Đó là λ.'),
      m('λ = \\frac{dU^*}{dM}', '`U^*` là mức vui cao nhất đạt được với ngân sách M.'),
      p('Gọi là **giá bóng** vì không ai niêm yết nó, nhưng nó đúng là mức tối đa bạn nên trả cho **mỗi đơn vị** nới thêm, khi nới một chút.'),
      table(['Giới hạn', 'λ trả lời câu hỏi'], ['Ngân sách', 'Thêm $1 thì vui thêm bao nhiêu?'], ['Giờ máy', 'Đáng trả bao nhiêu để thuê thêm một giờ máy?'], ['Mức phát thải', 'Giấy phép xả thêm một tấn đáng giá bao nhiêu?']),
    ] },
    { title: 'Làm đủ hàng với chi phí thấp nhất', idea: 'Lật bài toán lại: cố định sản lượng, tìm cách ghép rẻ nhất.', blocks: [
      p('Xưởng bánh `Q = 10\\sqrt{LK}` nhận đơn 100 bánh mỗi giờ. Thợ $20 mỗi giờ, lò $5 mỗi giờ. Thuê bao nhiêu thợ, bao nhiêu lò?'),
      steps('Giải', 'Ràng buộc: `10\\sqrt{LK} = 100`, nên LK = 100.', 'Điều kiện chạm: MPL/MPK = giá thợ/giá lò. Vế trái là K/L, vế phải là 20/5 = 4.', 'Vậy K = 4L. Thay vào: 4L² = 100, L = **5**, K = **20**.', 'Chi phí: 20 × 5 + 5 × 20 = **$200**.'),
      p('Thợ đắt gấp 4 lần lò nên xưởng dùng số lò gấp 4 số thợ. Lương tăng thì xưởng dùng thêm máy, bớt người.'),
      p('Nếu lấy ràng buộc là sản lượng thì λ là chi phí tăng thêm khi làm thêm một bánh. Đó chính là **chi phí biên**. Ở đây chi phí thấp nhất cho Q bánh là 2Q, nên λ = $2.'),
    ] },
    { title: 'Khi hàng rào có thể không chạm tới', idea: 'Hàng rào không chặn bạn thì nới nó ra cũng vô ích: giá bóng bằng 0.', blocks: [
      p('Ben lãi nhất khi đóng 4 bàn mỗi tuần. Nay xưởng chỉ đủ chỗ cho tối đa một số bàn nào đó. Đây là ràng buộc dạng **≤**, không phải dạng =.'),
      pic('shadow'),
      steps('Hai trường hợp', '**Tối đa 3 bàn.** Ben muốn làm hơn nên làm đúng 3. MR = 200 − 60 = 140, MC = 40 + 60 = 100.', 'Đang ở 3 bàn, nới thêm một chút thì lãi tăng với tốc độ 140 − 100 = $40 mỗi bàn. Vậy **λ = 40**.', 'λ chỉ đúng cho bước nhỏ. Nới hẳn một bàn thì lãi từ $200 lên $220, chỉ thêm $20, vì độ dốc tụt dần về 0 ở đỉnh.', '**Tối đa 6 bàn.** Ben vẫn chỉ làm 4. Thêm chỗ chẳng để làm gì, **λ = 0**.'),
      m('\\begin{gathered} λ \\ge 0, \\qquad \\text{phần còn thừa} \\ge 0 \\\\ λ \\times \\text{phần còn thừa} = 0 \\end{gathered}', 'Điều kiện **Kuhn–Tucker**: còn thừa thì giá bằng 0, có giá thì đã dùng hết.'),
      f('Cách làm: thử bỏ hàng rào trước. Nếu đáp số không vượt rào thì xong. Nếu vượt thì giải với dấu bằng.'),
      p('Ý này gặp khắp nơi. Đường vắng thì thêm làn không ai cần. Đường tắc thì mỗi làn thêm đáng rất nhiều tiền.'),
    ] },
  ],
  quiz: [
    num('U = xy, giá x là $4, giá y là $1, có $80. Mua bao nhiêu x?', 80 / 8, 'món', 'y = 4x, nên 4x + 4x = 80.'),
    num('U = xy, giá x là $4, giá y là $1, có $80. Giỏ tốt nhất là 10 món x, 40 món y. Đô cuối cùng thêm bao nhiêu độ vui (λ)?', 10, 'độ vui mỗi $', 'Một đô mua được 1/4 món x, mỗi món x thêm y = 40 độ vui: 40/4 = 10.'),
    mcq('Tại giỏ hiện tại, đô cuối cho x thêm 6 vui, đô cuối cho y thêm 9 vui. Nên làm gì?', 'Bớt tiền cho x, thêm tiền cho y', ['Bớt tiền cho y, thêm tiền cho x', 'Giữ nguyên, vì cả hai đều dương', 'Chỉ mua toàn y từ giờ'], 'Dời $1 từ x sang y được thêm khoảng 3 vui. Dời dần tới khi hai bên bằng nhau, không cần dời hết.'),
    num('Lãi tốt nhất với 50 giờ máy là $4.000, λ = 30. Thêm 2 giờ máy thì lãi khoảng bao nhiêu?', 4000 + 60, '$', '4.000 + 30 × 2.', 1),
    mcq('Chỗ thuê thêm giờ máy đòi $45 mỗi giờ, trong khi λ của giờ máy là $30. Nên thuê thêm không?', 'Không, vì một giờ chỉ làm lãi thêm $30', ['Có, vì λ dương nghĩa là đang thiếu máy', 'Có, vì thêm máy thì sản lượng luôn tăng', 'Không, vì λ dương nghĩa là đang thừa máy'], 'λ là giá tối đa nên trả. λ dương đúng là đang thiếu, nhưng chưa thiếu tới mức đáng $45.'),
    num('Xưởng cần LK = 144. Thợ $9, lò $4 mỗi giờ. Dùng điều kiện K/L = 9/4. Thuê mấy thợ?', 8, 'thợ', 'K = 2,25L nên 2,25L² = 144, L² = 64.'),
    num('Thợ $9, lò $4 mỗi giờ. Cách rẻ nhất để có LK = 144 là L = 8 thợ. Chi phí khi đó?', 9 * 8 + 4 * 18, '$', 'K = 144/8 = 18: 72 + 72.'),
    dir('Lương tăng, giá thuê máy giữ nguyên, hãng vẫn phải làm đủ sản lượng cũ. Điều gì xảy ra?', [['Số thợ', 'down'], ['Số máy', 'up'], ['Chi phí thấp nhất', 'up']], 'Điểm chạm trượt dọc đường đẳng lượng về phía dùng nhiều máy. Dù khéo xoay, chi phí vẫn tăng.'),
    num('Ben chỉ đủ chỗ cho 2 bàn. MR = 200 − 20Q, MC = 40 + 20Q. Giá bóng λ của chỗ làm, tính bằng $ mỗi bàn?', 160 - 80, '$', 'Tại Q = 2: MR = 160, MC = 80, lãi đang tăng $80 mỗi bàn. Đó là tốc độ tại chỗ. Nới hẳn một bàn thì được ít hơn, vì độ dốc giảm dần.'),
    mcq('Rạp có 500 ghế, tối nào cũng chỉ bán 300 vé dù đã chọn giá tốt nhất. Giá bóng của một ghế?', '0', ['Bằng giá vé', 'Bằng chi phí mua ghế', 'Âm, vì ghế đang thừa'], 'Ràng buộc không chạm tới. Thêm ghế không làm lãi đổi. Giá bóng không âm vì có thể để ghế trống.'),
    multi('Tại điểm tối ưu có ràng buộc bên trong, điều nào đúng?', ['Đường mức và ràng buộc cùng độ dốc', 'Lợi ích biên trên mỗi đô bằng nhau'], ['Mọi đạo hàm riêng của mục tiêu bằng 0', 'Số lượng hai món bằng nhau'], 'Còn muốn thêm nữa, nên đạo hàm của mục tiêu chưa bằng 0. Chỉ là không còn cách đổi chác nào có lợi.'),
  ],
  study: { title: 'Chia giờ học trước kỳ thi', story: 'Ben có 12 giờ để ôn Toán (x giờ) và Lịch sử (y giờ). Tổng điểm thêm được là `S = 12\\sqrt{x} + 6\\sqrt{2y}`. Ràng buộc: x + y = 12.', steps: [
    num('Đạo hàm riêng theo x là `6/\\sqrt{x}`. Nếu Ben học Toán 4 giờ, giờ thứ tư thêm khoảng bao nhiêu điểm?', 3, 'điểm', '6 ÷ 2.'),
    num('Đạo hàm riêng theo y là `6/\\sqrt{2y}`. Với y = 8, giờ Sử thêm bao nhiêu điểm?', 6 / 4, 'điểm', '6 ÷ √16. Ít hơn giờ Toán, nên phải dời giờ sang Toán.'),
    num('Cho hai bên bằng nhau: √x = √(2y), nên x = 2y. Ben nên học Toán mấy giờ?', 8, 'giờ', '2y + y = 12, y = 4, x = 8.'),
    num('Giá bóng λ của một giờ ôn thêm? (2 chữ số lẻ)', round(6 / Math.sqrt(8), 2), 'điểm', '6 ÷ √8 ≈ 2,12.'),
    mcq('Bạn rủ Ben đi làm thêm 1 giờ, tiền công đủ mua bộ đề giải sẵn giúp tăng 3 điểm mà không tốn thêm giờ ôn. Nên đi không?', 'Nên, vì mất khoảng 2,12 điểm mà được 3', ['Không, vì giờ ôn nào cũng quý', 'Không, vì tổng số giờ ôn bị giảm', 'Nên, vì giờ ôn cuối cùng vô ích'], 'λ là cái giá của một giờ. Giờ cuối không vô ích, chỉ là đáng ít hơn thứ đổi được.'),
  ] },
  terms: [
    ['Ràng buộc', 'Constraint', 'Giới hạn mà lựa chọn phải nằm trong.'],
    ['Nhân tử Lagrange', 'Lagrange multiplier (λ)', 'Giá đặt cho việc vượt ràng buộc một đơn vị.'],
    ['Giá bóng', 'Shadow price', 'Nới giới hạn thêm một đơn vị thì được thêm bao nhiêu.'],
    ['Điều kiện tiếp xúc', 'Tangency condition', 'Đường mức và ràng buộc cùng độ dốc tại điểm tốt nhất.'],
    ['Điều kiện Kuhn–Tucker', 'Kuhn–Tucker conditions', 'Còn thừa thì giá bóng bằng 0, có giá bóng thì đã dùng hết.'],
    ['Tối thiểu hoá chi phí', 'Cost minimisation', 'Làm đủ sản lượng cho trước với số tiền ít nhất.'],
  ],
});
