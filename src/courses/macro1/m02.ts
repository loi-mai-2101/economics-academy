import { bars, defineModule, dir, ex, f, flow, lab, list, mcq, multi, num, p, steps, table, warn } from '../../dsl';

export default defineModule({
  id: 2, title: 'Giá cả và lạm phát', refs: 'MIT 14.02: bài 2 · CORE Econ Macro: mục 1.4, 4.2–4.3',
  goal: 'Tính được lạm phát, và biết ai được ai mất khi giá tăng.',
  lessons: [
    { title: 'Chỉ số giá tiêu dùng', idea: 'Mua đúng một giỏ hàng mỗi tháng, xem giỏ đó đắt lên bao nhiêu.', blocks: [
      ex('Giỏ của một hộ: 10 ổ bánh và 2 bình xăng. Năm ngoái bánh $4, bình xăng $40: giỏ $120. Năm nay bánh $5, bình xăng $41: giỏ $132. Giỏ đắt lên 132 ÷ 120 − 1 = **10%**.'),
      p('Cơ quan thống kê làm đúng như vậy với một giỏ lớn, giống giỏ của hộ thành thị trung bình. Giá của giỏ, quy năm mốc về 100, gọi là **CPI**.'),
      f('Lạm phát = (CPI năm nay ÷ CPI năm ngoái − 1) × 100%'),
      steps('Lạm phát Mỹ tháng 6/2022 là bao nhiêu?', 'CPI tháng 6/2021: 271,7. CPI tháng 6/2022: 296,3.', '296,3 ÷ 271,7 = 1,091.', 'Lạm phát là **9,1%**, cao nhất trong khoảng 40 năm.'),
      warn('Lạm phát giảm từ 9% xuống 3% không có nghĩa là giá giảm. Giá **vẫn tăng**, chỉ tăng chậm hơn. Giá chung thật sự đi xuống thì gọi là **giảm phát**.'),
    ] },
    { title: 'Giỏ của bạn khác giỏ trung bình', idea: 'Cùng một cơn tăng giá, mỗi người thấy một mức lạm phát khác nhau.', blocks: [
      ex('Xăng tăng 20%. Ben lái xe, xăng chiếm 20% tiền tiêu: riêng xăng đẩy lạm phát của Ben lên 0,2 × 20 = **4 điểm**. Anna đi bộ, không mua xăng: 0 điểm. Cộng mọi khoản như vậy là ra lạm phát của mỗi người.'),
      lab('basket'),
      p('Khoản nào chiếm nhiều tiền của bạn thì giá của nó mới làm bạn đau. Nhà nghèo chi phần lớn thu nhập cho nhà ở và đồ ăn, nên đồ ăn tăng giá thì họ khổ hơn nhà giàu.'),
      list('**CPI** tính cả hàng nhập, vì dân có mua. **Chỉ số giảm phát GDP** chỉ tính hàng làm trong nước', '**Lạm phát lõi** bỏ đồ ăn và năng lượng ra, vì hai thứ này lên xuống thất thường, dễ che mất xu hướng'),
    ] },
    { title: 'CPI đo hơi quá', idea: 'Giỏ thì đứng yên, còn người mua thì biết xoay xở.', blocks: [
      table(['Chuyện ngoài đời', 'Vì sao CPI thổi cao lạm phát'], ['Thịt bò đắt, người ta chuyển sang gà', 'Giỏ cũ vẫn tính như mua bò'], ['Điện thoại mới giá như cũ nhưng tốt hơn', 'Tiền mua được nhiều hơn mà giá ghi trên nhãn vẫn vậy'], ['Món mới xuất hiện', 'Vào giỏ trễ, bỏ lỡ lúc nó rẻ đi nhanh nhất']),
      p('Năm 1996, uỷ ban Boskin ở Mỹ ước tính CPI đo quá khoảng **1,1 điểm phần trăm** mỗi năm. Từ đó cách tính đã được sửa nhiều lần, như cập nhật giỏ thường xuyên hơn.'),
      p('Chuyện này đáng tiền: lương hưu của hàng chục triệu người Mỹ được tăng theo CPI. Đo quá 1 điểm thì chính phủ trả dư 1% mỗi năm, cộng dồn.'),
    ] },
    { title: 'Lạm phát hại ai', idea: 'Lạm phát bất ngờ lặng lẽ lấy tiền của người cho vay đưa cho người đi vay.', blocks: [
      ex('Anna cho Ben vay $1.000, một năm sau Ben trả $1.050. Nếu giá tăng 2%, Anna mua được thêm khoảng 3% hàng. Nếu giá tăng 8%, $1.050 mua được **ít hơn** $1.000 hồi đầu: Anna lỗ, Ben hời.'),
      f('Lãi suất thực ≈ lãi suất danh nghĩa − lạm phát', 'viết tắt: r ≈ i − π'),
      p('**Lãi suất danh nghĩa** (i) là con số ghi trong hợp đồng. **Lãi suất thực** (r) cho biết bạn mua được thêm bao nhiêu hàng. Lúc ký chưa biết giá sẽ ra sao, nên người ta dựa vào lạm phát dự đoán: r ≈ i − πᵉ.'),
      table(['Ai', 'Khi giá tăng nhanh hơn dự đoán'], ['Người vay lãi cố định', 'Được lợi: trả bằng đồng tiền mất giá'], ['Người cho vay, người gửi tiết kiệm', 'Thiệt'], ['Người có lương hưu cố định', 'Thiệt'], ['Chính phủ nợ nhiều', 'Được lợi']),
    ] },
    { title: 'Vì sao nhắm 2% mà không phải 0%', idea: 'Lạm phát cao thì hại, nhưng bằng 0 cũng nguy hiểm vì dễ trượt xuống giảm phát.', blocks: [
      p('Nếu mọi giá và lương cùng tăng 2%, đều đặn và ai cũng biết trước, thì gần như không ai thiệt. Cái hại lớn đến từ lạm phát **cao** và **thất thường**: hãng không biết đặt giá bao nhiêu, dân không biết để dành bao nhiêu, và ai cũng tốn công đổi bảng giá, giữ ít tiền mặt.'),
      flow(['down', 'Giá giảm'], ['clock', 'Dân chờ', 'mai còn rẻ hơn'], ['store', 'Hãng ế hàng', 'cắt lương, cắt người'], ['alert', 'Nợ nặng thêm', 'lương giảm, nợ vẫn vậy']),
      p('Giảm phát dễ tự nuôi chính nó, nên các ngân hàng trung ương chừa một khoảng đệm. Fed (Mỹ) công bố mục tiêu 2% từ 2012. Ngân hàng Anh cũng nhắm 2%.'),
      bars('Lạm phát Mỹ, trung bình cả năm', '%', [['1980', 13.5], ['2015', 0.1], ['2019', 1.8], ['2022', 8.0], ['2024', 2.9]], ['mục tiêu 2%', 2]),
      p('Vài nhà kinh tế, như Olivier Blanchard, đề nghị nâng mục tiêu lên 3–4% để có nhiều chỗ hạ lãi suất hơn khi khủng hoảng. Chuyện này vẫn đang tranh luận.'),
    ] },
  ],
  quiz: [
    num('Giỏ hàng năm ngoái giá $250, năm nay $265. Lạm phát?', (265 / 250 - 1) * 100, '%', '265 ÷ 250 = 1,06.'),
    num('CPI là 120 năm ngoái và 126 năm nay. Lạm phát?', (126 / 120 - 1) * 100, '%', '126 ÷ 120 = 1,05. Đừng lấy 126 − 120 = 6: đó là điểm của chỉ số, chưa chia cho mức cũ.'),
    mcq('Lạm phát giảm từ 6% xuống 2%. Giá cả đang thế nào?', 'Vẫn tăng, nhưng chậm hơn trước', ['Giảm 4% so với năm ngoái', 'Đứng yên ở mức cũ', 'Giảm dần về mức trước đây'], 'Lạm phát là tốc độ. Tốc độ dương thì giá vẫn đi lên.'),
    num('Gửi tiết kiệm lãi 4%, lạm phát 6%. Lãi suất thực khoảng bao nhiêu? (âm thì gõ dấu trừ)', 4 - 6, '%', '4 − 6. Tiền có thêm nhưng mua được ít hàng hơn.', 0.15),
    mcq('Ben vay mua nhà lãi cố định 4%. Lạm phát bất ngờ nhảy lên 7%. Ai được lợi?', 'Ben, vì trả nợ bằng tiền đã mất giá', ['Ngân hàng, vì giá nhà tăng lên', 'Ngân hàng, vì lãi suất mới sẽ cao hơn', 'Không ai, vì hợp đồng đã cố định'], 'Khoản trả hằng tháng đứng yên trong khi giá cả và lương thường tăng theo lạm phát.'),
    num('Tiền nhà chiếm 40% giỏ và tăng 5%. Phần còn lại tăng 1%. Lạm phát của giỏ?', 0.4 * 5 + 0.6 * 1, '%', '0,4 × 5 + 0,6 × 1.'),
    dir('Giá xăng tăng vọt, mọi giá khác giữ nguyên.', [['CPI', 'up'], ['Lạm phát lõi', 'same'], ['Sức mua của lương cũ', 'down']], 'Lạm phát lõi bỏ năng lượng ra. Nhưng dân vẫn phải mua xăng, nên lương cũ mua được ít hơn.'),
    mcq('Thịt bò đắt lên, nhiều người chuyển sang gà. Giỏ CPI giữ nguyên. CPI sẽ nói gì?', 'Đời sống đắt lên nhiều hơn thực tế', ['Đời sống đắt lên ít hơn thực tế', 'Đúng mức đắt lên của mọi người', 'Đời sống không hề đắt lên'], 'Giỏ cứng nhắc tính như thể ai cũng cắn răng mua bò.'),
    multi('Vì sao ngân hàng trung ương nhắm 2% thay vì 0%?', ['Để cách xa giảm phát', 'Vì CPI có xu hướng đo hơi quá'], ['Vì lạm phát 2% làm mọi người giàu lên', 'Vì ở 0% ngân hàng không được phép cho vay'], 'Khoảng đệm giúp tránh giảm phát và bù cho sai số đo. Lạm phát tự nó không tạo ra của cải.'),
    num('Lương Anna tăng từ $50.000 lên $52.000. Lạm phát 6%. Lương thực của Anna đổi khoảng bao nhiêu phần trăm? (tính nhanh, giảm thì gõ dấu trừ)', (52 / 50 - 1) * 100 - 6, '%', 'Lương tăng 4%, giá tăng 6%. Tính chính xác là −1,9%.', 0.15),
    mcq('Hàng nào ảnh hưởng tới CPI Mỹ mà không vào chỉ số giảm phát GDP Mỹ?', 'Giày làm ở Việt Nam bán tại Mỹ', ['Máy bay làm ở Mỹ bán cho Pháp', 'Xe tăng làm ở Mỹ bán cho quân đội Mỹ', 'Bánh mì làm và bán ở Mỹ'], 'CPI theo dõi thứ dân mua, kể cả hàng nhập. Chỉ số giảm phát chỉ tính thứ làm trong nước.'),
  ],
  study: { title: 'Một khoản vay, hai kịch bản', story: 'Số giả định. Anna cho Ben vay $10.000 trong một năm. Cả hai đoán lạm phát 2% và muốn lãi suất thực 3%.', steps: [
    num('Hai người sẽ ghi lãi suất danh nghĩa khoảng bao nhiêu?', 3 + 2, '%', 'Lãi thực muốn có cộng lạm phát dự đoán.'),
    num('Cuối năm Ben trả tổng cộng bao nhiêu?', 10000 * 1.05, '$', '10.000 × 1,05.', 1),
    num('Lạm phát hoá ra là 7%. Lãi suất thực Anna nhận khoảng bao nhiêu? (âm thì gõ dấu trừ)', 5 - 7, '%', '5 − 7.', 0.15),
    num('Muốn mua được đúng lượng hàng của $10.000 hồi đầu, cuối năm cần bao nhiêu tiền?', 10000 * 1.07, '$', '10.000 × 1,07. Anna chỉ nhận 10.500, thiếu 200.', 1),
    mcq('Sau cú này, lần cho vay tới Anna sẽ làm gì?', 'Đòi lãi suất danh nghĩa cao hơn', ['Đòi lãi suất như cũ, vì hợp đồng cũ vẫn tốt', 'Giảm lãi suất cho Ben dễ trả', 'Ngừng quan tâm tới lạm phát'], 'Anna đoán lạm phát cao hơn nên cộng thêm vào lãi. Vì vậy lạm phát dự đoán cao thì lãi suất danh nghĩa cũng cao.'),
  ] },
  terms: [
    ['Chỉ số giá tiêu dùng', 'Consumer price index (CPI)', 'Giá của một giỏ hàng cố định mà hộ thành thị trung bình hay mua, lấy năm mốc là 100.'],
    ['Lạm phát', 'Inflation', 'Tốc độ tăng của mức giá chung.'],
    ['Lạm phát lõi', 'Core inflation', 'Lạm phát không tính đồ ăn và năng lượng.'],
    ['Giảm phát', 'Deflation', 'Mức giá chung đi xuống.'],
    ['Lãi suất danh nghĩa', 'Nominal interest rate (i)', 'Lãi suất ghi trong hợp đồng.'],
    ['Lãi suất thực', 'Real interest rate (r)', 'Lãi suất danh nghĩa trừ lạm phát: sức mua tăng thêm bao nhiêu.'],
  ],
});
