import { bars, defineModule, dir, ex, flow, lab, m, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { industry } from './model';

export default defineModule({
  id: 8, title: 'Hãng cạnh tranh và cả ngành', refs: 'MIT 14.04: bài 4 (Production and Profit Maximization) · Vi mô 1, chương 6',
  goal: 'Đi từ chi phí của một hãng tới giá của cả ngành, trong ngắn hạn và dài hạn, và biết ai chịu thuế ở mỗi thời điểm.',
  lessons: [
    { title: 'Tối đa lợi nhuận', idea: 'Dù nghĩ theo sản lượng hay theo số thợ, hãng dừng ở cùng một chỗ.', blocks: [
      p('Trại táo của Anna có chi phí C = 100 + Q² ($ mỗi ngày, Q là số thùng). Giá mỗi thùng P = $40.'),
      steps('Nghĩ theo sản lượng', 'Lãi: π = 40Q − 100 − Q².', 'Đạo hàm bằng 0: 40 − 2Q = 0, nên Q = **20**.', 'Đạo hàm bậc hai: −2 < 0, đúng là đỉnh.', 'Lãi: 800 − 100 − 400 = **$300**.'),
      m('P = MC(Q) \\quad\\text{và}\\quad MC\'(Q) \\ge 0', 'Điều kiện thứ hai hay bị quên: MC phải đang **đi lên**. Ở chỗ P = MC mà MC đang đi xuống thì lãi thấp nhất, không phải cao nhất.'),
      steps('Nghĩ theo số thợ, với Q = F(L)', 'Lãi: π = P·F(L) − wL (bỏ qua chi phí cố định).', 'Đạo hàm theo L: P·MPL = w. Thuê tới khi thợ cuối làm ra đúng tiền lương (Vi mô 1, chương 10).', 'Chuyển vế: P = w/MPL. Mà w/MPL chính là chi phí biên (chương 7). Hai cách là **một**.'),
    ] },
    { title: 'Đường cung từ đâu ra', idea: 'Giải P = MC ở mọi mức giá, ta có đường cung. Nhưng chỉ tính những mức giá đáng mở cửa.', blocks: [
      p('Với trại táo: P = 2Q nên **Q = P/2**. Mỗi mức giá cho một lượng bán.'),
      steps('Khi nào nên nghỉ bán?', 'Ngắn hạn, $100 đã mất rồi. Mở cửa khi thu đủ bù phần biến đổi: P ≥ AVC = Q. Ở đây P = 2Q luôn lớn hơn Q, nên cứ có giá dương là bán.', 'Dài hạn, $100 cũng tránh được. Ở lại khi P ≥ ATC thấp nhất.', 'ATC = 100/Q + Q. Đạo hàm bằng 0: 100/Q² = 1, Q = 10, ATC = **$20**.'),
      p('Thay lượng tốt nhất vào lãi, ta được **hàm lợi nhuận** theo giá:'),
      m('π(P) = P\\cdot\\frac{P}{2} - 100 - \\frac{P^2}{4} = \\frac{P^2}{4} - 100', 'P = 40: 400 − 100 = 300 ✓. P = 20: 0 ✓.'),
      p('Đạo hàm theo P được P/2, đúng bằng lượng bán. Đó là **bổ đề Hotelling**: giá tăng 1 xu thì lãi tăng số xu bằng số thùng đang bán. Cùng một ý với Shephard, vì phần "xoay lại sản lượng" không đáng kể khi bước nhỏ.'),
      ex('Giá từ $40 lên $41: lãi từ 300 lên 41²/4 − 100 = 320,25. Tăng **20,25**, xấp xỉ 20 thùng.'),
      p('Cộng mọi bước giá nhỏ lại, phần lãi tăng thêm bằng diện tích bên trái đường cung. Đó là **thặng dư sản xuất**: lãi cộng với chi phí cố định.'),
    ] },
    { title: 'Ngành trong ngắn hạn', idea: 'Số hãng chưa kịp đổi. Cộng ngang đường cung của mọi hãng rồi cho gặp cầu.', blocks: [
      p('Có 50 trại y như trại của Anna. Cầu cả vùng: Q = 1.400 − 10P.'),
      steps('Tìm giá', 'Mỗi trại bán P/2, 50 trại bán **25P**.', 'Cung bằng cầu: 25P = 1.400 − 10P, nên 35P = 1.400.', 'P = **$40**, cả vùng 1.000 thùng, mỗi trại 20.', 'Mỗi trại lãi $300 mỗi ngày.'),
      p('Cộng **ngang** nghĩa là: chọn một mức giá, hỏi từng trại bán bao nhiêu, rồi cộng các lượng. Đừng cộng giá.'),
      warn('Cộng thẳng như vậy đúng khi giá đầu vào không đổi. Nếu cả ngành cùng mở rộng làm lương người hái táo tăng, thì cung của ngành dốc hơn tổng cung của từng trại.'),
    ] },
    { title: 'Dài hạn: cửa ra vào mở', idea: 'Lãi kéo người mới vào cho tới khi giá tụt về đáy chi phí bình quân.', blocks: [
      flow(['coins', 'Mỗi trại lãi $300'], ['store', 'Trại mới mở'], ['down', 'Giá giảm'], ['zero', 'Lãi về 0', 'P = ATC thấp nhất']),
      steps('Bao nhiêu trại thì dừng?', 'Lãi bằng 0 khi P = ATC thấp nhất = **$20**, mỗi trại bán 10 thùng.', 'Ở giá 20, cầu là 1.400 − 200 = 1.200 thùng.', '1.200 ÷ 10 = **120 trại**.'),
      lab('entry'),
      p('Cầu tăng lên thì sao? Ngắn hạn giá tăng, trại cũ lãi. Dài hạn thêm trại mới, giá **trở lại $20**. Vậy cung dài hạn của ngành là đường **nằm ngang**, khi mọi người mới đều giỏi như người cũ và giá đầu vào không đổi.'),
      table(['Khi ngành lớn lên', 'Cung dài hạn', 'Ví dụ'], ['Đầu vào không đắt lên', 'Nằm ngang', 'Quán in áo thun'], ['Đầu vào khan hiếm dần', 'Dốc lên', 'Rượu vang ở vùng đất nổi tiếng'], ['Đầu vào rẻ đi nhờ quy mô ngành', 'Dốc xuống', 'Linh kiện điện tử, có thời kỳ']),
      p('Trại nào có mảnh đất tốt hơn thì sao vẫn "lãi 0"? Vì mảnh đất đó đem cho thuê được giá cao. Phần hơn là **tiền thuê kinh tế** (tô) của đất, một chi phí cơ hội, không phải lãi của nghề trồng táo.'),
    ] },
    { title: 'Ai chịu thuế: hỏi thêm "khi nào?"', idea: 'Ngắn hạn hai bên cùng gánh. Dài hạn, nếu cung nằm ngang, người mua gánh hết.', blocks: [
      p('Ngành đang ở cân bằng dài hạn: 120 trại, giá $20. Nhà nước thu thuế **$10** mỗi thùng.'),
      steps('Ngắn hạn: vẫn 120 trại', 'Trại chỉ giữ được P − 10, nên bán (P − 10)/2. Cả ngành: 60(P − 10).', 'Bằng cầu: 60P − 600 = 1.400 − 10P, P = 2.000/70 ≈ **$28,6**.', 'Người mua trả thêm $8,6, trại nhận ít đi $1,4. Mỗi trại bán 9,3 thùng và **lỗ**.'),
      steps('Dài hạn: trại lỗ bỏ đi', 'Trại chỉ ở lại khi phần giữ được bằng ATC thấp nhất: P − 10 = 20, nên P = **$30**.', 'Cầu còn 1.400 − 300 = 1.100 thùng, 10 thùng mỗi trại: còn **110 trại**.', 'Người mua chịu đủ $10.'),
      bars('Giá người mua trả', '$', [['Trước thuế', 20], ['Ngắn hạn', 28.6], ['Dài hạn', 30]]),
      p('Vì sao? Thuế rơi vào bên **khó chạy** (Vi mô 1, chương 13). Dài hạn, vốn và chủ trại chạy sang nghề khác được, còn người mua thì ở lại.'),
      p('Nếu có thứ không chạy được, như đất vườn nho, thì chính **chủ đất** gánh một phần thuế về lâu dài.'),
    ] },
  ],
  quiz: [
    num('C = 50 + 2Q², giá P = $60. Lượng bán lãi nhất?', 60 / 4, 'đơn vị', 'MC = 4Q = 60.'),
    num('C = 50 + 2Q², P = $60, bán 15 đơn vị. Lợi nhuận?', 60 * 15 - 50 - 2 * 225, '$', '900 − 50 − 450.'),
    mcq('Tại sản lượng hiện tại P = MC, nhưng MC đang đi **xuống**. Hãng đang ở đâu?', 'Chỗ lãi thấp nhất trong vùng lân cận', ['Chỗ lãi cao nhất', 'Chỗ hoà vốn', 'Chỗ nên đóng cửa ngắn hạn'], 'Làm thêm thì MC tụt dưới giá nên lãi tăng. Làm bớt cũng tăng lãi. Vậy đây là đáy, không phải đỉnh.'),
    num('Một hãng có C = 64 + Q². Chi phí bình quân thấp nhất là bao nhiêu $?', 16, '$', 'ATC = 64/Q + Q thấp nhất tại Q = 8: 8 + 8.'),
    num('80 hãng giống nhau, mỗi hãng cung Q = P/4. Cầu Q = 600 − 10P. Giá cân bằng ngắn hạn?', 600 / 30, '$', 'Cung ngành 20P. 30P = 600.'),
    dir('Ngành cạnh tranh, mọi hãng giống nhau, giá đầu vào không đổi. Cầu tăng. So **cân bằng dài hạn** mới với cũ:', [['Giá', 'same'], ['Số hãng', 'up'], ['Lượng bán của mỗi hãng', 'same']], 'Giá quay về đáy ATC, nên mỗi hãng cũng quay về quy mô cũ. Chỉ có số hãng tăng.'),
    num('Hãng đang bán 500 đơn vị, giá tăng $0,2. Lãi tăng xấp xỉ bao nhiêu $?', 500 * 0.2, '$', 'Bổ đề Hotelling: đạo hàm của lãi theo giá bằng lượng bán.'),
    mcq('Mỗi hãng trong ngành có thặng dư sản xuất $700, chi phí cố định $500. Lãi kinh tế mỗi hãng?', '$200', ['$700', '$1.200', '$500'], 'Thặng dư sản xuất = doanh thu − chi phí biến đổi = lãi + chi phí cố định.'),
    num('Ngành cạnh tranh, ATC thấp nhất $15 tại 20 đơn vị mỗi hãng. Cầu Q = 2.000 − 40P. Dài hạn có mấy hãng?', (2000 - 600) / 20, 'hãng', 'P = 15, cầu 1.400, chia 20.'),
    mcq('Thuế $4 mỗi đơn vị đánh vào ngành có cung dài hạn nằm ngang. Dài hạn, giá người mua trả tăng bao nhiêu?', 'Đúng $4', ['Ít hơn $4, vì hai bên cùng gánh', '$2', '$0, vì cạnh tranh giữ giá không đổi'], 'Hãng chỉ ở lại khi phần giữ được vẫn bằng ATC thấp nhất. Ngắn hạn thì mới có chuyện chia nhau.'),
    multi('Ngành cạnh tranh ở cân bằng dài hạn, mọi hãng giống nhau. Điều nào đúng?', ['P = MC', 'P = ATC thấp nhất'], ['Chủ hãng không có đồng thu nhập nào', 'Mỗi hãng đang bán nhiều nhất có thể'], 'Lãi **kinh tế** bằng 0 nghĩa là chủ vẫn kiếm ngang việc tốt nhất khác.'),
  ],
  study: { title: 'Cơn sốt nước táo', story: 'Mỗi trại có C = 100 + Q². Ban đầu 120 trại, cầu 1.400 − 10P, giá $20. Mạng xã hội khen nước táo, cầu lên 2.100 − 10P. Nhớ rằng mỗi trại cung P/2.', steps: [
    num('Giá mới trong ngắn hạn?', industry(120, 2100).p, '$', '60P = 2.100 − 10P, nên P = 30.'),
    num('Mỗi trại lãi bao nhiêu $ mỗi ngày trong ngắn hạn?', industry(120, 2100).profit, '$', 'Bán 15 thùng: 450 − 100 − 225.'),
    num('Giá sau khi trại mới vào hết?', 20, '$', 'Quay về ATC thấp nhất.'),
    num('Khi đó có mấy trại?', (2100 - 200) / 10, 'trại', 'Cầu 1.900, mỗi trại 10 thùng.'),
    mcq('Nếu đất trồng táo tốt chỉ đủ cho 150 trại, dài hạn sẽ khác thế nào?', 'Giá ở trên $20, và chủ đất tốt hưởng phần chênh', ['Giá vẫn $20, vì cạnh tranh', 'Giá dưới $20, vì ít trại nên ít cung', 'Các trại lãi kinh tế mãi mãi, vì không ai vào được'], 'Đất thành thứ khan hiếm. Giá đất tăng lên tới khi người thuê đất trồng táo chỉ còn lãi kinh tế bằng 0.'),
  ] },
  terms: [
    ['Hàm lợi nhuận', 'Profit function', 'Lãi cao nhất theo từng mức giá.'],
    ['Bổ đề Hotelling', "Hotelling's lemma", 'Đạo hàm của lãi theo giá bán bằng lượng cung.'],
    ['Thặng dư sản xuất', 'Producer surplus', 'Doanh thu trừ chi phí biến đổi, bằng lãi cộng chi phí cố định.'],
    ['Ra vào tự do', 'Free entry', 'Ai thấy lãi thì mở, thấy lỗ thì đóng, không bị cản.'],
    ['Ngành chi phí không đổi', 'Constant-cost industry', 'Ngành lớn lên mà giá đầu vào không tăng, cung dài hạn nằm ngang.'],
    ['Tiền thuê kinh tế', 'Economic rent', 'Phần trả cho một thứ khan hiếm vượt mức cần để giữ nó ở lại.'],
  ],
});
