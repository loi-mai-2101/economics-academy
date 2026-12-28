import { bars, defineModule, ex, lab, list, mcq, multi, num, p, pic, table, warn } from '../../dsl';
import { CK, didOf } from './model';

export default defineModule({
  id: 6, title: 'Nguyên nhân hay trùng hợp?', refs: 'LSE EC1P1: phần bằng chứng, tác động của nhập cư · CORE ESPP: mục 3.11 · Card và Krueger (1994)',
  goal: 'Hỏi được “nếu không có nó thì sao?”, và biết các nghiên cứu nổi tiếng trả lời câu đó bằng cách nào.',
  lessons: [
    { title: 'Đi cùng nhau chưa phải gây ra nhau', idea: 'Thấy hai thứ đi cùng nhau thì có tới bốn lời giải thích, không phải một.', blocks: [
      pic('confound'),
      table(['Lời giải thích', 'Ví dụ: nơi có nhiều cảnh sát thì nhiều tội phạm'], ['A gây ra B', 'Cảnh sát làm tội phạm tăng?'], ['B gây ra A', 'Nơi nhiều tội phạm nên cử thêm cảnh sát tới'], ['C gây ra cả hai', 'Thành phố lớn thì có nhiều cả hai'], ['Tình cờ', 'Chỉ so vài nơi nên trùng hợp']),
      p('Thứ C gọi là **yếu tố gây nhiễu**. Nó là lý do người uống rượu vang trông khoẻ hơn: họ thường cũng giàu hơn, mà giàu thì khám bệnh nhiều hơn.'),
      warn('“Tương quan không phải nhân quả” không có nghĩa là tương quan vô dụng. Nó là manh mối. Việc tiếp theo là loại dần từng lời giải thích còn lại.'),
    ] },
    { title: 'Thế giới không xảy ra', idea: 'Tác động của một việc là chênh lệch giữa có nó và không có nó. Mà ta chỉ thấy được một.', blocks: [
      ex('Anna học thêm và được 80 điểm. Tác động của lớp học không phải là 80, cũng không phải “80 trừ điểm năm ngoái”. Nó là 80 trừ đi **điểm Anna sẽ được nếu không học thêm**. Con số đó không ai thấy.'),
      p('Tình huống không xảy ra gọi là **phản thực**. Mọi nghiên cứu nhân quả thật ra đều đang làm một việc: tìm ai đó đóng vai “Anna không học thêm” cho giống nhất.'),
      table(['Người đóng thế', 'Hỏng ở đâu?'], ['Anna năm ngoái', 'Năm nay Anna lớn hơn, đề thi khác'], ['Ben, người không đăng ký học', 'Ben có thể vốn ít chăm hơn'], ['Người muốn học nhưng bốc thăm trượt', 'Giống nhất: chỉ khác nhau ở lá thăm']),
    ] },
    { title: 'Bốc thăm', idea: 'Bốc thăm làm hai nhóm giống nhau về mọi mặt, kể cả những mặt ta không nghĩ ra.', blocks: [
      p('Năm 2008, bang Oregon có thêm chỗ trong chương trình bảo hiểm y tế cho người thu nhập thấp, nhưng số người xin nhiều hơn số chỗ. Bang **bốc thăm**. Vô tình họ tạo ra một thí nghiệm: người trúng và người trượt chỉ khác nhau vì may rủi.'),
      table(['Sau khoảng 2 năm, người có bảo hiểm so với không', 'Kết quả'], ['Đi khám, dùng thuốc', 'Nhiều hơn'], ['Dấu hiệu trầm cảm', 'Tỉ lệ người có dấu hiệu giảm khoảng 9 điểm phần trăm'], ['Tiền viện phí vượt 30% thu nhập', 'Gần như hết hẳn'], ['Huyết áp, cholesterol, đường huyết', 'Không thấy thay đổi rõ rệt']),
      p('Kết quả này làm khó cả hai phe. Người nói “bảo hiểm vô ích” và người nói “bảo hiểm chữa mọi thứ” đều chỉ đúng một nửa. (Baicker và cộng sự, 2013, khoảng 12 nghìn người quanh Portland.)'),
      ex('Muốn biết đi lính ảnh hưởng tới lương ra sao, Joshua Angrist (1990) cũng dùng một lần bốc thăm: xổ số gọi nhập ngũ thời chiến tranh Việt Nam. Đầu những năm 1980, cựu binh da trắng kiếm ít hơn khoảng 15% so với người tương tự không đi lính.'),
    ] },
    { title: 'Thí nghiệm tự nhiên', idea: 'Không bốc thăm được thì tìm chỗ cuộc sống đã chia người ta một cách gần như tình cờ.', blocks: [
      p('London, 1854, dịch tả. Hai công ty cấp nước cho cùng những con phố, nhà này sát nhà kia. Lambeth đã dời chỗ lấy nước lên thượng nguồn từ 1852. Southwark & Vauxhall vẫn lấy nước sông Thames có lẫn nước thải.'),
      bars('Số ca chết vì dịch tả trên 10.000 ngôi nhà', '', [['Southwark & Vauxhall', 315], ['Lambeth', 37], ['Phần còn lại của London', 59]]),
      p('John Snow thấy điểm mấu chốt: nhà giàu nhà nghèo, nhà to nhà nhỏ đều lẫn trong cả hai công ty. Phần lớn người ở không chọn nước theo nguồn. Vậy khác biệt lớn còn lại là **nước**. Kết luận này đi ngược giới y tế thời đó, phần lớn tin bệnh lây qua mùi hôi trong không khí.'),
      warn('Chữ “tự nhiên” là lời khẳng định phải bảo vệ. Lúc nào cũng hỏi: có lý do gì khiến hai nhóm vốn đã khác nhau không?'),
    ] },
    { title: 'So hai lần thay đổi', idea: 'Lấy mức thay đổi ở nơi có luật, trừ đi mức thay đổi ở nơi không có luật.', blocks: [
      p('Ngày 1/4/1992, New Jersey tăng lương tối thiểu từ $4,25 lên $5,05. Bang bên cạnh, Pennsylvania, giữ nguyên. David Card và Alan Krueger khảo sát 410 quán đồ ăn nhanh ở hai bên, trước và sau.'),
      lab('did'),
      table(['Người làm mỗi quán (hai người làm nửa ngày tính là một)', 'Trước', 'Sau', 'Thay đổi'], ['New Jersey', '20,44', '21,03', '+0,59'], ['Pennsylvania', '23,33', '21,17', '−2,16'], ['Chênh hai thay đổi', '', '', '**+2,76**']),
      p('Cộng tay ra 2,75, lệch chút do bài báo làm tròn. Cách này gọi là **khác biệt trong khác biệt**. Nó chịu được chuyện hai bang vốn khác nhau. Nó chỉ cần một điều: nếu không có luật, hai bang sẽ **thay đổi như nhau**.'),
      p('Họ không thấy dấu hiệu mất việc. Neumark và Wascher dùng bảng lương của các quán và ra kết quả ngược: việc làm giảm. Card và Krueger trả lời năm 2000 bằng số liệu của cơ quan thống kê lao động: việc làm ở New Jersey không tăng chậm hơn Pennsylvania. Mức tăng vừa phải có làm mất việc không vẫn còn được tranh luận.'),
    ] },
    { title: 'Bằng chứng mạnh, bằng chứng yếu', idea: 'Bằng chứng càng mạnh khi người đóng thế càng giống người thật.', blocks: [
      pic('rungs'),
      p('Thang này chỉ là điểm xuất phát. Một cuộc bốc thăm nhỏ, làm ẩu, có thể thua một thí nghiệm tự nhiên lớn. Và kết quả ở Oregon chưa chắc đúng cho Mississippi: đó là câu hỏi về **phạm vi áp dụng**.'),
      p('Nghiên cứu nổi tiếng cũng bị cãi. Năm 1980, 125.000 người Cuba tới Miami trong vài tháng, lực lượng lao động tăng 7%. Card (1990) thấy lương thợ ít kỹ năng gần như không đổi. George Borjas (2017) chỉ nhìn đàn ông chưa học xong phổ thông và thấy lương họ giảm 10–30%. Peri và Yasenov (2019) làm lại và không thấy.'),
      list('Họ bất đồng về việc **so ai với ai**, không phải về lô-gic', 'Borjas: phải nhìn đúng nhóm có tay nghề giống người mới tới. Peri và Yasenov: nhóm ông chọn quá nhỏ, nên con số dao động mạnh', 'Bài học: đọc kết luận kèm câu “nhóm nào, so với ai”'),
    ] },
  ],
  quiz: [
    mcq('Trẻ em ngủ để đèn sáng hay bị cận hơn. Sau này người ta thấy cha mẹ bị cận thường để đèn cho con. Đây là gì?', 'Yếu tố gây nhiễu: cha mẹ cận gây ra cả hai', ['Chiều ngược: con cận nên cha mẹ phải để đèn', 'Nhân quả: ánh đèn làm hỏng mắt trẻ khi ngủ', 'Tình cờ: hai chuyện chẳng dính gì tới nhau'], 'Cha mẹ bị cận vừa truyền cận cho con, vừa hay để đèn. Bỏ đèn đi con vẫn dễ cận.'),
    mcq('Hãng quảng cáo nhiều vào tháng 12 và bán được nhiều vào tháng 12. Lời giải thích nào khiến ta phải dè chừng nhất?', 'Tháng 12 có Giáng sinh, không quảng cáo cũng bán chạy', ['Quảng cáo có thể khiến người ta nhớ tên sản phẩm lâu hơn', 'Hãng bán chạy nên có tiền trả thêm lương cho nhân viên', 'Khách hàng nói rằng họ thích xem quảng cáo của hãng'], 'Mùa lễ gây ra cả hai: hãng dồn quảng cáo và khách mua sắm nhiều. Đó là yếu tố gây nhiễu.'),
    mcq('Muốn biết học nghề giúp tăng lương bao nhiêu. Nhóm so sánh nào tốt nhất?', 'Người nộp đơn học nghề nhưng bốc thăm không trúng', ['Người không hề quan tâm tới việc đi học nghề', 'Chính những người đó, lấy lương trước khi đi học', 'Những người đã tốt nghiệp đại học ở cùng thành phố'], 'Người nộp đơn đều có cùng ý muốn, chỉ khác nhau ở lá thăm. Lương trước khi học thì chưa tính kinh tế chung đã đổi.'),
    num('Thành phố A thêm đèn đường: trộm giảm từ 500 xuống 400 vụ. Thành phố B tương tự, không thêm đèn: từ 480 xuống 430. Đèn làm giảm bao nhiêu vụ? (ghi số dương)', -didOf(500, 400, 480, 430), 'vụ', 'A giảm 100, B giảm 50 mà chẳng cần đèn. Phần do đèn là 50.'),
    num('Dùng số của Card và Krueger: quán ở New Jersey từ 20,44 lên 21,03 người, ở Pennsylvania từ 23,33 xuống 21,17. Nếu New Jersey thay đổi y như Pennsylvania thì cuối năm còn bao nhiêu người mỗi quán?', CK.nj0 + CK.pa1 - CK.pa0, 'người', '20,44 − 2,16. Đây là phản thực mà cách “khác biệt trong khác biệt” dùng.', 0.02),
    mcq('Tháng 4/1992 New Jersey tăng lương tối thiểu, Pennsylvania thì không, và người ta so mức thay đổi việc làm ở hai bang. Điều gì, nếu đúng, làm hỏng cách so này nặng nhất?', 'Cùng năm đó chỉ Pennsylvania có một nhà máy lớn đóng cửa', ['Trước khi có luật, quán ở Pennsylvania đã đông người hơn', 'Quán ở hai bang bán cùng loại bánh, cùng các chuỗi', 'Cả hai bang cùng rơi vào suy thoái như nhau năm 1992'], 'Cách này cần hai bang **thay đổi** như nhau nếu không có luật. Cú sốc riêng một bang phá điều đó. Chênh sẵn từ đầu hay suy thoái chung thì đã được trừ đi.'),
    mcq('London 1854: John Snow so số người chết vì dịch tả giữa nhà dùng nước của hai công ty. Vì sao việc nhà giàu, nhà nghèo đều có trong cả hai nhóm lại quan trọng?', 'Vì như thế chênh lệch số người chết khó mà do giàu nghèo', ['Vì như thế ông có đủ số nhà để đếm cho tròn 10.000', 'Vì như thế ai cũng đồng ý trả lời các câu hỏi của ông', 'Vì như thế chứng tỏ người giàu không bao giờ mắc bệnh tả'], 'Hai nhóm giống nhau về giàu nghèo thì giàu nghèo không giải thích được khác biệt. Còn lại nguồn nước.'),
    num('London 1854: nhà dùng nước Lambeth có 37 ca chết vì dịch tả trên 10.000 nhà, nhà dùng nước Southwark & Vauxhall có 315. Gấp khoảng mấy lần? (làm tròn 1 chữ số)', 315 / 37, 'lần', '315 ÷ 37 ≈ 8,5.', 0.06),
    mcq('Xếp bằng chứng từ mạnh tới yếu cho câu “uống vitamin D giúp ít bị cúm”.', 'Bốc thăm 5.000 người → so người uống với người không → chuyện một người bạn', ['Chuyện một người bạn → bốc thăm 5.000 người → so người uống với người không', 'So người uống với người không → bốc thăm 5.000 người → chuyện một người bạn', 'So người uống với người không → chuyện một người bạn → bốc thăm 5.000 người'], 'Bốc thăm làm hai nhóm giống nhau. Người tự uống vitamin thường cũng chăm sức khoẻ hơn. Một người bạn thì không có gì để so.'),
    multi('Bang Oregon bốc thăm ai được bảo hiểm y tế rồi so hai nhóm. Vì sao kết quả ở đó chưa chắc đúng cho cả nước Mỹ?', ['Người ở Oregon có thể khác người ở bang khác', 'Bác sĩ và bệnh viện ở nơi khác có thể thiếu hơn'], ['Người trúng và người trượt vốn đã khác nhau từ đầu', 'Bốc thăm thì không bao giờ nói được về nguyên nhân'], 'Bốc thăm trả lời tốt câu “ở đây có tác động không?”. Còn “nơi khác có vậy không?” là câu hỏi riêng về phạm vi áp dụng.'),
    mcq('Năm 1980, 125.000 người Cuba tới Miami. Card thấy lương thợ ít kỹ năng không đổi, Borjas thấy lương giảm mạnh. Đọc thế nào cho đúng?', 'Kết quả tuỳ vào chọn nhóm nào để đo và nơi nào để so', ['Một trong hai người chắc chắn đã bịa số liệu', 'Nghiên cứu kinh tế không bao giờ nói được điều gì', 'Bài mới hơn thì luôn đúng hơn bài cũ, nên tin Borjas'], 'Hai bên dùng nhóm đo khác nhau. Khi kết quả nhạy với lựa chọn đó, ta nên bớt chắc chắn, không phải vứt đi.'),
  ],
  study: { title: 'Bữa sáng miễn phí', story: 'Bang giả định cho 100 trường phát bữa sáng miễn phí từ tháng 9. Đó là các trường có điểm thấp nhất. Cuối năm điểm toán trung bình ở 100 trường này tăng từ 60 lên 66. Các trường còn lại tăng từ 72 lên 75.', steps: [
    num('Nếu chỉ so trước và sau, bữa sáng “làm tăng” bao nhiêu điểm?', 66 - 60, 'điểm', '66 − 60.'),
    num('Dùng khác biệt trong khác biệt thì tác động là bao nhiêu?', didOf(60, 66, 72, 75), 'điểm', '(66 − 60) − (75 − 72) = 3. Đằng nào điểm cũng tăng 3.'),
    mcq('Vì sao ngay cả con số 3 này cũng có thể quá cao?', 'Trường được chọn vì điểm thấp nhất, nên một phần tự hồi lại', ['Vì hai nhóm trường có điểm khác nhau ngay từ đầu năm', 'Vì học sinh ở các trường khác không hề được ăn sáng', 'Vì điểm toán không phải là cách duy nhất để đo việc học của trẻ'], 'Đây là hồi quy về trung bình (chương 4). Điểm chênh sẵn từ đầu thì cách tính này đã trừ được.'),
    mcq('Bang muốn mở rộng thêm 100 trường, nhưng năm nay chỉ đủ tiền cho 50. Làm sao để học được nhiều nhất?', 'Bốc thăm 50 trường làm trước, 50 trường làm năm sau', ['Chọn 50 trường điểm thấp nhất để giúp nơi cần nhất', 'Để trường nào muốn thì tự đăng ký, ai nhanh thì được', 'Chọn 50 trường gần thủ phủ để tiện đi kiểm tra'], 'Bốc thăm làm hai nhóm giống nhau, mà cuối cùng trường nào cũng được. Tự đăng ký thì trường nhiệt tình vốn đã khác.'),
    mcq('Bốc thăm cho thấy điểm tăng 2, và học sinh bớt nghỉ học. Câu kết luận nào vừa đúng mức?', 'Ở bang này, bữa sáng miễn phí làm điểm toán tăng khoảng 2 điểm', ['Ở mọi nơi trên thế giới, ăn sáng làm điểm toán tăng đúng 2 điểm', 'Bữa sáng miễn phí liên quan tới điểm toán, nhưng chưa rõ gì hơn', 'Mọi bang nên phát bữa sáng miễn phí ngay từ năm học tới'], 'Bốc thăm cho phép nói “làm tăng”, nhưng chỉ ở nơi đã thử. Còn “nên” thì phải tính cả chi phí và mục tiêu.'),
  ] },
  terms: [
    ['Yếu tố gây nhiễu', 'Confounder', 'Điều thứ ba gây ra cả hai điều đang xét, làm ta tưởng chúng gây ra nhau.'],
    ['Phản thực', 'Counterfactual', 'Chuyện lẽ ra đã xảy ra nếu không có việc đang xét.'],
    ['Thử nghiệm bốc thăm', 'Randomised controlled trial (RCT)', 'Bốc thăm ai được, ai chưa, rồi so hai nhóm.'],
    ['Thí nghiệm tự nhiên', 'Natural experiment', 'Hoàn cảnh ngoài đời chia người ta gần như ngẫu nhiên.'],
    ['Khác biệt trong khác biệt', 'Difference-in-differences', 'Thay đổi ở nơi có luật trừ thay đổi ở nơi không có luật.'],
    ['Phạm vi áp dụng', 'External validity', 'Kết quả ở nơi này còn đúng ở nơi khác tới đâu.'],
  ],
});
