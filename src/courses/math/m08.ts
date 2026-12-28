import { defineModule, dir, lab, m, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { cd, round } from './model';

export default defineModule({
  id: 8, title: 'Hàm nhiều biến và đạo hàm riêng', refs: 'MIT 18.02 (2007): bài 8, 12 · LSE MA108: gradient, đạo hàm theo hướng',
  goal: 'Đọc được bản đồ của hàm hai biến và tính tác động của từng biến khi giữ yên biến kia.',
  lessons: [
    { title: 'Hai đầu vào, một đầu ra', idea: 'Phần lớn kết quả trong đời phụ thuộc nhiều thứ cùng lúc.', blocks: [
      p('Xưởng bánh cần cả thợ (L) lẫn lò (K). Có 4 thợ và 9 lò thì mỗi giờ làm được 60 bánh. Có thợ mà không có lò nào thì không ra cái bánh nào.'),
      m('Q = f(L, K) = 10\\sqrt{L \\cdot K}', 'Máy f giờ có hai đầu vào. Với L = 4, K = 9: 10 × √36 = 60.'),
      table(['Bánh mỗi giờ', '1 lò', '4 lò', '9 lò'], ['**1 thợ**', '10', '20', '30'], ['**4 thợ**', '20', '40', '60'], ['**9 thợ**', '30', '60', '90']),
      p('Đọc theo **dòng** là giữ số thợ, thêm lò. Đọc theo **cột** là giữ số lò, thêm thợ. Đọc theo **đường chéo** là thêm cả hai.'),
      p('Muốn vẽ hàm này cần ba chiều: L, K nằm trên mặt đất, Q là độ cao. Hình là một sườn núi dốc dần lên.'),
    ] },
    { title: 'Đường mức: vẽ núi trên giấy phẳng', idea: 'Nối những điểm có cùng độ cao, bạn được bản đồ của cả ngọn núi.', blocks: [
      p('Trong bảng trên, 60 bánh xuất hiện hai lần: 4 thợ với 9 lò, hoặc 9 thợ với 4 lò. Nối mọi cách ghép cho 60 bánh thành một đường, đó là **đường mức** 60.'),
      lab('contour'),
      table(['Hàm', 'Đường mức có tên là'], ['Hữu dụng U(x, y)', 'Đường bàng quan'], ['Sản lượng f(L, K)', 'Đường đẳng lượng'], ['Chi phí', 'Đường đẳng phí']),
      warn('Hai đường mức khác nhau không bao giờ cắt nhau. Nếu cắt, cùng một điểm lại có hai độ cao.'),
    ] },
    { title: 'Đạo hàm riêng: đổi một, giữ một', idea: 'Coi biến kia là một con số cố định, rồi lấy đạo hàm như thường.', blocks: [
      p('Đang có 4 thợ, 9 lò. Thêm một thợ mà không mua thêm lò thì được thêm bao nhiêu bánh? Câu này chỉ đổi L, nên ta giữ K = 9 và lấy đạo hàm theo L.'),
      steps('Đạo hàm riêng theo L của 10√(LK)', 'Tách ra: `10\\,L^{1/2}K^{1/2}`. Phần `10K^{1/2}` là hằng số khi K đứng yên.', 'Đạo hàm của `L^{1/2}` là `\\frac{1}{2}L^{-1/2}`.', 'Ghép lại: `\\frac{\\partial f}{\\partial L} = 5\\sqrt{K/L}`.', 'Tại L = 4, K = 9: 5 × 1,5 = **7,5** bánh cho mỗi thợ thêm.'),
      p('Chữ ∂ (d cong) nhắc rằng còn biến khác đang được giữ yên. Viết tắt ∂f/∂x là `f_x`. Trong kinh tế, ∂f/∂L là **sản phẩm biên của lao động** (MPL), ∂f/∂K là **sản phẩm biên của vốn** (MPK).'),
      steps('Thêm một ví dụ: f(x, y) = x²y + 3y', 'Theo x: coi y là số. `f_x = 2xy`. Phần 3y không có x nên biến mất.', 'Theo y: coi x là số. `f_y = x^2 + 3`.', 'Tại (2, 5): `f_x = 20`, `f_y = 7`.'),
      p('Đây là phiên bản toán học của câu **ceteris paribus**: các thứ khác giữ nguyên.'),
    ] },
    { title: 'Đạo hàm riêng bậc hai', idea: 'Đạo hàm bậc hai cho biết thêm thợ có làm mỗi thợ kém đi, và thêm lò có làm thợ giỏi hơn không.', blocks: [
      p('Có hai câu hỏi tiếp theo về MPL. Thêm **thợ** thì MPL đổi ra sao? Thêm **lò** thì MPL đổi ra sao? Mỗi câu là một đạo hàm nữa: `f_{LL}` là lấy theo L hai lần, `f_{LK}` là lấy theo L rồi theo K.'),
      table(['Ký hiệu', 'Tại 4 thợ, 9 lò', 'Đọc là'], ['`f_{LL}`', '≈ −0,94', 'Thêm thợ, mỗi thợ kém đi: **lợi ích giảm dần**'], ['`f_{KK}`', '≈ −0,19', 'Thêm lò, mỗi lò kém đi'], ['`f_{LK}`', '≈ +0,42', 'Thêm lò, thợ giỏi hơn: hai thứ **bổ trợ nhau**']),
      steps('Tính tác động chéo của lò lên thợ', 'Bắt đầu từ `f_L = 5L^{-1/2}K^{1/2}`.', 'Lấy đạo hàm theo K, coi L là số: `\\frac{5}{2}L^{-1/2}K^{-1/2} = \\frac{2{,}5}{\\sqrt{LK}}`.', 'Thay số: 2,5/6 ≈ **0,42**.'),
      p('Đổi thứ tự, lấy theo K trước rồi L, vẫn ra cùng kết quả: `f_{LK} = f_{KL}`. Điều này đúng với mọi hàm trơn mà bạn gặp trong khoá này.'),
    ] },
    { title: 'Gradient: hướng lên dốc nhanh nhất', idea: 'Gom các đạo hàm riêng thành một mũi tên, mũi tên đó chỉ thẳng lên phía dốc nhất.', blocks: [
      p('Tại 4 thợ, 9 lò: thêm thợ được 7,5 bánh, thêm lò được 3,33 bánh. Ghép hai số thành một mũi tên: (7,5; 3,33). Đó là **gradient**, viết là ∇f.'),
      pic('gradient'),
      m('\\nabla f = \\left(\\frac{\\partial f}{\\partial x},\\; \\frac{\\partial f}{\\partial y}\\right)'),
      p('Đi một bước nhỏ, thêm a đơn vị x và b đơn vị y, thì f tăng khoảng `f_x\\,a + f_y\\,b`. Với bước đi dài đúng 1, con số này gọi là **đạo hàm theo hướng**. Đi theo hướng gradient thì nó lớn nhất, bằng đúng độ dài mũi tên: `\\sqrt{f_x^2 + f_y^2}`.'),
      steps('Vì sao gradient vuông góc với đường mức?', 'Đi dọc đường mức thì độ cao không đổi, nên `f_x\\,a + f_y\\,b = 0`.', 'Hai mũi tên có tổng các tích bằng 0 thì vuông góc với nhau (chương 12 sẽ nói rõ hơn).', 'Đi chếch thì một phần công sức là đi ngang. Đi vuông góc thì dồn hết vào leo.'),
      warn('Lên nhanh nhất không có nghĩa là đáng tiền nhất. Nếu lò đắt hơn thợ nhiều lần, hướng nên đi sẽ khác. Đó là chuyện của chương 11.'),
    ] },
    { title: 'Nhân đôi mọi thứ thì sao?', idea: 'Nhân mọi đầu vào với một số, rồi xem đầu ra được nhân mấy.', blocks: [
      p('Xưởng mở thêm một cơ sở y hệt: thợ gấp đôi, lò gấp đôi. Từ (4, 9) lên (8, 18): `10\\sqrt{144} = 120`. Sản lượng đúng gấp đôi.'),
      m('f(kL,\\, kK) = k^{\\,n} f(L, K)', 'Hàm như vậy gọi là **thuần nhất bậc n**.'),
      table(['Hàm Cobb–Douglas', 'Tổng số mũ', 'Nhân đôi đầu vào'], ['`L^{0{,}5}K^{0{,}5}`', '1', 'Gấp đúng 2: lợi suất không đổi'], ['`L^{0{,}4}K^{0{,}4}`', '0,8', 'Gấp 1,74: lợi suất giảm'], ['`L^{0{,}7}K^{0{,}6}`', '1,3', 'Gấp 2,46: lợi suất tăng']),
      p('**Định lý Euler**: khi bậc là 1, trả cho mỗi đầu vào đúng bằng sản phẩm biên của nó thì chia vừa hết chiếc bánh.'),
      steps('Kiểm tra tại 4 thợ, 9 lò', 'Phần của thợ: 4 × 7,5 = 30.', 'Phần của lò: 9 × 3,333 = 30.', 'Tổng: **60**, đúng bằng sản lượng.'),
    ] },
  ],
  quiz: [
    num('Q = 10√(LK). Với L = 16, K = 4 thì Q bằng bao nhiêu?', cd.Q(16, 4), 'bánh', '10 × √64.'),
    num('Q = 10√(LK), đang có L = 16, K = 4. Thêm một thợ được thêm khoảng bao nhiêu bánh? (MPL)', cd.MPL(16, 4), 'bánh', '5√(K/L) = 5 × 1/2.'),
    num('`f(x,y) = 3x^2 + 2xy + y^2`. Tính ∂f/∂x tại (1, 4).', 6 + 8, '', '6x + 2y = 6 + 8. Phần y² không có x nên biến mất.'),
    mcq('`f(x,y) = x^3y^2`. Đạo hàm riêng theo y là?', '`2x^3y`', ['`3x^2y^2`', '`6x^2y`', '`x^3y`'], 'Coi x³ là hằng số, đạo hàm của y² là 2y. 6x²y là đạo hàm chéo, tức đã lấy theo cả hai biến.'),
    mcq('Hai điểm nằm trên cùng một đường bàng quan. Điều đó nghĩa là gì?', 'Hai giỏ cho cùng mức hài lòng', ['Hai giỏ có giá tiền bằng nhau', 'Hai giỏ có cùng số lượng hàng', 'Hai giỏ có cùng tỉ lệ đánh đổi'], 'Đường bàng quan là đường mức của hữu dụng. Bằng tiền là chuyện của đường ngân sách.'),
    dir('Q = 10√(LK). Xưởng mua thêm lò, giữ số thợ. Điều gì xảy ra?', [['Sản phẩm biên của thợ', 'up'], ['Sản phẩm biên của lò', 'down'], ['Sản lượng', 'up']], 'Thợ có thêm lò để dùng nên giỏi hơn. Lò thì phải chia nhau số thợ cũ nên mỗi lò kém đi.'),
    num('Tại một điểm, `f_x = 3` và `f_y = −2`. Tăng x thêm 0,2 và tăng y thêm 0,1. f đổi khoảng bao nhiêu?', 3 * 0.2 - 2 * 0.1, '', '0,6 − 0,2.', 0.001),
    num('Hàm `f = L^{0{,}6}K^{0{,}9}`. Nhân cả hai đầu vào với 4 thì sản lượng gấp mấy lần?', 4 ** 1.5, 'lần', '4 mũ (0,6 + 0,9) = 4 mũ 1,5 = 8.'),
    multi('Điều nào đúng về gradient?', ['Nó vuông góc với đường mức', 'Nó chỉ hướng f tăng nhanh nhất'], ['Nó nằm dọc theo đường mức', 'Nó luôn chỉ về đỉnh cao nhất'], 'Gradient chỉ nhìn tại chỗ. Đi theo nó từng bước thì tới một đỉnh, nhưng chưa chắc là đỉnh cao nhất.'),
    mcq('`f_{LL} < 0` với hàm sản xuất nghĩa là gì?', 'Mỗi thợ thêm vào làm thêm được ít hơn thợ trước', ['Thêm thợ làm sản lượng giảm xuống', 'Thợ và lò thay thế nhau hoàn toàn', 'Nhân đôi cả thợ lẫn lò thì được ít hơn gấp đôi'], 'Dấu âm nói MPL đang giảm, chứ MPL vẫn có thể dương. Nhân đôi mọi thứ là chuyện khác, xét cả hai biến.'),
    num('Xưởng có lợi suất không đổi, Q = 200, L = 10, MPL = 12. Theo định lý Euler, phần của vốn (K × MPK) là bao nhiêu?', 200 - 120, 'bánh', '200 − 10 × 12.'),
    num('Tại một điểm ∇f = (3; 4). Đi theo hướng (0,6; 0,8), dài đúng 1. Đạo hàm theo hướng này bằng bao nhiêu?', 3 * 0.6 + 4 * 0.8, '', '1,8 + 3,2 = 5. Đây là hướng của chính gradient nên là mức lớn nhất: √(9 + 16) = 5.'),
  ],
  study: { title: 'Trồng nho', story: 'Vườn nho cho sản lượng `Q = 6\\,L^{1/3}K^{2/3}` tấn, L là số công nhân, K là số héc-ta. Hiện có L = 8, K = 27.', steps: [
    num('Sản lượng hiện tại?', 6 * 2 * 9, 'tấn', '8 mũ 1/3 là 2. 27 mũ 2/3 là 3² = 9.'),
    num('Một héc-ta thêm cho khoảng bao nhiêu tấn? Dùng `f_K = 4\\,L^{1/3}K^{-1/3}`. (2 chữ số lẻ)', round((4 * 2) / 3, 2), 'tấn', '4 × 2/3 ≈ 2,67.'),
    num('Một công nhân thêm cho khoảng bao nhiêu tấn? Dùng `f_L = 2\\,L^{-2/3}K^{2/3}`.', (2 * 9) / 4, 'tấn', '8 mũ −2/3 là 1/4. Vậy 2 × 9/4.'),
    num('Cộng L × MPL + K × MPK thì được bao nhiêu?', 8 * 4.5 + 27 * (8 / 3), 'tấn', '36 + 72. Tổng số mũ là 1 nên đúng bằng sản lượng.'),
    mcq('Trong sản lượng này, phần của đất chiếm bao nhiêu?', '2/3, đúng bằng số mũ của K', ['1/3, đúng bằng số mũ của L', '27/35, bằng tỉ lệ đất trên tổng đầu vào', '1/2, vì có hai đầu vào'], '72/108 = 2/3. Với Cobb–Douglas, số mũ chính là phần chia, dù đang ở mức nào.'),
  ] },
  terms: [
    ['Hàm nhiều biến', 'Function of several variables', 'Hàm có từ hai đầu vào trở lên.'],
    ['Đường mức', 'Level curve (contour)', 'Các điểm cho cùng một giá trị của hàm.'],
    ['Đạo hàm riêng', 'Partial derivative', 'Đạo hàm theo một biến, các biến khác đứng yên.'],
    ['Gradient', 'Gradient', 'Mũi tên gồm các đạo hàm riêng, chỉ hướng tăng nhanh nhất.'],
    ['Hàm thuần nhất', 'Homogeneous function', 'Nhân mọi đầu vào với k thì đầu ra nhân với k mũ n.'],
    ['Lợi suất theo quy mô', 'Returns to scale', 'Nhân đôi mọi đầu vào thì đầu ra gấp mấy.'],
  ],
});
