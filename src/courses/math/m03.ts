import { defineModule, dir, ex, flow, m, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { ben } from './model';

export default defineModule({
  id: 3, title: 'Ba quy tắc ghép và hàm ngược', refs: 'MIT 18.01 (2006): buổi 3–5 · LSE MA108: hàm ngược',
  goal: 'Lấy được đạo hàm khi các đại lượng nhân nhau, chia nhau hoặc nối tiếp nhau.',
  lessons: [
    { title: 'Quy tắc tích: được một dải, mất một dải', idea: 'Khi hai thứ nhân nhau cùng đổi, phần thêm đến từ cả hai phía.', blocks: [
      p('Doanh thu = giá × lượng. Ben bán thêm bàn thì được thêm tiền từ bàn mới, nhưng phải hạ giá cho **mọi** bàn. Hai việc xảy ra cùng lúc.'),
      pic('product'),
      steps('Ben bán 4 bàn, giá P = 200 − 10Q', 'Giá hiện tại: 200 − 40 = $160. Bàn mới mang về khoảng **+160**.', 'Mỗi bàn thêm làm giá giảm $10. Đang bán 4 bàn nên mất 4 × 10 = **−40**.', 'Cộng lại: 160 − 40 = **$120**. Đúng bằng doanh thu biên đã tính ở chương trước.'),
      m("(u \\cdot v)' = u'\\,v + u\\,v'", 'Thứ nhất đổi, thứ hai giữ. Rồi ngược lại. Cộng hai phần.'),
      warn("Đạo hàm của tích **không** phải là tích các đạo hàm. Thử với x · x: đúng là 2x, còn 1 × 1 = 1 thì sai."),
    ] },
    { title: 'Quy tắc thương: khi nào bình quân giảm?', idea: 'Bình quân đi xuống khi đơn vị mới tốn ít hơn mức bình quân cũ.', blocks: [
      ex('Điểm trung bình của bạn là 7. Bài mới được 9 thì trung bình tăng. Được 5 thì trung bình giảm. Chi phí bình quân cũng vậy.'),
      table(['Ben, C = 100 + 40Q + 10Q²', 'MC', 'AC', 'AC đang'], ['Q = 2', '$80', '$110', 'giảm'], ['Q = 4', '$120', '$105', 'tăng'], ['Q ≈ 3,16', '$103,25', '$103,25', 'ở đáy']),
      p('Trong bảng, MC thấp hơn AC thì AC giảm, cao hơn thì AC tăng. Đạo hàm của phép chia chứng minh điều đó luôn đúng.'),
      m("\\left(\\frac{u}{v}\\right)' = \\frac{u'\\,v - u\\,v'}{v^2}", 'Tử tăng thì thương tăng, nên dấu cộng. Mẫu tăng thì thương giảm, nên dấu trừ.'),
      steps('Chi phí bình quân AC = C(Q) / Q', "Ở đây u = C(Q), v = Q, nên u' = C'(Q) = MC và v' = 1.", "Thay vào: `AC' = \\frac{MC \\cdot Q - C}{Q^2}`.", "Tách ra: `AC' = \\frac{1}{Q}\\left(MC - \\frac{C}{Q}\\right) = \\frac{MC - AC}{Q}`.", 'MC thấp hơn AC thì đạo hàm âm: AC đang giảm. MC cao hơn AC thì AC tăng. Bằng nhau thì AC ở đáy.'),
    ] },
    { title: 'Quy tắc chuỗi: mắt xích nhân nhau', idea: 'A kéo B, B kéo C, thì tác động của A lên C là tích hai tác động.', blocks: [
      flow(['clock', 'Thêm 1 giờ thợ', 'làm được 2 bàn'], ['box', 'Thêm 2 bàn', 'mỗi bàn thu thêm $120'], ['coins', 'Thêm $240']),
      p('Mỗi giờ thêm được 2 bàn, mỗi bàn thêm được $120. Vậy mỗi giờ mang về 2 × 120 = **$240**. Đó là toàn bộ quy tắc chuỗi.'),
      m('\\frac{dR}{dL} = \\frac{dR}{dQ} \\cdot \\frac{dQ}{dL}', 'L là giờ thợ. Nhìn như phân số: dQ ở trên và ở dưới "triệt tiêu".'),
      p('Khi một hàm nằm trong hàm khác, đi từ ngoài vào trong: đạo hàm lớp ngoài (giữ nguyên ruột), rồi **nhân** đạo hàm của ruột.'),
      steps('Đạo hàm của (3x + 1)²', 'Lớp ngoài là "bình phương". Đạo hàm: `2 \\cdot (3x+1)`, ruột để nguyên.', 'Ruột là 3x + 1, có đạo hàm là 3.', "Nhân lại: `2(3x+1) \\cdot 3 = 6(3x+1)`.", 'Tại x = 2: 6 × 7 = **42**.'),
      warn('Quên nhân đạo hàm của ruột là lỗi hay gặp nhất trong cả môn.'),
    ] },
    { title: 'Phối hợp các quy tắc', idea: 'Nhìn phép tính cuối cùng của biểu thức để biết dùng quy tắc nào trước.', blocks: [
      table(['Phép cuối cùng là', 'Dùng', 'Ví dụ'], ['Cộng, trừ', 'Từng phần', '`x^2 + 5x`'], ['Nhân hai thứ có x', 'Quy tắc tích', '`x\\sqrt{x+1}`'], ['Chia', 'Quy tắc thương', '`\\frac{x}{x+2}`'], ['Hàm bọc hàm', 'Quy tắc chuỗi', '`\\sqrt{x^2+9}`']),
      steps('Đạo hàm của x√(x + 1) tại x = 3', "Phép cuối là nhân: u = x, v = `\\sqrt{x+1}`. Có u' = 1.", "v là hàm bọc hàm: `v' = \\frac{1}{2\\sqrt{x+1}} \\cdot 1`.", "Quy tắc tích: `\\sqrt{x+1} + \\frac{x}{2\\sqrt{x+1}}`.", 'Thay x = 3: 2 + 3/4 = **2,75**.'),
      m('S(x) = \\frac{100x}{x+2}', 'Ví dụ khác: doanh số S (nghìn đô) khi chi x nghìn đô cho quảng cáo.'),
      steps('Quảng cáo thêm một chút thì bán thêm bao nhiêu?', "Phép cuối là chia: u = 100x, v = x + 2, nên u' = 100, v' = 1.", "`S'(x) = \\frac{100(x+2) - 100x}{(x+2)^2} = \\frac{200}{(x+2)^2}`.", "Tại x = 2: 200/16 = 12,5. Tại x = 8: 200/100 = 2.", 'Nghìn đô quảng cáo thứ tám kém hẳn nghìn đô thứ hai: **lợi ích biên giảm dần**.'),
    ] },
    { title: 'Hàm ngược: hỏi theo chiều kia', idea: 'Đổi chiều câu hỏi thì độ dốc lộn ngược: 2 thành 1/2.', blocks: [
      p('Đường cầu của một món là Q = 100 − 2P: biết giá, hỏi lượng. Người bán lại hay hỏi: muốn bán Q món thì đặt giá bao nhiêu? Chuyển vế: P = 50 − Q/2. Đó là **hàm ngược**.'),
      pic('inverse'),
      p('Giá tăng $1 thì lượng giảm 2. Vậy muốn lượng giảm 1, giá chỉ cần tăng $0,5. Hai độ dốc −2 và −1/2 là **nghịch đảo** của nhau.'),
      m('\\frac{dx}{dy} = \\frac{1}{\\;\\dfrac{dy}{dx}\\;}', 'Đúng ở mọi chỗ đạo hàm khác 0.'),
      steps('Chi phí biên từ năng suất thợ', 'Xưởng làm `Q = 10\\sqrt{L}` bánh từ L giờ thợ, lương $20/giờ. Với L = 25: Q = 50.', "Một giờ thêm làm được `\\frac{dQ}{dL} = \\frac{5}{\\sqrt{L}} = 1` bánh.", 'Lộn ngược: một bánh thêm cần 1/1 = 1 giờ.', 'Vậy chi phí biên = 20 × 1 = **$20**. Tổng quát: MC = lương ÷ sản phẩm biên của lao động.'),
      warn('Doanh thu của Ben là $640 khi bán 4 bàn, và cũng $640 khi bán 16 bàn. Biết doanh thu chưa suy ra được lượng, nên cả đường cong **không có** hàm ngược. Chỉ xét một bên đỉnh thì có.'),
    ] },
  ],
  quiz: [
    num('Ben có giá P = 200 − 10Q. Tại Q = 6, bàn mới mang về bao nhiêu trước khi trừ phần hạ giá?', ben.P(6), '$', 'Đó là giá hiện tại: 200 − 60.'),
    num('Vẫn tại Q = 6: vì giá giảm $10 cho mỗi bàn thêm, Ben mất bao nhiêu trên 6 bàn cũ? (số dương)', 6 * 10, '$', '6 × 10. Doanh thu biên là 140 − 60 = 80.'),
    mcq('Lớp có điểm trung bình 7. Một bạn mới vào có điểm 6. Trung bình lớp sẽ?', 'Giảm, vì điểm mới thấp hơn trung bình', ['Tăng, vì lớp có thêm một người', 'Không đổi, vì một người không đáng kể', 'Giảm đúng về mức 6'], 'Giống AC và MC: phần mới thấp hơn bình quân thì kéo bình quân xuống, nhưng không kéo hẳn về bằng nó.'),
    num('C = 100, Q = 20, MC = 3. AC đang thay đổi với tốc độ bao nhiêu khi Q tăng?', (3 - 100 / 20) / 20, '$ mỗi đơn vị', "AC = 5. AC' = (MC − AC)/Q = (3 − 5)/20 = −0,1.", 0.001),
    num('Mỗi $1.000 quảng cáo thêm mang về 50 khách. Mỗi khách thêm chi $30. Mỗi $1.000 quảng cáo thêm mang về bao nhiêu doanh thu?', 50 * 30, '$', 'Quy tắc chuỗi: nhân hai mắt xích.'),
    mcq("Đạo hàm của `(5x+2)^3` là?", '`15(5x+2)^2`', ['`3(5x+2)^2`', '`(15x)^2`', '`5(5x+2)^3`'], 'Lớp ngoài: 3(5x+2)². Rồi nhân đạo hàm của ruột là 5. Phương án 3(5x+2)² quên ruột.'),
    num("Tính đạo hàm của `\\sqrt{x^2+9}` tại x = 4.", 4 / 5, '', '`\\frac{1}{2\\sqrt{x^2+9}} \\cdot 2x = \\frac{x}{\\sqrt{x^2+9}}` = 4/5.', 0.001),
    num("Tính đạo hàm của `x^2(x+1)` tại x = 2.", 2 * 2 * 3 + 4, '', "u'v + uv' = 2x(x+1) + x² = 12 + 4."),
    num('Đường cầu Q = 80 − 4P. Muốn bán thêm 1 đơn vị thì phải hạ giá bao nhiêu? (số dương)', 1 / 4, '$', 'dQ/dP = −4 nên dP/dQ = −1/4.', 0.001),
    dir('MC đang thấp hơn AC, và xưởng làm thêm một chút. Điều gì xảy ra?', [['Chi phí bình quân AC', 'down'], ['Tổng chi phí C', 'up']], 'Đơn vị mới rẻ hơn bình quân nên kéo AC xuống. Nhưng nó vẫn tốn tiền, nên tổng vẫn tăng.'),
    mcq('Lương $30/giờ, một giờ thợ thêm làm được 6 sản phẩm. Chi phí biên của một sản phẩm?', '$5', ['$180', '$30', '$0,20'], 'Một sản phẩm cần 1/6 giờ, tốn 30/6 = 5. Nhân 30 × 6 là đi sai chiều.'),
    multi('Biểu thức nào cần quy tắc chuỗi?', ['`\\sqrt{2x+1}`', '`(x^2+1)^5`'], ['`x^5 + 2x`', '`7x^3`'], 'Quy tắc chuỗi dùng khi có hàm bọc ngoài một biểu thức chứa x.'),
  ],
  study: { title: 'Rạp phim tăng ca chiếu', story: 'Rạp bán Q vé mỗi ngày với giá P = 30 − Q/20 ($). Số vé tuỳ số nhân viên L: `Q = 40\\sqrt{L}`. Hiện có L = 25 người.', steps: [
    num('Mỗi ngày bán bao nhiêu vé?', 40 * 5, 'vé', '40 × √25.'),
    num('Doanh thu là R = 30Q − Q²/20. Doanh thu biên tại mức đó?', 30 - 200 / 10, '$ mỗi vé', "R' = 30 − Q/10 = 30 − 20."),
    num('Một nhân viên thêm giúp bán thêm bao nhiêu vé?', 20 / 5, 'vé', "`dQ/dL = \\frac{20}{\\sqrt{L}}` = 20/5."),
    num('Một nhân viên thêm mang về bao nhiêu doanh thu?', 10 * 4, '$ mỗi ngày', 'Quy tắc chuỗi: 10 × 4.'),
    mcq('Lương mỗi ngày là $100. Rạp nên làm gì?', 'Bớt người, vì người cuối mang về ít hơn lương', ['Thuê thêm, vì doanh thu vẫn đang tăng', 'Giữ nguyên, vì doanh thu biên còn dương', 'Tăng giá vé cho đủ bù tiền lương'], 'Người cuối mang về $40 mà tốn $100. Doanh thu tăng chưa đủ, phải tăng nhiều hơn chi phí.'),
  ] },
  terms: [
    ['Quy tắc tích', 'Product rule', 'Đạo hàm của tích: từng thừa số đổi, thừa số kia giữ, rồi cộng.'],
    ['Quy tắc thương', 'Quotient rule', 'Đạo hàm của phép chia: tử kéo lên, mẫu kéo xuống.'],
    ['Quy tắc chuỗi', 'Chain rule', 'Tác động nối tiếp thì nhân với nhau.'],
    ['Hàm hợp', 'Composite function', 'Hàm này nằm bên trong hàm khác.'],
    ['Hàm ngược', 'Inverse function', 'Hàm trả lời câu hỏi theo chiều ngược lại.'],
    ['Chi phí bình quân', 'Average cost (AC)', 'Tổng chi phí chia cho sản lượng.'],
  ],
});
