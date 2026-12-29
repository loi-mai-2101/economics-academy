import { defineModule, dir, ex, f, flow, lab, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { hours, round } from './model';

export default defineModule({
  id: 9, title: 'Chu kỳ kinh tế không cần tiền', refs: 'Kurlat: chương về chu kỳ kinh doanh thực (chương mẫu mở miễn phí) · Garin–Lester–Sims: phần mô hình tân cổ điển · MIT 14.05 (2013): bài 9',
  goal: 'Đo chu kỳ kinh tế, giải thích nó chỉ bằng năng suất và lựa chọn của dân, rồi xem cách giải thích đó đúng tới đâu.',
  lessons: [
    { title: 'Tách sóng khỏi thuỷ triều', idea: 'Muốn đo chu kỳ, vẽ một đường xu hướng mượt rồi nhìn phần lệch khỏi nó.', blocks: [
      p('GDP Mỹ hôm nay gấp hơn mười lần năm 1948. Đó là thuỷ triều, tức các chương 1–4. Giờ ta nhìn **sóng**: phần GDP nằm trên hoặc dưới đường xu hướng. Cách tách hay dùng là **bộ lọc Hodrick–Prescott**, cho máy tìm đường vừa mượt vừa bám sát số liệu.'),
      pic('hp'),
      table(['Mỹ 1948–2019, theo quý', 'Dao động (độ lệch chuẩn)', 'So với GDP', 'Đi cùng GDP (tương quan)'], ['GDP', '1,6%', '1', '1'], ['Tiêu dùng', '1,2%', '0,8', '0,8'], ['Đầu tư', '7,2%', '4,6', '0,9'], ['Giờ làm', '1,9%', '1,2', '0,9'], ['Sản lượng mỗi giờ', '1,1%', '0,7', '0,4'], ['Tỉ lệ thất nghiệp', '0,8 điểm', '', '−0,9']),
      p('Bảng này tính từ số liệu FRED. Ba điều phải giải thích được: tiêu dùng êm hơn GDP, đầu tư dữ dội hơn nhiều, và giờ làm lên xuống còn mạnh hơn GDP một chút.'),
      warn('"Chu kỳ" không có nghĩa là đều đặn. Không ai đoán được đợt suy thoái sau từ lịch. Và đường xu hướng do ta chọn: cách tách khác cho con số hơi khác.'),
    ] },
    { title: 'Robinson gặp mùa cá tốt', idea: 'Năm được mùa, người khôn làm nhiều hơn, ăn thêm một ít, và để dành phần lớn.', blocks: [
      p('Hãy bỏ hết tiền, ngân hàng, giá cả. Robinson sống một mình trên đảo. Năm nay cá nhiều lạ thường, năm sau có lẽ lại như cũ. Anh nên làm gì?'),
      flow(['up', 'Một giờ câu được nhiều hơn'], ['clock', 'Làm nhiều giờ hơn', 'lúc này công cao'], ['cart', 'Ăn thêm chút ít', 'chia đều ra các năm'], ['tool', 'Để dành phần lớn', 'đóng thuyền mới']),
      p('Cả ba phản ứng đều đã học. Ăn thêm ít vì tiền tạm thời thì rải ra (chương 5). Để dành nhiều nên đầu tư nhảy mạnh. Làm nhiều giờ hơn vì lương tăng tạm thời (chương 8).'),
      steps('Giờ làm, dùng công thức N = 8 − a/(2w) ở chương 8', 'Bình thường w = 10, a = 40: làm **6** giờ.', 'Lương tăng **tạm thời** lên 12, của cải a như cũ: 8 − 40/24 = **6,33** giờ.', 'Lương tăng **vĩnh viễn** lên 12 thì của cải cũng tăng theo tỉ lệ, a = 48: 8 − 48/24 = **6** giờ, không đổi.'),
      p('Dời giờ làm về lúc công cao gọi là **thay thế theo thời gian**. Nó là động cơ chính của thuyết này: không có nó thì giờ làm không dao động.'),
    ] },
    { title: 'Mô hình chu kỳ kinh doanh thực', idea: 'Solow, cộng Euler, cộng chọn giờ làm, rồi cho năng suất lên xuống ngẫu nhiên.', blocks: [
      p('Finn Kydland và Edward Prescott (1982) đưa câu chuyện trên vào mô hình cả nước. Gọi là **RBC** (real business cycle): "thực" vì không có tiền và giá dính. Trường hợp đơn giản nhất giải được bằng tay.'),
      ex('Một đảo có thuyền chỉ dùng được một mùa. Mùa thường làm ra 100: ăn 70, để dành 30 đóng thuyền. Trúng mùa làm ra 120: ăn 84, để dành 36. Ăn nhiều hơn, để dành nhiều hơn, mà tỉ lệ vẫn **30%**. Vì sao tỉ lệ này đứng yên, và 30% ở đâu ra?'),
      steps('Vốn hỏng hết sau một kỳ, u = ln c. Đoán rằng dân để dành tỉ lệ cố định s', 'Khi đó c = (1 − s)Y và vốn kỳ sau K\' = sY.', 'Euler: `\\frac{1}{c} = \\beta\\,\\frac{MPK\'}{c\'}`, với `MPK\' = \\alpha\\frac{Y\'}{K\'}`.', 'Thay vào: `\\frac{1}{(1-s)Y} = \\beta\\,\\frac{\\alpha Y\'}{sY}\\cdot\\frac{1}{(1-s)Y\'}`.', 'Y, Y\' và 1 − s triệt tiêu, còn `1 = \\alpha\\beta/s`. Vậy **s = α × β**: đúng là cố định. Đảo ở trên có α = 1/3, β = 0,9 nên s = 30%.'),
      p('Bản dễ này cho đầu tư và tiêu dùng dao động như nhau, chưa đúng số liệu. Khi vốn bền hơn (hỏng 2,5% một quý) và được chọn giờ làm, máy tính phải giải. Kết quả ở đây:'),
      lab('rbc'),
      p('Với cú sốc tắt chậm, mô hình cho đúng thứ tự: đầu tư nhảy mạnh nhất, rồi sản lượng, tiêu dùng êm nhất. Không cần ai phạm sai lầm, không cần giá dính. Chỗ còn hụt: giờ làm trong đồ thị (ở mức đặt sẵn) chỉ đổi bằng chừng một phần ba sản lượng, còn ngoài đời thì mạnh hơn cả GDP.'),
    ] },
    { title: 'Hai phe cãi nhau', idea: 'Mô hình khớp nhiều con số, nhưng nguồn cú sốc và giờ làm của nó khó tin.', blocks: [
      table(['Câu hỏi', 'Phe RBC', 'Phe phản đối'], ['Năng suất tụt lùi từ đâu ra?', 'Luật mới, giá dầu, phân bổ sai cũng là cú sốc năng suất', 'Suy thoái là quên công nghệ sao? Số dư Solow giảm vì máy chạy cầm chừng'], ['Người ta tự chọn nghỉ lúc suy thoái?', 'Số người đi làm đổi nhiều, dù mỗi người đổi giờ ít', 'Người mất việc nói họ **muốn** làm. Giờ làm mỗi người ít nhạy với lương'], ['Năng suất tăng thì giờ làm tăng?', 'Có', 'Galí (1999): số liệu cho thấy giờ làm **giảm**'], ['Tiền tệ có quan trọng không?', 'Rất ít', 'Fed siết mạnh đầu thập niên 1980, suy thoái theo sau']),
      p('Bằng chứng của Galí cũng bị cãi: đổi cách đưa giờ làm vào mô hình thống kê thì kết quả đảo chiều (Christiano, Eichenbaum và Vigfusson). Vì vậy đừng coi phe nào đã thắng tuyệt đối.'),
      p('Di sản không ai bỏ: **cách làm**. Mọi mô hình vĩ mô hiện đại, kể cả của phe đối lập, đều xây từ người tiêu dùng tối ưu theo thời gian và so với số liệu bằng mô phỏng. Chương 10 lấy đúng bộ khung này rồi thêm giá dính.'),
    ] },
    { title: 'Phê phán Lucas', idea: 'Đổi luật chơi thì người chơi đổi cách chơi, nên quan hệ cũ trong số liệu không còn đúng.', blocks: [
      ex('Cửa hàng thấy hễ treo biển "sắp hết hàng" là khách mua nhanh gấp đôi. Chủ bèn treo biển mỗi ngày. Vài tuần sau chẳng ai để ý nữa. Số liệu cũ không sai, nhưng nó chỉ đúng khi biển **được treo thật thà**.'),
      p('Robert Lucas (1976) nói chính sách cũng vậy. Số liệu cũ cho thấy lạm phát cao đi với thất nghiệp thấp. Nếu chính phủ cố tình tăng lạm phát để tận dụng thì dân đổi dự đoán, và quan hệ đó vỡ. Thập niên 1970, nhiều nước có cả lạm phát lẫn thất nghiệp cao.'),
      f('Hệ số ước lượng từ quá khứ tuỳ thuộc vào chính sách trong quá khứ'),
      p('Muốn dự đoán tác động của luật mới, phải biết những thứ **không đổi theo luật**: sở thích, công nghệ, ràng buộc. Đó là lý do môn này suy mọi thứ từ lựa chọn của người dân và của hãng, thay vì chỉ nối đường qua các điểm số liệu.'),
      warn('Phê phán này không nói số liệu vô dụng. Nó đòi bạn nói rõ: khi chính sách đổi thì cái gì giữ nguyên, cái gì đổi theo?'),
    ] },
    { title: 'Suy thoái tốn kém tới đâu?', idea: 'Nếu mọi người chia nhau đều cú sốc thì cái giá rất nhỏ. Nhưng họ không chia đều.', blocks: [
      steps('Phép tính kiểu Lucas (1987)', 'Tiêu dùng cả nước dao động quanh xu hướng với độ lệch chuẩn 1,2%.', 'Với u = ln c, người ghét rủi ro chịu bỏ tối đa khoảng ½ × phương sai để được êm hẳn.', '½ × 0,012² = 0,00007, tức **0,007%** tiêu dùng.', 'Người tiêu $50.000 một năm chỉ chịu trả chừng **$3,6** để xoá mọi chu kỳ!'),
      p('Nếu phép tính này đúng thì chống suy thoái gần như không đáng công, và nên dồn sức cho tăng trưởng. Nhưng nó giả định ai cũng mất như nhau.'),
      ex('Suy thoái làm sản lượng giảm 3%. Đó không phải là 100 người mỗi người mất 3%. Thường là vài người mất **cả** việc làm, và nhiều năm sau lương họ vẫn thấp hơn người cùng lứa.'),
      p('Tính cả phần dồn lên một số người, và việc suy thoái sâu có thể để lại sẹo lâu dài, cái giá lớn hơn nhiều lần. Lớn bao nhiêu thì vẫn còn tranh luận.'),
    ] },
  ],
  quiz: [
    multi('Đâu là đặc điểm chu kỳ của Mỹ sau 1948?', ['Đầu tư dao động mạnh hơn GDP', 'Tiêu dùng đi cùng chiều với GDP'], ['Tiêu dùng dao động mạnh hơn GDP', 'Thất nghiệp đi cùng chiều với GDP'], 'Đầu tư gấp hơn 4 lần GDP, tiêu dùng chỉ khoảng 0,8 lần. Thất nghiệp đi ngược chiều.'),
    num('GDP đang cao hơn xu hướng 1,5%. Đầu tư thường dao động gấp 4,6 lần GDP và đi cùng chiều. Đoán đầu tư cao hơn xu hướng khoảng bao nhiêu phần trăm?', 1.5 * 4.6, '%', '1,5 × 4,6. Đây chỉ là đoán thô, vì tương quan chưa phải là 1.', 0.15),
    dir('Trong mô hình RBC, năng suất tăng **tạm thời**. Ngay lúc đó:', [['Giờ làm', 'up'], ['Tiêu dùng', 'up'], ['Đầu tư', 'up']], 'Làm nhiều khi công cao, ăn thêm một ít, để dành phần lớn.'),
    mcq('Cùng độ lớn, cú sốc năng suất **vĩnh viễn** khác cú sốc tạm thời thế nào trong RBC?', 'Tiêu dùng tăng nhiều hơn, giờ làm tăng ít hơn', ['Tiêu dùng tăng ít hơn, giờ làm tăng nhiều hơn', 'Cả hai đều không phản ứng', 'Chỉ đầu tư thay đổi'], 'Vĩnh viễn thì của cải cả đời tăng nhiều: muốn tiêu hơn và nghỉ hơn, nên bớt lý do dồn việc vào lúc này.'),
    num('Giờ làm N = 8 − a/(2w). Bình thường w = 20, a = 80. Lương tăng tạm thời lên 25, a không đổi. Giờ làm mới?', hours(25, 80), 'giờ', '8 − 80/50 = 6,4, từ mức cũ 6.'),
    num('Mô hình RBC giải tay (vốn hỏng hết sau một kỳ, u = ln c): số mũ của vốn α = 0,4, mức coi trọng tương lai β = 0,95. Dân để dành bao nhiêu phần trăm sản lượng?', 0.4 * 0.95 * 100, '%', 's = αβ = 0,4 × 0,95.', 0.1),
    mcq('Số dư Solow giảm trong suy thoái. Phe phản đối RBC giải thích thế nào?', 'Hãng giữ người và máy nhưng cho chạy cầm chừng', ['Các hãng quên mất cách làm ra sản phẩm mà họ vẫn làm', 'Dân số giảm trong suy thoái', 'Giá máy móc tăng vọt trong suy thoái'], 'Đo số máy đang có thay vì số giờ máy chạy thì sản lượng giảm sẽ bị tính nhầm thành năng suất giảm. Đây là hệ quả của suy thoái, không phải nguyên nhân.'),
    mcq('Galí thấy giờ làm giảm sau cú sốc công nghệ tốt. Kết quả này hợp với mô hình nào?', 'Mô hình có giá dính: cầu chưa tăng kịp nên cần ít người hơn', ['Mô hình RBC cơ bản với cú sốc tạm thời', 'Mô hình Solow với dân số tăng', 'Mô hình AK'], 'Giá chưa giảm thì người mua chưa mua thêm. Cùng lượng hàng mà mỗi giờ làm nhiều hơn thì cần ít giờ hơn.'),
    mcq('Trước nay, cứ báo cáo trường học được công bố là giá nhà quanh trường điểm cao tăng. Bộ Giáo dục định bắt mọi trường công bố điểm kiểu mới. Phê phán Lucas nhắc điều gì?', 'Trường và phụ huynh sẽ đổi hành vi, nên quan hệ cũ có thể sai', ['Số liệu cũ chắc chắn bị nhập sai', 'Giá nhà không bao giờ liên quan tới trường học', 'Phải chờ đúng một chu kỳ kinh tế rồi mới đổi luật'], 'Quan hệ đo được sinh ra dưới luật cũ. Luật mới làm người ta phản ứng khác.'),
    num('Tiêu dùng dao động quanh xu hướng với độ lệch chuẩn 2%. Theo công thức ½ × phương sai, cái giá là bao nhiêu phần trăm tiêu dùng?', 0.5 * 0.02 ** 2 * 100, '%', '½ × 0,0004 = 0,0002 = 0,02%.', 0.0005),
    mcq('Phản biện mạnh nhất với phép tính "chu kỳ chỉ đáng vài đô một năm"?', 'Thiệt hại dồn vào một số ít người mất việc', ['Độ lệch chuẩn tiêu dùng thật ra là 20%', 'Hàm ln không áp dụng được cho người ghét rủi ro', 'Tăng trưởng dài hạn không quan trọng'], 'Trung bình cả nước che mất việc một số người mất gần hết thu nhập còn số đông không mất gì.'),
    dir('Trong mô hình RBC, giờ làm trở nên **ít** nhạy với lương hơn. So với trước, cùng một cú sốc năng suất:', [['Phản ứng của giờ làm', 'down'], ['Phản ứng của sản lượng', 'down']], 'Người ta ít dồn việc vào lúc công cao, nên cú sốc không được khuếch đại thêm bao nhiêu.'),
  ],
  study: { title: 'Đảo Coral và vụ mùa', story: 'Đảo Coral sống bằng cá, vốn (thuyền) chỉ dùng được một mùa. Sản lượng Y = A·K^0,5, dân có u = ln c và β = 0,8. Bình thường A = 5. Vốn mùa này là 4. (Số giả định.)', steps: [
    num('Dân để dành bao nhiêu phần trăm sản lượng? (s = αβ)', 40, '%', '0,5 × 0,8.', 0.1),
    num('Mùa bình thường, A = 5, K = 4: sản lượng?', 10, '', '5 × √4.'),
    num('Mùa này trúng lớn, A = 6. Tiêu dùng mùa này là bao nhiêu?', 0.6 * 12, '', 'Y = 6 × 2 = 12, tiêu 60%.'),
    num('Mùa sau A về lại 5. Sản lượng mùa sau? (vốn = phần để dành mùa này, 2 chữ số lẻ)', round(5 * Math.sqrt(4.8), 2), '', 'K = 0,4 × 12 = 4,8. 5 × 2,191 = 10,95.', 0.01),
    mcq('Cú sốc đã hết mà mùa sau sản lượng vẫn cao hơn 10. Vì sao?', 'Phần để dành của mùa tốt đã thành thêm thuyền', ['Vì A chưa thật sự về lại 5', 'Vì dân làm nhiều giờ hơn mãi mãi', 'Vì mô hình này không có trạng thái dừng nào để quay về'], 'Vốn mang cú sốc sang kỳ sau. Đây là cách một cú sốc ngắn tạo ra một con sóng dài.'),
  ] },
  terms: [
    ['Bộ lọc Hodrick–Prescott', 'Hodrick–Prescott (HP) filter', 'Cách tách số liệu thành xu hướng mượt và phần dao động.'],
    ['Chu kỳ kinh doanh thực', 'Real business cycle (RBC)', 'Thuyết giải thích chu kỳ bằng cú sốc năng suất và lựa chọn tối ưu, không cần tiền tệ.'],
    ['Thay thế theo thời gian', 'Intertemporal substitution', 'Dời việc làm hoặc tiêu dùng sang lúc có lợi hơn.'],
    ['Phản ứng xung', 'Impulse response', 'Đường đi của các đại lượng sau một cú sốc duy nhất.'],
    ['Phê phán Lucas', 'Lucas critique', 'Quan hệ đo từ quá khứ có thể vỡ khi chính sách đổi, vì người ta đổi hành vi.'],
    ['Nền tảng vi mô', 'Microfoundations', 'Suy hành vi cả nền kinh tế từ lựa chọn của người dân và hãng.'],
  ],
});
