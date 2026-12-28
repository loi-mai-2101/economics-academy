import { defineModule, dir, ex, f, flow, lab, list, mcq, num, p, table, warn } from './dsl';
import { hire } from '../engine/econ';

export default defineModule({
  id: 10, title: 'Lao động, vốn và thời gian', refs: 'MIT 14.01: bài 15–17 · CORE Econ: chương 6, 9',
  goal: 'Giải thích tiền lương và so sánh được tiền hôm nay với tiền mai sau.',
  lessons: [
    { title: 'Hãng thuê bao nhiêu người', idea: 'Thuê tới khi người cuối cùng làm ra đúng bằng lương.', blocks: [
      p('Thợ mới làm thêm 6 bánh, mỗi bánh $5, tức đem về $30. Lương dưới $30 thì thuê, trên $30 thì thôi. Khoản $30 đó gọi là **VMPL**.'),
      f('VMPL = giá sản phẩm × MPL'),
      f('Thuê tới khi VMPL = lương'),
      lab('labour'),
      p('Cầu lao động là **cầu dẫn xuất**: người ta mua nhiều bánh hơn thì tiệm cần nhiều thợ hơn.'),
    ] },
    { title: 'Vì sao lương khác nhau', idea: 'Lương phản ánh năng suất, độ hiếm, điều kiện việc và cả quyền lực.', blocks: [
      list('**Vốn con người**: học vấn, kỹ năng', '**Bù đắp**: việc nguy hiểm, làm đêm được trả thêm', '**Độc quyền mua**: vùng chỉ có một hãng tuyển thì lương bị ép thấp', '**Phân biệt đối xử**: cùng năng suất mà lương khác'),
      ex('Cả thị trấn chỉ có một nhà máy. Đang thuê 10 người lương $100, muốn có người thứ 11 phải trả $105 cho **cả** 11 người. Người mới tốn 1.155 − 1.000 = **$155**, không phải $105. Vì vậy hãng thuê ít và trả thấp.'),
      warn('Trong thị trường cạnh tranh, lương tối thiểu cao hơn cân bằng làm giảm việc làm. Với **độc quyền mua**, mức vừa phải có thể **tăng** cả lương lẫn việc làm. Vì vậy phải xem dữ liệu.'),
    ] },
    { title: 'Giá trị theo thời gian', idea: '$1 hôm nay đáng hơn $1 năm sau, vì có thể gửi lấy lãi.', blocks: [
      f('FV = PV × (1 + r)ⁿ', 'r là lãi suất mỗi năm, n là số năm.'),
      f('PV = FV ÷ (1 + r)ⁿ'),
      flow(['calendar', 'Hôm nay', '$1.000'], ['calendar', 'Sau 1 năm', '$1.050'], ['calendar', 'Sau 2 năm', '$1.102,5']),
      ex('Lãi 5%. $1.102,5 nhận sau 2 năm đáng giá hôm nay: 1.102,5 ÷ 1,05² = **$1.000**.'),
      p('Lãi suất tăng → tiền tương lai **kém giá** hơn hôm nay.'),
    ] },
    { title: 'Có nên đầu tư?', idea: 'Quy hết tiền thu về giá hôm nay rồi trừ vốn. Còn dương thì làm.', blocks: [
      f('NPV = tổng PV của tiền thu về − vốn bỏ ra'),
      table(['Dự án (r = 10%)', 'Tính', 'Quyết định'], ['Bỏ $100, năm sau thu $121', '−100 + 110 = +10', 'Làm'], ['Bỏ $100, năm sau thu $105', '−100 + 95,5 = −4,5', 'Bỏ']),
      p('**Lãi suất thực** ≈ lãi suất danh nghĩa − lạm phát. Đi học cũng là đầu tư: bỏ học phí và lương hôm nay để lấy lương cao hơn sau này.'),
    ] },
    { title: 'Tiêu ngay hay để dành', idea: 'Lãi suất là cái giá của việc tiêu ngay hôm nay.', blocks: [
      p('Tiết kiệm là đổi bữa ngon hôm nay lấy bữa ngon mai sau. Lãi 5% nghĩa là tiêu $100 hôm nay thì năm sau mất **$105**.'),
      table(['Lãi suất tăng', 'Bạn nghĩ', 'Tiết kiệm'], ['**Hiệu ứng thay thế**', 'Tiêu ngay đắt quá, để dành thôi', '▲'], ['**Hiệu ứng thu nhập** (người đang gửi tiền)', 'Mình giàu hơn rồi, tiêu thêm chút', '▼']),
      p('Bên nào thắng thì tuỳ người. Người đang vay thì khác: lãi tăng làm họ vừa nghèo đi vừa thấy tiêu ngay đắt hơn, nên tiêu ít lại.'),
      p('Tiền để dành chảy sang người cần vốn. Lãi suất là giá làm **cung vốn** của người tiết kiệm gặp **cầu vốn** của hãng muốn đầu tư.'),
    ] },
  ],
  quiz: [
    num('Thợ thứ 4 làm thêm 6 bánh/giờ, mỗi bánh bán $5. VMPL?', 30, '$', '6 × 5.'),
    mcq('Lương là $25/giờ. Với số liệu trên có nên thuê thợ thứ 4?', 'Có, vì làm ra $30', ['Không, vì MPL giảm dần', 'Không, vì 6 nhỏ hơn 25', 'Có, vì lương luôn dưới VMPL'], 'So VMPL ($30) với lương ($25).'),
    dir('Giá bánh giảm. Thị trường thợ làm bánh:', [['Cầu lao động', 'down'], ['Lương', 'down'], ['Số thợ có việc', 'down']], 'Cầu dẫn xuất: VMPL giảm làm cầu lao động dịch trái.'),
    num('Gửi $2.000, lãi 10%/năm ghép hằng năm. Sau 2 năm có bao nhiêu?', 2000 * 1.1 ** 2, '$', '2.000 × 1,21.'),
    num('Lãi 25%. Nhận $500 sau 1 năm đáng giá hôm nay bao nhiêu?', 500 / 1.25, '$', '500 ÷ 1,25.'),
    dir('Lãi suất tăng. Với một dự án bỏ tiền hôm nay, thu tiền sau 10 năm:', [['PV của tiền thu', 'down'], ['NPV', 'down']], 'Mẫu số (1 + r)ⁿ lớn hơn. Vốn bỏ hôm nay không đổi.'),
    num('Lãi ngân hàng 6%, lạm phát 4%. Lãi suất thực xấp xỉ?', 2, '%', '6 − 4.'),
    mcq('Người làm đêm lương cao hơn người làm ngày cùng việc. Đây là gì?', 'Khoản bù cho điều kiện kém dễ chịu', ['Phân biệt đối xử', 'Vốn con người của ca đêm cao hơn', 'Độc quyền mua lao động'], 'Cùng kỹ năng, khác ở mức độ khó chịu của ca làm.'),
    mcq('Thị trấn chỉ có một nhà máy tuyển người. Đặt lương tối thiểu cao hơn chút có thể?', 'Tăng cả lương và số việc làm', ['Luôn làm giảm việc làm', 'Không ảnh hưởng gì', 'Tăng lương, luôn giảm việc làm'], 'Hãng độc quyền mua giữ lương thấp bằng cách thuê ít. Lương tối thiểu xoá động cơ đó.'),
    dir('Lãi suất tăng. Ben đang có tiền gửi, và với Ben hiệu ứng thay thế mạnh hơn hiệu ứng thu nhập. Ben sẽ:', [['Tiêu hôm nay', 'down'], ['Tiết kiệm', 'up']], 'Tiêu ngay đắt hơn, lực này thắng nên Ben để dành nhiều hơn.'),
    num('Hãng duy nhất trong vùng thuê 4 người, lương $50. Muốn có người thứ 5 phải trả cả năm người $60. Người thứ 5 làm hãng tốn thêm bao nhiêu?', 5 * 60 - 4 * 50, '$', '300 − 200. Cao hơn hẳn mức lương $60.'),
  ],
  study: { title: 'Tiệm bánh tuyển người và mua lò', story: 'MPL = 20 − 2L bánh/ngày. Bánh bán $20. Lương $160/ngày. Tiệm cũng cân nhắc lò mới giá $1.000, thu thêm $660 vào cuối năm 1 và $605 cuối năm 2. Lãi suất 10%.', steps: [
    num('Nên thuê bao nhiêu thợ?', hire(20, 160), 'thợ', '20 × (20 − 2L) = 160 → 20 − 2L = 8.'),
    num('PV của $660 cuối năm 1?', 660 / 1.1, '$', '660 ÷ 1,1.'),
    num('PV của $605 cuối năm 2?', 605 / 1.21, '$', '605 ÷ 1,21.'),
    num('NPV của lò mới?', -1000 + 600 + 500, '$', '−1.000 + 600 + 500. Dương nên mua.'),
  ] },
  terms: [
    ['Giá trị sản phẩm biên của lao động', 'Value of marginal product of labour (VMPL)', 'Giá sản phẩm nhân MPL.'],
    ['Cầu dẫn xuất', 'Derived demand', 'Cầu về đầu vào sinh ra từ cầu về sản phẩm.'],
    ['Vốn con người', 'Human capital', 'Kỹ năng và kiến thức làm tăng năng suất.'],
    ['Độc quyền mua', 'Monopsony', 'Chỉ có một người mua, ví dụ một hãng tuyển dụng.'],
    ['Giá trị hiện tại', 'Present value (PV)', 'Tiền tương lai quy về hôm nay.'],
    ['Giá trị hiện tại ròng', 'Net present value (NPV)', 'Tổng PV thu về trừ vốn bỏ ra.'],
  ],
});
