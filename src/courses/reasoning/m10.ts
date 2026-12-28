import { defineModule, ex, f, flow, lab, list, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { CK, seOf } from './model';

export default defineModule({
  id: 10, title: 'Đọc nghiên cứu và báo chí', refs: 'S. Keshav, How to Read a Paper (2007) · Harvard, Writing Economics: phần Two và Five',
  goal: 'Nắm ý một bài nghiên cứu trong mười phút, đọc được một dòng kết quả, và lần ra chỗ tin báo nói quá.',
  lessons: [
    { title: 'Đọc ba lượt', idea: 'Đừng đọc nghiên cứu từ đầu tới cuối. Đọc lướt trước, rồi mới quyết định có đọc kỹ không.', blocks: [
      flow(['clock', 'Lượt 1', '5–10 phút'], ['search', 'Lượt 2', 'tới một giờ'], ['brain', 'Lượt 3', 'chỉ khi thật cần']),
      table(['Lượt', 'Đọc gì', 'Xong phải nói được'], ['1', 'Tựa, tóm tắt, mở bài, các tựa mục, kết luận', 'Bài hỏi gì và trả lời gì'], ['2', 'Hình và bảng chính, cách so sánh. Bỏ qua chứng minh', 'Kể lại cho bạn mình, kèm bằng chứng'], ['3', 'Từng bước, tự làm lại trong đầu', 'Chỗ nào yếu, mình sẽ làm khác ra sao']),
      p('Đây là cách của S. Keshav (2007). Phần lớn bài chỉ cần lượt 1. Vì sao không đọc thẳng? Vì khi chưa biết đích, chi tiết nào cũng có vẻ quan trọng.'),
      ex('Lượt 1 với bài Card–Krueger (1994): **hỏi** lương tối thiểu tăng có làm quán ăn bớt người không; **trả lời**: họ không thấy dấu hiệu đó. Hai câu, vậy là xong lượt 1.'),
    ] },
    { title: 'Năm câu hỏi cho mọi bài', idea: 'Trả lời được năm câu này là bạn đã hiểu một nghiên cứu.', blocks: [
      table(['Câu hỏi', 'Card–Krueger (1994)'], ['**1. Hỏi gì?**', 'Lương tối thiểu tăng thì số người làm đổi ra sao?'], ['**2. Đo ở đâu, bằng gì?**', '410 quán ăn nhanh, hỏi qua điện thoại, trước và sau luật'], ['**3. So với ai?**', 'Quán ở Pennsylvania, nơi không tăng lương'], ['**4. Lớn cỡ nào, chắc tới đâu?**', '+2,76 người mỗi quán, sai số chuẩn 1,36'], ['**5. Hỏng khi nào?**', 'Khi hai bang vốn đã thay đổi khác nhau, hoặc quán trả lời sai']),
      p('Câu 3 quan trọng nhất với bài về nhân quả. Không tìm thấy câu trả lời cho “so với ai?” thì bài đó chỉ cho bạn một tương quan.'),
      p('Đọc phần hạn chế của chính tác giả. Người viết thật thà thường nêu sẵn chỗ yếu của mình ở gần cuối.'),
    ] },
    { title: 'Đọc một dòng kết quả', idea: 'Ước lượng cho biết lớn cỡ nào. Sai số chuẩn cho biết đoán chắc tới đâu.', blocks: [
      p('Bảng kết quả thường ghi hai số cho mỗi điều đo được: ước lượng, và ngay dưới là **sai số chuẩn** trong ngoặc. Lấy ước lượng cộng trừ khoảng **2 lần** sai số chuẩn thì ra **khoảng tin cậy 95%**.'),
      f('Khoảng tin cậy 95% ≈ ước lượng ± 1,96 × sai số chuẩn'),
      steps('Đọc dòng 2,76 (1,36) của Card–Krueger', '1,96 × 1,36 = 2,67.', 'Khoảng tin cậy: từ 2,76 − 2,67 = 0,09 tới 2,76 + 2,67 = 5,43.', 'Khoảng này không chứa 0, nên gọi là “có ý nghĩa thống kê ở mức 5%”.', 'Nhưng nó sát 0 và rất rộng. Đọc cho đúng: không có dấu hiệu mất việc, còn tăng bao nhiêu thì chưa chắc.'),
      warn('“Có ý nghĩa thống kê” chỉ là **khó do may rủi**. Nó không phải là **lớn** hay **quan trọng**. Khảo sát một triệu người thì chênh 0,1% cũng có ý nghĩa thống kê.'),
    ] },
    { title: 'Không thấy khác với không có', idea: 'Nghiên cứu nhỏ mà không thấy tác động thì có khi chỉ là chưa nhìn đủ rõ.', blocks: [
      lab('ci'),
      list('**Tác động thật, mẫu nhỏ**: phần lớn nhóm không thấy gì', '**Không có tác động**: trung bình cứ 20 nhóm thì 1 nhóm vẫn “thấy”', '**Mẫu lớn**: các nhóm bắt đầu nói giống nhau'),
      p('Vậy khi tin viết “nghiên cứu không tìm thấy bằng chứng”, hãy nhìn khoảng tin cậy. Khoảng hẹp quanh 0 nghĩa là tác động nhỏ thật. Khoảng từ −10 tới +12 nghĩa là **chưa biết gì**.'),
    ] },
    { title: 'Một bài chưa đủ', idea: 'Kết quả đáng tin là kết quả người khác làm lại vẫn thấy.', blocks: [
      p('Năm 2010, Reinhart và Rogoff công bố: nước có nợ công trên 90% GDP tăng trưởng trung bình −0,1%. Con số được trích dẫn khắp nơi để ủng hộ cắt giảm chi tiêu. Năm 2013, Thomas Herndon, lúc đó là nghiên cứu sinh, cùng hai giáo sư làm lại từ chính bảng tính ấy và ra **+2,2%**.'),
      table(['Khác nhau vì', 'Ví dụ'], ['Lỗi bảng tính', 'Công thức bỏ sót năm nước'], ['Bỏ bớt dữ liệu', 'Vài nước và vài năm không được tính'], ['Cách lấy trung bình', 'Một năm của nước này nặng ngang gần hai mươi năm của nước kia']),
      p('Reinhart và Rogoff nhận lỗi bảng tính nhưng bảo vệ cách lấy trung bình. Và cả hai bên vẫn thấy nợ cao đi cùng tăng trưởng **thấp hơn**, chỉ khác nhau ở thấp hơn bao nhiêu. Cái sụp là “vách đá” ở mốc 90%, không phải toàn bộ mối liên hệ.'),
      p('Còn một cái lọc bạn không thấy: bài có kết quả giật gân dễ được đăng hơn bài “chẳng thấy gì”. Nên đọc các bài đã đăng thì hay thấy tác động lớn hơn sự thật.'),
    ] },
    { title: 'Từ nghiên cứu tới tựa báo', idea: 'Mỗi lần kể lại, câu chuyện rơi mất một chữ “có thể”. Hãy lần ngược về gốc.', blocks: [
      pic('chain'),
      table(['Tựa báo viết', 'Hỏi lại'], ['“Uống cà phê **giúp** sống lâu”', 'Có bốc thăm ai uống không? Nếu không thì chỉ là **đi cùng nhau**'], ['“Nguy cơ tăng **gấp đôi**!”', 'Từ bao nhiêu? Từ 1 lên 2 phần triệu cũng là gấp đôi'], ['“Các nhà khoa học nói”', 'Ai, bài nào, đăng ở đâu, làm lại chưa?'], ['“Nghiên cứu trên 20 người”', 'Khoảng tin cậy rộng tới đâu?']),
      p('Có tiền của ai trong đó cũng nên biết. Nhưng người tài trợ không tự làm kết quả sai. Nó là lý do để kiểm kỹ hơn, không phải để khỏi đọc.'),
    ] },
  ],
  quiz: [
    num('Một bảng ghi tác động của lớp học nghề lên lương tháng: 120 (50). Cận dưới của khoảng tin cậy 95% là bao nhiêu? (dùng 1,96)', 120 - 1.96 * 50, '$', '120 − 98 = 22. Khoảng từ 22 tới 218, không chứa 0.', 0.5),
    num('Card và Krueger: ước lượng +2,76 người mỗi quán, sai số chuẩn 1,36. Cận trên của khoảng tin cậy 95%? (dùng 1,96, làm tròn 2 chữ số)', CK.did + 1.96 * CK.se, 'người', '2,76 + 2,67 = 5,43.', 0.02),
    mcq('Nghiên cứu ghi: tác động lên thu nhập +$8 mỗi năm, sai số chuẩn 2. Đọc thế nào?', 'Có ý nghĩa thống kê nhưng nhỏ tới mức ít đáng để tâm', ['Không có ý nghĩa thống kê vì con số quá nhỏ', 'Tác động rất lớn vì gấp bốn lần sai số chuẩn', 'Chưa biết gì vì không ghi khoảng tin cậy ra'], '8 gấp 4 lần sai số chuẩn nên khó do may rủi. Nhưng $8 một năm thì gần như không đổi được gì.'),
    mcq('Khoảng tin cậy 95% cho tác động lên điểm thi là từ −9 tới +11. Câu nào đúng?', 'Chưa biết: tác động có thể xấu, bằng 0, hoặc khá tốt', ['Chương trình không có tác dụng, đã được chứng minh', 'Chương trình có tác dụng, vì ước lượng ở chính giữa là +1 điểm', 'Chương trình có hại, vì cận dưới là một số âm'], 'Khoảng quá rộng. Không thấy bằng chứng khác với có bằng chứng là không.'),
    mcq('20 nhóm cùng thử một loại thuốc vô dụng, dùng mức ý nghĩa 5%. Tính trung bình thì bao nhiêu nhóm vẫn tuyên bố “thuốc có tác động”?', 'Khoảng một nhóm, chỉ vì may rủi', ['Không nhóm nào, vì thuốc vô dụng', 'Khoảng mười nhóm, vì kết quả nào cũng là may rủi', 'Cả 20 nhóm, vì họ làm giống hệt nhau'], '5% của 20 là 1. Lần nào làm lại cũng có thể ra 0, 1 hay 2 nhóm. Nếu chỉ nhóm đó được đăng báo, công chúng sẽ hiểu lầm.'),
    num('Nguy cơ một bệnh từ 2 lên 3 trên 10.000 người. Tựa báo viết “tăng 50%”. Tăng thêm bao nhiêu người trên 10.000?', 3 - 2, 'người', 'Tăng 50% là đúng, nhưng chỉ thêm 1 người trong 10.000. Phải xem cả hai con số.'),
    mcq('Bạn có mười phút với một bài 40 trang. Đọc gì?', 'Tóm tắt, mở bài, tựa các mục, kết luận', ['Mười trang đầu, đọc thật kỹ từng câu', 'Phần phương pháp, vì đó là phần khó nhất', 'Chỉ danh sách tài liệu, để xem trích ai'], 'Đó là lượt 1: đủ để biết bài hỏi gì, trả lời gì, và có đáng đọc tiếp không.'),
    mcq('Tựa báo: “Trẻ học nhạc giỏi toán hơn: hãy cho con học nhạc!” Nghiên cứu gốc so trẻ có học nhạc với trẻ không học. Chỗ nói quá là gì?', 'Từ “đi cùng nhau” nhảy sang “làm cho giỏi hơn”', ['Từ “trẻ em trong nghiên cứu” nhảy sang “người lớn”', 'Từ “giỏi toán hơn” nhảy sang “giỏi mọi môn học”', 'Không nói quá, vì tựa báo dùng đúng số liệu'], 'Nhà khá giả vừa cho con học nhạc vừa cho học thêm toán. Không có bốc thăm thì chưa kết luận được.'),
    multi('Vụ Reinhart–Rogoff cho ta bài học nào?', ['Công khai dữ liệu giúp người khác tìm ra lỗi', 'Lựa chọn cách tính trung bình có thể đổi hẳn kết quả'], ['Nợ công không bao giờ liên quan tới tăng trưởng', 'Bài có lỗi thì tác giả chắc chắn đã cố tình gian'], 'Khi làm lại, nợ cao vẫn đi cùng tăng trưởng thấp hơn, chỉ không còn “vách đá”. Và chưa ai chứng minh có ý gian.'),
    num('Khảo sát hai nhóm, mỗi nhóm 100 người, sai số chuẩn của chênh lệch là khoảng 2,83. Tăng lên 400 người mỗi nhóm thì còn bao nhiêu? (làm tròn 2 chữ số)', seOf(400), 'điểm', 'Cỡ mẫu gấp 4 thì sai số chuẩn chia cho √4 = 2.', 0.02),
    mcq('Một nghiên cứu về nước ngọt do hãng nước ngọt trả tiền thấy đường không hại. Xử lý thế nào?', 'Đọc kỹ cách so sánh hơn, rồi tìm nghiên cứu độc lập', ['Bỏ qua, vì hãng trả tiền thì kết quả nào cũng chắc chắn sai', 'Tin luôn, vì hãng hiểu sản phẩm của mình nhất', 'Tin một nửa, tức coi như đường chỉ hơi có hại'], 'Tiền tài trợ là lý do để nghi ngờ thêm. Muốn bác thì vẫn phải chỉ ra lỗi trong bài.'),
  ],
  study: { title: 'Bốn ngày làm việc mỗi tuần', story: 'Tựa báo: “Khoa học chứng minh: làm 4 ngày một tuần giúp năng suất tăng 20%!” Bạn tìm ra bài gốc: 30 công ty **tự đăng ký** thử 6 tháng, không có nhóm so sánh. Doanh thu mỗi giờ tăng 20%, sai số chuẩn 12.', steps: [
    num('Cận dưới của khoảng tin cậy 95% là bao nhiêu phần trăm? (dùng 1,96, số âm thì ghi dấu trừ)', 20 - 1.96 * 12, '%', '20 − 23,52 = −3,52. Khoảng này chứa 0.', 0.05),
    mcq('Chỗ yếu nhất của bài gốc là gì?', 'Không có công ty nào để so, nên không biết nếu không thử thì sao', ['Chỉ thử trong 6 tháng, trong khi một năm có 12 tháng', 'Doanh thu là một thứ không thể đo được ở các công ty', 'Bài gốc không nói tên của 30 công ty đã tham gia'], 'Kinh tế đang lên thì doanh thu đằng nào cũng tăng. Thiếu phản thực là lỗi nặng hơn cả.'),
    mcq('Việc công ty **tự đăng ký** làm hỏng điều gì?', 'Họ có thể vốn hợp với cách làm này hơn công ty khác', ['Họ không được phép công bố doanh thu của mình', 'Họ làm sai số chuẩn nhỏ hơn mức thật rất nhiều', 'Họ khiến kết quả không thể có ý nghĩa thống kê'], 'Kết quả có thể đúng cho họ mà không đúng cho công ty bình thường. Đó là chuyện phạm vi áp dụng.'),
    mcq('Sửa tựa báo sao cho đúng với bài gốc?', '“30 công ty tự nguyện thử tuần 4 ngày, kết quả hứa hẹn nhưng chưa chắc”', ['“Khoa học chứng minh tuần làm việc 4 ngày không hề có tác dụng gì”', '“Tuần 4 ngày làm năng suất tăng 20%, nhưng chỉ ở công ty lớn”', '“Năng suất tăng 20% nhờ tuần 4 ngày, sai số chỉ có 12 điểm”'], 'Câu đúng nói rõ ai thử, tự nguyện, và mức độ chưa chắc. “Chưa chắc” khác với “không có tác dụng”.'),
  ] },
  terms: [
    ['Sai số chuẩn', 'Standard error', 'Ước lượng thường dao động cỡ này nếu làm lại với mẫu khác.'],
    ['Khoảng tin cậy', 'Confidence interval', 'Khoảng giá trị hợp với dữ liệu, thường lấy ước lượng ± khoảng 2 sai số chuẩn.'],
    ['Có ý nghĩa thống kê', 'Statistically significant', 'Khó xảy ra nếu chỉ do may rủi. Không có nghĩa là lớn.'],
    ['Làm lại nghiên cứu', 'Replication', 'Người khác dùng lại dữ liệu hoặc cách làm để xem có ra như cũ.'],
    ['Thiên lệch công bố', 'Publication bias', 'Kết quả giật gân dễ được đăng hơn kết quả bình thường.'],
    ['Tóm tắt', 'Abstract', 'Đoạn đầu bài nói gọn câu hỏi, cách làm và kết quả.'],
  ],
});
