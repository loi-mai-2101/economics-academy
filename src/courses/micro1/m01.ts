import { defineModule, bars, dir, ex, f, lab, list, mcq, multi, num, p, table, warn } from '../../dsl';

export default defineModule({
  id: 1, title: 'Tư duy như nhà kinh tế', refs: 'MIT 14.01: bài 1 · CORE Econ: chương 2–3',
  goal: 'Tính được giá thật của một lựa chọn và biết khi nào nên dừng.',
  lessons: [
    { title: 'Khan hiếm và chi phí cơ hội', idea: 'Giá thật của một lựa chọn là tất cả những gì bạn phải bỏ để có nó.', blocks: [
      p('Thời gian, tiền và đất đều có hạn, còn mong muốn thì không. Vì **khan hiếm**, chọn cái này là bỏ cái kia.'),
      f('Chi phí cơ hội = tiền phải trả + giá trị phương án tốt nhất bị bỏ'),
      ex('Anna nghỉ việc lương $40.000 để học thạc sĩ một năm, học phí $25.000. Chi phí thật là 25.000 + 40.000 = **$65.000**.'),
      bars('Chi phí thật của năm học', '$', [['Lương bỏ lỡ', 40000], ['Học phí', 25000]]),
      warn('Đừng cộng tiền ăn ở nếu đi làm hay đi học đều phải trả như nhau. Chỉ tính phần **chênh lệch**.'),
    ] },
    { title: 'Nghĩ ở mức biên', idea: 'Đừng hỏi "làm hay không", hãy hỏi "thêm một chút nữa có đáng không".', blocks: [
      p('**Lợi ích biên** (MB) là phần được thêm từ đơn vị kế tiếp. **Chi phí biên** (MC) là phần mất thêm.'),
      f('Làm tiếp khi MB > MC · Dừng ở chỗ MB = MC'),
      bars('Điểm được thêm từ mỗi giờ ôn thi', 'điểm', [['Giờ thứ 1', 15], ['Giờ thứ 2', 9], ['Giờ thứ 3', 4]], ['Giờ nghỉ đáng 6 điểm', 6]),
      p('Vạch đứt là cái giá của mỗi giờ: nghỉ ngơi cũng đáng 6 điểm với bạn. Giờ 1 và 2 được nhiều hơn mất nên học. Giờ 3 thì không, nên nghỉ.'),
      warn('**Chi phí chìm** là tiền đã mất, không lấy lại được. Vé phim dở đã mua rồi thì đừng tính vào quyết định ngồi xem tiếp.'),
    ] },
    { title: 'Đường giới hạn khả năng sản xuất', idea: 'Một nền kinh tế cũng phải đánh đổi, và cái giá tăng dần.', blocks: [
      p('**PPF** là đường ranh: dùng hết đất, người, máy thì làm được nhiều nhất bao nhiêu gạo và điện thoại.'),
      list('**Trên đường**: dùng hết nguồn lực, hiệu quả', '**Bên trong**: còn lãng phí', '**Bên ngoài**: chưa làm được'),
      lab('ppf'),
      p('Đường cong ra ngoài vì nguồn lực không giống nhau: đất trồng lúa tốt lại dở khi làm nhà máy. Càng dồn cho gạo, bạn càng phải dùng đất kém hợp, nên mỗi tấn gạo thêm phải bỏ nhiều điện thoại hơn.'),
    ] },
    { title: 'Khuyến khích và mô hình', idea: 'Con người phản ứng với lợi ích và chi phí. Mô hình giúp đoán họ phản ứng thế nào.', blocks: [
      p('**Khuyến khích** là thứ làm lợi ích hoặc chi phí thay đổi: giá, thuế, thưởng, phạt.'),
      p('**Mô hình** giống bản đồ: bỏ bớt chi tiết để thấy đường. **Ceteris paribus** nghĩa là đổi một thứ, giữ nguyên các thứ khác.'),
      table(['Loại câu', 'Ví dụ', 'Kiểm bằng'], ['**Thực chứng** (là gì)', 'Tăng thuế thuốc lá làm giảm lượng hút', 'Dữ liệu'], ['**Chuẩn tắc** (nên thế nào)', 'Nhà nước nên tăng thuế thuốc lá', 'Giá trị, quan điểm']),
    ] },
  ],
  quiz: [
    mcq('Bạn được tặng vé hoà nhạc, bán lại được $50. Chi phí cơ hội của việc đi xem ít nhất là bao nhiêu?', '$50', ['$0, vì vé được tặng', 'Giá gốc in trên vé', 'Không thể xác định'], 'Đi xem là bỏ qua $50 tiền bán vé, dù bạn không trả đồng nào để có vé.'),
    num('Ben bỏ việc lương $3.000/tháng để đi du lịch 2 tháng, tốn thêm $1.500 tiền vé và khách sạn. Chi phí cơ hội?', 3000 * 2 + 1500, '$', '2 tháng lương (6.000) cộng 1.500 chi thêm.'),
    mcq('Bạn đã trả $20 cho bữa buffet và đã no căng. Có nên ăn thêm đĩa nữa cho "đáng tiền"?', 'Không, $20 là chi phí chìm', ['Có, để giảm giá mỗi đĩa', 'Có, vì chi phí biên bằng 0', 'Có, nếu giá buffet đắt'], 'Tiền đã trả không lấy lại được. Chỉ so lợi ích và khó chịu của đĩa kế tiếp.'),
    mcq('Một điểm nằm bên trong đường PPF cho biết điều gì?', 'Nguồn lực đang bị bỏ phí', ['Công nghệ vừa tiến bộ', 'Mức đó chưa thể đạt tới', 'Hai hàng hoá có giá bằng nhau'], 'Từ bên trong, có thể tăng cả hai mặt hàng mà không phải bỏ gì.'),
    mcq('Vì sao PPF thường cong ra ngoài?', 'Nguồn lực không hợp như nhau với mọi việc', ['Người tiêu dùng thích sự đa dạng', 'Giá hàng hoá luôn tăng theo năm', 'Dân số tăng theo thời gian'], 'Nguồn lực hợp nhất được chuyển trước, sau đó phải dùng loại kém hợp hơn, nên chi phí cơ hội tăng.'),
    multi('Câu nào là nhận định thực chứng?', ['Tăng giá xăng làm người ta lái xe ít đi', 'Lương tối thiểu tăng làm giảm việc làm của thanh niên'], ['Chính phủ nên đánh thuế người giàu nhiều hơn', 'Giá thuê nhà hiện nay là bất công'], 'Câu thực chứng có thể kiểm bằng dữ liệu, kể cả khi nó sai. Câu có "nên", "bất công" là chuẩn tắc.'),
    num('Giờ làm thêm thứ nhất, hai, ba, bốn cho Anna lợi ích $30, $24, $18, $12. Mỗi giờ nghỉ đáng $20 với Anna. Anna nên làm mấy giờ?', [30, 24, 18, 12].filter((b) => b > 20).length, 'giờ', 'Giờ 1 và 2 có lợi ích biên trên 20. Giờ 3 chỉ được 18 nên dừng.'),
    dir('Trên PPF gạo – điện thoại, công nghệ làm điện thoại tốt lên. Mức tối đa có thể làm của mỗi thứ (khi dồn hết cho nó) đổi thế nào?', [['Điện thoại tối đa', 'up'], ['Gạo tối đa', 'same']], 'Đường chỉ kéo giãn về phía điện thoại. Dồn hết cho gạo thì công nghệ điện thoại không giúp gì.'),
  ],
  study: { title: 'Mở tiệm hay đi làm?', story: 'Ben có việc lương $50.000/năm và $100.000 gửi ngân hàng lãi 4%/năm. Ben định rút hết tiền mở tiệm cà phê. Dự kiến doanh thu $160.000, tiền thuê nhà, nguyên liệu, nhân viên $100.000 mỗi năm.', steps: [
    num('Lợi nhuận kế toán mỗi năm (doanh thu trừ tiền thực chi)?', 160000 - 100000, '$', '160.000 − 100.000.'),
    num('Chi phí ẩn mỗi năm (lương và tiền lãi bị bỏ)?', 50000 + 100000 * 0.04, '$', '50.000 lương + 4.000 tiền lãi.'),
    num('Lợi nhuận kinh tế?', 160000 - 100000 - 54000, '$', '60.000 − 54.000. Vẫn dương nên mở tiệm nhỉnh hơn phương án cũ.'),
    mcq('Nếu lương ở chỗ làm cũ tăng lên $60.000, Ben nên làm gì (chỉ xét tiền)?', 'Ở lại, vì lợi nhuận kinh tế âm', ['Mở tiệm, vì vẫn lãi $60.000', 'Mở tiệm, vì doanh thu không đổi', 'Không khác gì nhau'], 'Chi phí ẩn thành 64.000, lợi nhuận kinh tế là −4.000.'),
  ] },
  terms: [
    ['Khan hiếm', 'Scarcity', 'Nguồn lực có hạn so với mong muốn.'],
    ['Chi phí cơ hội', 'Opportunity cost', 'Mọi thứ phải bỏ để chọn: tiền trả thêm cộng giá trị phương án tốt nhất bị bỏ qua.'],
    ['Chi phí chìm', 'Sunk cost', 'Chi phí đã mất, không thu hồi được, nên không tính khi quyết định tiếp.'],
    ['Lợi ích biên', 'Marginal benefit (MB)', 'Lợi ích thêm từ một đơn vị nữa.'],
    ['Đường giới hạn khả năng sản xuất', 'Production possibility frontier (PPF)', 'Các tổ hợp sản lượng tối đa khi dùng hết nguồn lực.'],
    ['Các yếu tố khác không đổi', 'Ceteris paribus', 'Chỉ đổi một yếu tố để xem tác động riêng của nó.'],
  ],
});
