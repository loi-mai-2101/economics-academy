import { bars, defineModule, dir, ex, f, flow, lab, list, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';

export default defineModule({
  id: 1, title: 'Đo cả nền kinh tế', refs: 'MIT 14.02: bài 1–2 · CORE Econ Macro: mục 3.2–3.5',
  goal: 'Đọc được tin về GDP và biết con số đó nói gì, không nói gì.',
  lessons: [
    { title: 'GDP là gì', idea: 'GDP cộng giá trị mọi thứ làm ra để bán cho người dùng cuối, trong một nước, trong một năm.', blocks: [
      p('Vi mô nhìn một thị trường. Vĩ mô nhìn **cả nước** cùng lúc: cả nước làm ra bao nhiêu, bao nhiêu người có việc, giá chung tăng nhanh hay chậm.'),
      ex('Nông dân bán lúa mì cho cối xay $1. Cối xay bán bột cho lò bánh $3. Lò bánh bán ổ bánh cho Anna $5. GDP tăng **$5**, không phải $9, vì trong $5 đã có sẵn tiền bột và tiền lúa mì.'),
      steps('Cộng cách khác: mỗi khâu làm thêm được bao nhiêu?', 'Nông dân làm thêm $1.', 'Cối xay mua $1, bán $3: thêm $2.', 'Lò bánh mua $3, bán $5: thêm $2.', 'Cộng lại: 1 + 2 + 2 = **$5**. Vẫn ra $5. Phần thêm ở mỗi khâu gọi là **giá trị gia tăng**.'),
      list('**Không tính** bột mì lò bánh mua: đó là hàng trung gian', '**Không tính** xe cũ bán lại: nó đã được tính năm nó ra đời', '**Không tính** cổ phiếu, trợ cấp: tiền chỉ đổi tay, không có món gì mới'),
    ] },
    { title: 'Ba cách đếm, một đáp số', idea: 'Tiền người này chi ra chính là thu nhập của người kia.', blocks: [
      pic('circular'),
      p('Anna trả $5 cho ổ bánh. Cả $5 đó chia hết thành tiền lương, tiền lãi, tiền thuê của ai đó. Vì vậy đếm **hàng làm ra**, đếm **tiền chi** hay đếm **thu nhập** đều ra cùng một số.'),
      f('Y = C + I + G + NX', 'Y vừa là sản lượng, vừa là thu nhập của cả nước'),
      table(['Phần', 'Ai chi', 'GDP Mỹ 2024 (nghìn tỷ $)'], ['**C** tiêu dùng', 'Hộ gia đình', '19,8'], ['**I** đầu tư', 'Hãng mua máy, xây xưởng; dân mua nhà mới', '5,3'], ['**G** chính phủ mua', 'Trường công, cầu đường, quân đội', '5,1'], ['**NX** xuất trừ nhập', 'Nước ngoài mua, trừ phần ta mua của họ', '−0,9'], ['**Tổng**', '', '**29,4**']),
      warn('Trong kinh tế học, **đầu tư** là mua máy móc, nhà xưởng, nhà mới. Mua cổ phiếu không phải đầu tư: bạn chỉ mua lại tờ giấy của người khác.'),
    ] },
    { title: 'Danh nghĩa và thực', idea: 'GDP tăng có thể chỉ vì giá tăng, chứ không vì làm ra nhiều hơn.', blocks: [
      ex('Năm ngoái làm 100 ổ bánh, giá $5: $500. Năm nay vẫn 100 ổ, giá $6: $600. Con số tăng 20%, nhưng không ai có thêm ổ bánh nào.'),
      p('**GDP danh nghĩa** tính theo giá của chính năm đó. **GDP thực** giữ giá của một năm làm mốc, nên chỉ đổi khi lượng hàng đổi. So mức sống giữa các năm thì phải dùng GDP thực, chia cho số dân.'),
      lab('gdp'),
      f('Chỉ số giảm phát GDP = GDP danh nghĩa ÷ GDP thực × 100', 'cho biết giá chung đã lên bao nhiêu so với năm làm mốc'),
      ex('Ổ bánh ở trên: 600 ÷ 500 × 100 = 120. Giá chung tăng 20%.'),
    ] },
    { title: 'Tăng trưởng và chu kỳ', idea: 'Dài hạn kinh tế đi lên; ngắn hạn nó lúc nhanh, lúc chậm, lúc tụt.', blocks: [
      bars('GDP Mỹ năm 2025 tăng bao nhiêu so với 2024', '%', [['Danh nghĩa', 5.0], ['Thực', 2.3], ['Phần do giá', 2.6]]),
      p('Mẹo tính nhanh: **tăng danh nghĩa ≈ tăng thực + tăng giá**. Với số nhỏ, phần lệch không đáng kể: 2,3 + 2,6 = 4,9, gần 5,0.'),
      flow(['up', 'Mở rộng', 'việc nhiều, hàng bán chạy'], ['target', 'Đỉnh'], ['down', 'Suy thoái', 'sản lượng tụt, mất việc'], ['zero', 'Đáy'], ['grow', 'Hồi phục']),
      p('**Suy thoái** là lúc hoạt động kinh tế tụt rõ, rộng khắp, kéo dài nhiều tháng. Báo chí hay dùng mẹo "GDP thực giảm hai quý liền". Ở Mỹ, một uỷ ban của NBER chốt ngày: gần đây là 12/2007–6/2009 và 2/2020–4/2020.'),
      p('Nửa đầu môn này hỏi vì sao có những cú lên xuống đó. Chương 10–11 hỏi vì sao đường dài lại đi lên.'),
    ] },
    { title: 'GDP bỏ sót gì', idea: 'GDP đo những gì được mua bán, không đo hết những gì đáng sống.', blocks: [
      table(['GDP không thấy', 'Ví dụ'], ['Việc không trả tiền', 'Nấu ăn, chăm con ở nhà'], ['Thiệt hại cho môi trường', 'Nhà máy xả khói vẫn làm GDP tăng'], ['Ai được phần nào', 'Mười người chia đều hay một người lấy hết, GDP vẫn vậy'], ['Thời gian rảnh, sức khoẻ', 'Làm thêm 20 giờ mỗi tuần thì GDP tăng']),
      p('Vậy sao vẫn dùng? Vì GDP mỗi người đi cùng nhiều thứ ta quý: nước có GDP mỗi người cao thường sống thọ hơn, trẻ em đi học nhiều hơn. Nó là thước đo **sản xuất**, tốt cho việc đó, và cần đọc kèm các số khác.'),
      f('GDP mỗi người = GDP ÷ số dân'),
      warn('So hai nước thì phải tính cả chuyện giá rẻ hay đắt. $10 ở Hà Nội mua được nhiều hơn $10 ở New York. Số đã chỉnh chỗ này gọi là tính theo **ngang giá sức mua (PPP)**.'),
    ] },
  ],
  quiz: [
    num('Thợ mộc mua gỗ $40, đóng bàn, bán cho cửa hàng $150. Cửa hàng bán cho Ben $220. GDP tăng bao nhiêu? (gỗ cũng làm trong nước, cùng năm)', 40 + (150 - 40) + (220 - 150), '$', 'Chỉ tính giá cuối $220. Cộng giá trị gia tăng cũng thế: 40 + 110 + 70.'),
    mcq('Món nào được tính vào GDP Mỹ năm nay?', 'Nhà mới xây xong ở Texas', ['Xe cũ đời 2015 bán lại', 'Cổ phiếu Apple đổi chủ', 'Trợ cấp thất nghiệp chính phủ gửi cho Ben'], 'Chỉ căn nhà là thứ mới làm ra. Ba khoản kia là đồ cũ hoặc tiền đổi tay.'),
    num('Một nước có C = 700, I = 200, G = 150, xuất khẩu 100, nhập khẩu 130 (tỷ $). GDP?', 700 + 200 + 150 + 100 - 130, 'tỷ $', 'NX = 100 − 130 = −30. Cộng cả bốn phần.'),
    mcq('Vì sao phải trừ nhập khẩu khi tính GDP?', 'Vì C, I, G đã lỡ cộng cả hàng nước ngoài làm', ['Vì nhập khẩu làm người trong nước nghèo đi', 'Vì hàng nhập không ai trong nước dùng', 'Vì nhập khẩu bị đánh thuế nên phải loại ra'], 'Anna mua TV Hàn Quốc thì C tăng, nhưng TV không làm ở nước Anna. Trừ đi để trả về đúng phần làm trong nước.'),
    num('GDP danh nghĩa là 660, GDP thực là 600. Chỉ số giảm phát GDP?', 660 / 600 * 100, '', '660 ÷ 600 × 100. Giá đã lên 10% so với năm làm mốc.'),
    num('GDP danh nghĩa tăng 7%, giá tăng 4%. GDP thực tăng khoảng bao nhiêu? (tính nhanh)', 7 - 4, '%', 'Tăng thực ≈ 7 − 4.', 0.2),
    dir('Mọi giá cùng tăng 10%, lượng hàng làm ra giữ nguyên.', [['GDP danh nghĩa', 'up'], ['GDP thực', 'same'], ['Chỉ số giảm phát', 'up']], 'Lượng không đổi thì GDP thực đứng yên. Chỉ con số tính bằng tiền phình lên.'),
    mcq('Hãng làm 100 xe, mới bán 90. Mười xe tồn kho tính vào đâu?', 'Tính vào đầu tư (I) của năm nay', ['Không tính vì chưa có ai mua', 'Tính vào tiêu dùng (C) của năm sau', 'Trừ khỏi GDP năm nay'], 'Xe đã làm ra trong năm. Coi như hãng tự mua để dành, nên nằm trong I. Nhờ vậy sản lượng luôn khớp chi tiêu.'),
    multi('Chuyện nào làm GDP tăng nhưng đời sống chưa chắc tốt hơn?', ['Cả nước làm thêm 10 giờ mỗi tuần', 'Bão phá nhà, dân phải thuê thợ sửa'], ['Người ta tự nấu ăn nhiều hơn thay vì ra quán', 'Không khí sạch hơn nhờ người ta tự đi bộ'], 'Hai chuyện đầu có mua bán thêm nhưng mất thời gian, mất nhà. Hai chuyện sau tốt cho đời sống nhưng GDP không tăng.'),
    num('GDP là 500 tỷ $, dân số 20 triệu người. GDP mỗi người?', 500e9 / 20e6, '$', '500 tỷ ÷ 20 triệu = 25.000.', 1),
    mcq('Anna mua $1.000 cổ phiếu trên sàn. Theo cách nói của kinh tế vĩ mô, đó là gì?', 'Tiết kiệm của Anna, không phải đầu tư', ['Đầu tư, vì Anna mong có lãi', 'Tiêu dùng, vì Anna đã chi tiền', 'Xuất khẩu, nếu hãng bán hàng ra nước ngoài'], 'Đầu tư (I) phải là máy, xưởng, nhà mới. Mua lại cổ phiếu không tạo ra thứ nào trong đó.'),
  ],
  study: { title: 'Hòn đảo chỉ làm hai món', story: 'Số liệu giả định. Năm 1: đảo làm 100 pizza giá $10 và cắt tóc 50 lượt giá $20. Năm 2: 110 pizza giá $12 và 50 lượt cắt tóc giá $24. Lấy năm 1 làm mốc.', steps: [
    num('GDP danh nghĩa năm 1?', 100 * 10 + 50 * 20, '$', '1.000 + 1.000.'),
    num('GDP danh nghĩa năm 2?', 110 * 12 + 50 * 24, '$', '1.320 + 1.200.'),
    num('GDP thực năm 2 (dùng giá năm 1)?', 110 * 10 + 50 * 20, '$', '1.100 + 1.000. Đem lượng năm 2 nhân giá năm 1.'),
    num('GDP thực tăng bao nhiêu phần trăm?', (2100 / 2000 - 1) * 100, '%', '2.100 so với 2.000.'),
    num('Chỉ số giảm phát năm 2?', 2520 / 2100 * 100, '', '2.520 ÷ 2.100 × 100. Giá tăng 20%, còn sản lượng chỉ tăng 5%.'),
  ] },
  terms: [
    ['Tổng sản phẩm quốc nội', 'Gross domestic product (GDP)', 'Giá trị mọi hàng hoá, dịch vụ cuối cùng làm ra trong một nước, trong một khoảng thời gian.'],
    ['Giá trị gia tăng', 'Value added', 'Tiền bán ra trừ tiền mua hàng trung gian.'],
    ['GDP danh nghĩa', 'Nominal GDP', 'Tính theo giá của chính năm đó.'],
    ['GDP thực', 'Real GDP', 'Tính theo giá của một năm làm mốc, nên chỉ đổi khi lượng đổi.'],
    ['Chỉ số giảm phát GDP', 'GDP deflator', 'GDP danh nghĩa chia GDP thực, nhân 100. Cho biết giá chung của hàng làm trong nước.'],
    ['Suy thoái', 'Recession', 'Lúc hoạt động kinh tế tụt rõ, rộng khắp, kéo dài nhiều tháng.'],
  ],
});
