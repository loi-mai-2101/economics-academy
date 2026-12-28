import { defineModule, ex, flow, lab, list, mcq, multi, num, p, table, warn } from '../../dsl';
import { breakEvenW, support } from './model';

export default defineModule({
  id: 1, title: 'Câu hỏi kinh tế', refs: 'LSE EC1P1: đo lường, mô hình, bằng chứng, chính sách · CORE ESPP: mục 2.14 và 3.2',
  goal: 'Biến một chuyện đang cãi nhau thành câu hỏi trả lời được, và biết phần nào là sự thật, phần nào là giá trị.',
  lessons: [
    { title: 'Kinh tế học hỏi gì?', idea: 'Có thứ gì khan hiếm và có người phải chọn thì có câu hỏi kinh tế.', blocks: [
      p('Nhiều người nghĩ kinh tế học là chuyện tiền. Thật ra nó là chuyện **lựa chọn**. Năm 1932, Lionel Robbins mô tả ngành này là nghiên cứu cách con người chọn, khi thứ họ muốn thì nhiều mà thứ họ có thì ít.'),
      table(['Chuyện', 'Thứ khan hiếm', 'Câu hỏi kinh tế'], ['Kẹt xe giờ cao điểm', 'Chỗ trên đường', 'Vì sao ai cũng biết kẹt mà vẫn lái xe?'], ['Danh sách chờ ghép thận', 'Quả thận', 'Khi không được mua bán thì nên chia theo cách nào?'], ['Học đại học', 'Bốn năm tuổi trẻ', 'Bằng cấp đổi được gì so với đi làm ngay?']),
      p('Không câu nào ở trên bắt đầu bằng tiền. Tiền chỉ là một cách để chia thứ khan hiếm. Xếp hàng, bốc thăm, quen biết cũng là những cách chia.'),
    ] },
    { title: 'Bốn việc của nhà kinh tế', idea: 'Đo cho rõ, giải thích bằng mô hình, kiểm bằng dữ liệu, rồi mới khuyên nên làm gì.', blocks: [
      flow(['search', 'Đo', 'chuyện gì đang xảy ra?'], ['brain', 'Mô hình', 'vì sao có thể như thế?'], ['data', 'Bằng chứng', 'có đúng vậy không?'], ['law', 'Chính sách', 'vậy nên làm gì?']),
      p('Lấy chuyện nhập cư làm ví dụ. **Đo**: bao nhiêu người tới, làm nghề gì? **Mô hình**: thêm người làm thì lương giảm, hay thêm người tiêu tiền thì việc tăng? **Bằng chứng**: nơi đón nhiều người, lương đi hướng nào? **Chính sách**: nên nhận thêm không?'),
      warn('Phần lớn cuộc cãi nhau nhảy thẳng tới bước bốn. Khi thấy hai bên không ai chịu ai, hãy hỏi: họ bất đồng từ bước nào?'),
    ] },
    { title: 'Câu “là” và câu “nên”', idea: 'Câu “là” kiểm được bằng dữ liệu. Câu “nên” cần thêm một giá trị.', blocks: [
      p('Câu nói thế giới **ra sao** gọi là câu thực chứng. Nó có thể sai, nhưng cứ có đủ dữ liệu là biết. Câu nói thế giới **nên ra sao** gọi là câu chuẩn tắc. Dữ liệu không đủ để chốt, vì nó còn dựa vào điều ta coi trọng.'),
      table(['Câu', 'Loại', 'Vì sao'], ['Tăng lương tối thiểu làm mất 100 nghìn việc', 'Thực chứng', 'Đếm được, dù có thể sai'], ['Lương tối thiểu nên cao hơn', 'Chuẩn tắc', 'Tuỳ ta coi trọng ai'], ['Trái Đất phẳng', 'Thực chứng', 'Sai, nhưng vẫn là câu kiểm được'], ['Chênh lệch giàu nghèo đang quá lớn', 'Chuẩn tắc', 'Chữ “quá” là một phán xét']),
      warn('Thực chứng không có nghĩa là **đúng**. Nó chỉ có nghĩa là **kiểm được**.'),
      p('Ranh giới này cũng không sạch tuyệt đối. Chọn đo cái gì, đặt tên cho nó ra sao, đã lẫn một phần giá trị. Các triết gia khoa học còn tranh luận chuyện đó. Dù vậy, tách hai loại câu vẫn giúp cuộc nói chuyện đỡ rối.'),
    ] },
    { title: 'Từ “là” không tự ra “nên”', idea: 'Muốn khuyên ai làm gì, phải có cả sự thật lẫn mục tiêu.', blocks: [
      ex('“Thuế thuốc lá làm người ta hút ít đi. **Vậy** nên tăng thuế.” Nghe trơn tru, nhưng thiếu một câu ở giữa: “Ta coi trọng việc người ta hút ít đi hơn là khoản tiền người hút phải trả thêm.”'),
      table(['Mảnh', 'Trong ví dụ', 'Ai cãi được?'], ['Sự thật', 'Thuế làm giảm hút thuốc', 'Người có dữ liệu khác'], ['Mục tiêu', 'Sức khoẻ quan trọng hơn khoản tiền mất thêm', 'Người có giá trị khác'], ['Lời khuyên', 'Nên tăng thuế', 'Chỉ đứng được khi có đủ hai mảnh trên']),
      p('Vì vậy, khi viết, cứ nói thẳng mục tiêu của bạn. Người đọc không đồng ý mục tiêu vẫn dùng được phần sự thật.'),
    ] },
    { title: 'Bất đồng ở đâu?', idea: 'Khác nhau vì sự thật thì tìm dữ liệu. Khác nhau vì giá trị thì phải nói về giá trị.', blocks: [
      p('Giả sử tăng lương tối thiểu cho 100 người. Ai còn việc thêm $2.000 mỗi năm. Ai mất việc thiệt $20.000. Cho gọn, chỉ xét 100 người này, chưa tính khoản chủ hãng và khách phải trả thêm. Anna và Ben chỉ khác nhau ở hai chỗ: **tin** bao nhiêu người mất việc, và **coi nặng** phần thiệt đó gấp mấy lần.'),
      lab('disagree'),
      p('Hai người đứng cùng một cột (tin cùng con số) mà vẫn trái ý: thêm nghiên cứu cũng vô ích. Đứng cùng một hàng mà trái ý: một nghiên cứu tốt có thể khiến họ đồng ý.'),
    ] },
    { title: 'Câu hỏi trả lời được', idea: 'Câu hỏi tốt nói rõ: cái gì đổi, đo bằng gì, ở đâu, so với cái gì.', blocks: [
      table(['Mơ hồ', 'Trả lời được'], ['Mạng xã hội có hại không?', 'Dùng mạng xã hội ít đi 1 giờ mỗi ngày làm điểm thi của học sinh 15 tuổi đổi bao nhiêu?'], ['Robot có cướp việc không?', 'Nhà máy lắp robot tuyển nhiều hay ít người hơn nhà máy tương tự không lắp?'], ['Thuế cao có tốt không?', 'Bang tăng thuế thu nhập thêm 1 điểm thì số người chuyển đi đổi bao nhiêu?']),
      list('**Cái gì đổi?** một nguyên nhân cụ thể', '**Đo bằng gì?** một con số', '**Ở ai, ở đâu, khi nào?** một phạm vi', '**So với gì?** tình huống không có thay đổi đó'),
      warn('Câu hỏi hẹp không phải câu hỏi nhỏ. Vài câu hẹp trả lời chắc sẽ ghép thành câu lớn. Một câu lớn trả lời đại thì chẳng ghép được với gì.'),
    ] },
  ],
  quiz: [
    mcq('Câu nào là câu thực chứng?', 'Trần giá thuê làm số nhà cho thuê tăng gấp đôi', ['Người trẻ xứng đáng có nhà giá rẻ hơn bây giờ', 'Chủ nhà đang được hưởng lợi quá nhiều', 'Nhà ở phải là quyền của mọi người dân'], 'Câu về số nhà rất có thể sai, nhưng đếm được nên là câu thực chứng. “Xứng đáng”, “quá nhiều”, “phải là” đều là phán xét.'),
    multi('Câu nào là câu chuẩn tắc?', ['Chính phủ nên ưu tiên giảm thất nghiệp hơn giảm lạm phát', 'Lương giám đốc hiện nay là không công bằng'], ['Lạm phát ở Mỹ năm 2022 thấp hơn năm 2015', 'Nếu lãi suất tăng thì giá nhà giảm'], '“Nên ưu tiên” và “không công bằng” cần giá trị mới chốt được. Câu về lạm phát và giá nhà chỉ cần dữ liệu, kể cả khi chúng sai.'),
    mcq('Ben nói: “Nghiên cứu cho thấy học thêm một năm thì lương tăng. Vậy nhà nước phải bắt mọi người học tới 18 tuổi.” Mảnh nào bị thiếu để ra được chữ “phải”?', 'Mục tiêu: vì sao lương cao hơn đáng để bắt buộc', ['Dữ liệu: chưa có con số nào về lương được nhắc tới', 'Định nghĩa: chưa rõ một năm học là bao nhiêu tháng', 'Kết luận: Ben chưa nói mình muốn nhà nước làm gì'], 'Từ một sự thật về lương, muốn ra chữ “phải” thì cần một câu về giá trị. Kết luận đã có, sự thật cũng đã có.'),
    mcq('Hai người cùng tin rằng một nhà máy mới tạo 500 việc và làm sông bẩn hơn. Một người ủng hộ, một người phản đối. Điều gì giúp cuộc nói chuyện tiến lên?', 'Nói rõ mỗi người coi trọng việc làm và dòng sông tới mức nào', ['Đi đếm lại số việc làm cho thật chính xác', 'Mời thêm một chuyên gia đo độ bẩn của sông', 'Tìm thêm một nhà máy khác để so số việc làm'], 'Họ đã đồng ý về sự thật. Đo lại không chạm tới chỗ bất đồng.'),
    mcq('Câu hỏi nào trả lời được bằng dữ liệu tốt nhất?', 'Miễn vé xe buýt làm số chuyến xe buýt ở Boston đổi bao nhiêu so với thành phố tương tự?', ['Xe buýt có phải là tương lai của giao thông đô thị ở Mỹ không?', 'Miễn vé xe buýt có phải là một chính sách tốt đẹp và công bằng?', 'Vì sao người Mỹ không thích đi xe buýt như người châu Âu?'], 'Câu này nêu rõ cái gì đổi, đo bằng gì, ở đâu, so với gì. Các câu kia thiếu thước đo hoặc cần phán xét.'),
    num('Tăng lương cho 100 người: 5 người mất việc, mỗi người thiệt $20.000, còn lại mỗi người thêm $2.000. Chỉ tính trong 100 người này và coi mỗi đô như nhau, tổng lợi ròng là bao nhiêu?', support(5, 1), '$', '95 × 2.000 = 190.000. Trừ 5 × 20.000 = 100.000. Muốn tính cho cả xã hội thì còn phải trừ khoản chủ hãng và khách trả thêm.'),
    num('Tăng lương cho 100 người: 95 người mỗi người thêm $2.000, 5 người mất việc, mỗi người thiệt $20.000. Phải coi nặng phần thiệt của 5 người đó gấp mấy lần thì lợi và thiệt vừa bằng nhau?', breakEvenW(5), 'lần', '190.000 ÷ 100.000 = 1,9.', 0.02),
    mcq('Bệnh viện có 3 máy thở và 5 bệnh nhân. Vì sao đây là câu hỏi kinh tế dù không ai trả tiền?', 'Vì thứ cần thì khan hiếm và phải chọn chia cho ai', ['Vì máy thở là thứ rất đắt tiền', 'Vì bệnh viện nào cũng là một doanh nghiệp cần có lãi', 'Vì người bệnh rồi cũng sẽ phải trả viện phí'], 'Khan hiếm và lựa chọn là đủ. Giá chỉ là một trong nhiều cách chia.'),
    mcq('Một nhóm chỉ mới biết: tỉ lệ người vô gia cư ở thành phố tăng 20% trong 5 năm. Họ đang ở bước nào?', 'Đo', ['Mô hình', 'Bằng chứng nhân quả', 'Chính sách'], 'Họ biết chuyện gì đang xảy ra, chưa giải thích vì sao và chưa kiểm lời giải thích nào.'),
    mcq('“Phạt nặng hơn sẽ làm người ta bớt chạy quá tốc độ.” Câu này là gì?', 'Thực chứng, vì có thể kiểm bằng số vụ vi phạm', ['Chuẩn tắc, vì nó nói về hình phạt và luật lệ', 'Chuẩn tắc, vì nó đoán chuyện chưa xảy ra', 'Thực chứng, vì ai cũng đồng ý là nó đúng'], 'Dự đoán vẫn là câu thực chứng: cứ thử rồi đếm. Câu thực chứng không cần ai cũng đồng ý.'),
    multi('Câu “Dạy thêm buổi tối có tốt không?” cần thêm gì để trả lời được?', ['Một thước đo, ví dụ điểm toán cuối năm', 'Một nhóm học sinh tương tự không học thêm để so'], ['Một nhà tài trợ đứng ra trả tiền lớp học', 'Sự đồng ý của mọi phụ huynh rằng học thêm là tốt'], 'Cần thước đo và cái để so. Tiền và sự đồng thuận không làm câu hỏi rõ hơn.'),
  ],
  study: { title: 'Thu phí xe vào trung tâm', story: 'Một thành phố giả định định thu $10 mỗi xe vào trung tâm. Anna tin số xe sẽ giảm 20%. Ben tin chỉ giảm 5%. Hiện mỗi ngày có 80.000 xe. Cả hai đều muốn bớt kẹt xe.', steps: [
    mcq('Anna và Ben đang bất đồng về điều gì?', 'Sự thật: người lái xe phản ứng mạnh tới đâu', ['Giá trị: bớt kẹt xe có đáng mong muốn hay không', 'Cả sự thật lẫn giá trị', 'Không gì cả, chỉ dùng từ khác nhau'], 'Cả hai cùng muốn bớt kẹt. Họ chỉ đoán khác nhau về con số.'),
    num('Theo Anna, mỗi ngày bớt bao nhiêu xe?', 0.2 * 80000, 'xe', '20% của 80.000.'),
    num('Theo Ben, thành phố thu được bao nhiêu mỗi ngày?', 0.95 * 80000 * 10, '$', 'Còn 76.000 xe, mỗi xe $10.'),
    mcq('Cách nào giúp hai người bớt bất đồng nhanh nhất?', 'Xem số xe đổi ra sao ở thành phố đã thu phí', ['Bỏ phiếu xem ai cũng thích bớt kẹt xe hay không', 'Giảng cho Ben hiểu kẹt xe hại sức khoẻ ra sao', 'Yêu cầu Anna nói rõ mình thuộc phe nào'], 'Bất đồng về sự thật thì dữ liệu gỡ được.'),
    mcq('Cư dân thu nhập thấp phải lái xe vào trung tâm làm việc phản đối, dù tin đúng con số của Anna. Đây là loại bất đồng nào?', 'Giá trị: ai nên gánh chi phí của việc bớt kẹt xe', ['Sự thật: họ nghĩ số xe sẽ không giảm chút nào dù có thu phí', 'Đo lường: họ đếm xe theo một cách khác', 'Lô-gic: họ đang tự mâu thuẫn với mình'], 'Họ chấp nhận con số nhưng không chấp nhận cách chia gánh nặng.'),
  ] },
  terms: [
    ['Khan hiếm', 'Scarcity', 'Thứ mình có không đủ cho mọi thứ mình muốn, nên phải chọn.'],
    ['Câu thực chứng', 'Positive statement', 'Nói thế giới ra sao, kiểm được bằng dữ liệu. Có thể đúng hoặc sai.'],
    ['Câu chuẩn tắc', 'Normative statement', 'Nói thế giới nên ra sao, phải dựa thêm vào giá trị.'],
    ['Đo lường', 'Measurement', 'Biến một khái niệm như “giàu” hay “kẹt xe” thành con số.'],
    ['Câu hỏi nghiên cứu', 'Research question', 'Câu hỏi đủ hẹp để dữ liệu có thể trả lời.'],
  ],
});
