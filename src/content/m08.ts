import { defineModule, dir, ex, f, lab, list, mcq, multi, num, p, table, warn } from './dsl';
import { monopoly } from '../engine/econ';
const m = monopoly(100, 1, 20);

export default defineModule({
  id: 8, title: 'Độc quyền', refs: 'MIT 14.01: bài 11–12 · CORE Econ: chương 7',
  goal: 'Tìm giá và lượng của hãng độc quyền, và cái giá xã hội phải trả.',
  lessons: [
    { title: 'Độc quyền từ đâu ra', idea: 'Phải có rào cản ngăn người khác nhảy vào.', blocks: [
      list('**Nắm nguồn lực** then chốt', '**Luật**: bằng sáng chế, giấy phép', '**Độc quyền tự nhiên**: một hãng phục vụ rẻ hơn nhiều hãng, như lưới điện, ống nước', '**Hiệu ứng mạng**: càng đông người dùng càng có ích'),
      p('**Quyền lực thị trường** là khả năng bán giá cao hơn chi phí biên mà không mất hết khách.'),
    ] },
    { title: 'Doanh thu biên thấp hơn giá', idea: 'Muốn bán thêm phải hạ giá cho mọi khách, không chỉ khách mới.', blocks: [
      p('Bán 1 cái giá $10. Muốn bán 2 cái phải hạ **cả hai** còn $9: thu $18, tức chỉ thêm **$8**, không phải $9.'),
      table(['Lượng', 'Giá', 'Doanh thu', 'MR (thêm)'], ['1', '$10', '$10', '10'], ['2', '$9', '$18', '8'], ['3', '$8', '$24', '6'], ['4', '$7', '$28', '4']),
      f('Cầu P = a − bQ → MR = a − 2bQ', 'a là giá khi chưa bán được cái nào, b là mức phải hạ để bán thêm một cái. MR dốc gấp đôi đường cầu.'),
    ] },
    { title: 'Chọn giá để lãi nhất', idea: 'Tìm lượng ở MR = MC, rồi nhìn lên đường cầu để lấy giá.', blocks: [
      lab('monopoly'),
      f('(P − MC) ÷ P = 1 ÷ |E|', 'Khách càng khó bỏ đi, phần chênh trên giá càng cao.'),
      warn('Độc quyền **không** thể đòi giá bao nhiêu cũng được. Đòi cao quá thì khách bỏ đi.'),
    ] },
    { title: 'Phân biệt giá và chính sách', idea: 'Bán giá khác nhau cho người khác nhau có thể tăng cả lãi lẫn sản lượng.', blocks: [
      p('Cần ba điều: có quyền lực thị trường, tách được nhóm khách, và khách không bán lại cho nhau.'),
      ex('Vé phim cho sinh viên rẻ hơn: sinh viên nhạy với giá hơn (cầu **co giãn** hơn) nên được giá thấp.'),
      p('Với độc quyền, giá trần vừa phải có thể làm hãng bán **nhiều hơn**: bán ít để giữ giá không còn lợi nữa. Riêng độc quyền tự nhiên, ép giá xuống bằng MC là hãng lỗ, nên thường cho giá bằng ATC hoặc nhà nước bù.'),
      table(['Cách xử lý độc quyền', 'Được', 'Mất'], ['Luật chống độc quyền', 'Thêm cạnh tranh', 'Tốn kém, có thể phá lợi thế quy mô'], ['Khống chế giá', 'Giá gần chi phí', 'Đặt theo chi phí hãng báo thì hãng bớt muốn tiết kiệm. Ép thấp quá thì hãng lỗ'], ['Bằng sáng chế có hạn', 'Khuyến khích phát minh', 'Giá cao trong lúc còn hạn']),
    ] },
  ],
  quiz: [
    num('Bán 5 cái giá $20, muốn bán 6 cái phải hạ giá còn $18. MR của cái thứ 6?', 6 * 18 - 5 * 20, '$', '108 − 100. Thấp hơn hẳn giá $18.'),
    mcq('Cầu P = 80 − 2Q. Đường MR là gì?', 'MR = 80 − 4Q', ['MR = 80 − 2Q', 'MR = 40 − 2Q', 'MR = 160 − 4Q'], 'Cùng điểm cắt trục giá, dốc gấp đôi.'),
    num('Cầu P = 80 − 2Q, MC = 20. Lượng độc quyền?', (80 - 20) / 4, 'đơn vị', '80 − 4Q = 20.'),
    num('Giá độc quyền trong câu trên?', 80 - 2 * 15, '$', 'Thay Q = 15 vào đường cầu, không phải vào MR.'),
    dir('So với cạnh tranh hoàn hảo cùng chi phí, độc quyền có:', [['Giá', 'up'], ['Lượng', 'down'], ['Tổng thặng dư', 'down']], 'Hãng cố tình bán ít để giữ giá cao.'),
    mcq('Hãng độc quyền có bao giờ bán ở đoạn cầu ít co giãn không?', 'Không, vì tăng giá ở đó luôn lãi thêm', ['Có, vì khách ở đoạn đó khó bỏ đi nhất', 'Có, nếu chi phí biên cao', 'Không, vì luật cấm'], 'Ở đoạn ít co giãn, tăng giá vừa tăng doanh thu vừa giảm chi phí, nên hãng sẽ tăng tiếp tới đoạn co giãn.'),
    multi('Điều kiện để phân biệt giá thành công?', ['Tách được các nhóm khách', 'Khách khó bán lại cho nhau'], ['Mọi khách co giãn như nhau', 'Có nhiều đối thủ bán y hệt'], 'Nếu mọi khách như nhau thì không có lý do ra giá khác.'),
    mcq('Hãng bán đúng bằng mức sẵn lòng trả của từng khách (phân biệt giá hoàn hảo). Điều gì xảy ra?', 'Không còn tổn thất vô ích, hãng lấy hết thặng dư', ['Tổn thất vô ích lớn nhất, khách mất hết phần lợi', 'Khách giữ hết thặng dư', 'Sản lượng thấp hơn độc quyền thường'], 'Hãng bán tới khi P = MC, nên hiệu quả nhưng rất lệch về một phía.'),
    num('Cầu có |E| = 4 tại điểm tối ưu, giá $40. MC bằng?', 40 * (1 - 1 / 4), '$', '(40 − MC) ÷ 40 = 1/4.'),
    mcq('Vì sao mỗi thành phố thường chỉ có một hệ thống ống nước?', 'Xây hai hệ thống song song đắt hơn nhiều', ['Người dân chỉ thích dùng một hãng', 'Nước là hàng hoá công thuần tuý', 'Chi phí biên của nước rất cao'], 'Đó là độc quyền tự nhiên: chi phí cố định khổng lồ, một hãng phục vụ rẻ hơn hai hãng.'),
    dir('Đặt giá trần cho hãng độc quyền, thấp hơn giá họ đang bán nhưng vẫn cao hơn MC:', [['Giá', 'down'], ['Lượng bán', 'up']], 'Dưới trần, bán thêm không phải hạ giá cho ai nữa, nên hãng bán nhiều hơn.'),
  ],
  study: { title: 'Thuốc còn bằng sáng chế', story: 'Hãng dược là người duy nhất bán một loại thuốc. Cầu: P = 100 − Q (Q nghìn hộp). MC = $20 mỗi hộp.', steps: [
    num('Lượng bán để lãi nhất?', m.q, 'nghìn hộp', '100 − 2Q = 20.'),
    num('Giá mỗi hộp?', m.p, '$', '100 − 40.'),
    num('Lãi (chưa trừ chi phí nghiên cứu)?', m.profit, 'nghìn $', '(60 − 20) × 40.'),
    num('Tổn thất vô ích?', m.dwl, 'nghìn $', 'Lượng hiệu quả là 80. ½ × (60 − 20) × (80 − 40).'),
    mcq('Vì sao nhà nước vẫn cấp bằng sáng chế?', 'Không có lãi thì ít ai bỏ tiền nghiên cứu', ['Vì thuốc là hàng xa xỉ', 'Vì hãng độc quyền luôn bán giá thấp hơn', 'Vì thuốc không có thặng dư'], 'Đánh đổi: giá cao vài năm để đổi lấy thuốc mới.'),
  ] },
  terms: [
    ['Độc quyền', 'Monopoly', 'Một người bán, không có hàng thay thế gần.'],
    ['Quyền lực thị trường', 'Market power', 'Khả năng đặt giá trên chi phí biên.'],
    ['Độc quyền tự nhiên', 'Natural monopoly', 'Một hãng cung cấp rẻ hơn nhiều hãng.'],
    ['Phân biệt giá', 'Price discrimination', 'Cùng món hàng, giá khác nhau theo khách.'],
    ['Rào cản gia nhập', 'Barrier to entry', 'Thứ ngăn hãng mới vào ngành.'],
  ],
});
