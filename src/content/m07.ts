import { defineModule, dir, ex, f, lab, list, mcq, multi, num, p, pic, table, warn } from './dsl';
import { priceControl, surplus } from '../engine/econ';
const M = { a: 100, b: 1, c: 20, d: 1 };

export default defineModule({
  id: 7, title: 'Thặng dư và can thiệp giá', refs: 'MIT 14.01: bài 9–10 · CORE Econ: chương 8',
  goal: 'Đo được ai lợi, ai thiệt, xã hội mất bao nhiêu khi giá bị áp đặt.',
  lessons: [
    { title: 'Thặng dư', idea: 'Mua rẻ hơn mức bạn chịu trả là bạn lời. Bán cao hơn mức chịu bán là người bán lời.', blocks: [
      ex('Bạn sẵn lòng trả $90 cho đôi giày giá $60: bạn lời **$30**. Hãng chịu bán từ $35: hãng lời **$25**.'),
      pic('ladder'),
      f('Thặng dư tiêu dùng (CS) = mức sẵn lòng trả − giá'),
      f('Thặng dư sản xuất (PS) = giá − mức thấp nhất chịu bán'),
      p('Trên đồ thị, CS là vùng **dưới cầu, trên giá**. PS là vùng **trên cung, dưới giá**.'),
    ] },
    { title: 'Vì sao cân bằng là hiệu quả', idea: 'Thị trường cạnh tranh làm chiếc bánh to nhất, nhưng không hứa chia đều.', blocks: [
      lab('surplus'),
      p('Bên trái cân bằng, vẫn có người sẵn lòng trả cao hơn chi phí, vậy **làm thêm là có lợi**. Bên phải, món làm ra tốn hơn giá trị của nó.'),
      warn('**Hiệu quả** không phải **công bằng**. Đây là hai câu hỏi khác nhau.'),
    ] },
    { title: 'Giá trần và giá sàn', idea: 'Ép giá lệch khỏi cân bằng làm một số giao dịch có lợi biến mất.', blocks: [
      table(['', 'Có tác dụng khi', 'Hậu quả', 'Ví dụ'], ['**Giá trần**', 'Thấp hơn cân bằng', 'Thiếu hụt, xếp hàng, chợ đen', 'Kiểm soát tiền thuê nhà'], ['**Giá sàn**', 'Cao hơn cân bằng', 'Dư thừa', 'Lương tối thiểu, giá nông sản']),
      lab('control'),
      p('Bạn chịu trả $70, người bán chịu bán $50, nhưng luật giá làm hai bên không gặp được nhau. $20 lợi ích đó mất hẳn, không vào túi ai. Đó là **tổn thất vô ích** (DWL).'),
      warn('Với giá trần, tam giác đỏ là mức mất **ít nhất**. Ngoài đời hàng có thể vào tay người cần ít hơn, và thời gian xếp hàng cũng là mất.'),
    ] },
    { title: 'Khi nào thị trường tự do không tốt nhất', idea: 'Kết luận "hiệu quả" chỉ đúng nếu đủ điều kiện.', blocks: [
      list('Không ai có quyền đặt giá → nếu sai: **độc quyền** (chương 8)', 'Không gây hại cho người ngoài → nếu sai: **ngoại ứng** (chương 14)', 'Hai bên biết như nhau → nếu sai: **thông tin bất cân xứng** (chương 12)'),
      p('Đây gọi là các **thất bại thị trường**. Chúng là lý do kinh tế để nhà nước can thiệp, dù nhà nước cũng có thể làm sai.'),
    ] },
  ],
  quiz: [
    num('Bạn sẵn lòng trả $45, giá là $30. Thặng dư của bạn?', 15, '$', '45 − 30.'),
    num('Cầu P = 100 − Q, giá 60. Thặng dư tiêu dùng?', surplus(M, 40, 60).cs, '$ nghìn', 'Tam giác: ½ × 40 × (100 − 60).'),
    mcq('Giá thuê cân bằng là $1.500. Đặt giá trần $1.800 thì sao?', 'Không có tác dụng', ['Thiếu nhà cho thuê', 'Thừa nhà cho thuê', 'Giá thuê lên $1.800'], 'Trần cao hơn giá cân bằng thì không chạm tới.'),
    dir('Giá trần có tác dụng được áp vào thị trường nhà thuê. So với cân bằng:', [['Số nhà cho thuê', 'down'], ['Số người muốn thuê', 'up'], ['Tổng thặng dư', 'down']], 'Giá thấp làm chủ nhà bớt cho thuê, người muốn thuê đông hơn, và mất một số giao dịch có lợi.'),
    num('Qd = 100 − P, Qs = P − 20. Giá sàn $70. Dư thừa bao nhiêu?', priceControl(M, 'floor', 70).gap, 'nghìn đôi', 'Cung 50, cầu 30.'),
    num('Vẫn giá sàn $70. Tổn thất vô ích?', priceControl(M, 'floor', 70).dwl, '$ nghìn', 'Giao dịch 30 thay vì 40. Tại 30: cầu 70, cung 50. ½ × 20 × 10.'),
    mcq('Tổn thất vô ích rơi vào túi ai?', 'Không ai cả', ['Người bán', 'Người mua', 'Nhà nước'], 'Đó là giá trị của những giao dịch không xảy ra.'),
    mcq('Phát biểu nào đúng về cân bằng cạnh tranh?', 'Tổng thặng dư lớn nhất, có thể vẫn bất công', ['Mọi người mua và bán đều nhận phần bằng nhau', 'Người nghèo luôn mua được hàng', 'Thặng dư người bán bằng 0'], 'Hiệu quả nói về kích thước bánh, không nói về cách chia.'),
    multi('Giá trần tiền thuê nhà thường kéo theo điều gì về lâu dài?', ['Chủ nhà bớt sửa chữa', 'Danh sách chờ dài'], ['Nhiều nhà mới được xây hơn', 'Mọi người thuê đều mất lợi'], 'Người đang thuê được giá rẻ vẫn có lợi. Người không tìm được nhà thì thiệt.'),
    num('Thợ gốm chịu bán chiếc bình từ $25 và bán được $40. Thặng dư của thợ?', 40 - 25, '$', '40 − 25.'),
  ],
  study: { title: 'Áp giá trần cho giày', story: 'Thị trường: Qd = 100 − P, Qs = P − 20. Cân bằng P = 60, Q = 40, CS = PS = 800. Thành phố đặt giá trần $50.', steps: [
    num('Bao nhiêu đôi được bán (nghìn)?', priceControl(M, 'ceiling', 50).q, 'nghìn đôi', 'Người bán chỉ cung 50 − 20.'),
    num('Thặng dư người mua mới (người trả cao nhất mua được trước)?', priceControl(M, 'ceiling', 50).cs, '$ nghìn', '(70 − 50) × 30 + ½ × 30 × 30 = 600 + 450.'),
    num('Thặng dư người bán mới?', priceControl(M, 'ceiling', 50).ps, '$ nghìn', '½ × 30 × (50 − 20).'),
    num('Xã hội mất bao nhiêu so với 1.600 ban đầu?', priceControl(M, 'ceiling', 50).dwl, '$ nghìn', '1.600 − (1.050 + 450). Người mua được thêm 250, người bán mất 350.'),
  ] },
  terms: [
    ['Thặng dư tiêu dùng', 'Consumer surplus (CS)', 'Mức sẵn lòng trả trừ giá.'],
    ['Thặng dư sản xuất', 'Producer surplus (PS)', 'Giá trừ mức thấp nhất chịu bán.'],
    ['Tổn thất vô ích', 'Deadweight loss (DWL)', 'Lợi ích mất đi mà không ai nhận.'],
    ['Giá trần', 'Price ceiling', 'Mức giá cao nhất được phép.'],
    ['Giá sàn', 'Price floor', 'Mức giá thấp nhất được phép.'],
    ['Thất bại thị trường', 'Market failure', 'Khi thị trường tự do không đạt hiệu quả.'],
  ],
});
