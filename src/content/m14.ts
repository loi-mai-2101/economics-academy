import { defineModule, dir, ex, f, flow, lab, mcq, multi, num, p, table, warn } from './dsl';
import { externality } from '../engine/econ';
const M = { a: 100, b: 1, c: 20, d: 1 };

export default defineModule({
  id: 14, title: 'Ngoại ứng và hàng hoá công', refs: 'MIT 14.01: bài 24 · CORE Econ: chương 4, 10',
  goal: 'Chọn đúng công cụ khi thị trường bỏ quên người ngoài cuộc.',
  lessons: [
    { title: 'Ngoại ứng', idea: 'Hành động của bạn ảnh hưởng người khác mà giá không tính tới.', blocks: [
      table(['Loại', 'Ví dụ', 'Thị trường làm'], ['**Tiêu cực**', 'Khói nhà máy, tiếng ồn', 'Quá nhiều'], ['**Tích cực**', 'Tiêm vắc-xin, nghiên cứu', 'Quá ít']),
      flow(['factory', 'Nhà máy', 'trả tiền nguyên liệu, lương'], ['smoke', 'Khói', 'không ai trả tiền'], ['home', 'Hàng xóm', 'gánh thiệt hại']),
      f('Chi phí xã hội = chi phí tư nhân + thiệt hại cho người ngoài'),
      warn('Tối ưu thường **không phải** là 0 ô nhiễm. Đó là mức mà giảm thêm nữa thì tốn hơn được.'),
    ] },
    { title: 'Thuế Pigou', idea: 'Bắt người gây hại trả đúng bằng thiệt hại, họ sẽ tự dừng ở mức hợp lý.', blocks: [
      p('Xả khói miễn phí thì nhà máy xả quá tay. Mỗi đơn vị phải trả đúng phần hại nó gây ra thì chỉ những món thật sự đáng làm mới được làm.'),
      lab('externality'),
      p('Với ngoại ứng tích cực thì ngược lại: **trợ cấp** đúng bằng lợi ích cho người ngoài.'),
    ] },
    { title: 'Các công cụ khác', idea: 'Mục tiêu là giảm ở nơi giảm rẻ nhất.', blocks: [
      table(['Công cụ', 'Điểm mạnh', 'Điểm yếu'], ['Quy định cứng', 'Rõ ràng, nhanh', 'Bắt ai cũng giảm như nhau, dễ đắt'], ['Thuế', 'Tự tìm chỗ giảm rẻ, có tiền thu', 'Không chắc lượng giảm'], ['Giấy phép mua bán được', 'Chắc lượng, tự tìm chỗ giảm rẻ', 'Giá giấy phép dao động']),
      p('**Định lý Coase**: nếu quyền sở hữu rõ và thương lượng không tốn kém, hai bên tự dàn xếp tới kết quả hiệu quả, bất kể ai giữ quyền. Quyền thuộc về ai chỉ quyết định **ai trả tiền**.'),
      warn('Với hàng triệu người hít khói, thương lượng quá tốn kém nên cách của Coase khó áp dụng.'),
    ] },
    { title: 'Hàng hoá công và của chung', idea: 'Hỏi hai câu: có ngăn được người không trả tiền không? Tôi dùng thì bạn có mất phần không?', blocks: [
      table(['', 'Dùng thì hết phần người khác', 'Không ảnh hưởng nhau'], ['**Ngăn được**', 'Hàng tư nhân: bánh pizza', 'Hàng câu lạc bộ: Netflix'], ['**Không ngăn được**', 'Của chung: cá ngoài biển', 'Hàng hoá công: quốc phòng']),
      ex('Đèn đường tốn $90. Ba nhà, mỗi nhà lợi $40. **Cộng lại** được $120, lớn hơn 90 nên đáng làm. Nhưng không nhà nào tự bỏ $90 ra.'),
      p('**Kẻ đi nhờ** (free rider): biết đằng nào cũng được hưởng nên không trả. Vì thế hàng hoá công thường do nhà nước trả bằng thuế.'),
      p('**Bi kịch của chung**: ai cũng dùng quá tay vì phần hại chia cho mọi người. Cách chữa: quyền sở hữu, hạn ngạch, phí, hoặc cộng đồng tự quản (Elinor Ostrom, Nobel 2009).'),
    ] },
  ],
  quiz: [
    mcq('Ngoại ứng tiêu cực khiến thị trường tự do thế nào?', 'Làm nhiều hơn mức xã hội cần', ['Làm ít hơn mức xã hội cần', 'Đặt giá quá cao', 'Ngừng sản xuất'], 'Người gây hại không phải trả phần hại, nên thấy rẻ hơn thực tế.'),
    num('Cầu P = 100 − Q, cung P = 20 + Q, thiệt hại $30 mỗi đơn vị. Lượng tốt nhất cho xã hội?', externality(M, 30, 0).best, 'đơn vị', '100 − Q = 50 + Q.'),
    num('Mức thuế Pigou cần đặt?', 30, '$', 'Bằng đúng thiệt hại mỗi đơn vị.'),
    dir('Trợ cấp tiêm vắc-xin đúng bằng lợi ích cho người khác. So với thị trường tự do:', [['Số người tiêm', 'up'], ['Tổng thặng dư xã hội', 'up']], 'Sửa việc tiêm quá ít.'),
    num('Hãng A giảm 1 tấn khói tốn $20, hãng B tốn $50. A bán cho B một giấy phép giá $35. Tổng lợi ích của hai bên?', 50 - 20, '$', 'A lợi 15, B lợi 15. Lượng khói tổng không đổi.'),
    mcq('Hải đăng là loại hàng gì?', 'Hàng hoá công', ['Hàng tư nhân', 'Của chung', 'Hàng câu lạc bộ'], 'Không ngăn được tàu nào nhìn, và tàu này nhìn không làm tàu kia mất phần.'),
    mcq('Cá ngừ ngoài khơi bị đánh bắt cạn kiệt vì sao?', 'Dùng thì hết phần nhau mà không ngăn được ai', ['Vì là hàng hoá công thuần tuý', 'Vì giá cá quá cao so với chi phí ra khơi', 'Vì ngư dân không biết giá'], 'Đây là của chung (common resource).'),
    multi('Điều kiện để thương lượng kiểu Coase hoạt động?', ['Quyền sở hữu rõ ràng', 'Chi phí thương lượng thấp'], ['Người gây hại phải nắm quyền', 'Nhà nước phải đánh thuế trước'], 'Ai nắm quyền cũng được, chỉ khác ai trả tiền cho ai.'),
    mcq('So với bắt mọi hãng giảm khói như nhau, thuế khói có lợi gì?', 'Đạt cùng mức giảm với chi phí thấp hơn', ['Luôn đưa khói về 0', 'Không hãng nào phải trả thêm đồng nào', 'Biết trước chính xác lượng khói'], 'Hãng giảm rẻ sẽ giảm nhiều, hãng giảm đắt chọn trả thuế.'),
    num('Bắn pháo hoa tốn $1.000. Có 300 người xem, mỗi người thấy đáng $5. Lợi ích ròng của cả nhóm?', 300 * 5 - 1000, '$', 'Hàng hoá công thì cộng lợi ích của mọi người: 1.500 − 1.000.'),
    mcq('Vẫn buổi pháo hoa đó, đi quyên góp chỉ được $200. Vì sao?', 'Ai cũng xem được dù không góp', ['Người xem thật ra không thích', 'Giá pháo hoa quá đắt so với lợi ích', 'Pháo hoa là hàng tư nhân'], 'Đó là kẻ đi nhờ. Vì vậy thành phố thường trả bằng tiền thuế.'),
  ],
  study: { title: 'Hàng xóm và quán rượu', story: 'Quán rượu mở nhạc đêm lãi thêm $300/tuần, làm hàng xóm mất ngủ, thiệt hại $450/tuần. Quán có thể lắp cách âm $200/tuần để hết ồn. Hai bên thương lượng dễ dàng.', steps: [
    mcq('Phương án nào tốt nhất cho cả hai cộng lại?', 'Mở nhạc và lắp cách âm', ['Tắt nhạc', 'Mở nhạc, chịu ồn', 'Đóng cửa quán'], 'Cách âm: 300 − 200 = +100. Tắt nhạc: 0. Chịu ồn: 300 − 450 = −150.'),
    num('Lợi ích ròng của phương án đó mỗi tuần?', 100, '$', '300 − 200.'),
    mcq('Luật cho quán quyền gây ồn. Kết quả sau thương lượng?', 'Vẫn lắp cách âm, hàng xóm trả tiền', ['Quán cứ ồn như cũ', 'Tắt nhạc hẳn', 'Hàng xóm chuyển nhà'], 'Hàng xóm chịu trả tới $450 để hết ồn, cách âm chỉ tốn $200.'),
    mcq('Luật cho hàng xóm quyền yên tĩnh. Kết quả?', 'Vẫn lắp cách âm, quán trả tiền', ['Quán tắt nhạc', 'Quán trả hàng xóm $450 rồi cứ ồn', 'Không thoả thuận được'], 'Quán lãi 300, bỏ 200 cách âm vẫn còn 100. Đó là định lý Coase.'),
  ] },
  terms: [
    ['Ngoại ứng', 'Externality', 'Tác động lên người ngoài mà giá không phản ánh.'],
    ['Thuế Pigou', 'Pigouvian tax', 'Thuế bằng thiệt hại biên cho người ngoài.'],
    ['Định lý Coase', 'Coase theorem', 'Quyền rõ và thương lượng rẻ thì tự đạt hiệu quả.'],
    ['Hàng hoá công', 'Public good', 'Không ngăn được ai và không hết phần nhau.'],
    ['Của chung', 'Common resource', 'Không ngăn được ai nhưng dùng thì hết.'],
    ['Kẻ đi nhờ', 'Free rider', 'Hưởng mà không trả.'],
  ],
});
