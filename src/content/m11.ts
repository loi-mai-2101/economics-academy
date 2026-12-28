import { defineModule, bars, dir, f, lab, mcq, num, p, table, warn } from './dsl';
import { tariff } from '../engine/econ';
const r = tariff({ a: 100, b: 1, c: 20, d: 1 }, 40, 10);

export default defineModule({
  id: 11, title: 'Thương mại', refs: 'MIT 14.01: bài 18–19 · CORE Econ: chương 2',
  goal: 'Chứng minh được vì sao hai bên cùng lợi, và ai thiệt khi mở cửa.',
  lessons: [
    { title: 'Lợi thế so sánh', idea: 'Hãy làm thứ bạn phải hi sinh ít nhất, không phải thứ bạn giỏi nhất.', blocks: [
      table(['Một ngày làm được', 'Gạo', 'hoặc Cá', '1 kg cá tốn'], ['Anna', '40 kg', '20 kg', '2 kg gạo'], ['Ben', '10 kg', '10 kg', '**1 kg gạo**']),
      bars('Một kg cá tốn bao nhiêu gạo?', 'kg gạo', [['Anna làm', 2], ['Ben làm', 1]]),
      p('Anna giỏi hơn ở **cả hai** việc (**lợi thế tuyệt đối**). Nhưng Ben làm cá **rẻ hơn** (**lợi thế so sánh**). Vậy Ben câu cá, Anna trồng lúa rồi đổi cho nhau. Anna đổi 1,5 kg gạo lấy 1 kg cá là rẻ hơn tự câu (2 kg).'),
    ] },
    { title: 'Trao đổi ở giá nào', idea: 'Mức giá nằm giữa hai chi phí cơ hội thì cả hai cùng lợi.', blocks: [
      f('1 kg gạo < giá của 1 kg cá < 2 kg gạo'),
      lab('trade'),
      warn('Đổi hàng không phải trò kẻ được người mất. Hai bên tự nguyện đổi nghĩa là **cả hai** đều thấy lợi. Nhưng trong mỗi nước vẫn có nhóm thiệt vì giá thay đổi, xem bài sau.'),
    ] },
    { title: 'Nước nhỏ mở cửa', idea: 'Giá trong nước chạy về giá thế giới. Tổng lợi ích tăng, nhưng có người thiệt.', blocks: [
      table(['Giá thế giới', 'Nước này sẽ', 'Người mua', 'Nhà sản xuất'], ['Thấp hơn trong nước', 'Nhập khẩu', 'Lợi', 'Thiệt'], ['Cao hơn trong nước', 'Xuất khẩu', 'Thiệt', 'Lợi']),
      p('Bên lợi được **nhiều hơn** bên thiệt mất. Nhưng nếu không ai bù cho bên thiệt, họ có lý do phản đối.'),
    ] },
    { title: 'Thuế nhập khẩu', idea: 'Thuế giúp nhà sản xuất và ngân sách, nhưng người mua mất nhiều hơn tổng hai bên đó.', blocks: [
      lab('tariff'),
      p('Hai tam giác đỏ là **tổn thất vô ích**: tự làm thứ mua ngoài rẻ hơn, và có người thôi mua vì giá cao.'),
      p('Lý do hay được nêu để bảo hộ: an ninh, ngành non trẻ, trả đũa. Mỗi lý do cần hỏi: có cách nào **rẻ hơn** thuế không?'),
    ] },
  ],
  quiz: [
    num('Mỹ: 1 giờ làm 2 máy bay mô hình hoặc 10 áo. 1 máy bay tốn mấy áo?', 5, 'áo', '10 ÷ 2.'),
    mcq('Anh: 1 giờ làm 1 máy bay hoặc 8 áo. Ai có lợi thế so sánh về máy bay?', 'Mỹ, vì chỉ tốn 5 áo', ['Anh, vì tốn 8 áo', 'Anh, vì làm ít hơn', 'Không nước nào'], 'Mỹ hi sinh 5 áo mỗi máy bay, Anh hi sinh 8.'),
    mcq('Với hai nước trên, giá nào của 1 máy bay làm cả hai cùng muốn đổi?', '6 áo', ['4 áo', '9 áo', '10 áo'], 'Phải nằm giữa 5 và 8.'),
    mcq('Một nước giỏi hơn ở mọi mặt hàng có nên thương mại không?', 'Có, vẫn có thứ nước kia làm rẻ hơn tương đối', ['Không, vì tự làm mọi thứ luôn rẻ hơn đi mua', 'Chỉ khi nước kia giảm lương', 'Chỉ khi có trợ giá'], 'Lợi thế so sánh dựa trên chi phí cơ hội, không ai có lợi thế so sánh ở mọi thứ.'),
    dir('Nước nhỏ mở cửa, giá thế giới thấp hơn trong nước:', [['Thặng dư người mua', 'up'], ['Thặng dư nhà sản xuất', 'down'], ['Tổng thặng dư', 'up']], 'Người mua được nhiều hơn phần nhà sản xuất mất.'),
    dir('Đánh thuế nhập khẩu:', [['Giá trong nước', 'up'], ['Nhập khẩu', 'down'], ['Sản xuất trong nước', 'up']], 'Hàng ngoại đắt lên, hàng nội được che chắn.'),
    num('Giá thế giới $40, Qd = 100 − P, Qs = P − 20. Nhập khẩu bao nhiêu khi tự do?', 60 - 20, 'nghìn đôi', 'Mua 60, làm 20.'),
    mcq('Hạn ngạch nhập khẩu khác thuế nhập khẩu ở điểm nào?', 'Phần chênh giá vào tay người giữ giấy phép', ['Hạn ngạch không làm giá tăng', 'Hạn ngạch không gây tổn thất cho người mua', 'Thuế không làm giảm nhập khẩu'], 'Cùng làm giá tăng, nhưng thuế đem tiền về ngân sách.'),
    dir('Giá cà phê thế giới cao hơn giá trong nước. Nước này mở cửa:', [['Thặng dư nông dân cà phê', 'up'], ['Thặng dư người uống trong nước', 'down'], ['Tổng thặng dư', 'up']], 'Nông dân xuất khẩu với giá cao, người trong nước cũng phải trả giá đó.'),
  ],
  study: { title: 'Thuế $10 lên giày nhập', story: 'Qd = 100 − P, Qs = P − 20, giá thế giới $40. Chính phủ đánh thuế $10 mỗi đôi nhập.', steps: [
    num('Nhập khẩu còn bao nhiêu?', r.imports, 'nghìn đôi', 'Giá 50: mua 50, làm 30.'),
    num('Tiền thuế thu được?', r.revenue, 'nghìn $', '10 × 20.'),
    num('Tổn thất vô ích?', r.dwl, 'nghìn $', 'Hai tam giác: ½ × 10 × 10 và ½ × 10 × 10.'),
    num('Người mua mất bao nhiêu thặng dư?', 10 * 50 + (10 * 10) / 2, 'nghìn $', 'Trước: ½ × 60² = 1.800. Sau: ½ × 50² = 1.250.'),
    mcq('Nhà sản xuất được 250, ngân sách được 200. Kết luận?', 'Cả nước mất ròng 100', ['Cả nước lợi ròng 450', 'Cả nước hoà', 'Chỉ nước ngoài chịu thiệt'], '250 + 200 − 550 = −100, đúng bằng tổn thất vô ích.'),
  ] },
  terms: [
    ['Lợi thế so sánh', 'Comparative advantage', 'Làm được với chi phí cơ hội thấp hơn.'],
    ['Lợi thế tuyệt đối', 'Absolute advantage', 'Làm được nhiều hơn với cùng nguồn lực.'],
    ['Giá thế giới', 'World price', 'Giá chung trên thị trường quốc tế.'],
    ['Thuế nhập khẩu', 'Tariff', 'Thuế đánh lên hàng nhập.'],
    ['Hạn ngạch', 'Import quota', 'Giới hạn số lượng được nhập.'],
  ],
});
