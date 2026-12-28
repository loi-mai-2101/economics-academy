import { bars, defineModule, dir, ex, f, flow, lab, list, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { solow } from './model';

export default defineModule({
  id: 10, title: 'Tăng trưởng và tích luỹ vốn', refs: 'MIT 14.02: bài 13–14 · CORE Econ Macro: mục 9.2–9.5',
  goal: 'Hiểu để dành giúp được tới đâu, và vì sao chỉ để dành thì không giàu mãi.',
  lessons: [
    { title: 'Phép màu của vài phần trăm', idea: 'Tăng 1% hay 3% mỗi năm nghe gần nhau, nhưng sau một đời người thì khác một trời.', blocks: [
      bars('Bắt đầu từ 100, sau 70 năm thành', '', [['Tăng 1%', Math.round(100 * 1.01 ** 70)], ['Tăng 2%', Math.round(100 * 1.02 ** 70)], ['Tăng 3%', Math.round(100 * 1.03 ** 70)]]),
      f('Số năm để gấp đôi ≈ 70 ÷ tốc độ tăng (%)'),
      ex('Tăng 2% thì mất khoảng 35 năm để gấp đôi. Tăng 7% thì chỉ khoảng 10 năm.'),
      p('Suy thoái làm sản lượng tụt vài phần trăm trong một, hai năm. Tăng trưởng quyết định cháu bạn giàu gấp đôi hay gấp tám. Từ đây ta bỏ qua chuyện lên xuống và hỏi: đường dài do đâu mà dốc?'),
      p('Tăng trưởng nhanh là chuyện mới. Suốt phần lớn lịch sử, thu nhập mỗi người gần như đứng yên, rồi bẻ ngoặt lên từ khoảng cuối thế kỷ 18, bắt đầu ở Anh.'),
    ] },
    { title: 'Máy móc và người', idea: 'Thêm máy cho cùng một người thì làm được nhiều hơn, nhưng mỗi máy thêm giúp ít hơn máy trước.', blocks: [
      p('**Vốn** ở đây là máy, xưởng, đường, máy tính. Chia đều cho mỗi người lao động, ta có **vốn mỗi người**, viết k. Sản lượng mỗi người viết y.'),
      table(['Vốn mỗi người k', 'Sản lượng mỗi người y', 'Thêm được so với hàng trên'], ['1', '1', ''], ['4', '2', '+1 nhờ thêm 3 vốn'], ['9', '3', '+1 nhưng phải thêm 5 vốn'], ['16', '4', '+1 nhưng phải thêm 7 vốn']),
      p('Ở bảng này, y là căn bậc hai của k: `y = \\sqrt{k}`. Đây là **lợi suất giảm dần**. Người thợ có một máy khoan thì nhanh hơn hẳn. Có cái thứ năm thì chỉ để dự phòng.'),
    ] },
    { title: 'Mô hình Solow', idea: 'Mỗi năm mua thêm máy, mỗi năm máy cũng hỏng bớt. Hai bên bằng nhau thì đứng lại.', blocks: [
      flow(['factory', 'Làm ra y'], ['fund', 'Để dành một phần s'], ['tool', 'Mua thêm máy'], ['loop', 'Trừ máy hỏng', 'còn lại cho năm sau']),
      ex('Mỗi người có vốn 1, làm ra 1. Để dành 20%, tức 0,2, mua máy. Máy hỏng 10%, tức 0,1. Còn dư 0,1 nên vốn tăng. Khi vốn lên tới 4: làm ra 2, để dành 0,4, máy hỏng 0,4. **Hết dư, đứng lại**.'),
      f('Vốn thêm = s × y − δ × k', 's là tỉ lệ để dành, δ là phần máy hỏng mỗi năm'),
      lab('solow'),
      p('Điểm đứng lại là **trạng thái dừng**. Vì sao chắc chắn phải dừng? Máy hỏng tăng đều theo số máy, còn sản lượng tăng chậm dần. Sớm muộn gì tiền để dành cũng chỉ vừa đủ sửa máy.'),
      p('Có n% dân số thêm mỗi năm thì còn phải mua máy cho người mới. Vì vậy đường "cần để bù" dốc hơn: (δ + n) × k.'),
    ] },
    { title: 'Để dành nhiều hơn thì được gì', idea: 'Để dành nhiều hơn làm nước giàu hơn, nhưng chỉ tăng nhanh một thời gian.', blocks: [
      steps('Tỉ lệ để dành tăng từ 20% lên 30%, máy hỏng 10% mỗi năm. Sản lượng mỗi người về đâu?', 'Ở trạng thái dừng, để dành bằng hao mòn: `s\\sqrt{k} = \\delta k`.', 'Chia hai vế cho `\\sqrt{k}`, được `\\sqrt{k} = s/\\delta`. Mà `\\sqrt{k}` chính là y.', 'Trước: y = 0,2 ÷ 0,1 = 2. Sau: y = 0,3 ÷ 0,1 = **3**.', 'Giàu hơn 50%. Nhưng tới nơi rồi thì lại đứng yên.'),
      warn('Để dành nâng **mức** sống, không nâng **tốc độ** tăng trưởng dài hạn. Đây là kết luận quan trọng nhất của mô hình, và cũng dễ nhớ nhầm nhất.'),
      p('Để dành cao có phải luôn tốt? Để dành 100% thì có rất nhiều máy nhưng không còn gì để tiêu. Mức cho tiêu dùng cao nhất gọi là **mức vàng**. Với y = √k, nó là 50%. Phần lớn các nước để dành thấp hơn mức vàng.'),
      table(['Để dành s (δ = 10%)', 'Sản lượng y', 'Tiêu dùng (1 − s) × y'], ['20%', '2', '1,6'], ['50%', '5', '**2,5**'], ['80%', '8', '1,6']),
    ] },
    { title: 'Bắt kịp', idea: 'Nước ít máy tăng nhanh hơn, vì ở đó mỗi máy thêm giúp được nhiều.', blocks: [
      p('Nước nghèo có k nhỏ. Một đường quốc lộ đầu tiên thay đổi cả vùng, đường thứ năm mươi thì không. Vì vậy nếu mọi thứ khác **giống nhau**, nước nghèo sẽ tăng nhanh hơn và đuổi kịp. Đó là **hội tụ**.'),
      ex('Tây Đức và Nhật sau Thế chiến II bị tàn phá nhiều nhà máy, cầu đường, nhưng còn kỹ sư, thợ giỏi và kinh nghiệm quản lý. Họ tăng trưởng rất nhanh trong hai thập niên rồi chậm lại khi đã gần đuổi kịp Mỹ.'),
      list('Hội tụ thấy rõ giữa các nước giàu, giữa các bang nước Mỹ', 'Không thấy rõ khi so mọi nước trên thế giới: nhiều nước nghèo vẫn nghèo', 'Vì "mọi thứ khác" không giống nhau. Chương 11 hỏi khác ở chỗ nào'),
    ] },
  ],
  quiz: [
    num('Kinh tế tăng 5% mỗi năm. Khoảng bao nhiêu năm thì gấp đôi? (quy tắc 70)', 70 / 5, 'năm', '70 ÷ 5. Tính chính xác là 14,2.', 0.25),
    num('y = √k, tỉ lệ để dành 40%, máy hỏng 10% mỗi năm. Sản lượng mỗi người ở trạng thái dừng?', solow(0.4, 0.1).y, '', 'y = s ÷ δ = 0,4 ÷ 0,1.'),
    num('Cùng nước đó: y = √k, s = 40%, δ = 10%. Tiêu dùng mỗi người ở trạng thái dừng?', solow(0.4, 0.1).c, '', 'Tiêu 60% của 4.'),
    num('y = √k, vốn mỗi người đang là 9, để dành 20%, máy hỏng 10%. Vốn mỗi người thay đổi bao nhiêu trong năm? (giảm thì gõ dấu trừ)', 0.2 * 3 - 0.1 * 9, '', 'Để dành 0,2 × 3 = 0,6. Hỏng 0,9. Vốn đang cao hơn trạng thái dừng nên giảm.'),
    dir('Một nước đang ở trạng thái dừng, dân bỗng để dành nhiều hơn và giữ mãi như vậy. Khi tới trạng thái dừng mới, so với trước:', [['Vốn mỗi người', 'up'], ['Sản lượng mỗi người', 'up'], ['Tốc độ tăng của sản lượng mỗi người', 'same']], 'Mức cao hơn, tốc độ lại về 0 như cũ. Chỉ trên đường đi mới tăng nhanh.'),
    dir('Dân số bắt đầu tăng nhanh hơn, tỉ lệ để dành như cũ. Về lâu dài:', [['Vốn mỗi người', 'down'], ['Sản lượng mỗi người', 'down'], ['Tổng sản lượng cả nước', 'up']], 'Máy phải chia cho nhiều người hơn. Nhưng nhiều người làm thì tổng vẫn lớn hơn.'),
    mcq('Vì sao tích luỹ máy móc không làm nước giàu lên mãi?', 'Máy thêm giúp ít dần, còn máy hỏng tăng đều', ['Dân chán để dành khi đã giàu lên', 'Máy mới luôn tệ hơn máy cũ', 'Ngân hàng hết tiền để cho vay tiếp'], 'Tới lúc toàn bộ tiền để dành chỉ đủ thay máy hỏng.'),
    mcq('Một nước để dành 70%, trong khi mức vàng là 50%. Nếu hạ xuống 50% thì:', 'Tiêu dùng tăng cả bây giờ lẫn về sau', ['Tiêu dùng tăng bây giờ nhưng thấp hơn về sau', 'Tiêu dùng giảm bây giờ nhưng cao hơn về sau', 'Sản lượng về sau cao hơn trước'], 'Nước này có quá nhiều máy, chỉ sửa máy đã hết của. Sản lượng thấp đi nhưng phần còn lại để tiêu lại cao hơn.'),
    mcq('Hai nước giống hệt nhau, chỉ khác là nước A có ít vốn hơn. Theo Solow:', 'A tăng nhanh hơn cho tới khi bằng nhau', ['A nghèo hơn mãi mãi vì khởi đầu thấp', 'Hai nước tăng với tốc độ như nhau', 'A vượt B rồi giàu hơn mãi'], 'Cùng trạng thái dừng, ở xa hơn thì đi nhanh hơn.'),
    multi('Điều nào nâng mức sản lượng mỗi người ở trạng thái dừng?', ['Tỉ lệ để dành cao hơn', 'Máy bền hơn, hỏng chậm hơn'], ['Dân số tăng nhanh hơn', 'Bắt đầu với nhiều máy hơn'], 'Bắt đầu với nhiều máy chỉ đổi quãng đường, không đổi điểm đến.'),
    num('Thu nhập mỗi người nước A tăng 7% một năm, nước B tăng 1%. Sau khoảng 10 năm, A gấp mấy lần ban đầu? (quy tắc 70, số nguyên)', 2, 'lần', '70 ÷ 7 = 10 năm thì gấp đôi. Trong lúc đó B chỉ hơn khoảng 10%.', 0.05),
  ],
  study: { title: 'Bốn thập niên của Norland', story: 'Norland có y = √k, để dành 30%, máy hỏng 10% mỗi năm, dân số đứng yên. Hôm nay vốn mỗi người là 4 (đơn vị giả định).', steps: [
    num('Hôm nay mỗi người làm ra bao nhiêu?', Math.sqrt(4), '', 'Căn bậc hai của 4.'),
    num('Trong năm, vốn mỗi người tăng thêm bao nhiêu?', 0.3 * 2 - 0.1 * 4, '', 'Mua thêm 0,3 × 2 = 0,6. Hỏng 0,4.'),
    num('Về lâu dài, vốn mỗi người dừng ở đâu?', solow(0.3, 0.1).k, '', 'y = 0,3 ÷ 0,1 = 3, nên k = 3 × 3.'),
    num('Về lâu dài, mỗi người tiêu dùng bao nhiêu?', solow(0.3, 0.1).c, '', '70% của 3.'),
    mcq('Báo viết: "Norland tăng 5% mỗi năm nhờ để dành, vậy 100 năm nữa sẽ giàu nhất". Sai ở đâu?', 'Tăng nhờ để dành sẽ chậm dần rồi dừng', ['Để dành không hề làm sản lượng tăng', '100 năm là quá ngắn để gấp đôi', 'Norland đã vượt trạng thái dừng rồi'], 'Kéo dài một đoạn tăng nhanh thành đường thẳng là lỗi dự báo rất hay gặp.'),
  ] },
  terms: [
    ['Vốn', 'Capital (K, k)', 'Máy móc, nhà xưởng, hạ tầng dùng để sản xuất.'],
    ['Lợi suất giảm dần', 'Diminishing returns', 'Thêm một máy nữa thì giúp ít hơn máy trước.'],
    ['Khấu hao', 'Depreciation (δ)', 'Phần vốn hao mòn, hỏng mỗi năm.'],
    ['Trạng thái dừng', 'Steady state', 'Chỗ mà vốn mới mua vừa đủ bù phần mất đi.'],
    ['Mức vàng', 'Golden-rule saving rate', 'Tỉ lệ để dành cho tiêu dùng lâu dài cao nhất.'],
    ['Hội tụ', 'Convergence', 'Nước nghèo hơn tăng nhanh hơn và đuổi kịp, nếu các điều kiện khác giống nhau.'],
  ],
});
