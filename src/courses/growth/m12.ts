import { bars, defineModule, dir, ex, lab, list, mcq, multi, num, p, pic, table, warn } from '../../dsl';
import { rate, yearsTo } from './model';

export default defineModule({
  id: 12, title: 'Thế kỷ 20: phép màu và đường cụt', refs: 'Young (1992), A Tale of Two Cities · Rodrik (1994) · Lane (2025) · Allen (2003), Farm to Factory · Cheremukhin và cộng sự (2013) · Markevich, Naumenko và Qian (2021) · Zhu (2024) · Patel, Sandefur và Subramanian (2021) · Maddison Project Database 2023',
  goal: 'So được các con đường tăng trưởng của thế kỷ 20, kể cả cái giá con người phải trả.',
  lessons: [
    { title: 'Phép màu Đông Á', idea: 'Vài nước đi từ nghèo tới giàu trong một đời người, nhanh hơn mọi nước từng làm trước đó.', blocks: [
      table(['Nơi', 'GDP mỗi người 1960', '1990', 'Tăng mỗi năm'], ['Hàn Quốc', '$1.548', '$13.874', '7,6%'], ['Đài Loan', '$2.157', '$15.841', '6,9%'], ['Singapore', '$3.464', '$22.666', '6,5%']),
      p('Điểm chung: để dành và đầu tư rất nhiều, trường học phổ cập sớm, bán hàng ra thế giới, tỉ lệ sinh giảm nhanh. Rồi tới chỗ cãi nhau: **phép màu chạy bằng gì?**'),
      list('**Alwyn Young:** bằng mồ hôi. Đếm kỹ máy móc và giờ học thì TFP không có gì lạ. Ở Singapore 1970–1990 phần của TFP gần bằng 0, còn Hong Kong khoảng một phần ba.', '**Chang-Tai Hsieh:** nếu chỉ chất thêm máy thì lãi của vốn phải rơi mạnh. Ở Singapore nó không rơi. Vậy số liệu quốc gia có vấn đề, và TFP cao hơn thế.'),
      lab('accum'),
      p('Vì sao đáng cãi? Dồn máy thì có ngày hết hơi, vì lợi ích biên giảm dần. Học được cách làm mới thì đi tiếp được.'),
    ] },
    { title: 'Nhà nước giúp hay cản', idea: 'Hàn Quốc và Đài Loan vừa mở cửa bán hàng, vừa có nhà nước chọn ngành để đẩy. Phần nào có công?', blocks: [
      table(['Phe', 'Lý lẽ'], ['Thị trường', 'Bí quyết là bán ra nước ngoài, giá đúng, lạm phát thấp. Nhà nước chọn ngành phần lớn là tốn tiền.'], ['Nhà nước dẫn đường', 'Amsden, Wade, Rodrik: vay rẻ, trợ giá, phối hợp đầu tư đã đẩy các hãng vào những ngành mà một mình họ không dám vào.']),
      p('Nathan Lane (2025) xem lại chương trình **công nghiệp nặng và hoá chất** của Hàn Quốc 1973–1979. Các ngành được đẩy đã lớn lên và cạnh tranh được, các hãng mua hàng của chúng cũng hưởng lợi, và lợi ích còn lại sau khi chính sách dừng.'),
      ex('Một điều kiện hay được nhắc: ở Hàn Quốc, hãng được vay rẻ phải **xuất khẩu được**. Khách nước ngoài làm giám khảo. Nhiều nước khác cũng trợ giá mà không có giám khảo, nên nuôi mãi hãng yếu.'),
      warn('Nhìn thấy Hàn Quốc thành công rồi kết luận "chính sách công nghiệp có tác dụng" là chọn mẫu theo kết quả. Phải nhìn cả những nước đã thử và thất bại.'),
    ] },
    { title: 'Liên Xô: nhanh, rồi đứng lại', idea: 'Kế hoạch hoá đã dựng được nhà máy rất nhanh, với cái giá khủng khiếp, rồi không tự đổi mới được.', blocks: [
      pic('soviet'),
      p('GDP mỗi người của Liên Xô tăng khoảng 3,4% một năm từ 1928 tới 1970, thuộc loại nhanh. Từ 1973 tới 1989 chỉ còn 1% (Maddison 2023).'),
      list('**Robert Allen** cho rằng kế hoạch hoá công nghiệp nặng đã giúp một nước nghèo lớn nhanh. Nhưng **tập thể hoá** ruộng đất thì gần như không đóng góp gì cho tăng trưởng.', '**Cheremukhin và đồng nghiệp** so với việc nước Nga cứ đi tiếp như trước 1913: 1928–1940 người dân mất cỡ 24% tiêu dùng, chưa kể đàn áp. Câu trả lời của họ cho "có cần Stalin không?" là không.'),
      p('Phải nói thẳng cái giá. Nạn đói **1932–1933** giết khoảng 7 triệu người, chừng 40% là người Ukraina. Markevich, Naumenko và Qian thấy mùa màng năm đó vẫn đủ để tránh thảm hoạ. Người chết vì nhà nước thu đi quá nhiều thóc, và thu nặng hơn ở vùng người Ukraina. Có sử gia nhấn mạnh hơn vào mất mùa và sai lầm.'),
      p('Tính theo tỉ lệ dân, người Kazakh còn mất nhiều hơn: nạn đói 1930–1933 giết hơn một phần tư dân Kazakhstan. Ukraina và nhiều nước coi nạn đói ở Ukraina là tội diệt chủng. Các sử gia còn tranh luận về ý định của chính quyền, không tranh luận về việc hàng triệu người đã chết.'),
      p('Vì sao đứng lại? Hết người ở nông thôn để kéo ra thành phố, chi rất nhiều cho quân sự, và **không ai được lợi khi làm khác đi**: giám đốc chạy theo chỉ tiêu, hãng lỗ không bị đóng.'),
    ] },
    { title: 'Trung Quốc trước và sau 1978', idea: 'Cùng một đất nước, cùng một đảng cầm quyền. Đổi luật chơi về ruộng, giá và buôn bán, tốc độ đổi hẳn.', blocks: [
      p('Trong **Đại nhảy vọt** (từ 1958), nông dân bị dồn vào công xã, thóc bị thu theo số báo cáo thổi phồng. Nạn đói 1958–1962 làm chết khoảng 36 triệu người theo một ước lượng hay dùng, có người ước tới 45 triệu (Our World in Data). Đây là nạn đói lớn nhất thế kỷ 20.'),
      p('Từ 1978, ruộng được giao cho từng nhà, giá dần do chợ quyết, xưởng ở làng xã mọc lên, đặc khu mở cửa cho vốn ngoài. GDP mỗi người theo Maddison:'),
      bars('GDP mỗi người của Trung Quốc', '$ (2011)', [['1952', 1047], ['1978', 1744], ['1998', 4310], ['2008', 8190], ['2022', 19238]]),
      p('Xiaodong Zhu ước lượng TFP tăng **trên 4%** một năm từ 1978 tới 2007. Mười lăm năm sau đó chỉ còn khoảng 1%, dù đầu tư vẫn rất cao. Ngân hàng Thế giới tính gần **800 triệu** người thoát mức sống dưới $1,90 một ngày trong 40 năm.'),
      warn('Có tới hai bài học, đừng chỉ giữ một. Nhà nước mạnh đã gây ra thảm hoạ khi không ai được nói thật. Cũng nhà nước ấy đã làm được đường sá, trường học, và biết thử ở một vùng nhỏ trước khi làm cả nước.'),
    ] },
    { title: 'Khoảng cách rộng ra, rồi hẹp lại', idea: 'Gần hết thế kỷ 20, nước nghèo tính chung không đuổi kịp. Từ quãng 1995–2000 thì bắt đầu.', blocks: [
      lab('converge'),
      p('Dev Patel, Justin Sandefur và Arvind Subramanian (2021) thấy đúng điều bạn vừa kéo ra. Trước thập niên 1990 nước nghèo không đuổi kịp, có lúc còn tụt xa hơn. Từ giữa thập niên đó thì đuổi kịp dần, chủ yếu vì **nước nghèo tăng nhanh hơn và ít sụp hơn**, không phải vì nước giàu chậm lại.'),
      table(['Nước', 'Từ → tới', 'Mỗi năm'], ['Botswana 1960–2000', '$564 → $8.044', '6,9%'], ['Việt Nam 1989–2018', '$1.588 → $6.842', '5,2%'], ['Ghana 1960–2000', '$2.197 → $2.100', '−0,1%'], ['CHDC Congo 1960–2000', '$1.192 → $414', '−2,6%']),
      p('Bảng này có đủ mọi kiểu. Botswana có kim cương **và** giữ được bộ máy trong sạch. Congo cũng giàu khoáng sản nhưng chiến tranh và cướp bóc triền miên. Việt Nam bỏ kế hoạch hoá tập trung từ 1986, giao ruộng, mở cửa buôn bán, gần giống con đường của Trung Quốc.'),
      warn('Mỗi chấm trong đồ thị là một **nước**, không phải một người. Trung Quốc một chấm, một đảo nhỏ cũng một chấm. Muốn biết thế giới có đỡ bất công không thì phải đếm theo người (chương 13).'),
    ] },
  ],
  quiz: [
    num('Hàn Quốc từ $1.548 (1960) lên $13.874 (1990). Trung bình mỗi năm tăng bao nhiêu %? (làm tròn 1 chữ số)', rate(1548, 13874, 30), '%', '(13.874 / 1.548)^(1/30) − 1 ≈ 7,6%.', 0.05),
    num('Tăng 7% một năm thì bao nhiêu năm thu nhập gấp đôi? (làm tròn tới hàng đơn vị)', yearsTo(2, 7), 'năm', 'ln 2 / ln 1,07 ≈ 10,2. Trong 30 năm gấp đôi ba lần, tức khoảng 8 lần.', 0.5),
    mcq('Young nói phép màu Singapore chạy bằng "mồ hôi". Ông muốn nói gì?', 'Tăng nhờ thêm máy, thêm người, thêm học, không nhờ TFP', ['Người Singapore làm việc tay chân nhiều hơn dùng máy móc', 'Singapore tăng trưởng chủ yếu nhờ trả lương thấp cho thợ', 'Số liệu tăng trưởng của Singapore đã bị thổi phồng lên'], 'Tăng vẫn là thật. Câu hỏi là nó có kéo dài được không khi không thể chất thêm mãi.'),
    dir('Một nước chỉ dồn vốn, công nghệ không đổi. Theo thời gian (mô hình Solow, mức đầu tư giữ nguyên)?', [['Vốn mỗi người', 'up'], ['Lãi của vốn', 'down'], ['Tốc độ tăng trưởng', 'down']], 'Lợi ích biên giảm dần. Chính vì lãi vốn ở Singapore **không** rơi mà Hsieh nghi ngờ kết quả của Young.'),
    mcq('Vì sao việc hãng Hàn Quốc phải xuất khẩu được mới tiếp tục được vay rẻ lại quan trọng?', 'Khách nước ngoài cho biết hãng nào thật sự làm tốt', ['Hàng bán ra nước ngoài luôn có giá cao hơn trong nước', 'Nhà nước cần ngoại tệ để trả lương cho công chức', 'Luật quốc tế bắt buộc hãng được trợ giá phải xuất khẩu'], 'Không có thước đo từ bên ngoài thì tiền dễ chảy về hãng thân quen.'),
    mcq('Nghiên cứu về nạn đói 1932–1933 của Markevich và đồng nghiệp bác lời giải thích nào?', 'Rằng thời tiết xấu là nguyên nhân chính', ['Rằng nhà nước đã thu nhiều thóc của dân', 'Rằng người Ukraina chết với tỉ lệ cao hơn', 'Rằng đã có hàng triệu người chết vì đói'], 'Mùa màng có kém, nhưng vẫn đủ để tránh thảm hoạ nếu không bị thu đi.'),
    num('Liên Xô $9.658 năm 1973, $11.336 năm 1989. Trung bình mỗi năm tăng bao nhiêu %? (làm tròn 1 chữ số)', rate(9658, 11336, 16), '%', '(11.336 / 9.658)^(1/16) − 1 ≈ 1,0%.', 0.05),
    mcq('Vì sao tăng trưởng Liên Xô chậm hẳn sau 1970, theo cách giải thích phổ biến?', 'Hết nguồn dễ dồn thêm, mà không có động lực làm mới', ['Dân số Liên Xô giảm một nửa trong thập niên 1970', 'Liên Xô chuyển hẳn sang kinh tế thị trường từ 1970', 'Các nước phương Tây ngừng bán lương thực cho Liên Xô'], 'Kéo nông dân ra nhà máy chỉ làm được một lần. Sau đó phải nhờ ý tưởng mới, mà giám đốc đổi mới thì chỉ thêm rủi ro.'),
    num('Trung Quốc: $1.744 năm 1978, $8.190 năm 2008 (Maddison). Tăng trung bình bao nhiêu % một năm? (làm tròn 1 chữ số)', rate(1744, 8190, 30), '%', 'Khoảng 5,3%. Số chính thức của Trung Quốc cao hơn, vì cách tính giá khác.', 0.05),
    mcq('Điều gì cho thấy nước nghèo **đang đuổi kịp** trong đồ thị thu nhập ban đầu – tốc độ tăng?', 'Đường thẳng qua các chấm dốc xuống', ['Đường thẳng qua các chấm dốc lên', 'Mọi chấm đều nằm ở phía trên số 0', 'Các chấm nằm rải rác, không có hướng'], 'Dốc xuống nghĩa là nước khởi đầu nghèo hơn tăng nhanh hơn, tính trung bình.'),
    num('Năm 1960: Botswana $564, Ghana $2.197 mỗi người. Năm 2000: Botswana $8.044, Ghana $2.100. Năm 2000 Botswana gấp mấy lần Ghana? (làm tròn 1 chữ số)', 8044 / 2100, 'lần', '8.044 / 2.100 ≈ 3,8. Bốn mươi năm trước Ghana còn gấp gần 4 lần Botswana.', 0.05),
    multi('Câu nào đúng về Trung Quốc thế kỷ 20?', ['Nạn đói 1958–1962 gắn với chính sách, không chỉ thời tiết', 'Phần lớn tăng trưởng 1978–2007 đi kèm năng suất tăng nhanh'], ['Tăng trưởng sau 1978 chỉ là do đầu tư nhiều hơn', 'Thu nhập mỗi người không hề đổi từ 1952 tới 1978'], 'Zhu cho thấy tới 1990 tỉ lệ đầu tư thực còn giảm. Từ 1952 tới 1978 thu nhập có tăng, khoảng 2% một năm.'),
  ],
  study: { title: 'Bộ trưởng của Karoo', story: 'Karoo (giả định) có $2.000 mỗi người. Hai kế hoạch 30 năm. Kế hoạch M: dồn vốn, tăng 8% một năm trong 10 năm đầu, 3% trong 10 năm sau, 1% trong 10 năm cuối. Kế hoạch H: trường học và mở cửa, tăng đều 5% một năm.', steps: [
    num('Sau 10 năm, kế hoạch M đưa thu nhập tới bao nhiêu $? (làm tròn tới hàng đơn vị)', 2000 * 1.08 ** 10, '$', '2.000 × 2,159 ≈ 4.318.', 5),
    num('Sau 10 năm, kế hoạch H đưa thu nhập tới bao nhiêu $? (làm tròn tới hàng đơn vị)', 2000 * 1.05 ** 10, '$', '2.000 × 1,629 ≈ 3.258. Lúc này M trông thắng đậm.', 5),
    num('Sau 30 năm, kế hoạch M đạt bao nhiêu $? (làm tròn tới hàng đơn vị)', 2000 * 1.08 ** 10 * 1.03 ** 10 * 1.01 ** 10, '$', '4.318 × 1,344 × 1,105 ≈ 6.410.', 15),
    num('Sau 30 năm, kế hoạch H đạt bao nhiêu $? (làm tròn tới hàng đơn vị)', 2000 * 1.05 ** 30, '$', '2.000 × 4,322 ≈ 8.644, hơn M khoảng 35%.', 15),
    mcq('Bộ trưởng chỉ tại vị 10 năm và muốn được khen. Bài học về cách chấm một chính sách là gì?', 'Đừng chấm bằng tốc độ vài năm đầu, hãy hỏi nó chạy bằng gì', ['Nên chọn kế hoạch có tốc độ cao nhất trong 10 năm đầu', 'Mọi kế hoạch dồn vốn đều có hại cho nền kinh tế ngay từ đầu', 'Kế hoạch dài hạn thì không bao giờ có thể đánh giá được'], 'Dồn vốn không xấu, và Đông Á đã làm rất nhiều. Vấn đề là chỉ có mình nó thì hết hơi.'),
  ] },
  terms: [
    ['Phép màu Đông Á', 'East Asian miracle', 'Hàn Quốc, Đài Loan, Hong Kong, Singapore giàu lên rất nhanh từ thập niên 1960.'],
    ['Chính sách công nghiệp', 'Industrial policy', 'Nhà nước chọn ngành để đẩy bằng vay rẻ, thuế, trợ giá.'],
    ['Tập thể hoá', 'Collectivization', 'Gộp ruộng của nông dân thành nông trang chung do nhà nước điều khiển.'],
    ['Đại nhảy vọt', 'Great Leap Forward', 'Chiến dịch của Trung Quốc 1958–1962, dẫn tới nạn đói lớn.'],
    ['Hội tụ vô điều kiện', 'Unconditional convergence', 'Nước nghèo tính chung tăng nhanh hơn nước giàu, không cần xét gì thêm.'],
    ['TFP', 'Total factor productivity', 'Phần làm giỏi hơn với cùng số máy và số người.'],
  ],
});
