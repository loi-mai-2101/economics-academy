import { bars, defineModule, ex, lab, list, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { inYear, screen } from './model';

export default defineModule({
  id: 7, title: 'Đọc số và biểu đồ', refs: 'LSE EC1P1: đo mức sống và bất bình đẳng · CORE Doing Economics: dự án 4 và 5',
  goal: 'Thấy một con số hay một biểu đồ là biết phải hỏi gì trước khi tin.',
  lessons: [
    { title: 'Tổng hay mỗi người?', idea: 'Con số đứng một mình thì chưa nói gì. Phải biết nó chia cho ai và so với cái gì.', blocks: [
      bars('GDP cả nước, 2024', 'nghìn tỉ $', [['Mỹ', 29.3], ['Trung Quốc', 18.7], ['Na Uy', 0.5]]),
      bars('GDP mỗi người, 2024', 'nghìn $', [['Mỹ', 86.2], ['Trung Quốc', 13.3], ['Na Uy', 89.9]]),
      p('Cùng một bộ số của World Bank mà thứ hạng đảo lộn. Hỏi “nước nào có sức nặng trong thương mại thế giới?” thì xem tổng. Hỏi “sống ở đâu dễ chịu hơn?” thì xem mỗi người.'),
      list('**Đơn vị** là gì: triệu hay tỉ, mỗi tháng hay mỗi năm?', '**Chia cho ai**: mỗi người, mỗi hộ, mỗi giờ làm?', '**So với gì**: năm ngoái, nước khác, hay kế hoạch?'),
      ex('“Chính phủ chi thêm $1 tỉ!” Ở nước 340 triệu dân, đó là khoảng $3 mỗi người.'),
    ] },
    { title: 'Tiền năm nào?', idea: 'So tiền của hai năm khác nhau thì phải đổi về cùng một mức giá.', blocks: [
      p('Lương tối thiểu liên bang của Mỹ là $1,60 năm 1968 và $7,25 từ năm 2009 tới nay. Tăng hơn bốn lần? Phải đổi qua chỉ số giá CPI đã. Năm 1968 CPI là 34,8, năm 2025 là 321,9.'),
      steps('$1,60 năm 1968 đáng bao nhiêu tiền năm 2025?', 'Giá chung đã tăng 321,9 ÷ 34,8 = 9,25 lần.', 'Vậy $1,60 mua được số hàng mà năm 2025 phải tốn 1,60 × 9,25 = $14,80.', 'So với $7,25: người lãnh lương tối thiểu liên bang năm 2025 mua được khoảng một nửa so với năm 1968.'),
      p('Số chưa trừ lạm phát là **danh nghĩa**, trừ rồi là **thực**. **Chỉ số** là cách viết gọn: chọn một năm làm 100, năm nào là 130 thì cao hơn năm gốc 30%.'),
      warn('Chỉ số 130 của nước A và 110 của nước B không có nghĩa A đắt hơn B. Mỗi nước so với **chính mình** ở năm gốc.'),
    ] },
    { title: 'Biểu đồ biết nói dối', idea: 'Cùng một bộ số, đổi trục là đổi cảm xúc. Đọc trục trước, nhìn hình sau.', blocks: [
      pic('axis'),
      lab('chart'),
      table(['Thấy', 'Hỏi'], ['Cột mà trục không bắt đầu từ 0', 'Mắt đang so chiều cao cột, vậy là bị lừa'], ['Đường mà trục cắt gốc', 'Được phép, để thấy thay đổi nhỏ. Nhưng thay đổi đó có lớn thật không?'], ['Tăng vọt trong vài chục năm', 'Đã trừ lạm phát và chia đầu người chưa? Vẽ bằng thang log thì sao?'], ['Bắt đầu từ một năm lạ', 'Vì sao lại là năm đó? Có phải năm đáy không?']),
      p('**Thang log**: mỗi nấc là **nhân** chứ không phải cộng. Từ 1 lên 2 cao bằng từ 10 lên 20. Tăng đều 3% mỗi năm sẽ là một đường thẳng, nên thang này hợp để so tốc độ tăng.'),
    ] },
    { title: 'Phần trăm của cái gì?', idea: 'Trước mọi con số phần trăm, hãy hỏi: phần trăm của bao nhiêu?', blocks: [
      p('Thất nghiệp từ 4% lên 5%: tăng **1 điểm phần trăm**, và cũng là tăng **25%**. Cả hai câu đều đúng, câu sau nghe đáng sợ hơn. Người viết thật thà sẽ nói rõ đang dùng câu nào.'),
      p('Cái bẫy sâu hơn là **tỉ lệ nền**. Khi thứ cần tìm rất hiếm, máy dò tốt vẫn bắt nhầm phần lớn. Vì người ngay đông quá, nên 10% của người ngay nhiều hơn 90% của kẻ gian.'),
      lab('base'),
      ex('Trong 1.000 hồ sơ có 20 gian. Máy bắt 18. Nó cũng gắn cờ nhầm 98 trong 980 người ngay. Vậy trong 116 người bị gắn cờ chỉ có 18 người gian: **16%**.'),
    ] },
    { title: 'Trung bình che mất ai?', idea: 'Trung bình là một con số cho tất cả, nên nó giấu người ở hai đầu.', blocks: [
      ex('Mười người trong quán, mỗi người kiếm $50 nghìn. Một tỉ phú kiếm $100 triệu bước vào. Trung bình thành hơn $9 triệu. **Trung vị** (người đứng giữa khi xếp hàng) vẫn là $50 nghìn.'),
      bars('Nước Mỹ 1984–2024, đã trừ lạm phát, tăng', '%', [['GDP mỗi người', 98], ['Thu nhập của hộ đứng giữa', 39]]),
      p('Hai thước này không đo hẳn cùng một thứ: hộ gia đình ngày nay ít người hơn, và mỗi bên trừ lạm phát một kiểu. Nhưng khoảng cách cho biết một phần tăng trưởng không tới người đứng giữa. Phần đó lớn bao nhiêu thì còn tranh luận.'),
      warn('GDP mỗi người cũng không đo sức khoẻ, thời gian rảnh, không khí sạch. Nó là **thước thay thế** cho đời sống. Dùng được, miễn là nhớ nó bỏ sót gì.'),
    ] },
    { title: 'Gộp lại thì đảo ngược', idea: 'Điều đúng trong từng nhóm có thể đảo ngược khi gộp các nhóm lại.', blocks: [
      p('Đại học Berkeley, mùa thu 1973: khoảng 44% nam nộp đơn cao học được nhận, nữ chỉ khoảng 35%. Có thiên vị? Tách theo khoa thì phần lớn khoa không thiên vị nam. Lý do: nữ nộp nhiều vào các khoa **khó đậu hơn cho tất cả mọi người**.'),
      table(['Số giả định', 'Nam đậu', 'Nữ đậu'], ['Khoa dễ', '480 / 800 = 60%', '70 / 100 = **70%**'], ['Khoa khó', '40 / 200 = 20%', '225 / 900 = **25%**'], ['Gộp lại', '520 / 1.000 = **52%**', '295 / 1.000 = 29,5%']),
      p('Nữ đậu nhiều hơn ở **cả hai** khoa mà gộp lại thì thua xa. Đây là **nghịch lý Simpson**.'),
      p('Con số tách theo khoa không trả lời hết. Vì sao nữ chọn khoa ít chỗ, đó là câu hỏi khác, và có thể cũng đáng lo.'),
    ] },
  ],
  quiz: [
    num('Một bữa trưa giá $6 năm 2009. Số tiền đó đáng bao nhiêu theo giá năm 2025? CPI năm 2009 là 214,5, năm 2025 là 321,9. (làm tròn 2 chữ số)', inYear(6, 2009, 2025), '$', '6 × 321,9 ÷ 214,5.', 0.02),
    num('Lương của Ben từ $40.000 lên $44.000, trong khi giá cả tăng 10%. Sức mua của anh tăng bao nhiêu phần trăm?', (44000 / 1.1 / 40000 - 1) * 100, '%', '44.000 ÷ 1,1 = 40.000. Tăng danh nghĩa 10%, thực thì đứng yên.'),
    num('Thuế thu nhập tăng từ 20% lên 23%. Tăng mấy điểm phần trăm?', 3, 'điểm', '23 − 20 = 3 điểm. Tính theo phần trăm thì là 15%, và đó là con số người phản đối sẽ chọn.'),
    mcq('Biểu đồ cột so doanh số hai hãng: 98 và 102 triệu. Trục đứng chạy từ 96 tới 103. Cách sửa tốt nhất?', 'Cho trục đứng bắt đầu từ 0', ['Đổi sang màu nhạt hơn cho bớt gây sốc', 'Vẽ thành cột ba chiều cho dễ nhìn', 'Giữ nguyên trục và viết thêm chữ “chênh lệch lớn”'], 'Mắt đọc cột bằng chiều cao. Cắt gốc làm 102 trông gấp ba lần 98, trong khi chỉ hơn 4%.'),
    mcq('Một đồ thị đường vẽ thất nghiệp từ 3,5% tới 4,5%, trục đứng chạy từ 3% tới 5%, có ghi số rõ ràng. Nhận xét nào đúng?', 'Chấp nhận được, vì với đường ta đọc độ thay đổi chứ không đọc chiều cao', ['Phải sửa, vì mọi đồ thị đều bắt buộc bắt đầu trục đứng từ 0', 'Phải sửa, vì thất nghiệp chỉ được vẽ bằng biểu đồ cột', 'Phải sửa, vì trục đứng của đồ thị này đáng lẽ phải kéo tới 100%'], 'Ép từ 0 thì đường gần như phẳng, giấu mất một thay đổi quan trọng. Điều cần là ghi trục cho rõ.'),
    mcq('Trên thang log, đường GDP thực của một nước là đường thẳng đi lên suốt 50 năm. Nghĩa là gì?', 'Mỗi năm tăng cùng một tỉ lệ phần trăm', ['Mỗi năm tăng thêm cùng một số tiền', 'Tốc độ tăng mỗi năm lại nhanh hơn năm trước', 'Nền kinh tế đã ngừng tăng trưởng'], 'Trên thang log, độ cao như nhau là số lần nhân như nhau. Tăng cùng số tiền mỗi năm sẽ là đường cong thoải dần.'),
    num('Xét nghiệm 10.000 người, 1% có bệnh. Máy phát hiện được 80% người bệnh và báo nhầm 5% người khoẻ. Có bao nhiêu người bị báo dương tính?', screen(10000, 0.01, 0.8, 0.05).flagged, 'người', '100 × 0,8 = 80 người bệnh, cộng 9.900 × 0,05 = 495 người khoẻ.'),
    num('Vẫn xét nghiệm đó: 80 người bệnh và 495 người khoẻ bị báo dương tính. Bao nhiêu phần trăm người dương tính thật sự có bệnh? (làm tròn 1 chữ số)', screen(10000, 0.01, 0.8, 0.05).share * 100, '%', '80 ÷ 575 ≈ 13,9%.', 0.06),
    mcq('Lương ở một công ty: chín người $40 nghìn, một người $640 nghìn. Tin tuyển dụng ghi “lương trung bình $100 nghìn”. Con số nào nói đúng hơn về điều bạn sẽ nhận?', 'Trung vị, $40 nghìn', ['Trung bình, vì nó tính đủ tất cả mọi người', 'Mức cao nhất, vì cố gắng thì ai cũng tới được', 'Tổng quỹ lương, một triệu đô mỗi năm'], '(9 × 40 + 640) ÷ 10 = 100 là đúng phép tính, nhưng chẳng ai trong mười người nhận gần mức đó.'),
    mcq('Bệnh viện A có tỉ lệ tử vong cao hơn bệnh viện B. Nhưng xét riêng ca nặng hay riêng ca nhẹ thì A đều thấp hơn. Vì sao?', 'A nhận nhiều ca nặng hơn hẳn B', ['A ghi chép sai số người tử vong', 'B có nhiều bác sĩ giỏi hơn A', 'Ca nặng và ca nhẹ thật ra giống nhau'], 'Nghịch lý Simpson: tỉ lệ gộp bị kéo bởi việc ai nhận loại ca nào.'),
    multi('“Số vụ lừa đảo qua mạng tăng gấp đôi trong mười năm.” Cần biết thêm gì trước khi kết luận người ta dễ bị lừa hơn?', ['Số người dùng mạng đã tăng bao nhiêu', 'Cách đếm hay luật khai báo có đổi không'], ['Tên của những kẻ lừa đảo nổi tiếng nhất', 'Người viết bài có từng bị lừa hay chưa'], 'Người dùng tăng gấp ba thì tính trên mỗi người, lừa đảo lại giảm. Dễ khai báo hơn cũng làm con số phình ra.'),
    mcq('Bài báo khoe: “Từ năm 2009 tới nay, số việc tăng rất mạnh.” Vì sao nên cẩn thận?', 'Năm 2009 đang suy thoái, bắt đầu từ đáy thì gì cũng tăng', ['Số việc làm là con số không ai đo được chính xác', 'Đã nói về việc làm thì bắt buộc phải dùng thang log', 'Số liệu cũ hơn mười năm thì không còn giá trị nữa'], 'Chọn năm bắt đầu là cách kể chuyện. Thử bắt đầu từ năm 2007 rồi so lại.'),
  ],
  study: { title: 'Hai ứng viên, một bộ số', story: 'Ở một bang giả định, ngân sách trường học tăng từ $10 tỉ năm 2015 lên $13 tỉ năm 2025. Giá cả tăng 25%. Số học sinh tăng từ 1 triệu lên 1,3 triệu. Ứng viên X khoe “tăng 30%”. Ứng viên Y nói “cắt giảm”.', steps: [
    num('$13 tỉ năm 2025 đáng bao nhiêu tỉ theo giá năm 2015?', 13 / 1.25, 'tỉ $', '13 ÷ 1,25.'),
    num('Theo giá năm 2015, mỗi học sinh năm 2025 được bao nhiêu đô la?', 13e9 / 1.25 / 1.3e6, '$', '10,4 tỉ ÷ 1,3 triệu.', 1),
    num('Năm 2015 mỗi học sinh được $10.000. Vậy mức thực cho mỗi học sinh giảm bao nhiêu phần trăm? (ghi số dương)', (1 - 8000 / 10000) * 100, '%', 'Từ 10.000 xuống 8.000.'),
    mcq('Ai nói đúng?', 'Cả hai đều có số đúng, nhưng số của Y sát việc học hơn', ['Chỉ X, vì $13 tỉ rõ ràng lớn hơn $10 tỉ', 'Chỉ Y, vì con số của X là do bịa ra mà có', 'Không ai, vì ngân sách thì không thể đo được'], 'X dùng tổng danh nghĩa, Y dùng mức thực mỗi học sinh. Muốn biết một đứa trẻ được dạy bằng bao nhiêu nguồn lực thì phải dùng cách của Y.'),
    mcq('Bạn vẽ một biểu đồ cho cử tri. Cách nào thật thà nhất?', 'Vẽ mức thực mỗi học sinh, trục từ 0, ghi rõ giá năm 2015', ['Vẽ tổng danh nghĩa bằng cột, trục bắt đầu từ $9 tỉ', 'Vẽ mức thực mỗi học sinh, cắt trục từ $7.900 cho thấy rõ', 'Vẽ cả hai đường trên hai trục khác nhau, không ghi đơn vị'], 'Thước đo đúng câu hỏi, trục không phóng đại, đơn vị rõ ràng. Cắt trục từ 7.900 làm mức giảm 20% trông như mất sạch.'),
  ] },
  terms: [
    ['Danh nghĩa và thực', 'Nominal vs real', 'Chưa trừ lạm phát và đã trừ lạm phát.'],
    ['Chỉ số', 'Index number', 'Lấy một năm làm 100 để dễ so các năm khác.'],
    ['Thang log', 'Log scale', 'Trục mà mỗi nấc là nhân thêm cùng số lần.'],
    ['Điểm phần trăm', 'Percentage point', 'Hiệu của hai con số phần trăm.'],
    ['Tỉ lệ nền', 'Base rate', 'Thứ đang tìm hiếm hay phổ biến tới đâu trước khi xét nghiệm.'],
    ['Trung vị', 'Median', 'Giá trị của người đứng giữa khi xếp từ thấp tới cao.'],
  ],
});
