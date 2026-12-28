import { defineModule, dir, ex, f, lab, m, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { compound, round, yearsTo } from './model';

export default defineModule({
  id: 1, title: 'Khởi động: hàm số, số e và logarit', refs: 'LSE MA107: hàm số, mũ và logarit · MIT 18.01 (2006): buổi 6',
  goal: 'Ôn nhanh hàm số, lãi kép và logarit của Toán nền tảng. Viết được một câu chuyện tiền bạc thành hàm số, và so sánh tốc độ tăng trưởng bằng logarit.',
  lessons: [
    { title: 'Hàm số: một cái máy có đầu vào và đầu ra', idea: 'Cho máy một con số, nó trả lại đúng một con số khác.', blocks: [
      p('Quầy cà phê của Anna trả $60 tiền thuê mỗi ngày, cộng $2 nguyên liệu cho mỗi ly. Bán 10 ly tốn 60 + 2 × 10 = $80. Bán 20 ly tốn $100. Đổi số ly thì đổi chi phí, nhưng cách tính không đổi.'),
      f('C(Q) = 60 + 2Q', 'Q là số ly. C(Q) đọc là "C của Q": chi phí khi bán Q ly.'),
      p('**60** là điểm bắt đầu: chưa bán ly nào đã tốn. **2** là **độ dốc**: mỗi ly thêm làm chi phí tăng $2.'),
      lab('line'),
      warn('C(Q) không phải là C nhân Q. Dấu ngoặc ở đây nghĩa là "đưa Q vào máy C".'),
    ] },
    { title: 'Lãi kép: tăng trên cả phần đã tăng', idea: 'Tăng theo phần trăm là nhân, không phải cộng.', blocks: [
      p('Gửi $1.000, lãi 4%/năm. Sau một năm có 1.000 × 1,04 = $1.040. Năm sau lãi tính trên cả $1.040, nên lại nhân 1,04.'),
      steps('$1.000 sau 3 năm', 'Mỗi năm nhân với 1,04. Ba năm là nhân ba lần: 1.000 × 1,04 × 1,04 × 1,04.', 'Viết gọn: `1000 \\times 1{,}04^3`. Số mũ 3 đếm số lần nhân.', 'Kết quả $1.124,86. Nếu lãi không đẻ ra lãi thì chỉ có $1.120.'),
      m('A(t) = A_0\\,(1+r)^t', '`A_0` là số tiền ban đầu, r là lãi suất, t là số năm. Lãi 4% thì r = 0,04.'),
      lab('growth'),
    ] },
    { title: 'Số e: khi tiền sinh lãi từng khoảnh khắc', idea: 'Trả lãi càng dày thì được càng nhiều, nhưng có một trần, và trần đó là số e.', blocks: [
      p('Gặp lại một câu hỏi của Toán nền tảng: gửi $1, lãi 100%/năm, chia nhỏ kỳ trả lãi thì cuối năm có bao nhiêu? Trả hai lần là 1,5 × 1,5 = $2,25, hơn $2, vì lãi nửa năm đầu cũng sinh lãi.'),
      table(['Số lần trả lãi trong năm', 'Cuối năm có'], ['1', '$2'], ['2', '$2,25'], ['12 (mỗi tháng)', '$2,6130'], ['365 (mỗi ngày)', '$2,7146'], ['Liên tục, không ngừng', '$2,7183…']),
      p('Con số cuối là **e** ≈ 2,718. Nó xuất hiện mỗi khi một thứ tăng liên tục theo tỉ lệ với chính nó: tiền gửi, dân số, giá cả.'),
      m('A(t) = A_0\\,e^{rt}', 'Tiền sau t năm nếu lãi r được nhập vào gốc liên tục.'),
      ex('$1.000, lãi 5%, 10 năm. Nhập lãi liên tục: `1000\\,e^{0{,}5}` ≈ **$1.648,72**. Nhập mỗi năm một lần: $1.628,89. Chênh nhau không nhiều, mà công thức có e tính toán gọn hơn hẳn ở các chương sau.'),
    ] },
    { title: 'Logarit: hỏi ngược lại số mũ', idea: 'Mũ hỏi "sau 10 năm có bao nhiêu". Logarit hỏi "phải chờ mấy năm".', blocks: [
      p('`e^2 \\approx 7{,}39`. Hỏi ngược: e mũ mấy thì ra 7,39? Trả lời: 2. Viết là ln 7,39 ≈ 2. Vậy **ln** và e là hai phép ngược nhau, như nhân và chia.'),
      table(['Quy tắc', 'Vì sao'], ['`\\ln(ab) = \\ln a + \\ln b`', 'Nhân hai luỹ thừa thì cộng số mũ'], ['`\\ln(a/b) = \\ln a - \\ln b`', 'Chia thì trừ số mũ'], ['`\\ln(a^t) = t\\,\\ln a`', 'Nhân a với chính nó t lần thì cộng số mũ t lần'], ['`\\ln 1 = 0`', 'Vì `e^0 = 1`']),
      steps('Lãi 5%/năm, bao lâu thì tiền gấp đôi?', 'Cần `1{,}05^t = 2`. Số cần tìm nằm trên mũ.', 'Lấy ln hai vế để kéo t xuống: `t\\,\\ln 1{,}05 = \\ln 2`.', 'Chia hai vế: `t = \\ln 2 / \\ln 1{,}05 = 0{,}6931 / 0{,}0488`.', 'Được **14,2 năm**.'),
      f('Số năm để gấp đôi ≈ 70 ÷ (lãi suất tính bằng %)', 'Quy tắc 70: ở lãi 5% là 70 ÷ 5 = 14 năm. Số 70 đến từ ln 2 ≈ 0,69.'),
    ] },
    { title: 'Phần trăm nhỏ thì cộng được', idea: 'Với mức tăng nhỏ, ln của "1 cộng mức tăng" gần bằng chính mức tăng đó.', blocks: [
      p('Giá tăng 3%, lượng bán tăng 2%. Doanh thu tăng bao nhiêu? Nhân ra: 1,03 × 1,02 = 1,0506, tức 5,06%. Cộng nhẩm 3 + 2 = 5% là gần đúng.'),
      p('Lý do nằm ở ln: ln biến nhân thành cộng, mà với số nhỏ thì ln gần như không làm méo gì.'),
      table(['Tăng thật g', '`\\ln(1+g)`'], ['1%', '0,995%'], ['5%', '4,88%'], ['10%', '9,53%'], ['50%', '40,5%']),
      m('\\ln(1+g) \\approx g', 'Chỉ dùng khi g nhỏ, khoảng dưới 10%.'),
      p('Vì vậy các quy tắc nhẩm này rất gần đúng: tăng của **tích** = tổng các mức tăng, tăng của **thương** = hiệu các mức tăng.'),
      ex('GDP tính theo tiền tăng 5%, giá tăng 3%. GDP thật tăng khoảng 5 − 3 = **2%**.'),
      warn('Tăng 50% rồi giảm 50% không về chỗ cũ: 100 → 150 → 75. Số lớn thì phải nhân, đừng cộng trừ.'),
    ] },
    { title: 'Thang log: nhìn ra tốc độ', idea: 'Vẽ trên thang log, tăng đều theo phần trăm thành một đường thẳng.', blocks: [
      pic('logscale'),
      p('Trên thang thường, mỗi nấc là **cộng** thêm một lượng. Trên thang log, mỗi nấc là **nhân** với một số. Thứ tăng 5% mỗi năm được nhân như nhau mỗi năm, nên nó đi đều từng nấc.'),
      p('Vì vậy trên thang log, **độ dốc chính là tốc độ tăng trưởng**. Đường dốc hơn là tăng nhanh hơn, dù đang ở mức thấp hay cao.'),
      ex('Một nước đi từ $1.000 lên $2.000, nước khác từ $20.000 lên $40.000, cùng trong 20 năm. Trên thang thường nước sau vọt lên hẳn. Trên thang log hai đường **song song**: cả hai đều gấp đôi.'),
    ] },
  ],
  quiz: [
    num('Quầy trà có chi phí C(Q) = 90 + 3Q ($). Bán 25 ly thì tốn bao nhiêu?', 90 + 3 * 25, '$', 'Thay Q = 25: 90 + 75.'),
    mcq('Trong C(Q) = 90 + 3Q, số 3 nói điều gì?', 'Mỗi ly thêm làm chi phí tăng $3', ['Tổng chi phí luôn gấp 3 lần số ly', 'Tiền thuê phải trả là $3 mỗi ngày', 'Mỗi ly được bán với giá $3'], '3 là độ dốc: phần tăng của chi phí khi Q tăng 1. Tiền thuê là 90. Giá bán không có trong công thức này.'),
    num('Gửi $1.000, lãi 4%/năm nhập vào gốc mỗi năm. Sau 12 năm có bao nhiêu? (làm tròn tới $1)', round(compound(1000, 0.04, 12)), '$', '1.000 × 1,04 mũ 12 ≈ 1.601.', 1),
    num('Lương tăng 7% mỗi năm. Mất bao nhiêu năm để gấp đôi? (dùng ln, làm tròn 1 chữ số lẻ)', round(yearsTo(2, 0.07), 1), 'năm', 'ln 2 ÷ ln 1,07 = 0,6931 ÷ 0,0677 ≈ 10,2. Quy tắc 70 cho 10.', 0.06),
    num('Giá cả tăng 2%/năm. Theo quy tắc 70, bao nhiêu năm thì giá gấp đôi?', 70 / 2, 'năm', '70 ÷ 2.'),
    mcq('`\\ln(P \\times Q)` bằng gì?', '`\\ln P + \\ln Q`', ['`\\ln P \\times \\ln Q`', '`P \\times \\ln Q`', '`\\ln(P + Q)`'], 'ln biến phép nhân thành phép cộng, vì nhân hai luỹ thừa thì cộng số mũ.'),
    num('Giá tăng 4%, lượng bán giảm 1%. Doanh thu thay đổi khoảng bao nhiêu phần trăm? (cách cộng nhẩm)', 4 - 1, '%', 'Doanh thu = giá × lượng. Với số nhỏ, cộng các mức tăng: 4 + (−1).'),
    num('Cổ phiếu tăng 50% rồi giảm 50%. So với ban đầu, nó giảm bao nhiêu phần trăm? (ghi số dương)', 100 * (1 - 1.5 * 0.5), '%', '1,5 × 0,5 = 0,75, tức mất 25%. Với số lớn, không được lấy 50 − 50 = 0.'),
    mcq('Trên thang log, đường thu nhập của hai nước song song. Điều đó nghĩa là gì?', 'Hai nước tăng cùng tốc độ phần trăm', ['Hai nước có thu nhập bằng nhau', 'Mỗi năm hai nước tăng cùng số đô', 'Nước ở dưới sẽ đuổi kịp nước ở trên'], 'Độ dốc trên thang log là tốc độ tăng. Song song là cùng tốc độ, nên tỉ lệ giàu nghèo giữ nguyên.'),
    multi('Những câu nào đúng?', ['`\\ln 1 = 0`', '`\\ln(e^3) = 3`'], ['`\\ln(a + b) = \\ln a + \\ln b`', '`\\ln 0 = 1`'], 'ln chỉ tách được phép nhân, không tách được phép cộng. ln 0 không tồn tại, vì e mũ bao nhiêu cũng lớn hơn 0.'),
    dir('Cùng gửi $1.000 với lãi 6%/năm trong 10 năm, đổi từ nhập lãi mỗi năm sang nhập lãi mỗi ngày. Điều gì xảy ra?', [['Số tiền cuối cùng', 'up'], ['Số tiền gốc ban đầu', 'same']], 'Lãi được nhập sớm hơn nên cũng sinh lãi sớm hơn. Phần thêm có trần, là mức dùng số e.'),
  ],
  study: { title: 'Bao giờ nước nghèo đuổi kịp?', story: 'Số liệu giả định. Nước A có thu nhập đầu người $40.000, tăng 1%/năm. Nước B có $10.000, tăng 5%/năm. Cả hai giữ nguyên tốc độ đó.', steps: [
    num('Theo quy tắc 70, nước B mất bao nhiêu năm để gấp đôi thu nhập?', 70 / 5, 'năm', '70 ÷ 5.'),
    num('Hiện nước A giàu gấp mấy lần nước B?', 40000 / 10000, 'lần', '40.000 ÷ 10.000.'),
    num('Mỗi năm, tỉ lệ A so với B được nhân với 1,01 ÷ 1,05. Con số đó bằng bao nhiêu? (3 chữ số lẻ)', 1.01 / 1.05, '', '0,962: mỗi năm khoảng cách co lại gần 4%.', 0.001),
    num('Bao nhiêu năm thì B đuổi kịp A? Giải `4 \\times (1{,}01/1{,}05)^t = 1`. (làm tròn 1 chữ số lẻ)', round(Math.log(4) / (Math.log(1.05) - Math.log(1.01)), 1), 'năm', 't = ln 4 ÷ (ln 1,05 − ln 1,01) = 1,3863 ÷ 0,0388 ≈ 35,7.', 0.15),
    mcq('Trên thang log, bạn sẽ thấy hai nước thế nào?', 'Hai đường thẳng, đường B dốc hơn và cắt đường A', ['Hai đường thẳng song song, cách nhau mãi', 'Đường B cong vọt lên, đường A nằm ngang', 'Hai đường cong cùng chúi xuống'], 'Tốc độ phần trăm không đổi thì là đường thẳng trên thang log. B tăng nhanh hơn nên dốc hơn.'),
  ] },
  terms: [
    ['Hàm số', 'Function', 'Quy tắc biến mỗi đầu vào thành đúng một đầu ra.'],
    ['Độ dốc', 'Slope', 'Đầu ra tăng bao nhiêu khi đầu vào tăng 1.'],
    ['Lãi kép', 'Compound interest', 'Lãi tính trên cả gốc và phần lãi đã có.'],
    ['Số e', "Euler's number", 'Khoảng 2,718. Số tiền từ $1 sau một năm nếu lãi 100% nhập liên tục.'],
    ['Logarit tự nhiên', 'Natural logarithm (ln)', 'Số mũ phải đặt lên e để ra số đã cho.'],
    ['Thang log', 'Log scale', 'Thang mà mỗi nấc là nhân, không phải cộng.'],
  ],
});
