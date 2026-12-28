import { defineModule, bars, ex, f, flow, lab, list, mcq, multi, num, p, table } from '../../dsl';

export default defineModule({
  id: 12, title: 'Rủi ro, bảo hiểm và thông tin', refs: 'MIT 14.01: bài 20–21, 26 · CORE Econ: chương 10',
  goal: 'Hiểu vì sao người ta mua bảo hiểm và vì sao thị trường bảo hiểm dễ hỏng.',
  lessons: [
    { title: 'Ghét rủi ro', idea: 'Phần lớn mọi người thích chắc ăn hơn may rủi có cùng trung bình.', blocks: [
      f('Giá trị kỳ vọng EV = Σ xác suất × kết quả'),
      f('Hữu dụng kỳ vọng EU = Σ xác suất × U(kết quả)'),
      ex('U = √tiền. Có 50% còn $10.000, 50% còn $3.600. Trung bình là $6.800. Nhưng độ vui trung bình chỉ là ½ × 100 + ½ × 60 = 80, bằng độ vui khi cầm chắc **$6.400** (vì √6.400 = 80).'),
      bars('May rủi và chắc chắn', '$', [['Trung bình của ván may rủi', 6800], ['Số tiền chắc chắn vui ngang', 6400]]),
      p('Chênh lệch 6.800 − 6.400 = $400 là **phần bù rủi ro**: số tiền tối đa bạn chịu mất để được yên tâm.'),
    ] },
    { title: 'Bảo hiểm hoạt động thế nào', idea: 'Gom nhiều rủi ro nhỏ, độc lập thì tổng thể trở nên dễ đoán.', blocks: [
      flow(['people', 'Nhiều người góp phí nhỏ'], ['fund', 'Quỹ chung'], ['heal', 'Đền cho người gặp nạn']),
      f('Phí công bằng = xác suất mất × số tiền mất'),
      ex('Xác suất cháy nhà 0,1%, thiệt hại $300.000 → phí công bằng **$300/năm**.'),
      p('Người ghét rủi ro sẵn lòng trả **cao hơn** phí công bằng. Khoản chênh nuôi được công ty bảo hiểm.'),
    ] },
    { title: 'Lựa chọn ngược', idea: 'Khi một bên biết nhiều hơn, hàng tốt có thể bị đuổi khỏi chợ.', blocks: [
      p('Người mua không biết xe nào tốt nên chỉ dám trả giá trung bình. Chủ xe tốt thấy rẻ quá nên rút. Chất lượng trung bình tụt, giá tụt tiếp.'),
      lab('lemons'),
      p('George Akerlof mô tả điều này trong bài báo năm 1970 về "chợ những quả chanh" (lemon: tiếng lóng Mỹ chỉ xe dở).'),
      list('**Phát tín hiệu**: bên biết nhiều tự chứng minh, như bảo hành, bằng cấp', '**Sàng lọc**: bên biết ít đưa ra lựa chọn để người kia tự lộ, như gói bảo hiểm rẻ nhưng tự trả nhiều'),
    ] },
    { title: 'Rủi ro đạo đức', idea: 'Được bảo vệ rồi thì người ta bớt cẩn thận.', blocks: [
      table(['', 'Khi nào', 'Ví dụ'], ['**Lựa chọn ngược**', '**Trước** hợp đồng: ai tham gia', 'Người ốm mua bảo hiểm nhiều hơn'], ['**Rủi ro đạo đức**', '**Sau** hợp đồng: cách cư xử', 'Có bảo hiểm nên đi khám nhiều hơn']),
      flow(['eye', 'Trước khi ký', 'dễ gặp lựa chọn ngược'], ['sign', 'Ký hợp đồng'], ['dice', 'Sau khi ký', 'dễ gặp rủi ro đạo đức']),
      p('Cách giảm rủi ro đạo đức: **tự trả một phần** (deductible, co-pay).'),
    ] },
    { title: 'Bảo hiểm xã hội và y tế', idea: 'Khi thị trường bảo hiểm hỏng, nhà nước đứng ra gánh chung.', blocks: [
      p('Mất việc, tàn tật, sống lâu hơn tiền tiết kiệm: những rủi ro này khó mua bảo hiểm tư, vì **lựa chọn ngược**. Cho cả nước cùng tham gia thì hết chuyện chỉ người rủi ro cao mới mua.'),
      table(['Chương trình', 'Che chở khi', 'Cái giá'], ['Trợ cấp thất nghiệp', 'Mất việc', 'Có người tìm việc chậm hơn'], ['Hưu trí công', 'Sống lâu, hết tiền', 'Có người tự để dành ít đi'], ['Y tế công', 'Ốm nặng', 'Dùng dịch vụ nhiều hơn mức cần']),
      p('Trợ cấp quá thấp thì mất việc là khốn đốn, quá cao thì **rủi ro đạo đức** lớn. Mức tốt nằm ở giữa.'),
      p('Y tế còn khó hơn vì bác sĩ biết nhiều hơn bệnh nhân. Mỗi nước một cách: **NHS** ở Anh là dịch vụ y tế trả bằng thuế. **Medicare** ở Mỹ là bảo hiểm công, chủ yếu cho người từ 65 tuổi.'),
    ] },
  ],
  quiz: [
    num('Tung đồng xu: ngửa được $100, sấp mất $40. Giá trị kỳ vọng?', 0.5 * 100 - 0.5 * 40, '$', '50 − 20.'),
    num('U = √tiền. 50% có $900, 50% có $100. EU bằng?', 0.5 * 30 + 0.5 * 10, '', '½ × 30 + ½ × 10.'),
    num('Số tiền chắc chắn nào vui ngang ván cược trên?', 20 ** 2, '$', '√x = 20 → x = 400, thấp hơn EV là 500.'),
    num('Xác suất tai nạn 2%, thiệt hại $15.000. Phí công bằng?', 0.02 * 15000, '$', '0,02 × 15.000.'),
    mcq('Có bảo hiểm trộm xe đầy đủ, chủ xe hay quên khoá. Đây là?', 'Rủi ro đạo đức', ['Lựa chọn ngược', 'Phát tín hiệu', 'Ghét rủi ro'], 'Hành vi thay đổi sau khi có hợp đồng.'),
    mcq('Hãng bảo hiểm tăng phí, người khoẻ bỏ đi, phí lại phải tăng tiếp. Đây là?', 'Vòng xoáy lựa chọn ngược', ['Rủi ro đạo đức', 'Phân biệt giá', 'Lợi thế quy mô'], 'Phí trung bình đuổi người ít rủi ro, còn lại toàn người rủi ro cao.'),
    mcq('Cách nào trực tiếp giảm rủi ro đạo đức?', 'Người mua tự trả một phần thiệt hại', ['Bảo hiểm đền 100%', 'Giảm phí đều cho mọi người tham gia', 'Bắt mọi người đều mua'], 'Còn chịu một phần thì còn cẩn thận. Bắt buộc mua là cách trị lựa chọn ngược.'),
    multi('Đâu là phát tín hiệu?', ['Người bán xe cũ kèm bảo hành 1 năm', 'Ứng viên đưa bằng đại học khó lấy'], ['Hãng bảo hiểm đưa nhiều gói để khách tự chọn', 'Người mua mặc cả giá'], 'Tín hiệu do bên biết nhiều hơn gửi đi. Đưa nhiều gói là sàng lọc.'),
    mcq('Vì sao tín hiệu phải tốn kém mới đáng tin?', 'Để người có hàng dở không bắt chước nổi', ['Để người mua thấy sang', 'Để người bán có cớ đòi giá cao hơn', 'Để nhà nước công nhận'], 'Nếu ai cũng làm được dễ dàng thì nó không phân biệt được gì.'),
    num('Ván cược có trung bình $500, nhưng với bạn chỉ vui ngang cầm chắc $400. Phần bù rủi ro?', 500 - 400, '$', '500 − 400. Đó là số tiền bạn chịu mất để khỏi phải may rủi.'),
    mcq('Vì sao bắt cả nước cùng tham gia bảo hiểm thất nghiệp thay vì để ai thích thì mua?', 'Để tự nguyện thì chủ yếu người dễ mất việc mới mua', ['Để tự nguyện thì ai cũng mua quá nhiều', 'Để người có bảo hiểm chăm tìm việc hơn', 'Vì thất nghiệp không phải là rủi ro thật'], 'Đó là lựa chọn ngược: phí bị đẩy lên, người ít rủi ro bỏ đi. Bắt buộc không chữa được rủi ro đạo đức.'),
  ],
  study: { title: 'Thị trường bảo hiểm sức khoẻ thu nhỏ', story: 'Có 100 người khoẻ, mỗi người tốn trung bình $1.000/năm, chịu trả tối đa $1.300. Có 100 người ốm yếu, tốn $3.000, chịu trả tối đa $3.600. Hãng không phân biệt được ai với ai và chỉ cần hoà vốn.', steps: [
    num('Nếu cả 200 người cùng mua, phí hoà vốn?', (1000 + 3000) / 2, '$', '(100 × 1.000 + 100 × 3.000) ÷ 200.'),
    mcq('Ở mức phí đó, ai sẽ mua?', 'Chỉ người ốm yếu', ['Cả hai nhóm', 'Chỉ người khoẻ', 'Không ai'], 'Người khoẻ chỉ chịu trả $1.300, thấp hơn $2.000.'),
    num('Phí hoà vốn sau khi nhóm kia bỏ đi?', 3000, '$', 'Chỉ còn người tốn $3.000.'),
    num('Mỗi người khoẻ mất bao nhiêu lợi ích so với khi được mua đúng giá $1.000?', 1300 - 1000, '$', '1.300 − 1.000. Đó là giao dịch có lợi đã biến mất.'),
    mcq('Bắt buộc mọi người mua với phí $2.000 thì?', 'Hết lựa chọn ngược, nhưng người khoẻ bù cho người ốm', ['Ai cũng lợi hơn trước, kể cả những người đang khoẻ', 'Hãng bảo hiểm lỗ', 'Rủi ro đạo đức biến mất'], 'Người khoẻ trả $2.000 cho thứ họ định giá $1.300. Đây là câu hỏi công bằng, không chỉ hiệu quả.'),
  ] },
  terms: [
    ['Bảo hiểm xã hội', 'Social insurance', 'Nhà nước gom rủi ro của cả xã hội: mất việc, tuổi già, ốm đau.'],
    ['Giá trị kỳ vọng', 'Expected value (EV)', 'Trung bình có trọng số xác suất.'],
    ['Ghét rủi ro', 'Risk aversion', 'Thích chắc chắn hơn may rủi cùng trung bình.'],
    ['Phần bù rủi ro', 'Risk premium', 'Số tiền chịu mất để tránh rủi ro.'],
    ['Lựa chọn ngược', 'Adverse selection', 'Bên biết nhiều hơn tham gia theo cách bất lợi cho bên kia.'],
    ['Rủi ro đạo đức', 'Moral hazard', 'Bớt cẩn thận vì người khác chịu hậu quả.'],
    ['Phát tín hiệu', 'Signalling', 'Bên biết nhiều tự chứng minh chất lượng.'],
  ],
});
