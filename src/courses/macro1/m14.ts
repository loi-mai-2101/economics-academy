import { defineModule, dir, ex, flow, lab, list, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { room, taylor } from './model';

export default defineModule({
  id: 14, title: 'Ghép tất cả lại', refs: 'MIT 14.02: cả khoá, bài 1–25 · CORE Econ Macro: mục 2.12, 4.10–4.11, 5.15, 10.14',
  goal: 'Đọc một tin kinh tế, chọn đúng mô hình, và biết chỗ nào chuyên gia còn cãi nhau.',
  lessons: [
    { title: 'Vì sao khó biết ai đúng', idea: 'Không ai cho cả nước Mỹ suy thoái hai lần để so sánh được.', blocks: [
      ex('Năm 2009 Mỹ chi mạnh để kích kinh tế, vậy mà thất nghiệp vẫn lên 10%. Gói đó thất bại? Hay nếu không có nó thì đã là 12%? Ta không nhìn thấy nước Mỹ thứ hai để so.'),
      p('Thống kê đơn giản còn dễ lừa. Người ta hay chi mạnh **đúng lúc** kinh tế xấu, nên nhìn số liệu thô sẽ thấy "chi nhiều đi cùng suy thoái". Giống như thấy xe cứu hoả đi cùng đám cháy rồi kết luận xe gây ra cháy.'),
      list('Tìm lúc chính sách đổi vì lý do **không dính** tới kinh tế, như chi quân sự do chiến tranh', 'So hai vùng giống nhau mà chỉ một nơi nhận tiền', 'Dựng mô hình trên máy, thử lại quá khứ, xem có khớp không'),
      p('Cách nào cũng có chỗ yếu. Vì vậy câu trả lời trung thực thường là một **khoảng**, không phải một con số.'),
    ] },
    { title: 'Các phe đã cãi nhau những gì', idea: 'Mỗi trường phái lớn lên từ một cuộc khủng hoảng mà lý thuyết cũ không giải thích được.', blocks: [
      table(['Khi nào', 'Ai', 'Ý chính'], ['Trước 1930', 'Cổ điển', 'Giá và lương tự chỉnh, thị trường tự lành'], ['1936', 'Keynes', 'Chỉnh quá chậm; chi tiêu sụp thì nhà nước nên bù vào'], ['Thập niên 1960', 'Friedman, Phelps', 'Kỳ vọng làm dịch đường Phillips; tiền tệ rất quan trọng'], ['Thập niên 1970–80', 'Lucas, Kydland, Prescott', 'Dân nhìn trước và đổi cách làm khi luật đổi'], ['Từ thập niên 1980', 'Keynes mới', 'Ghép lại: dân nhìn trước, nhưng giá và lương vẫn cứng']),
      p('Bạn đã học cả hai phía mà không để ý. Chương 4–6 là Keynes: giá đứng yên, chi tiêu quyết định. Chương 3 và 10–11 gần với cổ điển: về lâu dài, cạnh tranh, vốn và công nghệ quyết định. Chương 7–8 nối hai bên.'),
      warn('**Phê phán Lucas**: đừng lấy thói quen cũ của dân để đoán tác động của luật mới. Luật mới làm chính thói quen đó thay đổi. Đường Phillips dịch chuyển là ví dụ kinh điển.'),
    ] },
    { title: 'Chỗ đồng ý, chỗ còn cãi', idea: 'Phần lớn nhà kinh tế cãi nhau về bao nhiêu và khi nào, ít khi về hướng nào.', blocks: [
      table(['Khá đồng ý', 'Còn tranh luận'], ['Tăng lãi suất làm lạm phát giảm, có độ trễ', 'Giảm bao nhiêu, sau bao lâu, tốn bao nhiêu việc làm'], ['Chi công kích được kinh tế khi suy thoái sâu', 'Số nhân nhỏ hơn hay lớn hơn 1'], ['Không đổi mãi lạm phát lấy việc làm được', 'Mức thất nghiệp tự nhiên hôm nay là bao nhiêu'], ['Dài hạn, công nghệ và thể chế quyết định mức sống', 'Làm sao để một nước cụ thể có được chúng'], ['Siêu lạm phát đến từ in tiền để bù ngân sách', 'Nợ công cao tới đâu thì nguy hiểm']),
      p('Có những bất đồng không phải về sự thật mà về **giá trị**. Thêm 1 điểm lạm phát để cứu 300.000 việc làm có đáng không? Kinh tế học cho biết cái giá, không quyết hộ bạn.'),
    ] },
    { title: 'Phòng điều hành', idea: 'Chẩn đoán trước, kéo cần sau.', blocks: [
      flow(['eye', 'Nhìn', 'thất nghiệp, lạm phát'], ['ask', 'Chẩn đoán', 'cầu, cung hay tiềm năng?'], ['tool', 'Chọn công cụ', 'lãi suất, ngân sách'], ['clock', 'Chờ', 'tác động có độ trễ'], ['loop', 'Xem lại']),
      lab('room'),
      p('Để ý tình huống giá dầu: có hai công cụ mà vẫn không vào được ô xanh. Cả hai công cụ đều chỉ đẩy **chi tiêu**, nên chấm chỉ trượt dọc một đường. Muốn dịch đường đó phải sửa phía cung hoặc kỳ vọng.'),
      p('Tình huống công nghệ thì ngược lại: sản lượng tiềm năng tăng, nên phải **hạ** lãi suất để chi tiêu theo kịp. Không làm gì thì thất nghiệp tăng giữa lúc có tin vui.'),
    ] },
    { title: 'Đọc tin như nhà kinh tế', idea: 'Gặp tin nào cũng hỏi ba câu: ngắn hay dài hạn, cầu hay cung, thực hay danh nghĩa.', blocks: [
      table(['Tin', 'Mở mô hình nào'], ['"Fed tăng lãi suất 0,25 điểm"', 'IS–LM–PC (chương 6–8), tỷ giá (chương 12)'], ['"Lương tăng 5%"', 'Trừ lạm phát trước (chương 2), rồi hỏi đường Phillips (chương 7)'], ['"Nợ công vượt 120% GDP"', 'So r với g (chương 9)'], ['"Nước X tăng trưởng 8%"', 'Đang đuổi kịp hay đang dẫn đầu? (chương 10–11)'], ['"Đô la lên cao nhất ba năm"', 'Lãi suất hai bên và kỳ vọng (chương 12)'], ['"Ngân hàng Y vỡ nợ"', 'Đòn bẩy, rút tiền hàng loạt (chương 5, 13)']),
      steps('Thử với tin: "Kinh tế Mỹ thêm việc làm nhiều hơn dự đoán, chứng khoán giảm". Vì sao tin vui mà giá giảm?', 'Việc làm nhiều: thất nghiệp thấp, đường Phillips nói lạm phát sẽ khó hạ.', 'Fed theo quy tắc kiểu Taylor sẽ giữ lãi suất cao lâu hơn.', 'Lãi suất cao thì tiền mai sau quy về hôm nay ít hơn: giá cổ phiếu **giảm**.'),
      p('Nếu bạn vừa đi hết ba bước đó mà không bị lạc, bạn đã học xong vĩ mô nhập môn. Vĩ mô 2 sẽ xây lại những mô hình này từ quyết định của từng người và từng hãng.'),
    ] },
  ],
  quiz: [
    mcq('Số liệu cho thấy nước nào chi công nhiều thì năm đó tăng trưởng thấp. Kết luận nào thận trọng nhất?', 'Có thể suy thoái làm chính phủ chi nhiều, chưa rõ chiều nào', ['Chi công chắc chắn làm kinh tế chậm lại, nên phải cắt ngay', 'Chi công không có tác động nào tới tăng trưởng của một nước', 'Tăng trưởng thấp luôn do chính phủ quản lý ngân sách kém'], 'Đi cùng nhau không có nghĩa là gây ra nhau. Ở đây nguyên nhân có thể chạy ngược.'),
    mcq('Lạm phát 7%, thất nghiệp 3,5% trong khi mức tự nhiên khoảng 4,5%. Chẩn đoán?', 'Chi tiêu quá nóng', ['Chi tiêu quá yếu', 'Chỉ có cú sốc cung xấu', 'Sản lượng tiềm năng vừa tăng mạnh'], 'Lạm phát cao và thất nghiệp thấp cùng lúc là dấu của phía cầu. Có thể kèm cú sốc cung, nhưng riêng nó thì không làm thất nghiệp thấp.'),
    mcq('Lạm phát 7%, thất nghiệp 8% trong khi mức tự nhiên khoảng 5%. Chẩn đoán?', 'Có cú sốc cung, hoặc kỳ vọng lạm phát đang cao', ['Chi tiêu quá nóng so với sức của nền kinh tế', 'Công nghệ vừa tiến bộ nhanh hơn dự kiến', 'Lãi suất đang quá thấp nên hãng thuê quá nhiều'], 'Kinh tế đã nguội mà giá vẫn tăng, vậy đường Phillips phải đang nằm cao.'),
    dir('Trí tuệ nhân tạo làm năng suất tăng mạnh, chi tiêu chưa kịp tăng theo.', [['Sản lượng tiềm năng', 'up'], ['Lạm phát', 'down'], ['Lãi suất hợp lý theo quy tắc Taylor', 'down']], 'Sức làm ra tăng nhanh hơn sức mua, khoảng cách sản lượng thành âm, giá dịu đi.'),
    num('Lạm phát 3%, sản lượng cao hơn tiềm năng 2%. Lãi suất theo Taylor: i = π + 2 + ½(π − 2) + ½ × khoảng cách?', taylor(3, 2), '%', '3 + 2 + 0,5 + 1.'),
    mcq('Phê phán Lucas nói gì?', 'Luật đổi thì cách dân cư xử cũng đổi', ['Dân không bao giờ hiểu chính sách', 'Chính sách tiền tệ luôn mạnh hơn tài khoá', 'Mô hình càng nhiều công thức càng đúng'], 'Vì vậy quan hệ đo từ quá khứ có thể vỡ khi chính phủ dựa vào nó.'),
    multi('Câu nào là bất đồng về giá trị, không phải về sự thật?', ['Nên chịu thêm lạm phát để cứu việc làm không', 'Thế hệ sau có nên gánh nợ vì chúng ta không'], ['Số nhân chi tiêu công năm 2009 là bao nhiêu', 'Tăng lãi suất mất bao lâu thì hạ được lạm phát'], 'Hai câu sau về nguyên tắc có thể đo. Hai câu đầu thì không số liệu nào trả lời hộ.'),
    num('Lương tăng 6%, lạm phát 4%. Lương thực tăng khoảng mấy phần trăm?', 6 - 4, '%', 'Thực ≈ danh nghĩa − lạm phát.', 0.1),
    mcq('Báo: "GDP nước X tăng 9% năm nay". Câu hỏi nào nên hỏi đầu tiên?', 'Đó là tăng thực hay danh nghĩa?', ['Nước X có bao nhiêu ngân hàng?', 'Nước X xuất khẩu sang những đâu?', 'Thống đốc của nước X là ai?'], 'Nếu giá tăng 8% thì 9% danh nghĩa chỉ còn khoảng 1% thực.'),
    dir('Ngân hàng trung ương Mỹ hạ lãi suất, các nước khác giữ nguyên. Trong một, hai năm tới:', [['Đô la', 'down'], ['Đầu tư ở Mỹ', 'up'], ['Lạm phát ở Mỹ', 'up']], 'Hai cửa cùng mở: vay rẻ hơn và hàng Mỹ rẻ hơn với nước ngoài.'),
    mcq('Muốn thu nhập mỗi người cao gấp đôi sau một thế hệ, chính sách nào đáng quan tâm nhất?', 'Giáo dục, nghiên cứu, luật lệ đáng tin', ['Giữ lãi suất dưới mức trung lập', 'Tăng chi tiêu công đều mỗi năm', 'Phá giá đồng tiền để xuất khẩu'], 'Ba cách sau đẩy chi tiêu ngắn hạn. Đường dài do công nghệ và thể chế.'),
  ],
  study: { title: 'Bản tin sáng của Norland', story: 'Norland: sản lượng tiềm năng 1.000 tỷ, thất nghiệp tự nhiên 5%, mục tiêu lạm phát 2%, lãi suất đang 4%. Lãi suất đổi 1 điểm làm Y đổi 25 tỷ ngược chiều. Số nhân 2,5. Sáng nay có tin: dân lo sợ, cắt chi tiêu 12 tỷ. Kỳ vọng lạm phát vẫn neo ở 2%.', steps: [
    num('Nếu không làm gì, Y về đâu?', room('panic', 4, 0).Y, 'tỷ $', '1.000 − 12 × 2,5.'),
    num('Thất nghiệp khi đó? (hụt 2% sản lượng thì thêm 1 điểm)', room('panic', 4, 0).u, '%', 'Hụt 3% thì thêm 1,5 điểm.'),
    num('Lạm phát khi đó? π = πᵉ + ½ × khoảng cách', room('panic', 4, 0).pi, '%', '2 − ½ × 3.'),
    num('Chỉ dùng lãi suất thì phải đặt ở mức nào để Y về 1.000?', 4 - 30 / 25, '%', 'Cần nâng 30, mỗi điểm được 25: hạ 1,2 điểm.'),
    mcq('Thống đốc hạ lãi suất đủ mức. Tuần sau báo viết: "Cắt lãi suất vô ích, thất nghiệp vẫn cao". Nhận xét?', 'Quá sớm: lãi suất cần nhiều tháng mới ngấm', ['Đúng: hạ lãi suất không bao giờ tạo việc làm', 'Đúng: phải tăng lãi suất mới giảm thất nghiệp', 'Sai: thất nghiệp không liên quan tới lãi suất'], 'Hãng cần thời gian để vay, xây và tuyển người. Vì vậy phải lái theo dự báo.'),
  ] },
  terms: [
    ['Trường phái Keynes', 'Keynesian economics', 'Giá và lương chỉnh chậm, nên chi tiêu sụp thì kinh tế có thể kẹt lâu.'],
    ['Trường phái cổ điển', 'Classical economics', 'Giá linh hoạt đưa kinh tế về mức tiềm năng.'],
    ['Keynes mới', 'New Keynesian economics', 'Người dân nhìn trước, nhưng giá và lương vẫn cứng trong ngắn hạn.'],
    ['Phê phán Lucas', 'Lucas critique', 'Quan hệ đo từ quá khứ có thể đổi khi chính sách đổi.'],
    ['Nhân quả ngược', 'Reverse causality', 'Tưởng A gây ra B, thật ra B gây ra A.'],
  ],
});
