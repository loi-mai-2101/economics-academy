import { defineModule, dir, ex, lab, m, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { ben } from './model';

export default defineModule({
  id: 2, title: 'Đạo hàm: thêm một chút thì sao?', refs: 'MIT 18.01 (2006): buổi 1–2, 9 · LSE MA107: đạo hàm',
  goal: 'Tính được đạo hàm của đa thức và nói bằng lời nó có nghĩa gì với chi phí, doanh thu.',
  lessons: [
    { title: 'Độ dốc của một đường cong', idea: 'Trên đường cong, mỗi đoạn có một độ dốc khác nhau.', blocks: [
      p('Ben đóng bàn gỗ. Muốn bán được nhiều hơn thì phải hạ giá, nên doanh thu mỗi tuần không tăng đều: R(Q) = 200Q − 10Q², với Q là số bàn.'),
      table(['Số bàn Q', '4', '5', '6', '8'], ['Doanh thu R(Q)', '$640', '$750', '$840', '$960']),
      p('Từ 4 lên 8 bàn, doanh thu tăng 960 − 640 = 320, tức trung bình **$80** cho mỗi bàn thêm. Từ 4 lên 6 thì trung bình $100. Từ 4 lên 5 thì $110.'),
      p('Vậy "đang ở 4 bàn, làm thêm thì thu thêm bao nhiêu" chưa có câu trả lời rõ: nó tuỳ bước đi dài hay ngắn. Bước càng ngắn càng sát chỗ Ben đang đứng.'),
      m('\\text{độ dốc trung bình} = \\frac{R(Q+h) - R(Q)}{h}', 'h là bước đi: số bàn làm thêm.'),
    ] },
    { title: 'Thu nhỏ bước đi', idea: 'Cho bước đi nhỏ dần, độ dốc trung bình tiến về một con số. Con số đó là đạo hàm.', blocks: [
      table(['Bước h từ Q = 4', '4', '2', '1', '0,1', '0,01'], ['Độ dốc trung bình', '80', '100', '110', '119', '119,9']),
      p('Các con số bò dần tới **120** và không vượt qua. Ta nói 120 là **giới hạn** khi h tiến về 0. Không cần đặt h = 0, vì lúc đó phép chia vô nghĩa. Chỉ cần nhìn nó đang tiến về đâu.'),
      lab('secant'),
      p('Đường thẳng chạm đường cong tại một điểm và có đúng độ dốc ở đó gọi là **tiếp tuyến**. **Đạo hàm** là độ dốc của tiếp tuyến.'),
    ] },
    { title: 'Tính một lần cho mọi điểm', idea: 'Làm phép thu nhỏ bằng chữ thay cho số, ta được công thức dùng cho mọi Q.', blocks: [
      steps('Đạo hàm của R(Q) = 200Q − 10Q²', 'Thay Q bằng Q + h: `R(Q+h) = 200(Q+h) - 10(Q+h)^2`.', 'Mở ngoặc: `200Q + 200h - 10Q^2 - 20Qh - 10h^2`.', 'Trừ đi R(Q). Các phần không có h triệt tiêu: còn `200h - 20Qh - 10h^2`.', 'Chia cho h: `200 - 20Q - 10h`.', "Cho h tiến về 0, phần `10h` biến mất: `R'(Q) = 200 - 20Q`."),
      p("Kiểm tra tại Q = 4: 200 − 20 × 4 = **120**. Đúng con số trong bảng."),
      m("f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}", '"lim" đọc là "giới hạn khi h tiến về 0". Đây là định nghĩa của đạo hàm.'),
      p("Các nhà kinh tế gọi R'(Q) là **doanh thu biên** (MR), C'(Q) là **chi phí biên** (MC). \"Biên\" trong kinh tế chính là đạo hàm trong toán."),
    ] },
    { title: 'Đọc đạo hàm', idea: 'Dấu của đạo hàm cho biết đang lên hay xuống. Độ lớn cho biết dốc cỡ nào.', blocks: [
      pic('slopes'),
      table(['Đạo hàm', 'Hàm đang', 'Với doanh thu của Ben'], ['Dương', 'Đi lên', "R'(4) = 120: làm thêm thì thu thêm"], ['Bằng 0', 'Nằm ngang', "R'(10) = 0: đỉnh doanh thu"], ['Âm', 'Đi xuống', "R'(12) = −40: bán thêm lại thu ít đi"]),
      p("Cùng một thứ có nhiều cách viết: `f'(x)`, `\\frac{dy}{dx}`, `\\frac{d}{dx}f(x)`. Cách viết dy/dx nhắc rằng nó là **tỉ lệ**: y đổi bao nhiêu trên mỗi chút x đổi."),
      warn('Đạo hàm có đơn vị. R tính bằng $, Q tính bằng bàn, nên đạo hàm tính bằng **$ mỗi bàn**. Nó không phải là doanh thu.'),
      p('Chỗ **gãy góc** thì không có đạo hàm. Ví dụ thuế 10% cho tới $20.000, rồi 20% cho phần vượt. Đúng tại $20.000, nhìn sang trái dốc 0,1, nhìn sang phải dốc 0,2.'),
    ] },
    { title: 'Quy tắc luỹ thừa', idea: 'Kéo số mũ xuống làm hệ số, rồi bớt số mũ đi 1.', blocks: [
      p('Lấy x². Tưởng tượng một hình vuông cạnh x, nới mỗi cạnh thêm h.'),
      pic('square'),
      p('Diện tích tăng thêm khoảng 2xh. Chia cho h còn **2x**. Vậy đạo hàm của x² là 2x. Với khối lập phương x³ thì có ba mặt x² được dày thêm, nên đạo hàm là 3x².'),
      m("(x^n)' = n\\,x^{n-1}", 'Đúng cả khi n âm hoặc là phân số.'),
      table(['Quy tắc', 'Ví dụ', 'Vì sao'], ['Hằng số có đạo hàm 0', "`(100)' = 0`", 'Tiền thuê không đổi khi làm thêm'], ['Nhân hằng số thì giữ hằng số', "`(10Q^2)' = 20Q`", 'Đường cao gấp 10 thì dốc gấp 10'], ['Tổng thì đạo hàm từng phần', "`(40Q + 10Q^2)' = 40 + 20Q`", 'Các phần tăng thêm cộng lại']),
      steps('Căn bậc hai và phân số cũng là luỹ thừa', "`\\sqrt{x} = x^{1/2}`. Đạo hàm: `\\frac{1}{2}x^{-1/2} = \\frac{1}{2\\sqrt{x}}`.", "`\\frac{1}{x} = x^{-1}`. Đạo hàm: `-x^{-2} = -\\frac{1}{x^2}`. Dấu trừ vì x tăng thì 1/x giảm."),
    ] },
    { title: 'Dùng đạo hàm để đoán nhanh', idea: 'Biết chỗ đang đứng và độ dốc, bạn đoán được điểm gần đó mà không phải tính lại.', blocks: [
      p("Chi phí mỗi tuần của Ben là C(Q) = 100 + 40Q + 10Q², nên C'(Q) = 40 + 20Q. Đang làm 4 bàn: C'(4) = $120 mỗi bàn."),
      m("f(x + Δx) \\approx f(x) + f'(x)\\,Δx", 'Điểm mới ≈ điểm cũ + độ dốc × bước đi. Δx là phần x thay đổi.'),
      table(['Làm thêm', 'Đoán bằng đạo hàm', 'Tốn thêm thật'], ['0,1 bàn', '120 × 0,1 = $12', '$12,10'], ['1 bàn', '120 × 1 = $120', '$130']),
      p('Bước nhỏ thì đoán rất sát. Bước dài thì lệch, vì độ dốc đã đổi trên đường đi. Đi thẳng theo tiếp tuyến thì không thấy được đoạn cong phía trước.'),
      ex('Vì vậy câu "MC là chi phí của **một đơn vị nữa**" chỉ gần đúng. Khi sản lượng tính bằng nghìn, một đơn vị là bước rất nhỏ, nên coi như đúng.'),
    ] },
  ],
  quiz: [
    num("R(Q) = 200Q − 10Q². Tính R'(7).", ben.MR(7), '$ mỗi bàn', "R'(Q) = 200 − 20Q = 200 − 140."),
    num('Chi phí C(Q) = 50 + 6Q + 2Q². Chi phí biên tại Q = 5?', 6 + 4 * 5, '$ mỗi đơn vị', "C'(Q) = 6 + 4Q. Số 50 biến mất vì tiền cố định không đổi khi làm thêm."),
    mcq("Đạo hàm của `x^4` là?", '`4x^3`', ['`4x^4`', '`x^3`', '`3x^4`'], 'Kéo số mũ 4 xuống, rồi bớt số mũ còn 3.'),
    num('Doanh thu R(Q) = 200Q − 10Q². Độ dốc trung bình khi đi từ Q = 2 tới Q = 6?', (ben.R(6) - ben.R(2)) / 4, '$ mỗi bàn', '(840 − 360) ÷ 4.'),
    mcq("Lợi nhuận π(Q) có π'(30) = −5. Đọc thế nào cho đúng?", 'Ở mức 30, làm thêm một chút thì lãi giảm', ['Ở mức 30, doanh nghiệp đang lỗ $5', 'Lãi thấp nhất nằm ở mức sản lượng 30', 'Làm thêm 30 đơn vị thì lãi giảm $5'], 'Đạo hàm âm nói về hướng đi, không nói đang lãi hay lỗ. Lãi có thể vẫn rất lớn.'),
    num("Đạo hàm của `\\sqrt{x}` tại x = 25?", 1 / (2 * 5), '', '1 ÷ (2√25) = 1 ÷ 10.', 0.001),
    num("C(100) = $5.000 và C'(100) = $30. Đoán chi phí khi làm 103 đơn vị.", 5000 + 30 * 3, '$', '5.000 + 30 × 3.', 1),
    mcq('Chi phí thuê nhà tăng thêm $500, không phụ thuộc sản lượng. Chi phí biên thay đổi thế nào?', 'Không đổi', ['Tăng $500', 'Tăng $500 chia cho sản lượng', 'Giảm'], 'Hằng số có đạo hàm 0. Cái chia cho sản lượng là chi phí bình quân.'),
    dir("Với R(Q) = 200Q − 10Q², khi Q tăng từ 4 lên 9 thì điều gì xảy ra?", [['Doanh thu R', 'up'], ["Doanh thu biên R'", 'down']], "R' vẫn dương nên R còn tăng, nhưng R' tụt từ 120 xuống 20: mỗi bàn thêm thu được ít hơn."),
    multi("Đâu là cách viết đạo hàm của y = f(x)?", ["`f'(x)`", '`\\frac{dy}{dx}`'], ['`\\frac{y}{x}`', '`f(x) - x`'], 'y/x là bình quân: tổng chia cho số lượng. Đạo hàm là phần thêm chia cho phần thêm.'),
    mcq('Vì sao không đặt thẳng h = 0 trong `\\frac{f(x+h)-f(x)}{h}`?', 'Vì sẽ thành 0 chia 0, không có nghĩa', ['Vì kết quả sẽ luôn bằng đúng 0', 'Vì h phải luôn là một số nguyên', 'Vì đạo hàm chỉ có khi h lớn hơn 1'], 'Hai điểm trùng nhau thì không vẽ được đường nối. Vì vậy ta rút gọn trước rồi mới xem nó tiến về đâu.'),
  ],
  study: { title: 'Xe bán kem của Anna', story: 'Anna bán Q trăm cây kem mỗi ngày. Doanh thu R(Q) = 120Q − 6Q², chi phí C(Q) = 80 + 24Q + 2Q² (tính bằng $). Hôm nay bán 5 trăm cây.', steps: [
    num("Doanh thu biên R'(5)?", 120 - 12 * 5, '$ mỗi trăm cây', "R'(Q) = 120 − 12Q."),
    num("Chi phí biên C'(5)?", 24 + 4 * 5, '$ mỗi trăm cây', "C'(Q) = 24 + 4Q. Số 80 biến mất."),
    num('Bán thêm một chút thì lãi tăng với tốc độ bao nhiêu?', 60 - 44, '$ mỗi trăm cây', 'Đạo hàm của hiệu là hiệu các đạo hàm: 60 − 44.'),
    num('Dùng đạo hàm, đoán lãi tăng thêm nếu bán thêm 0,5 trăm cây.', 16 * 0.5, '$', '16 × 0,5.'),
    num('Tính thẳng từ công thức: lãi ở Q = 5 là $200, ở Q = 5,5 là $206. Vậy bước 0,5 đó thật ra thêm được bao nhiêu?', (120 * 5.5 - 6 * 5.5 ** 2 - (80 + 24 * 5.5 + 2 * 5.5 ** 2)) - (120 * 5 - 6 * 25 - (80 + 24 * 5 + 2 * 25)), '$', '206 − 200 = 6, ít hơn con số đoán là 8, vì độ dốc của lãi giảm dần dọc đường đi.'),
  ] },
  terms: [
    ['Giới hạn', 'Limit', 'Con số mà một đại lượng tiến sát tới.'],
    ['Đạo hàm', 'Derivative', 'Độ dốc của hàm tại một điểm.'],
    ['Tiếp tuyến', 'Tangent line', 'Đường thẳng chạm đường cong và có cùng độ dốc tại điểm chạm.'],
    ['Đại lượng biên', 'Marginal quantity', 'Cách nhà kinh tế gọi đạo hàm: phần thêm trên mỗi đơn vị thêm.'],
    ['Quy tắc luỹ thừa', 'Power rule', 'Kéo số mũ xuống, bớt số mũ đi 1.'],
    ['Xấp xỉ tuyến tính', 'Linear approximation', 'Đoán giá trị gần đó bằng cách đi theo tiếp tuyến.'],
  ],
});
