import { defineModule, dir, ex, f, flow, lab, list, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { birth, death, income, malthus } from './model';

export default defineModule({
  id: 2, title: 'Thế giới của Malthus', refs: 'LSE EH238 (Clark, A Farewell to Alms) · CORE Econ: mục 1.6–1.7, 2.10 · Ashraf và Galor (2011), Dynamics and Stagnation in the Malthusian Epoch',
  goal: 'Dùng một mô hình nhỏ để hiểu vì sao phát minh ngày xưa làm đông người mà không làm giàu.',
  lessons: [
    { title: 'Thêm người trên cùng một mảnh đất', idea: 'Đất có hạn. Càng đông người, phần thu hoạch chia cho mỗi người càng ít.', blocks: [
      ex('Thung lũng Ardale (giả định) có 4 triệu người, mỗi người có 10 bao lúa một năm. Dân tăng gấp bốn, lên 16 triệu. Đất vẫn thế nên mùa màng chỉ gấp đôi. Mỗi người còn **5 bao**.'),
      table(['Dân số (triệu)', 'Tổng thu hoạch (triệu bao)', 'Mỗi người (bao)'], ['1', '20', '20'], ['4', '40', '10'], ['16', '80', '5']),
      p('Đây là **lợi ích biên giảm dần** từ Vi mô 1: người thứ một triệu chỉ còn cày được góc ruộng xấu, hoặc chen vào ruộng đã đủ người.'),
      f('y = A / √N', 'y: số bao mỗi người. N: dân số (triệu). A gộp đất đai và kỹ thuật làm ruộng, ở Ardale là 20.'),
      p('Thử lại: 20 / √4 = 10, và 20 / √16 = 5.'),
    ] },
    { title: 'Bao lúa quyết định sinh và tử', idea: 'No thì sinh nhiều, chết ít, dân đông lên. Đói thì ngược lại. Dân số tự tìm chỗ dừng.', blocks: [
      p('Thomas Malthus viết điều này năm 1798. Năm được mùa, người ta cưới sớm, trẻ con ít chết. Năm đói, đám cưới hoãn lại, bệnh tật quét qua.'),
      ex('Ở Ardale, mỗi năm trên 1.000 dân có 20 + 2y ca sinh và 50 − y ca tử. Với 10 bao: sinh 40, tử 40, dân số đứng yên. Với 14 bao: sinh 48, tử 36, dân số tăng 1,2% một năm. Đông lên thì mỗi người lại còn ít lúa đi, tới khi về đúng 10.'),
      flow(['up', 'Mỗi người có nhiều lúa hơn'], ['people', 'Sinh nhiều, chết ít'], ['queue', 'Dân đông lên'], ['down', 'Chia ra ít đi', 'về lại mức cũ']),
      lab('malthus'),
      p('Để ý thử thách thứ nhất: công nghệ tốt hơn **chỉ làm đông người**. Mức 10 bao do hai đường sinh và tử quyết định, không phải do máy cày.'),
    ] },
    { title: 'Phát minh biến thành người', idea: 'Vùng đất giỏi hơn không giàu hơn. Nó chỉ đông hơn.', blocks: [
      steps('Ardale có giống lúa mới, A tăng từ 20 lên 30. Về lâu dài thì sao?', 'Ngay lập tức: y = 30 / √4 = **15 bao**. Mọi người no nê.', 'Sinh 20 + 2 × 15 = 50, tử 50 − 15 = 35. Dân tăng 1,5% một năm.', 'Dân số chỉ dừng khi mỗi người lại còn 10 bao: 30 / √N = 10, suy ra √N = 3, **N = 9 triệu**.', 'Kết quả: công nghệ tốt hơn 1,5 lần, dân đông hơn 2,25 lần, thu nhập **y như cũ**.'),
      p('Có đúng ngoài đời không? Quamrul Ashraf và Oded Galor (2011) so các vùng trong quãng năm 1 tới 1500. Nơi có đất tốt hơn và kỹ thuật cao hơn thì **đông dân hơn rõ rệt**. Còn thu nhập mỗi người thì không khác nhau một cách rõ ràng.'),
      warn('Mô hình không nói ngày xưa không có phát minh. Bánh xe nước, cối xay gió, cày sắt đều có. Nó nói rằng tiến bộ **chậm** thì bị dân số đuổi kịp.'),
    ] },
    { title: 'Một kết luận khó nghe', idea: 'Trong thế giới này, nhiều người chết sớm lại làm người còn sống giàu hơn.', blocks: [
      steps('Thành phố bẩn làm Ardale mỗi năm chết thêm 6 người trên 1.000 dân. Thu nhập lâu dài?', 'Tử giờ là 56 − y, sinh vẫn 20 + 2y.', 'Dân số đứng yên khi 20 + 2y = 56 − y, tức 3y = 36.', 'y = **12 bao**, cao hơn trước. Dân số: (20 / 12)² ≈ 2,8 triệu, ít hơn trước.'),
      p('Lý do: ít người thì mỗi người nhiều ruộng hơn. Mặt khác, cưới muộn hay sinh ít cũng nâng thu nhập mà **không ai phải chết**. Chương sau sẽ gặp cả hai chuyện: dịch hạch và tục cưới muộn.'),
      table(['Điều gì xảy ra', 'Thu nhập lâu dài', 'Dân số lâu dài'], ['Kỹ thuật tốt hơn một lần', 'Như cũ', 'Tăng'], ['Bệnh tật nhiều hơn', 'Tăng', 'Giảm'], ['Sinh ít đi', 'Tăng', 'Giảm'], ['Y tế tốt hơn', 'Giảm', 'Tăng']),
      warn('Đây là kết luận **bên trong mô hình**, không phải lời khuyên. "Thu nhập cao hơn" của người còn sống không có nghĩa cuộc đời tốt hơn: rất nhiều người đã chết trẻ.'),
    ] },
    { title: 'Mô hình đúng tới đâu, và thoát ra thế nào', idea: 'Muốn thoát bẫy, công nghệ phải chạy nhanh hơn dân số, năm này qua năm khác.', blocks: [
      p('Khi công nghệ tăng **đều**, thu nhập nhích lên trên 10 bao một chút và giữ ở đó: dân số lúc nào cũng đuổi theo sau. Tăng rất chậm thì gần như không thấy gì. Tăng nhanh thì khoảng hở lớn.'),
      p('Crafts và Mills ước lượng rằng nền kinh tế Anh trước công nghiệp hoá chỉ nuôi nổi dân số tăng gần **0,5%** một năm mà lương không giảm. Trong nửa thế kỷ 1770–1820, dân số Anh tăng 1,13% một năm, lương thực tế (lượng hàng mà tiền công mua được) vẫn không giảm. Bẫy đã lỏng ra.'),
      p('Lối thoát thứ hai: khi giàu lên người ta **bớt sinh con** chứ không sinh thêm. Chuyện đó xảy ra cuối thế kỷ 19 (chương 8).'),
      list('**Bên ủng hộ:** Gregory Clark coi gần như mọi thời trước 1800 là Malthus, mức sống trung bình không hơn gì thời săn bắn.', '**Bên nghi ngờ:** Hà Lan năm 1600 và Anh năm 1700 đã khá hơn hẳn mức cũ và không tụt lại hoàn toàn. Mối liên hệ giữa lương và số ca sinh cũng yếu dần sau 1650.', '**Chỗ đồng ý:** trước 1800, không nơi nào giàu lên nhanh và đều qua nhiều thế hệ.'),
    ] },
  ],
  quiz: [
    num('Ardale có A = 20 và 4 triệu dân. Dân tăng lên 25 triệu, A không đổi. Mỗi người còn mấy bao lúa? (y = A / √N, N tính bằng triệu)', income(20, 25), 'bao', '20 / √25 = 20 / 5 = 4.'),
    num('Mỗi năm trên 1.000 dân có 20 + 2y ca sinh, 50 − y ca tử. Khi y = 13 bao, dân số tăng bao nhiêu %? (làm tròn 1 chữ số)', (birth(13) - death(13)) / 10, '%', 'Sinh 46, tử 37, dư 9 người trên 1.000, tức 0,9%.', 0.05),
    dir('Trong mô hình Malthus, một giống lúa mới tăng năng suất **một lần**. So điểm dừng cuối cùng với trước đó?', [['Dân số', 'up'], ['Thu nhập mỗi người', 'same'], ['Tỉ lệ sinh', 'same']], 'Thu nhập lúc đầu có tăng, nhưng dân đông lên tới khi mỗi người về mức cũ. Thu nhập như cũ thì tỉ lệ sinh cũng như cũ.'),
    dir('Vẫn mô hình Malthus. Một bệnh mới làm mỗi năm chết thêm nhiều người, mãi mãi. Về lâu dài?', [['Dân số', 'down'], ['Thu nhập người còn sống', 'up']], 'Ít người hơn trên cùng mảnh đất. Kết quả khó nghe, nhưng đúng logic của mô hình.'),
    num('Kỹ thuật A tăng từ 20 lên 40, sinh 20 + 2y, tử 50 − y (trên 1.000 dân). Về lâu dài dân số là bao nhiêu triệu? (y = A / √N)', malthus(40).n, 'triệu', 'Thu nhập phải về 10. 40 / √N = 10, √N = 4, N = 16. Kỹ thuật gấp 2, dân gấp 4.'),
    mcq('Bằng chứng nào **hợp** với mô hình Malthus cho thời trước 1500?', 'Vùng đất tốt đông dân hơn nhưng không giàu hơn', ['Vùng đất tốt giàu hơn nhưng không đông hơn', 'Vùng đất tốt vừa đông hơn vừa giàu hơn hẳn', 'Vùng đất tốt không khác gì với các vùng còn lại'], 'Ashraf và Galor thấy đúng kiểu này: lợi thế biến thành mật độ dân, không biến thành thu nhập.'),
    mcq('Vì sao thu nhập lâu dài trong mô hình không phụ thuộc công nghệ?', 'Vì nó là mức làm sinh bằng tử, mà hai đường này không đổi', ['Vì công nghệ ngày xưa chưa từng được cải tiến lần nào', 'Vì địa chủ lấy hết phần thu hoạch tăng thêm mỗi năm', 'Vì người ta ngừng làm việc ngay khi đã đủ ăn'], 'Dân số tự chỉnh tới khi sinh bằng tử. Chỉ thứ làm dịch hai đường đó mới đổi được thu nhập lâu dài.'),
    num('Tử tăng thêm 3 trên 1.000 dân: tử là 53 − y, sinh là 20 + 2y. Thu nhập khi dân số đứng yên?', malthus(20, 3).y, 'bao', '20 + 2y = 53 − y, 3y = 33, y = 11.'),
    multi('Điều gì có thể đưa một nước ra khỏi bẫy Malthus?', ['Công nghệ tiến nhanh và đều hơn tốc độ dân tăng', 'Người ta bớt sinh con khi giàu lên'], ['Một phát minh lớn duy nhất rồi thôi', 'Mở thêm đất mới một lần, dân vẫn sinh như cũ'], 'Mọi cú đẩy một lần đều bị dân số ăn hết. Phải là tốc độ, hoặc phải đổi thói quen sinh con.'),
    mcq('Một người nói: "Trước 1800 thu nhập đứng yên, vậy là không ai phát minh gì cả." Sai ở đâu?', 'Phát minh có, nhưng kết quả là đông người hơn', ['Phát minh có, nhưng chỉ dành cho việc chiến tranh', 'Thu nhập trước 1800 thật ra tăng nhanh như bây giờ', 'Phát minh có, nhưng nhà nước đều cấm dùng'], 'Dấu vết của tiến bộ thời Malthus nằm ở dân số, không ở thu nhập mỗi người.'),
    num('Crafts và Mills: dân số Anh tăng tối đa khoảng 0,5% một năm mà lương không giảm. Tăng đúng tốc độ đó thì bao nhiêu năm dân số gấp đôi? (quy tắc 70)', 70 / 0.5, 'năm', '70 / 0,5 = 140 năm. Từ 1770 tới 1820 dân Anh tăng 1,13%, chỉ cần khoảng 62 năm.'),
    mcq('Ở nước giàu ngày nay, người giàu hơn thường sinh ít con hơn. Nếu đường sinh trong mô hình **dốc xuống** theo thu nhập thì sao?', 'Thu nhập tăng không còn bị dân số kéo ngược lại như trước', ['Dân số sẽ tăng nhanh hơn trước mỗi khi thu nhập tăng lên', 'Thu nhập sẽ luôn quay về đúng mức 10 bao như cũ', 'Tỉ lệ tử sẽ phải tăng lên để bù cho tỉ lệ sinh'], 'Chính cú quay đầu này giải thích vì sao 150 năm qua thu nhập và dân số không còn níu nhau.'),
  ],
  study: { title: 'Ardale mở kênh tưới', story: 'Ardale có 4 triệu dân, A = 20, mỗi năm trên 1.000 dân có 20 + 2y ca sinh và 50 − y ca tử. Nhà vua đào kênh, A lên 24. Công thức: y = A / √N, N tính bằng triệu.', steps: [
    num('Ngay năm có kênh, mỗi người được mấy bao?', income(24, 4), 'bao', '24 / √4 = 12.'),
    num('Lúc đó dân số tăng bao nhiêu % một năm?', (birth(12) - death(12)) / 10, '%', 'Sinh 44, tử 38, dư 6 trên 1.000 = 0,6%.', 0.01),
    num('Về lâu dài dân số là bao nhiêu triệu? (2 chữ số lẻ)', malthus(24).n, 'triệu', 'Về lại 10 bao: √N = 24 / 10 = 2,4, N = 5,76.', 0.02),
    mcq('Nhà vua muốn dân giàu lên **lâu dài** chứ không chỉ đông lên. Trong mô hình này, cách nào có tác dụng?', 'Đổi tục lệ để người ta cưới muộn hơn', ['Đào thêm một con kênh nữa rồi thôi', 'Thưởng tiền cho nhà nào đông con', 'Chia lại ruộng cho đều giữa các nhà'], 'Cưới muộn hạ đường sinh, điểm dừng dời sang mức thu nhập cao hơn. Thêm kênh chỉ lặp lại câu chuyện cũ.'),
    num('Tục cưới muộn làm số ca sinh còn 14 + 2y, tử vẫn 50 − y. Thu nhập lâu dài mới?', malthus(24, 0, -6).y, 'bao', '14 + 2y = 50 − y, 3y = 36, y = 12.'),
  ] },
  terms: [
    ['Bẫy Malthus', 'Malthusian trap', 'Thu nhập tăng làm dân đông lên, rồi dân đông kéo thu nhập về mức cũ.'],
    ['Lợi ích biên giảm dần', 'Diminishing returns', 'Thêm người trên cùng mảnh đất thì mỗi người sau làm ra ít hơn.'],
    ['Điểm dừng dân số', 'Population equilibrium', 'Mức thu nhập và dân số mà sinh vừa bằng tử.'],
    ['Kìm hãm phòng ngừa', 'Preventive check', 'Dân số bớt tăng vì người ta cưới muộn, sinh ít.'],
    ['Kìm hãm bằng tử vong', 'Positive check', 'Dân số bớt tăng vì đói, bệnh, chiến tranh.'],
    ['Thoát bẫy', 'The escape', 'Lúc công nghệ chạy nhanh hơn dân số, năm này qua năm khác.'],
  ],
});
