import { bars, defineModule, dir, ex, flow, m, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { cd } from './model';

export default defineModule({
  id: 9, title: 'Vi phân toàn phần và tĩnh so sánh', refs: 'MIT 18.02 (2007): bài 8, 11, 14 · MIT 18.01 (2006): buổi 5 · LSE MA107: quy tắc chuỗi',
  goal: 'Tính được kết quả khi nhiều thứ cùng đổi, và đoán cân bằng dịch bao nhiêu mà không cần giải lại.',
  lessons: [
    { title: 'Khi mọi thứ cùng nhúc nhích', idea: 'Tác động chung bằng tổng các tác động riêng, nếu mỗi bước đều nhỏ.', blocks: [
      p('Xưởng bánh có 4 thợ, 9 lò, làm 60 bánh. Tăng thợ thêm 0,4 (làm thêm giờ) và lò thêm 0,3 (chạy dài hơn). Sản lượng tăng bao nhiêu?'),
      steps('Cộng từng phần', 'Thợ: mỗi đơn vị cho 7,5 bánh, vậy 7,5 × 0,4 = 3.', 'Lò: mỗi đơn vị cho 3,33 bánh, vậy 3,33 × 0,3 = 1.', 'Tổng: khoảng **4 bánh**. Tính thẳng: 10√(4,4 × 9,3) = 63,97. Rất sát.'),
      m('dz = \\frac{\\partial f}{\\partial x}\\,dx + \\frac{\\partial f}{\\partial y}\\,dy', 'dx, dy là các thay đổi nhỏ. dz gọi là **vi phân toàn phần**.'),
      p('Đây là phép đoán bằng tiếp tuyến ở chương 2, nay có thêm một biến. Đường tiếp tuyến trở thành một **mặt phẳng tiếp xúc** đặt áp lên sườn núi.'),
    ] },
    { title: 'Độ dốc của đường mức', idea: 'Đi dọc đường mức thì phần được bằng phần mất. Từ đó ra ngay tỉ lệ đánh đổi.', blocks: [
      pic('mrs'),
      p('Hữu dụng của Anna là U = xy, với x vé phim và y ly cà phê. Cô đang có 4 vé, 10 ly. Muốn có thêm một ít vé, cô chịu bớt bao nhiêu ly mà vẫn vui như cũ?'),
      steps('Giữ U không đổi', 'Vui như cũ nghĩa là dU = 0: `U_x\\,dx + U_y\\,dy = 0`.', 'Chuyển vế: `\\frac{dy}{dx} = -\\frac{U_x}{U_y}`.', 'Với U = xy: `U_x = y = 10`, `U_y = x = 4`.', 'Độ dốc là **−2,5**: thêm một vé thì Anna chịu bớt 2,5 ly.'),
      m('MRS = \\frac{\\partial U/\\partial x}{\\partial U/\\partial y}', 'Tỉ lệ thay thế biên, bỏ dấu trừ. Cùng công thức cho thợ và lò: MPL chia MPK.'),
      ex('Tại 10 vé, 4 ly thì MRS = 4/10 = 0,4. Có nhiều vé rồi thì vé thêm chẳng đáng mấy ly. Vì vậy đường bàng quan thoải dần về bên phải.'),
    ] },
    { title: 'Đạo hàm của thứ không viết ra được', idea: 'Có một phương trình buộc x và y với nhau là đủ để tính y đổi theo x.', blocks: [
      p('Nhiều khi không giải được y thành công thức gọn, nhất là khi các hàm chỉ cho dạng chung. Không sao: phương trình phải đúng **cả trước lẫn sau** khi thay đổi, nên hai vế phải đổi bằng nhau.'),
      steps('Biết x² + xy + y³ = 7, đang ở x = 2, y = 1. Tính dy/dx', 'Kiểm tra: 4 + 2 + 1 = 7, đúng.', 'Gọi vế trái là F(x, y). Nó luôn bằng 7 nên dF = 0: `F_x\\,dx + F_y\\,dy = 0`.', '`F_x = 2x + y = 5`. `F_y = x + 3y^2 = 5`.', 'Vậy `\\frac{dy}{dx} = -\\frac{F_x}{F_y}` = **−1**.'),
      m('\\frac{dy}{dx} = -\\frac{\\partial F/\\partial x}{\\partial F/\\partial y}', 'Đạo hàm hàm ẩn. Cần ∂F/∂y khác 0.'),
      warn('Đừng quên dấu trừ. x đẩy F lên thì y phải kéo F xuống để vế trái giữ nguyên.'),
    ] },
    { title: 'Tĩnh so sánh: thuế đẩy giá lên bao nhiêu?', idea: 'Lấy vi phân điều kiện cân bằng, bạn biết giá dịch bao nhiêu mà không cần giải thị trường.', blocks: [
      ex('Cầu 100 − P, cung bằng 3 lần giá người bán nhận. Chưa có thuế: 100 − P = 3P, nên P = 25. Thuế $4 mỗi món: 100 − P = 3(P − 4), nên P = 28. Thuế 4 đô mà giá chỉ tăng 3 đô, tức **3/4**. Có cách nào thấy ngay số 3/4 mà không phải giải hai lần?'),
      p('Người mua trả giá P. Nhà nước lấy T, người bán nhận P − T. Cân bằng: D(P) = S(P − T). D và S là hai hàm bất kỳ, chỉ cần biết độ dốc của chúng.'),
      steps('Thuế tăng một chút dT, giá người mua trả tăng dP bao nhiêu?', "Vế trái đổi: `D'\\,dP`. Với D' là độ dốc của cầu theo giá, âm.", "Vế phải đổi: `S'\\,(dP - dT)`. Người bán chỉ nhận phần còn lại sau thuế.", "Cho hai vế bằng nhau và gom dP: `(S' - D')\\,dP = S'\\,dT`.", "Vậy `\\frac{dP}{dT} = \\frac{S'}{S' - D'}`.", "Trong ví dụ trên S' = 3, D' = −1, nên đúng là 3/4. Thuế thêm $1 thì người mua gánh **$0,75**, người bán gánh $0,25."),
      bars('Người mua gánh bao nhiêu trong $1 thuế, khi S\' = 3', '$', [['Cầu ít nhạy, D\'\u00a0=\u00a0−1', 0.75], ['Cầu nhạy vừa, D\'\u00a0=\u00a0−3', 0.5], ['Cầu rất nhạy, D\'\u00a0=\u00a0−9', 0.25]]),
      p('Kết luận quen thuộc của Vi mô 1 nay có chứng minh cho **mọi** hình dạng cung cầu: bên nào khó né thì gánh nhiều hơn.'),
      flow(['scale', 'Viết điều kiện cân bằng'], ['chart', 'Lấy vi phân hai vế'], ['filter', 'Gom biến cần tìm'], ['idea', 'Đọc dấu và độ lớn']),
    ] },
    { title: 'Co giãn và tốc độ tăng của hàm nhiều biến', idea: 'Lấy ln của một tích các luỹ thừa: số mũ biến thành độ co giãn.', blocks: [
      p('Cầu cà phê phụ thuộc giá cà phê P, thu nhập M và giá trà R: `Q = 50\\,P^{-1{,}2}M^{0{,}8}R^{0{,}3}`. Mỗi biến có một độ co giãn riêng, và đó chính là số mũ.'),
      table(['Độ co giãn', 'Bằng', 'Đọc là'], ['Theo giá cà phê', '−1,2', 'Giá tăng 1%, lượng giảm 1,2%'], ['Theo thu nhập', '+0,8', 'Dương: hàng thông thường'], ['Theo giá trà', '+0,3', 'Dương: trà là hàng thay thế']),
      steps('Giá cà phê tăng 5%, thu nhập tăng 3%, giá trà tăng 10%', 'Nhân từng mức tăng với co giãn: −1,2 × 5 = −6. 0,8 × 3 = +2,4. 0,3 × 10 = +3.', 'Cộng lại: lượng giảm khoảng **0,6%**.'),
      p('Cùng mẹo đó cho **tăng trưởng của cả nước**. Nếu `Y = A\\,K^{0{,}3}L^{0{,}7}`, với A là trình độ công nghệ, thì:'),
      m('g_Y = g_A + 0{,}3\\,g_K + 0{,}7\\,g_L', 'g là tốc độ tăng. Đây là **hạch toán tăng trưởng**.'),
      ex('GDP tăng 4%, vốn tăng 5%, lao động tăng 1%. Vốn đóng góp 1,5, lao động 0,7. Phần còn lại, **1,8%**, là do công nghệ và cách làm tốt hơn.'),
    ] },
  ],
  quiz: [
    num('Tại một điểm, MPL = 6 và MPK = 10. Thêm 0,5 thợ, bớt 0,2 lò. Sản lượng đổi khoảng bao nhiêu?', 6 * 0.5 - 10 * 0.2, 'đơn vị', '3 − 2.'),
    num('U = xy, đang có x = 5, y = 15. Tỉ lệ thay thế biên là bao nhiêu ly y cho một x?', 15 / 5, 'ly', 'U_x / U_y = y/x.'),
    num('`U = x^2y`, tại x = 3, y = 6. MRS bằng bao nhiêu?', (2 * 3 * 6) / 9, '', 'U_x = 2xy = 36. U_y = x² = 9.'),
    num('Xưởng `Q = 10\\sqrt{LK}` có 4 thợ, 9 lò. Bớt một lò thì cần thêm khoảng bao nhiêu thợ để giữ sản lượng? (2 chữ số lẻ)', cd.MPK(4, 9) / cd.MPL(4, 9), 'thợ', 'MPK/MPL = 3,333/7,5 ≈ 0,44. Chú ý chiều: mất lò, bù bằng thợ.'),
    num('Cho `x^2 + y^2 = 25`, tại x = 3, y = 4. Tính dy/dx.', -3 / 4, '', '−2x/(2y) = −3/4.', 0.001),
    num("Cầu có D' = −2, cung có S' = 6. Thuế tăng $1 thì giá người mua trả tăng bao nhiêu?", 6 / 8, '$', "S'/(S' − D') = 6/(6 + 2).", 0.001),
    dir('Thuế đánh vào mỗi gói thuốc lá tăng. Điều gì xảy ra ở cân bằng?', [['Giá người mua trả', 'up'], ['Giá người bán nhận', 'down'], ['Lượng bán', 'down']], 'dP/dT nằm giữa 0 và 1, nên người mua trả thêm một phần, phần còn lại người bán mất.'),
    mcq('`Q = P^{-0{,}7}M^{1{,}4}`, M là thu nhập. Món này là gì?', 'Hàng xa xỉ: chi tiêu tăng nhanh hơn thu nhập', ['Hàng thứ cấp: thu nhập tăng thì mua ít đi', 'Hàng thay thế: giá món khác tăng thì mua nhiều', 'Hàng thiết yếu: mua tăng chậm hơn thu nhập'], 'Co giãn theo thu nhập là 1,4, lớn hơn 1.'),
    num('Co giãn theo giá −0,5, theo thu nhập 1,2. Giá tăng 4%, thu nhập tăng 5%. Lượng đổi mấy phần trăm?', -0.5 * 4 + 1.2 * 5, '%', '−2 + 6.'),
    num('`Y = A K^{0{,}4}L^{0{,}6}`. Y tăng 5%, K tăng 4%, L tăng 2%. Công nghệ A tăng bao nhiêu phần trăm?', 5 - 0.4 * 4 - 0.6 * 2, '%', '5 − 1,6 − 1,2.'),
    mcq('Vì sao phép đoán bằng vi phân toàn phần sai nhiều khi các bước lớn?', 'Vì các độ dốc riêng cũng đổi trên đường đi', ['Vì hai biến không được phép đổi cùng lúc', 'Vì đạo hàm riêng chỉ dùng cho một biến', 'Vì hàm hai biến không có đạo hàm toàn phần'], 'Ta đi theo mặt phẳng tiếp xúc, còn sườn núi thì cong. Đi xa thì hai thứ tách nhau.'),
    multi("Theo công thức `dP/dT = S'/(S' - D')`, khi nào người mua gánh gần hết thuế?", ['Khi cầu gần như không phản ứng với giá', 'Khi cung phản ứng cực mạnh với giá'], ['Khi cầu phản ứng cực mạnh với giá', 'Khi cung gần như không phản ứng với giá'], "D' gần 0, hoặc S' rất lớn, đều làm tỉ số tiến về 1. Ai khó né thì gánh."),
  ],
  study: { title: 'Thị trường nhà cho thuê', story: 'Lượng cầu D(P, M) = 200 − 4P + 2M, cung S(P) = 6P (nghìn căn). P là tiền thuê (trăm $ mỗi tháng), M là thu nhập (nghìn $ mỗi tháng). Hiện M = 5.', steps: [
    num('Tiền thuê cân bằng hiện tại?', 210 / 10, 'trăm $', '200 − 4P + 10 = 6P.'),
    num('Thu nhập tăng một chút dM. Lấy vi phân: −4 dP + 2 dM = 6 dP. Vậy dP/dM bằng bao nhiêu?', 2 / 10, 'trăm $ mỗi nghìn $', '10 dP = 2 dM.', 0.001),
    num('Thu nhập tăng từ 5 lên 8. Tiền thuê tăng bao nhiêu?', 0.2 * 3, 'trăm $', '0,2 × 3. Các hàm đều thẳng nên con số này chính xác.', 0.001),
    num('Số căn cho thuê tăng bao nhiêu?', 6 * 0.6, 'nghìn căn', 'Đi dọc đường cung: 6 × 0,6.'),
    mcq("Nếu thành phố cấm xây thêm, tức S' = 0, thì dP/dM thành bao nhiêu?", '0,5: tiền thuê tăng mạnh hơn', ['0: tiền thuê đứng yên', '0,2: vẫn như cũ', '2: bằng hệ số của thu nhập'], '4 dP = 2 dM. Cung không nở ra được thì toàn bộ áp lực dồn vào giá.'),
  ] },
  terms: [
    ['Vi phân toàn phần', 'Total differential', 'Tổng tác động khi mọi biến cùng đổi một chút.'],
    ['Mặt phẳng tiếp xúc', 'Tangent plane', 'Mặt phẳng áp lên đồ thị tại một điểm, dùng để đoán gần đó.'],
    ['Đạo hàm hàm ẩn', 'Implicit differentiation', 'Tính dy/dx từ phương trình buộc x với y.'],
    ['Tỉ lệ thay thế biên', 'Marginal rate of substitution (MRS)', 'Chịu bớt bao nhiêu y để có thêm một x mà vui như cũ.'],
    ['Co giãn theo thu nhập', 'Income elasticity', 'Phần trăm lượng đổi khi thu nhập tăng 1%.'],
    ['Hạch toán tăng trưởng', 'Growth accounting', 'Tách tăng trưởng thành phần của vốn, lao động và công nghệ.'],
  ],
});
