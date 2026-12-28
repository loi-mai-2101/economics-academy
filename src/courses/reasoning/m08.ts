import { defineModule, dir, ex, f, flow, lab, list, m, mcq, multi, num, p, table, warn } from '../../dsl';
import { pv } from './model';

export default defineModule({
  id: 8, title: 'Cân lợi ích và chi phí', refs: 'LSE EC1P1: chọn giữa các chính sách, đổi mới, rủi ro · HM Treasury, Green Book (10/2026) · CORE ESPP: chương 3',
  goal: 'Tính một chính sách có đáng làm không, và nói rõ ai được, ai mất, chỗ nào chưa chắc.',
  lessons: [
    { title: 'Liệt kê cho đủ', idea: 'So thế giới có chính sách với thế giới không có, rồi cộng lợi và trừ thiệt của mọi người.', blocks: [
      flow(['flag', 'So với gì?', 'nếu không làm thì sao'], ['people', 'Liệt kê', 'ai được, ai mất'], ['coins', 'Quy ra tiền', 'và quy về hôm nay'], ['scale', 'Cân', 'rồi thử lại với số khác']),
      p('Ba lỗi hay gặp nhất khi liệt kê:'),
      table(['Lỗi', 'Ví dụ', 'Sửa'], ['Đếm việc làm là lợi ích', '“Dự án cần 500 thợ, tức 500 việc!”', 'Công của thợ là **chi phí**: họ có thể làm việc khác. Chỉ tính lợi nếu không có dự án thì họ thất nghiệp'], ['Đếm tiền chuyển tay là lợi ích', '“Thuế thu về $10 triệu”', 'Người này mất 10, ngân sách được 10. Tổng bằng 0'], ['Đếm hai lần', 'Tính cả giờ đi lại tiết kiệm được lẫn giá nhà tăng gần ga', 'Giá nhà tăng **vì** đi lại nhanh hơn. Chỉ đếm một']),
    ] },
    { title: 'Tiền ở tương lai', idea: 'Lợi ích đến muộn thì phải giảm giá trị. Giảm bao nhiêu là chỗ hay cãi nhau nhất.', blocks: [
      ex('Có $100 hôm nay, đầu tư lời 3% thì sang năm thành $103. Vậy $103 sang năm chỉ đáng $100 hôm nay. Lợi ích $100 sau 50 năm đáng 100 ÷ 1,03⁵⁰ ≈ **$23** hôm nay. Nếu lãi suất là 7% thì chỉ còn khoảng **$3**.'),
      m('PV = \\frac{X}{(1 + r)^t}', 'PV là giá trị quy về hôm nay, X là số tiền nhận sau t năm, r là lãi suất chiết khấu.'),
      lab('npv'),
      p('Chọn r là chọn coi trọng thế hệ sau tới đâu, nên mỗi nước một khác, và khác theo thời gian. Tháng 10/2026, Anh hạ từ 3,5% xuống **3%** cho 30 năm đầu, và thấp dần cho các năm xa hơn. Mỹ dùng 2% trong bản hướng dẫn năm 2023, rồi năm 2025 quay về tính cả **3% và 7%**.'),
    ] },
    { title: 'Định giá thứ không ai bán', idea: 'Không đặt giá thì trong bảng tính nó thành số 0. Mà số 0 cũng là một cái giá, và là giá sai.', blocks: [
      table(['Thứ cần định giá', 'Nhìn vào đâu'], ['Một giờ đi lại', 'Người ta trả thêm bao nhiêu để đi nhanh hơn'], ['Không khí sạch', 'Nhà ở nơi sạch đắt hơn nhà tương tự bao nhiêu'], ['Một công viên', 'Khách tốn bao nhiêu tiền, bao nhiêu giờ để tới'], ['Giảm nguy cơ chết', 'Nghề nguy hiểm phải trả thêm bao nhiêu lương']),
      ex('Mỗi người trong 100.000 người chịu trả $100 để nguy cơ chết giảm 1 phần 100.000. Cộng lại $10 triệu, và trung bình cứu được 1 người. Con số $10 triệu đó gọi là **giá trị một mạng sống thống kê**. Bộ Giao thông Mỹ dùng $14,2 triệu cho năm gốc 2025.'),
      warn('Đó không phải giá của một con người cụ thể. Nó là số tiền mọi người chịu bỏ ra để **ai cũng** an toàn hơn một chút.'),
    ] },
    { title: 'Ai được, ai mất?', idea: 'Tổng dương vẫn có thể là người giàu được nhiều, người nghèo mất ít hơn thế.', blocks: [
      p('Có ba cách trả lời “như vậy có nên làm không?”.'),
      table(['Tiêu chuẩn', 'Đòi hỏi', 'Điểm yếu'], ['**Pareto**', 'Có người lợi mà không ai thiệt', 'Gần như không chính sách nào đạt'], ['**Bù được trên giấy** (Kaldor–Hicks)', 'Bên lợi đủ sức đền cho bên thiệt mà vẫn còn lời', 'Đủ sức đền, nhưng thường không đền thật'], ['**Trọng số phân phối**', 'Một đồng của người nghèo tính nặng hơn', 'Nặng gấp mấy là một phán xét giá trị']),
      lab('weights'),
      p('Vì sao một đồng lại nặng khác nhau? $100 với người kiếm $20.000 là tiền ăn cả tuần, với người kiếm $200.000 thì ít khi để ý. Phần đó nhiều người đồng ý. Nặng gấp đúng mấy lần thì không ai chứng minh được, nên phải nói ra con số mình chọn.'),
    ] },
    { title: 'Khi không chắc', idea: 'Đừng đưa một con số như thể chắc chắn. Hãy nói số nào thay đổi thì kết luận đảo chiều.', blocks: [
      p('Đê tốn $100 triệu. Lũ lớn gây thiệt $2 tỉ, và không ai biết chính xác nó hay xảy ra tới đâu. Thay vì đoán, hãy hỏi ngược: xác suất phải là bao nhiêu thì đê vừa đáng tiền?'),
      f('Xác suất hoà vốn = chi phí ÷ thiệt hại tránh được = 100 ÷ 2.000 = 5%', 'tính cho cả đời con đê, bỏ qua chiết khấu cho gọn'),
      p('Bây giờ chỉ cần trả lời: “cơ hội có lũ lớn trong đời con đê cao hay thấp hơn 5%?”. Dễ hơn nhiều so với đoán con số chính xác. Đây là **điểm hoà vốn**.'),
      list('**Thử lại với số khác**: đổi từng giả định, xem kết luận có đảo không', '**Rủi ro chia được**: nghìn người cùng góp thì mỗi người mất ít, nên thị trường bảo hiểm và tài chính có ích', '**Rủi ro không chia được**: thảm hoạ toàn cầu thì không ai gánh thay, nên phải thận trọng hơn mức trung bình'),
    ] },
    { title: 'Sau khi làm rồi', idea: 'Tính trước là phỏng đoán. Phải hẹn ngày quay lại đo, và hẹn trước sẽ đo cái gì.', blocks: [
      flow(['doc', 'Trước khi làm', 'ghi ra sẽ đo cái gì'], ['shuffle', 'Khi làm', 'làm trước ở vài nơi'], ['data', 'Sau khi làm', 'so nơi có và nơi chưa'], ['loop', 'Quyết định', 'mở rộng, sửa hoặc bỏ']),
      table(['Câu hỏi', 'Tên gọi'], ['Tiền có tới đúng người không?', 'Đánh giá việc thực hiện'], ['Đời sống họ có đổi **vì** chính sách không?', 'Đánh giá tác động'], ['Mỗi đô la mua được bao nhiêu thay đổi?', 'Hiệu quả chi phí']),
      p('Vì sao phải ghi trước? Đo hai mươi thứ thì thế nào cũng có một thứ đẹp lên do may. Chọn trước một thứ thì hết đường khoe bừa.'),
    ] },
  ],
  quiz: [
    num('Lợi ích $1.000 nhận sau 10 năm, lãi suất chiết khấu 3%. Đáng bao nhiêu hôm nay? (làm tròn tới đô la)', pv(1000, 0.03, 10), '$', '1.000 ÷ 1,03¹⁰ ≈ 744.', 0.6),
    dir('Lãi suất chiết khấu tăng từ 3% lên 7%. Giá trị quy về hôm nay của các khoản sau đổi thế nào?', [['Lợi ích nhận sau 40 năm', 'down'], ['Chi phí trả ngay hôm nay', 'same']], 'Càng xa càng bị giảm mạnh. Khoản trả hôm nay không phải chờ nên không đổi. Vì vậy r cao làm các dự án lâu dài khó qua hơn.'),
    mcq('Báo cáo tính lợi ích của một tuyến tàu: giờ đi lại tiết kiệm $50 triệu, giá nhà quanh ga tăng $40 triệu, tổng $90 triệu. Sai ở đâu?', 'Đếm hai lần: giá nhà tăng chính vì đi lại nhanh hơn', ['Quên cộng thêm lương trả cho người xây tuyến tàu', 'Quên cộng thêm tiền vé mà hành khách sẽ phải trả', 'Giá nhà tăng là thiệt hại nên phải trừ đi $40 triệu'], 'Người mua nhà trả thêm để được hưởng đúng số giờ tiết kiệm đó. Lương thợ là chi phí, tiền vé là chuyển tay.'),
    mcq('Chính phủ thu thuế của Anna $1.000 rồi trợ cấp Ben $1.000, không ai đổi hành vi. Trong bảng tính cho cả xã hội, ròng là bao nhiêu?', '$0, chỉ là tiền chuyển tay', ['+$1.000, vì Ben có thêm tiền tiêu', '−$1.000, vì Anna bị mất tiền', '+$2.000, vì tiền được dùng hai lần'], 'Tổng không đổi, chỉ đổi người giữ. Nó vẫn quan trọng cho câu hỏi ai được, ai mất.'),
    num('60.000 người, mỗi người chịu trả $200 để nguy cơ chết giảm 1 phần 60.000. Giá trị một mạng sống thống kê suy ra là bao nhiêu triệu đô?', (60000 * 200) / 1e6, 'triệu $', '60.000 × 200 = 12 triệu cho trung bình một mạng cứu được.'),
    num('Lan can cầu tốn $8 triệu, dự kiến cứu 0,5 người trong đời của nó. Theo mức $14,2 triệu mỗi mạng thống kê, lợi ích ròng là bao nhiêu triệu đô? (số âm thì ghi dấu trừ)', 0.5 * 14.2 - 8, 'triệu $', '0,5 × 14,2 = 7,1, nhỏ hơn 8. Tiền đó đặt ở chỗ khác có thể cứu được nhiều người hơn.', 0.02),
    mcq('Dự án làm nhóm giàu lợi $30 triệu, nhóm nghèo thiệt $10 triệu, và không có đền bù. Câu nào đúng?', 'Đạt chuẩn “bù được trên giấy” nhưng không đạt Pareto', ['Đạt chuẩn Pareto nhưng không đạt “bù được trên giấy”', 'Đạt cả hai chuẩn, vì tổng lợi ích lớn hơn thiệt hại', 'Không đạt chuẩn nào, vì có một nhóm bị thiệt hại'], '30 > 10 nên bên lợi đủ sức đền. Nhưng nhóm nghèo vẫn thiệt, nên không phải Pareto.'),
    num('Một đồng của nhóm nghèo được tính nặng gấp 2,5 lần. Dự án cho nhóm giàu +$30 triệu, nhóm nghèo −$10 triệu. Tổng đã nhân trọng số là bao nhiêu triệu?', 30 - 2.5 * 10, 'triệu $', '30 − 25 = 5, vẫn dương. Trọng số trên 3 thì dự án bị loại.'),
    num('Hệ thống báo cháy tốn $6 triệu, tránh được thiệt hại $150 triệu nếu có cháy lớn. Xác suất cháy lớn phải từ bao nhiêu phần trăm thì mới đáng? (bỏ qua chiết khấu)', (6 / 150) * 100, '%', '6 ÷ 150 = 4%.'),
    multi('Khoản nào là **chi phí** khi tính cho cả xã hội?', ['Đất công viên bị dùng để làm đường', 'Giờ công của kỹ sư đáng ra làm dự án khác'], ['Thuế chuyển từ người dân sang chính phủ', 'Số tiền đã khảo sát từ năm ngoái, không lấy lại được'], 'Đất và giờ công có thể dùng cho việc khác, đó là chi phí cơ hội. Thuế là chuyển tay. Tiền khảo sát là chi phí chìm.'),
    mcq('Vì sao nên ghi ra thứ sẽ đo **trước** khi chạy chương trình?', 'Đo nhiều thứ thì sẽ có thứ đẹp lên do may, dễ chọn cái đẹp để khoe', ['Vì sau khi chạy chương trình thì không còn đo được gì nữa', 'Vì ghi trước thì số liệu thu về sẽ ít sai sót hơn hẳn', 'Vì đo trước thì chắc chắn chương trình sẽ có kết quả tốt hơn'], 'Ghi trước là tự trói tay mình để khỏi chọn lọc kết quả.'),
    mcq('Hai chuyên gia dùng cùng số liệu về khí hậu và cùng cách tính thiệt hại từng năm. Một người nói phải hành động mạnh ngay, một người nói cứ từ từ. Lý do dễ gặp nhất?', 'Họ dùng lãi suất chiết khấu khác nhau cho thiệt hại rất xa', ['Họ đo mức nóng lên của Trái Đất bằng số liệu khác nhau', 'Một người tính theo giá thực, người kia quên trừ lạm phát', 'Một người cộng cả chi phí đã bỏ ra từ những năm trước'], 'Thiệt hại sau 100 năm gần như biến mất ở mức 5%, và còn đáng kể ở mức 1–2%. Một phần lớn cuộc cãi nhau nằm ở r.'),
  ],
  study: { title: 'Có nên trợ cấp nghiên cứu?', story: 'Một hãng giả định có thể nghiên cứu một loại pin mới, tốn $80 triệu hôm nay. Thành công thì đúng một năm sau hãng thu về $140 triệu, và các hãng khác học theo, xã hội được thêm $110 triệu. Xác suất thành công 50%. Lãi suất chiết khấu 0% cho dễ tính.', steps: [
    num('Lợi ích kỳ vọng của riêng hãng, chưa trừ chi phí, là bao nhiêu triệu?', 0.5 * 140, 'triệu $', '50% × 140.'),
    mcq('Không có trợ cấp, hãng có làm không, nếu hãng chỉ nhìn vào trung bình?', 'Không, vì 70 nhỏ hơn 80', ['Có, vì thành công thì thu tới 140', 'Có, vì xã hội cũng được lợi theo', 'Không, vì xác suất 50% là quá thấp'], 'Trung bình hãng thu 70 mà tốn 80. Phần xã hội được thì hãng không thu được.'),
    num('Lợi ích ròng kỳ vọng cho cả xã hội (gồm cả hãng) là bao nhiêu triệu?', 0.5 * (140 + 110) - 80, 'triệu $', '50% × 250 − 80 = 45.'),
    num('Trợ cấp ít nhất bao nhiêu triệu thì hãng hoà vốn trung bình và chịu làm?', 80 - 70, 'triệu $', 'Hãng thiếu 10 thì vừa đủ.'),
    mcq('Có người nói: “Cứ trợ cấp mọi nghiên cứu cho chắc.” Phản biện tốt nhất?', 'Dự án hãng đằng nào cũng làm thì trợ cấp chỉ tốn tiền dân', ['Nghiên cứu nào cũng thất bại nên không đáng để trợ cấp', 'Xã hội không bao giờ được lợi từ nghiên cứu của hãng tư', 'Trợ cấp là chuyển tay nên không bao giờ thay đổi được việc gì'], 'Phải hỏi phản thực: không có trợ cấp thì họ có làm không? Trợ cấp chỉ đáng khi nó đổi được quyết định.'),
  ] },
  terms: [
    ['Phân tích lợi ích – chi phí', 'Cost–benefit analysis', 'Cộng mọi lợi, trừ mọi thiệt, so với khi không làm.'],
    ['Lãi suất chiết khấu', 'Discount rate', 'Mức giảm giá trị của lợi ích theo mỗi năm phải chờ.'],
    ['Giá trị mạng sống thống kê', 'Value of a statistical life', 'Số tiền mọi người cộng lại chịu trả để trung bình bớt được một người chết.'],
    ['Cải thiện Pareto', 'Pareto improvement', 'Có người lợi hơn mà không ai thiệt đi.'],
    ['Trọng số phân phối', 'Distributional weight', 'Tính một đồng của người nghèo nặng hơn một đồng của người giàu.'],
    ['Điểm hoà vốn', 'Break-even analysis', 'Tìm giá trị làm kết luận vừa đổi chiều.'],
  ],
});
