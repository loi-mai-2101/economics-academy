import { defineModule, bars, dir, ex, lab, list, mcq, multi, num, p, table, warn } from '../../dsl';

export default defineModule({
  id: 9, title: 'Độc quyền nhóm và trò chơi', refs: 'MIT 14.01: bài 13–14 · CORE Econ: chương 4',
  goal: 'Đọc bảng lợi ích, tìm cân bằng Nash và hiểu vì sao bắt tay hay đổ vỡ.',
  lessons: [
    { title: 'Vài hãng nhìn nhau', idea: 'Khi chỉ có vài hãng, quyết định của bạn phụ thuộc vào quyết định của họ.', blocks: [
      table(['Thị trường', 'Số hãng', 'Sản phẩm', 'Ví dụ'], ['Cạnh tranh hoàn hảo', 'Rất nhiều', 'Giống nhau', 'Lúa mì'], ['Cạnh tranh độc quyền', 'Nhiều', 'Khác nhau chút', 'Nhà hàng'], ['Độc quyền nhóm', 'Vài', 'Giống hoặc khác', 'Hãng bay, ô tô'], ['Độc quyền', 'Một', 'Không thay được', 'Nước máy']),
      p('**Lý thuyết trò chơi** cần ba thứ: **người chơi**, **lựa chọn**, **phần thưởng**.'),
    ] },
    { title: 'Cân bằng Nash', idea: 'Cân bằng Nash là thế mà không ai muốn đổi một mình.', blocks: [
      list('Bước 1: giả sử B chọn cột 1, A nên chọn gì?', 'Bước 2: lặp lại với cột 2', 'Bước 3: đổi vai cho B', 'Ô nào cả hai đều "không muốn đổi" là cân bằng Nash'),
      lab('game'),
      p('**Chiến lược trội** là lựa chọn tốt nhất bất kể người kia làm gì. Không phải trò nào cũng có, và một trò có thể có hai cân bằng Nash.'),
    ] },
    { title: 'Thế lưỡng nan của tù nhân', idea: 'Ai cũng khôn cho mình, kết quả lại tệ cho cả nhóm.', blocks: [
      p('Hai hãng bay cùng giữ giá thì cùng lãi 8. Nhưng hãng kia giữ hay giảm giá thì mình giảm giá vẫn lãi hơn. Cả hai cùng nghĩ vậy, cùng giảm, và cùng rơi về 4.'),
      p('Chạy đua quảng cáo, chạy đua vũ trang, đánh bắt cá quá mức đều có cấu trúc này.'),
      p('Lối ra thứ nhất là gặp nhau **nhiều lần**: ai bội tín thì lần sau bị trả đũa. Với việc hợp pháp, như giữ nguồn cá, có thể dùng thêm **hợp đồng** hoặc **luật**.'),
      warn('Cartel hay vỡ vì mỗi thành viên đều muốn lén bán thêm. Ở Mỹ và Anh, thoả thuận ấn định giá còn là **phạm luật**.'),
    ] },
    { title: 'Mô hình Cournot và Bertrand', idea: 'Đua bằng lượng thì còn lãi. Đua bằng giá thì lãi có thể bay sạch.', blocks: [
      ex('Cầu P = 100 − Q, MC = 10. **Cournot**: hai hãng cùng chọn lượng. Hãng 2 bán q₂ thì hãng 1 lãi nhất khi bán q₁ = (90 − q₂)/2: đối thủ bán càng nhiều, mình nên bán càng ít. Giải ra mỗi hãng 30, giá 40.'),
      table(['Mô hình (MC = 10)', 'Tổng lượng', 'Giá'], ['Độc quyền / bắt tay', '45', '55'], ['Cournot 2 hãng', '60', '40'], ['Bertrand, hàng giống nhau', '90', '10']),
      bars('Giá thị trường theo từng cách đua', '$', [['Bắt tay', 55], ['Cournot', 40], ['Bertrand', 10]]),
      p('**Cạnh tranh độc quyền**: ngắn hạn có thể lãi nhờ khác biệt, dài hạn người mới vào làm lãi kinh tế về 0.'),
    ] },
  ],
  quiz: [
    mcq('Cân bằng Nash là gì?', 'Không ai muốn đổi khi người kia giữ nguyên', ['Tổng phần thưởng của hai bên là lớn nhất', 'Hai bên nhận bằng nhau', 'Cả hai có chiến lược trội'], 'Nash có thể tệ cho cả nhóm, như trong thế lưỡng nan của tù nhân.'),
    mcq('Cả hai quảng cáo: mỗi hãng lãi 5. Cả hai không: mỗi hãng 9. Chỉ một hãng quảng cáo: hãng đó 12, hãng kia 2. Kết quả?', 'Cả hai quảng cáo', ['Cả hai không quảng cáo', 'Chỉ một hãng quảng cáo', 'Không có cân bằng'], 'Quảng cáo luôn hơn: 12 > 9 và 5 > 2.'),
    num('Với số trên, mỗi hãng mất bao nhiêu lãi so với khi bắt tay được?', 9 - 5, 'triệu $', '9 − 5.'),
    mcq('Điều gì giúp hai hãng duy trì hợp tác ngầm?', 'Họ gặp nhau lặp lại, chưa biết khi nào dừng', ['Họ chỉ gặp nhau một lần', 'Có rất nhiều hãng tham gia', 'Giá mỗi hãng đặt ra được giữ kín với nhau'], 'Lặp lại thì có thể trả đũa kẻ phá giá. Đông và mù mờ thì dễ gian lận.'),
    dir('Từ độc quyền chuyển thành Cournot hai hãng:', [['Giá', 'down'], ['Tổng lượng', 'up'], ['Tổng lãi của ngành', 'down']], 'Mỗi hãng bán thêm mà không tính thiệt hại cho hãng kia.'),
    num('Cầu P = 70 − Q, MC = 10, hai hãng Cournot. Mỗi hãng sản xuất? (với cầu P = a − Q, mỗi hãng bán (a − MC) ÷ 3)', (70 - 10) / 3, 'đơn vị', '60 ÷ 3.'),
    num('Giá thị trường trong câu trên?', 70 - 40, '$', 'Tổng lượng 40, giá 70 − 40.'),
    mcq('Hai hãng bán hàng giống hệt, cùng MC, đua bằng giá (Bertrand). Giá cân bằng?', 'Bằng chi phí biên', ['Bằng giá độc quyền', 'Ở giữa độc quyền và MC', 'Bằng 0'], 'Ai cũng muốn thấp hơn người kia một xu, tới khi chạm MC.'),
    multi('Tiệm cà phê trong thành phố lớn là cạnh tranh độc quyền. Điều gì đúng trong dài hạn?', ['Giá cao hơn chi phí biên', 'Lãi kinh tế gần bằng 0'], ['Giá bằng đúng chi phí biên', 'Không ai được mở tiệm mới'], 'Khác biệt cho chút quyền đặt giá, nhưng ra vào tự do bào mòn lãi.'),
    mcq('Hai người đi ngược chiều trên đường hẹp. Cùng tránh phải: ổn. Cùng tránh trái: ổn. Khác nhau: va vào nhau. Có mấy cân bằng Nash (không tính tung đồng xu)?', 'Hai: cùng phải, hoặc cùng trái', ['Một: cùng tránh sang phải', 'Không có cân bằng nào', 'Bốn: ô nào cũng là cân bằng'], 'Ở mỗi thế đó, đổi một mình là va. Không ai có chiến lược trội, nên cần luật đi đường.'),
  ],
  study: { title: 'Hai hãng nước ngầm chung một vùng', story: 'Hai hãng cùng bán nước suối. Cầu: P = 100 − (q₁ + q₂). MC = 10 cho cả hai.', steps: [
    num('Nếu hãng 2 bán 30, phản ứng tốt nhất của hãng 1? (q₁ = (90 − q₂) ÷ 2)', (90 - 30) / 2, 'đơn vị', '60 ÷ 2 = 30. Cả hai cùng 30 nên đây là cân bằng Nash.'),
    num('Lãi mỗi hãng ở cân bằng?', (40 - 10) * 30, '$', 'Giá 40. (40 − 10) × 30.'),
    num('Nếu bắt tay bán tổng 45, chia đôi, lãi mỗi hãng?', ((55 - 10) * 45) / 2, '$', '(55 − 10) × 45 ÷ 2.', 0.5),
    num('Hãng 2 giữ 22,5. Hãng 1 lén bán phản ứng tốt nhất. Hãng 1 bán bao nhiêu?', (90 - 22.5) / 2, 'đơn vị', '(90 − 22,5) ÷ 2. Cao hơn 22,5 nên thoả thuận dễ vỡ.'),
  ] },
  terms: [
    ['Độc quyền nhóm', 'Oligopoly', 'Vài hãng lớn, quyết định phụ thuộc nhau.'],
    ['Cân bằng Nash', 'Nash equilibrium', 'Không ai lợi khi một mình đổi lựa chọn.'],
    ['Chiến lược trội', 'Dominant strategy', 'Tốt nhất bất kể đối thủ làm gì.'],
    ['Thế lưỡng nan của tù nhân', 'Prisoners’ dilemma', 'Lợi riêng dẫn tới kết quả tệ chung.'],
    ['Cartel', 'Cartel', 'Nhóm hãng thoả thuận giá hoặc sản lượng.'],
    ['Cạnh tranh độc quyền', 'Monopolistic competition', 'Nhiều hãng, sản phẩm hơi khác nhau, ra vào tự do.'],
  ],
});
