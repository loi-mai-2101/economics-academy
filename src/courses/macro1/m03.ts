import { defineModule, dir, ex, f, flow, lab, list, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { naturalU, ps, round } from './model';

export default defineModule({
  id: 3, title: 'Việc làm và thất nghiệp', refs: 'MIT 14.02: bài 8 · CORE Econ Macro: mục 1.3–1.8, 2.3–2.4',
  goal: 'Hiểu vì sao kinh tế khoẻ mạnh vẫn có người thất nghiệp.',
  lessons: [
    { title: 'Ai được tính là thất nghiệp?', idea: 'Không có việc chưa đủ. Phải đang tìm việc mới được tính là thất nghiệp.', blocks: [
      pic('labour'),
      p('**Có việc**: làm ít nhất một giờ có trả công trong tuần. **Thất nghiệp**: không có việc, sẵn sàng làm, và đã tìm việc trong 4 tuần qua. Còn lại, như sinh viên, người nội trợ, người về hưu, là **đứng ngoài** lực lượng lao động.'),
      ex('Mỹ, tháng 11/2026: 6,9 triệu người thất nghiệp trên 170,5 triệu người trong lực lượng lao động: 6,9 ÷ 170,5 = **4,0%**. Lực lượng đó chiếm 170,5 ÷ 275,8 = **61,8%** dân số từ 16 tuổi.'),
      f('Tỉ lệ thất nghiệp u = người thất nghiệp ÷ lực lượng lao động'),
      f('Tỉ lệ tham gia = lực lượng lao động ÷ dân số từ 16 tuổi'),
      warn('Ben tìm việc mãi không được nên bỏ cuộc. Ben bị xếp vào nhóm đứng ngoài, và tỉ lệ thất nghiệp **giảm**, dù chẳng ai có thêm việc.'),
    ] },
    { title: 'Ba kiểu thất nghiệp', idea: 'Người thì đang chọn việc, người thì nghề đã hết thời, người thì mất việc vì suy thoái.', blocks: [
      table(['Loại', 'Vì sao', 'Ví dụ'], ['**Cọ xát**', 'Tìm việc hợp cần thời gian', 'Anna mới tốt nghiệp, đang đi phỏng vấn'], ['**Cơ cấu**', 'Số việc ít hơn số người, hoặc tay nghề, chỗ ở không khớp', 'Thợ mỏ than ở vùng mỏ đã đóng'], ['**Chu kỳ**', 'Cả nước tiêu ít đi, hãng cắt người', 'Mỹ, 2/2020 tới 4/2020: mất gần 22 triệu việc làm']),
      flow(['job', 'Đang có việc'], ['down', 'Mất việc, bỏ việc'], ['search', 'Đi tìm'], ['deal', 'Được nhận']),
      p('Mỗi tháng có hàng triệu người đi vòng này. Vì vậy thất nghiệp không bao giờ về 0. Cái đáng lo là người ta kẹt ở khâu tìm việc **bao lâu**: càng lâu, tay nghề càng cùn, hãng càng ngại nhận.'),
    ] },
    { title: 'Lương được đặt ra sao', idea: 'Càng dễ tìm việc khác, người lao động càng đòi được lương cao.', blocks: [
      p('Thất nghiệp 3%: hãng khó tìm người, ai doạ nghỉ cũng dễ được tăng lương. Thất nghiệp 10%: ngoài cửa có hàng dài người chờ, ít ai dám đòi. Vì vậy **thất nghiệp cao thì lương được đòi thấp**.'),
      p('Hãng cũng tự muốn trả cao hơn mức tối thiểu cần để có người làm. Lương tốt khiến người ta sợ mất việc, nên làm chăm và ít bỏ đi. Đây là **lương hiệu quả**.'),
      p('Rồi hãng đặt giá: lấy tiền lương cho mỗi món, cộng thêm một phần. Phần cộng thêm lớn khi hãng ít đối thủ.'),
      ex('Lương để làm một món là $20, hãng cộng 25%, bán $25. Lương $20 mua được 20 ÷ 25 = **0,8** món. Vậy cách đặt giá của hãng quyết định lương mua được bao nhiêu.'),
      f('Lương thực hãng trả được = 1 ÷ (1 + phần cộng giá)', 'giả sử mỗi giờ công làm ra một món'),
    ] },
    { title: 'Thất nghiệp tự nhiên', idea: 'Có một mức thất nghiệp mà ở đó lương được đòi khớp với lương hãng trả được.', blocks: [
      p('Hai lực kéo ngược nhau. Đường **đặt lương**: thất nghiệp càng cao, lương người ta dám đòi càng thấp. Đường **đặt giá**: lương mà hãng trả được, do phần cộng giá quyết định.'),
      lab('wsps'),
      p('Thất nghiệp thấp hơn mức này thì người lao động đòi nhiều hơn hãng muốn trả: lương lên, giá lên, lạm phát tăng dần. Cao hơn thì ngược lại. Mức ở giữa gọi là **thất nghiệp tự nhiên**, viết uₙ.'),
      warn('"Tự nhiên" không có nghĩa là tốt hay không đổi được. Nó do luật lệ và cạnh tranh tạo ra, nên chính sách sửa được.'),
      list('Thêm cạnh tranh: phần cộng giá nhỏ lại, lương thực tăng, uₙ **giảm**', 'Trợ cấp thất nghiệp rộng hơn: người ta dễ từ chối việc tồi, uₙ **có thể tăng**', 'Đào tạo lại, giúp tìm việc: người và việc khớp nhanh hơn, uₙ **giảm**'),
    ] },
    { title: 'Thất nghiệp và chiếc bánh', idea: 'Khi thiếu việc, người mất phần nhiều nhất là người vốn đã ít.', blocks: [
      p('Sản lượng cần người làm, nên hai con số đi ngược chiều. Ở Mỹ, sản lượng hụt khoảng **2%** so với bình thường thì thất nghiệp cao hơn khoảng **1 điểm**. Quan hệ kinh nghiệm này gọi là **định luật Okun**.'),
      steps('Sản lượng hụt 6%, thất nghiệp bình thường 5%. Thất nghiệp sẽ là bao nhiêu?', 'Hụt 2% thì thêm 1 điểm, vậy hụt 6% thì thêm 3 điểm.', '5 + 3 = **8%**.'),
      p('Người mất việc trước thường là người trẻ, ít bằng cấp, làm hợp đồng ngắn. Hãng càng ít đối thủ thì phần lãi trong chiếc bánh càng to, phần lương càng nhỏ. Nên cạnh tranh và việc làm cũng là chuyện **bất bình đẳng**.'),
      p('Trợ cấp có làm người ta tìm việc chậm hơn không? Phần lớn nghiên cứu nói có, nhưng mức độ thì còn tranh luận, và tìm lâu hơn đôi khi cho ra việc hợp hơn.'),
    ] },
  ],
  quiz: [
    num('Có 95 triệu người có việc, 5 triệu người thất nghiệp, 50 triệu người đứng ngoài. Tỉ lệ thất nghiệp?', 5 / (95 + 5) * 100, '%', 'Chia cho lực lượng lao động (100 triệu), không chia cho cả 150 triệu.'),
    num('Vẫn số liệu đó: 95 triệu có việc, 5 triệu thất nghiệp, 50 triệu đứng ngoài. Tỉ lệ tham gia?', round(100 / 150 * 100), '%', '100 ÷ 150. Làm tròn 1 chữ số là 66,7%.', 0.1),
    mcq('Ai được tính là thất nghiệp?', 'Người vừa nghỉ việc, tuần trước mới nộp đơn', ['Sinh viên học toàn thời gian, không tìm việc', 'Người làm 5 giờ một tuần, muốn làm nhiều hơn', 'Người đã thôi tìm việc từ năm ngoái vì nản'], 'Phải không có việc, sẵn sàng làm và đang tìm. Người làm 5 giờ vẫn tính là có việc.'),
    dir('100.000 người thất nghiệp nản lòng, thôi tìm việc.', [['Tỉ lệ thất nghiệp', 'down'], ['Tỉ lệ tham gia', 'down'], ['Số người có việc', 'same']], 'Họ rời lực lượng lao động. Con số đẹp hơn nhưng không ai có thêm việc.'),
    mcq('Máy làm thay thợ dệt cả một vùng, thợ khó tìm việc khác. Đây là thất nghiệp gì?', 'Cơ cấu', ['Cọ xát', 'Chu kỳ', 'Theo mùa'], 'Tay nghề không còn khớp với việc đang có. Kinh tế nóng lên cũng không tự chữa được.'),
    num('Hãng cộng 60% lên chi phí lương. Lương thực hãng trả được là bao nhiêu? (mỗi giờ công làm một món, làm tròn 3 chữ số)', ps(60), 'món', '1 ÷ 1,6 = 0,625.', 0.006),
    dir('Chính phủ phá thế độc quyền, nhiều hãng mới vào.', [['Phần cộng giá của hãng', 'down'], ['Lương thực', 'up'], ['Thất nghiệp tự nhiên', 'down']], 'Cạnh tranh ép hãng cộng ít hơn, nên cùng số lương mua được nhiều hơn. Hãng trả được lương cao hơn thì thị trường cân bằng ở mức thất nghiệp thấp hơn.'),
    mcq('Vì sao hãng có thể tự nguyện trả lương cao hơn mức cần để tuyển được người?', 'Để người làm chăm hơn và ít bỏ việc', ['Để tăng giá bán mà khách không biết', 'Để giảm thuế thu nhập cho nhân viên', 'Vì lương cao làm giảm thất nghiệp cả nước'], 'Đó là lương hiệu quả. Hãng tính cho lợi ích của chính mình.'),
    multi('Điều nào làm thất nghiệp tự nhiên giảm?', ['Dịch vụ giúp tìm việc nhanh hơn', 'Thêm cạnh tranh giữa các hãng'], ['Trợ cấp thất nghiệp kéo dài gấp đôi', 'Các hãng sáp nhập còn một'], 'Khớp việc nhanh và cộng giá ít đều kéo uₙ xuống. Hai điều kia đẩy uₙ lên.'),
    num('Theo định luật Okun (hụt 2% sản lượng thì thêm 1 điểm thất nghiệp), sản lượng hụt 5% thì thất nghiệp tăng mấy điểm?', 5 / 2, 'điểm', '5 ÷ 2.'),
    mcq('Thất nghiệp đang ở đúng mức tự nhiên 5%. Câu nào đúng?', 'Vẫn có người thất nghiệp cọ xát và cơ cấu', ['Không còn ai muốn làm mà thiếu việc', 'Đó là mức thấp nhất từng có thể đạt', 'Nhà nước không có cách nào hạ xuống được'], 'Chỉ thất nghiệp chu kỳ bằng 0. Thấp hơn vẫn đạt được trong ngắn hạn, và luật lệ có thể đổi mức này.'),
  ],
  study: { title: 'Thị trấn Millfield', story: 'Số giả định. Millfield có 10.000 người từ 16 tuổi: 5.700 người có việc, 300 người đang tìm việc. Phần cộng giá của hãng là 25%. Lương được đòi (tính bằng món hàng) là 1 − 0,04 × u, với u tính bằng phần trăm.', steps: [
    num('Tỉ lệ thất nghiệp hiện nay?', 300 / 6000 * 100, '%', '300 ÷ (5.700 + 300).'),
    num('Lương thực hãng trả được?', ps(25), 'món', '1 ÷ 1,25.'),
    num('Thất nghiệp tự nhiên của Millfield?', naturalU(25, 0), '%', '1 − 0,04 × u = 0,8 → u = 0,2 ÷ 0,04.'),
    num('Hai hãng lớn sáp nhập, phần cộng giá lên 31,58%, lương thực còn 0,76. Thất nghiệp tự nhiên mới?', (1 - 0.76) / 0.04, '%', '1 − 0,04 × u = 0,76 → u = 0,24 ÷ 0,04.'),
    mcq('Vì sao hãng mạnh lên lại làm nhiều người mất việc hơn?', 'Hãng trả được lương thấp hơn, phải có nhiều người chờ việc hơn thì lương được đòi mới xuống theo', ['Hãng mạnh lên thì máy móc tự động thay hết người làm', 'Hãng mạnh thì bán được nhiều hàng hơn trước', 'Người lao động tự nguyện nghỉ để phản đối hãng'], 'Muốn lương được đòi tụt từ 0,80 xuống 0,76 thì thất nghiệp phải cao hơn.'),
  ] },
  terms: [
    ['Lực lượng lao động', 'Labour force', 'Người có việc cộng người đang tìm việc.'],
    ['Tỉ lệ tham gia', 'Participation rate', 'Lực lượng lao động chia dân số trong độ tuổi làm việc.'],
    ['Thất nghiệp cọ xát', 'Frictional unemployment', 'Đang giữa hai việc, cần thời gian tìm.'],
    ['Thất nghiệp cơ cấu', 'Structural unemployment', 'Người và việc không khớp, hoặc số việc luôn ít hơn số người.'],
    ['Thất nghiệp tự nhiên', 'Natural rate of unemployment (uₙ)', 'Mức mà lạm phát không tự tăng hay tự giảm.'],
    ['Lương hiệu quả', 'Efficiency wage', 'Lương cố ý trả cao để người làm chăm và ở lại.'],
    ['Định luật Okun', 'Okun’s law', 'Quan hệ kinh nghiệm: sản lượng hụt thì thất nghiệp tăng.'],
  ],
});
