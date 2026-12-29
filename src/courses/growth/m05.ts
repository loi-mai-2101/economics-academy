import { bars, defineModule, ex, f, lab, list, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { aggregate, rate } from './model';

export default defineModule({
  id: 5, title: 'Cách mạng công nghiệp: chuyện gì đã xảy ra', refs: 'LSE EH238 · Allen (2009), Engels’ pause: bảng 1 · Crafts (2020), Slow Real Wage Growth during the Industrial Revolution · Wrigley, Energy and the English Industrial Revolution · CORE Econ: mục 2.7',
  goal: 'Kể lại được cách mạng công nghiệp bằng con số: bông, than, và vì sao cả nước vẫn đi chậm.',
  lessons: [
    { title: 'Một chiếc áo sơ mi, 500 giờ kéo sợi', idea: 'Bước ngoặt đầu tiên nằm ở việc nhàm chán nhất: kéo bông thành sợi.', blocks: [
      ex('Sử gia Eve Fisher ước tính một chiếc áo sơ mi thời xưa tốn 579 giờ làm, trong đó **500 giờ là kéo sợi**. Trả theo lương tối thiểu liên bang Mỹ năm 2022, chiếc áo đó giá gần $4.200.'),
      table(['Cách kéo sợi', 'Một người làm bằng mấy người quay tay'], ['Guồng quay tay', '1'], ['Máy jenny đời đầu (thập niên 1760)', '8'], ['Máy mule cuối thế kỷ 19', 'Vài người trông một máy thay hơn 1.000 người']),
      p('Kéo sợi nhanh lên thì khâu dệt thành chỗ nghẽn. Thợ dệt tay được trả hậu hĩnh trong vài chục năm. Rồi tới lượt máy dệt ra đời, và nghề dệt tay sụp đổ. Phát minh ở khâu này **tạo áp lực** cho khâu kế tiếp.'),
      p('Trong ngành bông có chuyện quen của Vi mô 1: chi phí giảm, đường cung dịch xuống, giá vải rơi, lượng bán tăng vọt. Món từng quý thành đồ mặc hằng ngày.'),
    ] },
    { title: 'Than: ruộng nằm dưới lòng đất', idea: 'Trước kia nhiệt lấy từ củi, sức lấy từ cỏ, nên đều tranh đất với lúa. Than cởi cái nút đó.', blocks: [
      p('Tony Wrigley dựng lại toàn bộ năng lượng nước Anh và xứ Wales đã dùng: sức người, sức ngựa, củi, gió, nước, than.'),
      bars('Than chiếm bao nhiêu trong năng lượng của Anh và xứ Wales', '%', [['1561–1570', 10.6], ['1650–1659', 33.4], ['1700–1709', 49.7], ['1750–1759', 61], ['1800–1809', 79], ['1850–1859', 92]]),
      p('Để ý hai điều. Than đã chiếm **một nửa từ năm 1700**, trước cả máy hơi nước của Watt: lúc đầu nó dùng để sưởi, nấu muối, đốt gạch. Và tổng năng lượng mỗi người tăng từ khoảng 19 nghìn lên 96 nghìn megajoule, tức gấp 5 lần.'),
      p('Wrigley gọi nền kinh tế cũ là **kinh tế hữu cơ**: mọi thứ mọc lên từ đất mỗi năm, nên có trần. Than là ánh nắng để dành từ hàng trăm triệu năm. Đào nó lên thì không mất ruộng.'),
      warn('Món lời đó có hoá đơn gửi sau. Khí thải tích lại trong không khí tới tận hôm nay (chương 13).'),
    ] },
    { title: 'Lừng lẫy trong xưởng, lặng lẽ trên cả nước', idea: 'Một ngành nhỏ tăng rất nhanh vẫn chỉ kéo cả nước nhích lên một chút.', blocks: [
      steps('Ngành mới chiếm 10% kinh tế, năng suất tăng 4% một năm. Chín phần mười còn lại (ruộng, xây nhà, đi ở, buôn bán) gần như đứng yên. Cả nước tăng bao nhiêu?', 'Phần góp của ngành mới: 10% × 4 = **0,4 điểm %**.', 'Phần góp của ngành cũ: 90% × 0 = 0.', 'Cả nước: chỉ **0,4%** một năm. Một đời người mới khá lên được một phần tư.'),
      f('Cả nước = tỉ trọng mới × tốc độ mới + tỉ trọng cũ × tốc độ cũ'),
      lab('sectors'),
      p('Trước năm 1985, sách vở hay tả một cú cất cánh đột ngột. Nick Crafts và Knick Harley tính lại và thấy tăng trưởng quanh 1780–1830 **chậm hơn nhiều** so với cách kể cũ. Lý do chính là hai dòng ở trên: ngành bông và sắt còn nhỏ.'),
      warn('Chậm không có nghĩa là không quan trọng. Điều mới là nó **không dừng lại**. Trước đó, mọi đợt khá lên đều tắt.'),
    ] },
    { title: 'Tăng trưởng đến từ đâu', idea: 'Phần lớn không đến từ chất thêm máy, mà từ cách làm tốt hơn.', blocks: [
      p('Vĩ mô 1 và 2 đã dạy tách tăng trưởng thành phần do máy và phần **TFP** (làm giỏi hơn với cùng máy và người). Robert Allen làm việc đó cho nước Anh, thêm một phần nữa là đất:'),
      table(['Giai đoạn', 'Sản lượng mỗi người làm (% mỗi năm)', 'Do thêm máy', 'Do đất', 'Do TFP'], ['1760–1800', '0,26', '0,11', '−0,04', '0,19'], ['1800–1830', '0,63', '0,13', '−0,19', '0,69'], ['1830–1860', '1,12', '0,37', '−0,19', '0,94'], ['1860–1900', '1,03', '0,30', '−0,16', '0,89']),
      p('Cột đất mang dấu trừ: dân đông lên mà đất vẫn thế, nên **mỗi người ít đất hơn**. Đó là Malthus vẫn đang kéo. Lần này TFP kéo mạnh hơn.'),
      p('Ước lượng khác cho số khác. Crafts (2020), dùng dữ liệu mới hơn, có sản lượng mỗi lao động tăng 0,43% (1770–1800), 0,31% (1800–1830) rồi 0,92% (1830–1860). Hai bên cãi nhau về chỗ gãy, nhưng cùng thấy: **nhanh rõ rệt chỉ sau 1830**.'),
    ] },
    { title: 'Có đáng gọi là cách mạng không', idea: 'Xét theo tốc độ thì không giống cách mạng. Xét theo hướng đi thì đúng là cách mạng.', blocks: [
      ex('Tăng 0,3% một năm: mất hơn 230 năm mới gấp đôi. Tăng 1%: 70 năm. Người Anh năm 1800 khó mà nhận ra mình đang ở giữa một bước ngoặt.'),
      list('**Mới:** tăng trưởng kéo dài qua nhiều thế hệ, dân số và thu nhập cùng tăng một lúc.', '**Mới:** nhiều người rời ruộng. Năm 1831, khoảng 42% người làm ở Anh và xứ Wales ở trong ngành chế tạo, 27% làm ruộng (Heblich, Redding và Voth).', '**Không mới:** nước Anh đã khá giả và đốt than nhiều từ trước đó cả trăm năm.'),
      p('Vì thế câu hỏi "vì sao" tách làm hai. Vì sao Anh **sẵn sàng** từ trước 1760? Và vì sao lần này tiến bộ **không tắt**? Chương sau đi vào hai câu đó.'),
    ] },
  ],
  quiz: [
    num('Ngành bông chiếm 8% kinh tế, năng suất tăng 5% một năm. Phần còn lại tăng 0,1%. Cả nước tăng bao nhiêu % một năm? (3 chữ số lẻ)', aggregate(8, 5, 0.1), '%', '0,08 × 5 + 0,92 × 0,1 = 0,4 + 0,092 = 0,492.', 0.006),
    mcq('Vì sao năng suất cả nước Anh quanh năm 1800 tăng chậm dù máy móc rất ấn tượng?', 'Vì các ngành dùng máy mới còn chiếm phần nhỏ', ['Vì máy móc thời đó thật ra kém hơn cả làm bằng tay', 'Vì nhà nước Anh cấm dùng máy ở ngoài các thành phố', 'Vì công nhân đập phá gần hết số máy móc vừa lắp xong'], 'Tốc độ chung là trung bình có tính theo tỉ trọng. Có đập máy thật (phong trào Luddite), nhưng quy mô nhỏ.'),
    num('Máy jenny đời đầu có 8 cọc sợi, một người làm bằng 8 người quay tay. Một chiếc áo cần 500 giờ kéo sợi bằng tay. Dùng jenny thì còn mấy giờ?', 500 / 8, 'giờ', '500 / 8 = 62,5 giờ.', 0.1),
    num('Kéo sợi giảm từ 500 xuống 62,5 giờ, các việc khác vẫn là 79 giờ. Tổng giờ làm một chiếc áo giảm bao nhiêu %? (làm tròn tới hàng đơn vị)', (1 - (62.5 + 79) / 579) * 100, '%', '(62,5 + 79) / 579 ≈ 0,244, giảm 76%. Giờ thì 79 giờ kia thành phần lớn nhất: chỗ nghẽn dời đi.', 1),
    mcq('Năm 1700 than đã là một nửa năng lượng nước Anh. Điều này nói gì về máy hơi nước của Watt?', 'Than được dùng nhiều từ trước, chủ yếu để đốt lấy nhiệt', ['Máy của Watt đã có mặt ở khắp nước Anh từ năm 1700', 'Than chỉ có ích từ khi có máy hơi nước chạy được', 'Máy của Watt chạy bằng củi nên không liên quan'], 'Watt cải tiến máy hơi nước ở nửa sau thế kỷ 18. Than sưởi nhà và nung gạch đã lâu.'),
    mcq('Vì sao gọi than là "ruộng nằm dưới lòng đất"?', 'Vì nó cho nhiệt mà không cần dành đất trồng củi', ['Vì nó làm cho đất trồng lúa phía trên màu mỡ hơn', 'Vì mỏ than được đào ngay bên dưới các ruộng lúa', 'Vì người làm ruộng phải nộp than thay cho nộp thóc'], 'Trong kinh tế hữu cơ, củi, cỏ cho ngựa và lúa tranh nhau một mảnh đất. Than đứng ngoài cuộc tranh đó.'),
    num('Theo Allen, 1830–1860 sản lượng mỗi lao động tăng 1,12% một năm, trong đó TFP góp 0,94. TFP chiếm bao nhiêu %? (làm tròn tới hàng đơn vị)', (0.94 / 1.12) * 100, '%', '0,94 / 1,12 ≈ 84%.', 1),
    mcq('Trong bảng của Allen, phần do đất mang dấu trừ. Vì sao?', 'Dân tăng nhanh hơn đất nên mỗi người có ít đất hơn', ['Đất đai nước Anh bị nhà máy làm cho cằn cỗi đi', 'Địa chủ đem phần lớn đất đai bán ra nước ngoài', 'Giá đất giảm nên đất đóng góp ít tiền hơn trước'], 'Đây là lực Malthus. Nó vẫn còn đó, chỉ là lần này bị TFP lấn át.'),
    num('Sản lượng mỗi lao động tăng 0,31% một năm trong 1800–1830 (Crafts). Sau 30 năm tăng tổng cộng bao nhiêu %? (làm tròn 1 chữ số)', (1.0031 ** 30 - 1) * 100, '%', '1,0031^30 ≈ 1,097.', 0.1),
    num('Tăng 0,92% một năm thì bao nhiêu năm gấp đôi? (dùng quy tắc 70, làm tròn tới hàng đơn vị)', 70 / 0.92, 'năm', '70 / 0,92 ≈ 76 năm.', 1),
    multi('Điều nào **thật sự mới** ở nước Anh sau 1760, so với các đợt khá lên trước đó?', ['Tăng trưởng không tắt qua nhiều thế hệ', 'Dân số và thu nhập cùng tăng một lúc'], ['Người Anh lần đầu biết đốt than', 'Người Anh lần đầu giàu hơn người Tây Ban Nha'], 'Than đã phổ biến từ trước 1700, và Anh đã vượt Tây Ban Nha từ lâu.'),
    mcq('Kéo sợi được cơ khí hoá trước dệt. Trong vài chục năm sau đó, chuyện gì xảy ra với thợ dệt tay?', 'Lương lên cao vì sợi nhiều mà người dệt thiếu', ['Lương giảm ngay vì vải bán ra rẻ đi nhanh chóng', 'Mất việc ngay lập tức vì không còn cần tới vải nữa', 'Không có gì đổi vì dệt và kéo sợi không dính gì nhau'], 'Sợi rẻ làm tăng cầu với khâu dệt. Chỉ khi có máy dệt thì nghề này mới sụp.'),
  ],
  study: { title: 'Nghề dệt tay, lên rồi xuống', story: 'Số thật (Allen 2018 và Wood 1910, dẫn trong Crafts 2020). Thợ dệt tay ở Anh có 37.000 người năm 1780, 240.000 người năm 1820, 43.000 người năm 1850. Lương tuần: 75 xu (1770), 276 xu (1805, năm đỉnh), 75 xu (1830).', steps: [
    num('Lương năm đỉnh gấp mấy lần năm 1770?', 276 / 75, 'lần', '276 / 75 = 3,68.'),
    num('Từ 1805 tới 1830 lương giảm trung bình bao nhiêu % một năm? (ghi số dương, làm tròn 1 chữ số)', -rate(276, 75, 25), '%', '(75 / 276)^(1/25) − 1 ≈ −5,1%. Rơi đều như thế suốt 25 năm.', 0.1),
    num('Số thợ còn lại năm 1850 bằng bao nhiêu % năm 1820? (làm tròn tới hàng đơn vị)', (43 / 240) * 100, '%', '43 / 240 ≈ 18%.', 1),
    mcq('Lương bắt đầu rơi từ 1805 nhưng tới 1820 số thợ vẫn rất đông. Lời giải thích hợp lý nhất?', 'Người đã lành nghề khó đổi nghề nên nán lại dù lương thấp', ['Người ta không hề biết là lương của mình đang giảm đi', 'Máy dệt cần nhiều thợ dệt tay để vận hành ở nhà máy', 'Luật cấm người thợ dệt tay chuyển sang làm nghề khác'], 'Tay nghề riêng của một nghề mất giá khi đổi nghề. Đây là chi phí thật của tiến bộ, rơi vào một nhóm người cụ thể.'),
    mcq('Cả nước giàu lên nhờ máy dệt. Câu nào đánh giá công bằng nhất?', 'Tổng lợi ích lớn hơn thiệt hại, nhưng người chịu thiệt không được bù', ['Vì cả nước giàu lên nên không có ai thực sự bị thiệt', 'Vì có người bị thiệt nên máy dệt làm cả nước nghèo đi', 'Thợ dệt tay thiệt vì họ lười học cách dùng máy mới'], 'Lợi ích chia mỏng cho mọi người mua vải, thiệt hại dồn vào một nghề có hơn hai trăm nghìn người. Hai việc cùng đúng.'),
  ] },
  terms: [
    ['Cách mạng công nghiệp', 'Industrial Revolution', 'Quãng khoảng 1760–1850 ở Anh, khi máy móc và than lan ra và tăng trưởng không còn tắt.'],
    ['Máy jenny', 'Spinning jenny', 'Máy kéo nhiều sợi một lúc bằng sức một người.'],
    ['Kinh tế hữu cơ', 'Organic economy', 'Nền kinh tế lấy hết nhiệt, sức kéo, đồ ăn từ những gì mọc trên đất mỗi năm.'],
    ['Chỗ nghẽn', 'Bottleneck', 'Khâu chậm nhất, giữ chân cả dây chuyền.'],
    ['Góp vào tăng trưởng', 'Growth contribution', 'Tỉ trọng của một ngành nhân với tốc độ tăng của nó.'],
  ],
});
