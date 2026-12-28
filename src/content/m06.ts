import { defineModule, dir, ex, f, flow, lab, list, mcq, multi, num, p, pic, table, warn } from './dsl';
import { cost, firmChoice } from '../engine/econ';

export default defineModule({
  id: 6, title: 'Cạnh tranh hoàn hảo', refs: 'MIT 14.01: bài 7–8 · CORE Econ: chương 8',
  goal: 'Quyết định sản xuất bao nhiêu, khi nào đóng cửa, khi nào rời ngành.',
  lessons: [
    { title: 'Người chấp nhận giá', idea: 'Khi có rất nhiều người bán thứ y hệt nhau, không ai tự đặt giá được.', blocks: [
      list('Nhiều người mua và người bán', 'Sản phẩm giống nhau', 'Ai cũng biết giá', 'Ra vào ngành tự do'),
      p('**Doanh thu biên** (MR) là tiền thu thêm khi bán thêm một đơn vị. Ở đây bạn bán bao nhiêu giá cũng thế, nên **MR = P**.'),
      ex('Một nông dân trồng lúa mì ở Kansas bán gấp đôi cũng không làm giá thế giới nhúc nhích.'),
    ] },
    { title: 'Sản xuất tới đâu?', idea: 'Làm tới khi chi phí của đơn vị kế tiếp bằng giá bán.', blocks: [
      p('Tấn kế tiếp bán được $10, tốn $7 thì làm. Tốn $12 thì thôi. Vậy dừng ở chỗ chi phí vừa bằng giá.'),
      f('Lãi nhất khi: P = MC (ở đoạn MC đi lên)'),
      f('Lợi nhuận = (P − ATC) × Q'),
      lab('firm'),
      warn('Lợi nhuận **mỗi đơn vị** lớn nhất không phải mục tiêu. **Tổng** lợi nhuận mới là mục tiêu.'),
    ] },
    { title: 'Lỗ thì có đóng cửa không?', idea: 'Ngắn hạn: bán đủ bù chi phí biến đổi thì vẫn nên làm.', blocks: [
      pic('zones'),
      table(['Giá', 'Ngắn hạn', 'Dài hạn'], ['P > ATC', 'Làm, có lãi', 'Có người mới vào ngành'], ['AVC < P < ATC', 'Làm, chịu lỗ ít hơn', 'Rời ngành'], ['P < AVC', 'Tạm đóng cửa', 'Rời ngành']),
      ex('Tiền thuê $1.000 đã phải trả. Mở cửa thu $700, tốn $400 biến đổi: lỗ $700. Đóng cửa: lỗ $1.000. **Mở cửa vẫn hơn**.'),
      p('Tóm lại: giá trên AVC thì làm tới chỗ P = MC, giá dưới AVC thì nghỉ. Nên đường cung ngắn hạn của hãng là đoạn **MC nằm trên AVC**.'),
    ] },
    { title: 'Dài hạn: lãi về 0', idea: 'Có lãi thì người mới nhảy vào, tới khi không còn lãi kinh tế.', blocks: [
      flow(['coins', 'Ngành có lãi'], ['store', 'Hãng mới vào', 'cung tăng'], ['down', 'Giá giảm'], ['zero', 'Lãi về 0']),
      p('Ngành lỗ thì ngược lại: bớt hãng, cung giảm, giá tăng, tới khi hết lỗ.'),
      f('Dài hạn: P = MC = ATC thấp nhất'),
      p('Cộng lượng bán của mọi hãng ở từng mức giá, ta được **cung của cả ngành**. Về dài hạn, nếu hãng mới cũng giỏi như hãng cũ thì cầu tăng chỉ làm thêm hãng, còn giá quay về như cũ.'),
      warn('Lợi nhuận **kinh tế** bằng 0 không có nghĩa là chủ trắng tay. Chủ vẫn kiếm ngang phương án tốt nhất khác.'),
    ] },
  ],
  quiz: [
    mcq('Hãng cạnh tranh hoàn hảo bán thêm một đơn vị thì thu thêm bao nhiêu?', 'Đúng bằng giá thị trường', ['Ít hơn giá, vì phải hạ giá', 'Bằng chi phí biên', 'Bằng doanh thu chia chi phí'], 'Hãng quá nhỏ để ảnh hưởng giá, nên MR = P.'),
    mcq('Hiện P = $10, MC = $7. Hãng nên làm gì?', 'Tăng sản lượng', ['Giảm sản lượng', 'Giữ nguyên', 'Tăng giá bán'], 'Đơn vị kế tiếp thu 10, tốn 7.'),
    num('P = $20, ATC = $16, Q = 100. Lợi nhuận?', (20 - 16) * 100, '$', '(20 − 16) × 100.'),
    num('FC = $500. Nếu mở cửa: doanh thu $900, chi phí biến đổi $700. Mở cửa thì lỗ bao nhiêu? (ghi số dương)', 500 + 700 - 900, '$', '900 − 700 − 500 = −300. Đóng cửa sẽ lỗ 500, nên mở cửa.'),
    mcq('P = $8, AVC = $9, ATC = $12. Trong ngắn hạn nên?', 'Tạm đóng cửa', ['Tiếp tục làm vì còn doanh thu', 'Tăng giá lên $12', 'Tăng sản lượng để chia nhỏ FC'], 'Mỗi đơn vị bán ra còn không đủ bù chi phí biến đổi.'),
    dir('Ngành đang có lãi kinh tế. Trong dài hạn?', [['Số hãng', 'up'], ['Giá', 'down'], ['Lãi mỗi hãng', 'down']], 'Lãi hút người mới vào, cung tăng, giá giảm, lãi mòn dần về 0.'),
    mcq('Lợi nhuận kinh tế bằng 0 nghĩa là gì?', 'Chủ kiếm ngang phương án tốt nhất khác', ['Chủ không có đồng thu nhập nào', 'Hãng sắp phá sản vì không trả nổi nợ', 'Doanh thu bằng 0'], 'Chi phí kinh tế đã gồm cả lương và lãi vốn mà chủ bỏ lỡ.'),
    mcq('Đường cung ngắn hạn của hãng cạnh tranh là gì?', 'Đoạn MC nằm trên AVC', ['Toàn bộ đường MC', 'Đoạn ATC đi lên', 'Đoạn AVC đi lên'], 'Dưới AVC thì hãng không bán gì.'),
    multi('Cân bằng dài hạn của ngành cạnh tranh có đặc điểm gì?', ['Giá bằng chi phí biên', 'Giá bằng ATC thấp nhất'], ['Hãng nào cũng có lãi kinh tế', 'Mỗi hãng tự chọn giá'], 'Ra vào tự do ép giá về đáy ATC.'),
    mcq('P = $10, AVC = $8, ATC = $12. Hãng nên làm gì?', 'Trước mắt làm tiếp, về lâu dài rời ngành', ['Đóng cửa ngay và rời ngành', 'Làm tiếp cả trước mắt lẫn lâu dài', 'Đóng cửa ngay, về lâu dài mở lại'], 'Mỗi món bán ra còn dư $2 để trả bớt tiền thuê, nên trước mắt cứ làm. Nhưng vẫn lỗ nên hết hạn thuê thì đi.'),
  ],
  study: { title: 'Một ngày của xưởng bột mì', story: 'Xưởng quen thuộc: FC = 40, VC = 12q − 1,2q² + 0,06q³, MC = 12 − 2,4q + 0,18q² (trăm đô, tấn). Giá thị trường là 16,5.', steps: [
    num('Kiểm tra: MC tại q = 15 bằng bao nhiêu?', cost.mc(15), 'trăm đô', '12 − 36 + 40,5 = 16,5. Đúng bằng giá, vậy nên làm 15 tấn.'),
    num('Tổng chi phí tại q = 15?', cost.tc(15), 'trăm đô', '40 + 180 − 270 + 202,5.'),
    num('Lợi nhuận mỗi ngày?', firmChoice(16.5).profit, 'trăm đô', '16,5 × 15 = 247,5 trừ 152,5.'),
    mcq('AVC thấp nhất là 6. Giá tụt còn 5 thì xưởng nên?', 'Đóng cửa tạm, chỉ lỗ 40 tiền cố định', ['Làm 10 tấn, vì AVC ở đó thấp nhất', 'Làm 15 tấn như cũ', 'Tăng sản lượng để bù cho phần giá bị giảm'], 'Giá dưới AVC: càng làm càng lỗ thêm.'),
  ] },
  terms: [
    ['Cạnh tranh hoàn hảo', 'Perfect competition', 'Nhiều người bán hàng giống nhau, ra vào tự do.'],
    ['Người chấp nhận giá', 'Price taker', 'Không thể ảnh hưởng giá thị trường.'],
    ['Doanh thu biên', 'Marginal revenue (MR)', 'Doanh thu thêm từ một đơn vị nữa.'],
    ['Điểm đóng cửa', 'Shutdown point', 'Giá bằng đáy AVC.'],
    ['Điểm hoà vốn', 'Break-even point', 'Giá bằng đáy ATC.'],
  ],
});
