import { defineModule, dir, ex, f, flow, lab, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { mundell, round, uip } from './model';

export default defineModule({
  id: 12, title: 'Kinh tế mở', refs: 'MIT 14.02: bài 17, 19–21 · CORE Econ Macro: mục 5.14, 7.2–7.9',
  goal: 'Đoán được tỷ giá, xuất khẩu và sản lượng đổi ra sao khi các nước đổi lãi suất.',
  lessons: [
    { title: 'Tỷ giá', idea: 'Tỷ giá là giá của một đồng tiền, tính bằng đồng tiền khác.', blocks: [
      p('Ta viết **E** là số euro đổi được 1 đô la. E tăng từ 0,90 lên 1,00 nghĩa là đô la **lên giá**: một đô mua được nhiều euro hơn.'),
      ex('Khách sạn ở Paris giá €180. Khi E = 0,90, Anna trả 180 ÷ 0,90 = $200. Khi E = 1,00 chỉ còn $180. Đô la lên giá thì hàng nước ngoài rẻ đi với người Mỹ.'),
      p('Hàng Mỹ thì ngược lại. Xe giá $30.000 tốn người Đức €27.000 lúc trước, giờ tốn €30.000. Vậy đồng tiền **lên giá** làm nhập khẩu tăng, xuất khẩu giảm.'),
      ex('Một chiếc áo giá $30 ở Mỹ, €24 ở Pháp, E = 0,90. Áo Mỹ quy ra 30 × 0,90 = €27, bằng 27 ÷ 24 = **1,125** áo Pháp. Vậy hàng Mỹ đang đắt hơn 12,5%.'),
      f('Tỷ giá thực = E × giá hàng trong nước ÷ giá hàng nước ngoài', 'cho biết hàng nước mình đắt hay rẻ so với nước kia'),
      warn('Báo có lúc viết "1 euro = 1,07 đô", tức là chiều ngược lại. Trước khi đọc, hãy hỏi: con số này là giá của đồng nào?'),
    ] },
    { title: 'Cán cân với nước ngoài', idea: 'Nước tiêu nhiều hơn làm ra thì phải vay hoặc bán tài sản cho nước ngoài.', blocks: [
      ex('Một nước làm ra 100, nhưng C + I + G là 104. Bốn phần thiếu phải nhập về: NX = −4. Nước ngoài giao hàng 4 mà không nhận hàng, nên họ nhận **giấy nợ, cổ phiếu, nhà đất** trị giá 4.'),
      f('NX = tiết kiệm của cả nước − đầu tư trong nước'),
      steps('Vì sao?', 'Tiết kiệm của cả nước là phần làm ra mà dân và chính phủ không tiêu: Y − C − G.', 'Lấy Y = C + I + G + NX, chuyển C và G sang trái: Y − C − G = I + NX.', 'Vậy NX = tiết kiệm − I.'),
      p('**Cán cân vãng lai** là NX cộng tiền lãi, tiền gửi về từ nước ngoài. Vãng lai âm nghĩa là cả nước đang vay ròng. Vay để xây nhà máy thì có thể tốt, vay để tiêu mãi thì sẽ có ngày phải trả.'),
      warn('Muốn giảm thâm hụt thương mại mà chỉ đánh thuế nhập khẩu thì thường không ăn thua. Chừng nào tiết kiệm và đầu tư không đổi thì NX cũng không đổi mấy.'),
    ] },
    { title: 'Lãi suất kéo tỷ giá', idea: 'Nơi nào lãi cao hơn thì vốn chạy tới, làm đồng tiền nơi đó lên giá.', blocks: [
      ex('Lãi suất Mỹ 5%, khu vực euro 2%, hôm nay 1 $ = 1 €, và ai cũng đoán năm sau vẫn thế. Vậy gửi đô lời hơn, nên người ta tranh nhau mua đô. Đô lên giá ngay hôm nay, tới 1 $ ≈ 1,03 €.'),
      p('Vì sao dừng ở 1,03? Mua đô ở giá 1,03 mà sang năm nó chỉ còn 1 thì lỗ khoảng 3%. Lời 5% tiền lãi, trừ 3%, còn 2%, vừa bằng gửi euro. Hết chỗ kiếm lời nên hết ai đổi.'),
      f('Lãi trong nước ≈ lãi nước ngoài + phần đồng nội tệ dự kiến mất giá', 'gọi là ngang bằng lãi suất'),
      lab('uip'),
      warn('Đây là la bàn, không phải máy dự báo. Tỷ giá ngắn hạn nhảy theo tin tức và tâm lý, và trong thực tế công thức này hay sai trong vài tháng tới vài năm.'),
    ] },
    { title: 'Chính sách khi cửa mở', idea: 'Khi vốn chạy tự do, lãi suất tác động mạnh hơn, còn chi tiêu công yếu đi.', blocks: [
      flow(['rate', 'Tăng lãi suất'], ['up', 'Đồng tiền lên giá'], ['ship', 'Xuất khẩu giảm', 'nhập khẩu tăng'], ['down', 'Sản lượng giảm thêm']),
      p('Trong nền kinh tế đóng, lãi suất chỉ đánh vào đầu tư. Khi mở cửa, nó đánh thêm vào xuất khẩu. Ngược lại, chi tiêu công thêm $1 thì một phần chảy sang hàng nhập, nên số nhân nhỏ lại.'),
      lab('mundell'),
      p('Mô hình ghép IS–LM với tỷ giá này mang tên **Mundell–Fleming**.'),
      p('Đồng tiền mất giá không làm xuất khẩu tăng ngay. Hợp đồng cũ vẫn chạy, còn hàng nhập đắt lên lập tức, nên cán cân thường xấu đi vài tháng rồi mới tốt lên. Vẽ ra giống chữ J, nên gọi là **đường cong J**.'),
    ] },
    { title: 'Cố định hay thả nổi', idea: 'Ba thứ ai cũng muốn, nhưng chỉ được chọn hai.', blocks: [
      pic('trilemma'),
      p('Giữ tỷ giá **cố định** và để vốn chạy tự do thì lãi suất phải bằng lãi suất nước kia. Nếu thấp hơn, vốn chạy đi hết và tỷ giá vỡ. Vậy là mất quyền dùng lãi suất cho chuyện trong nước.'),
      table(['', 'Thả nổi', 'Cố định, hoặc chung đồng tiền'], ['Được', 'Tự chọn lãi suất, tỷ giá đỡ bớt cú sốc', 'Buôn bán dễ đoán, mượn được uy tín chống lạm phát'], ['Mất', 'Tỷ giá lên xuống thất thường', 'Suy thoái mà không tự hạ lãi suất hay hạ giá đồng tiền được']),
      ex('Ngày 16/9/1992, nước Anh đang cố giữ tỷ giá đồng bảng với các nước châu Âu. Giới đầu cơ bán tháo bảng. Anh tăng lãi suất mà không giữ được, phải thả nổi ngay tối đó.'),
      p('Nước dùng chung euro thì không bị đánh kiểu đó, nhưng Hy Lạp sau 2009 không thể tự phá giá. Muốn hàng rẻ lại, lương và giá trong nước phải giảm: rất chậm và rất đau.'),
    ] },
  ],
  quiz: [
    num('E = 0,80 euro cho 1 đô. Đôi giày Ý giá €120 tốn bao nhiêu đô?', 120 / 0.8, '$', '120 ÷ 0,80.'),
    mcq('E là số euro cho 1 đô. E đi từ 1,00 xuống 0,90. Câu nào đúng?', 'Đô la mất giá, hàng Mỹ rẻ đi với người châu Âu', ['Đô la lên giá, hàng Mỹ đắt lên với người châu Âu', 'Euro mất giá, hàng Mỹ đắt lên với người châu Âu', 'Đô la mất giá, hàng châu Âu rẻ đi với người Mỹ'], 'Một đô mua được ít euro hơn là mất giá. Người châu Âu chỉ cần ít euro hơn để mua hàng Mỹ.'),
    dir('Khu vực euro tăng lãi suất. Mỹ giữ nguyên lãi suất, dự đoán tỷ giá năm sau không đổi.', [['Đô la', 'down'], ['Xuất khẩu của Mỹ', 'up'], ['Sản lượng của Mỹ', 'up']], 'Vốn chạy sang châu Âu, đô mất giá, hàng Mỹ rẻ đi. Đây là chiều truyền qua tỷ giá trong mô hình này.'),
    num('Lãi suất Mỹ 6%, khu vực euro 2%. Theo ngang bằng lãi suất, đô la dự kiến mất giá khoảng bao nhiêu phần trăm trong năm tới?', 6 - 2, '%', 'Phải mất khoảng 4% để hai nơi lời như nhau. Chính xác là 3,8%.', 0.25),
    num('Dân và chính phủ một nước để dành tổng cộng 180, đầu tư trong nước 230 (tỷ $). NX? (âm thì gõ dấu trừ)', 180 - 230, 'tỷ $', 'NX = tiết kiệm − đầu tư. Thiếu 50 phải lấy từ nước ngoài.'),
    dir('Chính phủ tăng chi tiêu, lãi suất và tỷ giá không đổi.', [['Sản lượng', 'up'], ['Nhập khẩu', 'up'], ['Xuất khẩu ròng', 'down']], 'Dân có thêm thu nhập nên mua thêm hàng, trong đó có hàng nhập.'),
    mcq('Vì sao số nhân trong nền kinh tế mở nhỏ hơn?', 'Một phần tiền chi thêm chảy sang hàng nhập', ['Dân trong nước để dành ít hơn', 'Tỷ giá luôn cố định khi mở cửa', 'Chính phủ thu được nhiều thuế hải quan hơn'], 'Hàng nhập là thêm một chỗ rò trong mỗi vòng chi tiêu.'),
    mcq('Một nước giữ tỷ giá cố định với đô la và để vốn chạy tự do. Fed tăng lãi suất 1 điểm. Nước đó phải:', 'Tăng lãi suất theo 1 điểm', ['Hạ lãi suất 1 điểm để bù', 'Giữ nguyên lãi suất vì tỷ giá đã cố định', 'In thêm tiền để mua đô la'], 'Không theo thì vốn chạy đi, đồng tiền bị bán tháo, tỷ giá vỡ.'),
    multi('Nước dùng chung euro gặp suy thoái riêng thì không thể tự làm điều gì?', ['Hạ lãi suất chính sách', 'Phá giá đồng tiền để kích xuất khẩu'], ['Tăng chi tiêu công', 'Giảm thuế thu nhập'], 'Lãi suất và tỷ giá do ECB và thị trường chung quyết. Ngân sách vẫn trong tay từng nước, dù có luật giới hạn.'),
    mcq('Đồng tiền vừa mất giá 10% mà ba tháng sau thâm hụt thương mại còn tệ hơn. Vì sao?', 'Hàng nhập đắt ngay, lượng mua thì chậm thay đổi', ['Mất giá luôn làm xuất khẩu giảm đi', 'Tỷ giá không ảnh hưởng tới buôn bán', 'Người nước ngoài thấy hàng đắt lên nên bỏ đi'], 'Đó là đoạn đầu của đường cong J. Về sau lượng đổi và cán cân tốt lên.'),
    mcq('Nước A muốn cả ba: tỷ giá cố định, vốn tự do, tự chọn lãi suất. Kinh tế học nói gì?', 'Phải bỏ ít nhất một trong ba', ['Được cả ba nếu có đủ dự trữ vàng', 'Được cả ba nếu ngân sách cân bằng', 'Chỉ được chọn đúng một trong ba'], 'Đây là bộ ba bất khả thi. Chọn được hai, không được ba.'),
    num('E = 0,80 euro cho 1 đô. Cùng một cái bàn: ở Mỹ $150, ở Ý €100. Tỷ giá thực (bàn Mỹ đổi được mấy bàn Ý)?', 0.8 * 150 / 100, '', '0,80 × 150 = €120, chia cho €100. Lớn hơn 1 nghĩa là hàng Mỹ đang đắt hơn.'),
  ],
  study: { title: 'Norland mở cửa', story: 'Norland mở cửa buôn bán, dùng đồng crown thả nổi. E là số đô la đổi được 1 crown, bình thường bằng 1. Giá cả đứng yên. Lãi suất trong nước và nước ngoài đều 2%, Y = 1.000 tỷ, NX = 0. Mọi người luôn đoán năm sau E = 1.', steps: [
    num('Norland tăng lãi suất lên 4%. E mới là bao nhiêu? (làm tròn 2 chữ số)', uip(4, 2), '', '1 × 1,04 ÷ 1,02 = 1,0196. Crown lên giá khoảng 2%.', 0.005),
    num('Đồng crown lên giá 1% làm chi tiêu cho hàng Norland giảm 10 tỷ. Vậy tỷ giá kéo chi tiêu xuống khoảng bao nhiêu?', round((uip(4, 2) - 1) * 1000), 'tỷ $', '1,96% × 10 mỗi phần trăm, khoảng 20.', 0.5),
    num('Đầu tư giảm 10 tỷ cho mỗi điểm lãi suất. Số nhân của nền kinh tế mở là 2. Y mới khoảng bao nhiêu?', round(mundell(4, 2).Y, 0), 'tỷ $', 'Đầu tư giảm 20, xuất khẩu ròng giảm khoảng 20. Tổng 40 × 2 = 80, còn khoảng 920.', 2),
    mcq('Nếu đóng cửa và số nhân là 2,5 thì Y chỉ giảm 50. Vì sao mở cửa lại giảm nhiều hơn?', 'Lãi suất đánh thêm vào xuất khẩu qua tỷ giá', ['Số nhân của nền kinh tế mở lớn hơn', 'Dân Norland để dành nhiều hơn khi mở cửa', 'Nước ngoài cũng tăng lãi suất theo'], 'Số nhân nhỏ hơn thật, nhưng cú đánh ban đầu lớn gấp đôi.'),
    mcq('Norland chuyển sang giữ E = 1 cố định, vốn vẫn tự do. Lãi suất nước ngoài là 2%. Norland còn đặt được lãi suất 4% không?', 'Không, phải về 2%', ['Được, vì tỷ giá đã cố định', 'Được, nếu Y đang thấp', 'Không, phải lên trên 4%'], 'Lãi 4% với tỷ giá đứng yên thì cả thế giới đổ tiền vào, đẩy crown lên giá.'),
  ] },
  terms: [
    ['Tỷ giá danh nghĩa', 'Nominal exchange rate (E)', 'Giá của một đồng tiền tính bằng đồng tiền khác.'],
    ['Tỷ giá thực', 'Real exchange rate', 'Tỷ giá đã tính cả giá hàng hai nước.'],
    ['Cán cân vãng lai', 'Current account', 'Xuất khẩu ròng cộng thu nhập ròng từ nước ngoài.'],
    ['Ngang bằng lãi suất', 'Uncovered interest parity (UIP)', 'Gửi tiền ở đâu thì tính ra cũng lời như nhau.'],
    ['Mô hình Mundell–Fleming', 'Mundell–Fleming model', 'IS–LM cộng thêm tỷ giá và buôn bán với nước ngoài.'],
    ['Bộ ba bất khả thi', 'Policy trilemma', 'Tỷ giá cố định, vốn tự do, tự chọn lãi suất: chỉ được hai.'],
  ],
});
