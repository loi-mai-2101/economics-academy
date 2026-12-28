import { defineModule, bars, dir, ex, f, lab, list, mcq, multi, num, p, pic, table, warn } from './dsl';
import { cost } from '../engine/econ';

export default defineModule({
  id: 5, title: 'Sản xuất và chi phí', refs: 'MIT 14.01: bài 5–6 · CORE Econ: chương 2, 7',
  goal: 'Đọc được bốn đường chi phí và biết đường nào dùng để quyết định.',
  lessons: [
    { title: 'Hàm sản xuất', idea: 'Thêm người vào cùng một căn bếp, mỗi người mới giúp thêm được ít dần.', blocks: [
      p('**Ngắn hạn**: có ít nhất một thứ không đổi được (thường là vốn: nhà xưởng, máy). **Dài hạn**: đổi được tất cả.'),
      table(['Thợ', 'Bánh/ngày', 'Sản phẩm biên (MPL)'], ['1', '10', '10'], ['2', '18', '8'], ['3', '24', '6'], ['4', '28', '4']),
      bars('Mỗi thợ mới làm thêm được', 'bánh', [['Thợ 1', 10], ['Thợ 2', 8], ['Thợ 3', 6], ['Thợ 4', 4]]),
      f('MPL = ΔQ ÷ ΔL'),
      warn('Sản phẩm biên **giảm dần** không phải vì thợ sau dở hơn, mà vì lò và bàn vẫn chỉ có bấy nhiêu.'),
    ] },
    { title: 'Các loại chi phí', idea: 'Cố định không đổi theo sản lượng, biến đổi thì có.', blocks: [
      table(['Tên', 'Công thức', 'Ví dụ'], ['Cố định (FC)', 'Không đổi theo Q', 'Tiền thuê xưởng'], ['Biến đổi (VC)', 'Tăng theo Q', 'Bột mì, thợ theo giờ'], ['Tổng (TC)', 'FC + VC', ''], ['Bình quân (ATC)', 'TC ÷ Q', 'Mỗi tấn tốn bao nhiêu'], ['Biến đổi bình quân (AVC)', 'VC ÷ Q', 'Bột mì và công cho mỗi tấn'], ['Biên (MC)', 'ΔTC ÷ ΔQ', 'Tấn kế tiếp tốn bao nhiêu']),
      ex('Làm 10 cái tốn $200, 11 cái tốn $215. MC cái thứ 11 là **$15**, ATC là 215 ÷ 11 ≈ **$19,5**.'),
    ] },
    { title: 'Hình dạng các đường', idea: 'MC cắt ATC ở đúng đáy của ATC.', blocks: [
      p('Giống điểm trung bình: bài mới **thấp hơn** trung bình thì kéo trung bình xuống, **cao hơn** thì kéo lên.'),
      lab('cost'),
      ex('Vì sao MC đi lên? Lương $100, thợ mới làm thêm 5 bánh thì mỗi bánh thêm tốn $20 tiền công. Thợ sau chỉ thêm 4 bánh thì mỗi bánh tốn $25. **MPL giảm nên MC tăng**: MC = lương ÷ MPL.'),
      list('MC < ATC → ATC đang giảm', 'MC > ATC → ATC đang tăng', 'Tiền thuê tăng → ATC tăng, **MC không đổi**, vì làm thêm một tấn không làm tiền thuê tăng thêm'),
    ] },
    { title: 'Dài hạn và quy mô', idea: 'Khi đổi được cả nhà xưởng, câu hỏi là to ra có rẻ hơn không.', blocks: [
      p('Một đô chi cho máy làm ra nhiều hơn một đô chi cho thợ? Vậy thêm máy, bớt thợ. Cứ thế tới khi hai bên bằng nhau.'),
      f('MPL ÷ lương = MPK ÷ giá thuê máy', 'MPK là phần sản lượng một máy nữa làm thêm được.'),
      p('Vẽ ra thì giống hệt bài toán người tiêu dùng. **Đường đẳng lượng**: các cách ghép thợ và máy cho cùng sản lượng. **Đường đẳng phí**: các cách ghép tốn cùng số tiền. Chỗ hai đường vừa chạm nhau là rẻ nhất.'),
      pic('lrac'),
      table(['Khi quy mô tăng', 'ATC dài hạn', 'Vì sao'], ['Lợi thế kinh tế theo quy mô', '▼', 'Chuyên môn hoá, chia nhỏ chi phí cố định lớn'], ['Không đổi theo quy mô', '—', 'Xây thêm một xưởng y hệt thì mỗi món vẫn tốn như cũ'], ['Bất lợi theo quy mô', '▲', 'Khó quản lý, khó phối hợp']),
    ] },
  ],
  quiz: [
    num('4 thợ làm 28 bánh, 5 thợ làm 31 bánh. MPL của thợ thứ 5?', 31 - 28, 'bánh', '31 − 28.'),
    num('FC = $100, VC = $300, Q = 50. ATC bằng?', (100 + 300) / 50, '$', '400 ÷ 50.'),
    num('TC của 20 cái là $500, của 21 cái là $530. MC của cái thứ 21?', 30, '$', '530 − 500.'),
    mcq('ATC đang là $12, MC của đơn vị kế tiếp là $9. Làm thêm thì ATC sẽ?', 'Giảm', ['Tăng', 'Giữ nguyên', 'Bằng đúng 9'], 'Số mới thấp hơn trung bình nên kéo trung bình xuống.'),
    dir('Tiền thuê xưởng tăng. Các đường đổi thế nào?', [['ATC', 'up'], ['AVC', 'same'], ['MC', 'same']], 'Tiền thuê là chi phí cố định, chỉ vào FC và ATC.'),
    mcq('Vì sao MC cuối cùng cũng đi lên trong ngắn hạn?', 'Vì sản phẩm biên của lao động giảm dần', ['Vì chi phí cố định tăng dần', 'Vì giá bán giảm dần', 'Vì hãng gặp bất lợi kinh tế theo quy mô'], 'Mỗi thợ mới làm ra ít hơn, nên mỗi sản phẩm thêm tốn nhiều công hơn. Quy mô là chuyện dài hạn.'),
    num('MPL = 20, lương w = $10. MPK = 60, giá thuê máy r = $20. Mỗi đô cho máy tạo ra bao nhiêu sản phẩm?', 60 / 20, 'sản phẩm', '60 ÷ 20 = 3, cao hơn 20 ÷ 10 = 2 của lao động.'),
    mcq('Với số liệu trên, hãng nên làm gì để giảm chi phí?', 'Thêm máy, bớt thợ', ['Thêm thợ, bớt máy', 'Giữ nguyên tỉ lệ', 'Giảm đều cả hai'], 'Đô chi cho máy tạo ra 3, cho thợ chỉ 2.'),
    multi('Khoản nào là chi phí cố định trong ngắn hạn?', ['Tiền thuê mặt bằng theo năm', 'Bảo hiểm nhà xưởng'], ['Hạt cà phê', 'Lương nhân viên theo giờ'], 'Khoản cố định vẫn phải trả dù không bán gì.'),
    mcq('Hãng phần mềm tốn rất nhiều để viết bản đầu, gần như 0 cho mỗi bản sau. ATC theo sản lượng sẽ?', 'Giảm liên tục', ['Tăng liên tục', 'Hình chữ U hẹp', 'Nằm ngang'], 'Chi phí cố định khổng lồ được chia cho ngày càng nhiều bản.'),
    num('Lương $120/ngày, thợ mới làm thêm 8 bánh. Tiền công cho mỗi bánh thêm?', 120 / 8, '$', '120 ÷ 8. Đây là MC nếu chỉ tính công.'),
    mcq('Tập đoàn mở thêm nhà máy thứ 20, giấy tờ và họp hành chồng chất, mỗi sản phẩm đắt lên. Đây là gì?', 'Bất lợi kinh tế theo quy mô', ['Sản phẩm biên giảm dần', 'Chi phí cố định tăng dần', 'Lợi thế kinh tế theo quy mô'], 'Mọi đầu vào đều tăng, vậy là chuyện quy mô dài hạn. Sản phẩm biên giảm dần là khi có một thứ bị giữ nguyên.'),
  ],
  study: { title: 'Xưởng xay bột mì', story: 'Xưởng trong đồ thị: FC = 40, VC = 12q − 1,2q² + 0,06q³ (đơn vị: trăm đô, q là tấn/ngày). Hôm nay làm 10 tấn.', steps: [
    num('VC khi q = 10?', cost.vc(10), 'trăm đô', '120 − 120 + 60.'),
    num('ATC khi q = 10?', cost.atc(10), 'trăm đô/tấn', '(40 + 60) ÷ 10.'),
    num('MC khi q = 10? (MC = 12 − 2,4q + 0,18q²)', cost.mc(10), 'trăm đô/tấn', '12 − 24 + 18.'),
    mcq('Từ 10 tấn, làm thêm một chút thì ATC đi đâu?', 'Giảm, vì MC 6 thấp hơn ATC 10', ['Tăng, vì MC đang đi lên', 'Giữ nguyên, vì đang ở đáy AVC', 'Tăng, vì FC phải trả thêm'], 'q = 10 là đáy của AVC, chưa phải đáy của ATC.'),
  ] },
  terms: [
    ['Chi phí biến đổi bình quân', 'Average variable cost (AVC)', 'Chi phí biến đổi chia sản lượng.'],
    ['Đường đẳng lượng', 'Isoquant', 'Các cách ghép đầu vào cho cùng sản lượng.'],
    ['Sản phẩm biên của lao động', 'Marginal product of labour (MPL)', 'Sản lượng thêm từ một lao động nữa.'],
    ['Chi phí cố định', 'Fixed cost (FC)', 'Không đổi theo sản lượng.'],
    ['Chi phí biến đổi', 'Variable cost (VC)', 'Thay đổi theo sản lượng.'],
    ['Chi phí biên', 'Marginal cost (MC)', 'Chi phí của đơn vị kế tiếp.'],
    ['Chi phí bình quân', 'Average total cost (ATC)', 'Tổng chi phí chia sản lượng.'],
    ['Lợi thế kinh tế theo quy mô', 'Economies of scale', 'Quy mô tăng làm chi phí bình quân dài hạn giảm.'],
  ],
});
