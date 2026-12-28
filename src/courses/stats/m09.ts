import { bars, defineModule, dir, ex, f, flow, lab, list, m, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { normCdf } from './model';

export default defineModule({
  id: 9, title: 'Luật số lớn và định lý giới hạn trung tâm', refs: 'MIT 14.30 (2009): bài 15 (luật số lớn), 17 (định lý giới hạn trung tâm) · MIT 18.05 (2022): buổi 6b',
  goal: 'Hiểu vì sao trung bình của nhiều thứ lộn xộn lại ngoan ngoãn, và dùng điều đó để tính.',
  lessons: [
    { title: 'Càng nhiều lần, trung bình càng gần sự thật', idea: 'Một ván thì ai cũng có thể thắng sòng bạc. Một triệu ván thì gần như chắc chắn sòng bạc thắng.', blocks: [
      p('Tung đồng xu 10 lần, được 70% ngửa là chuyện thường. Tung 10.000 lần mà được 70% ngửa thì gần như không thể. Hãy xem tỉ lệ ngửa thay đổi khi số lần tăng.'),
      lab('lln'),
      p('**Luật số lớn**: khi các lần rút độc lập và n tăng, trung bình mẫu tiến sát về trung bình thật μ.'),
      warn('Luật số lớn **không** nói rằng sấp sẽ ra bù cho ngửa. Số lần ngửa dư ra vẫn còn đó, thường còn lớn hơn. Nó chỉ bị chia cho một n rất lớn nên tỉ lệ không đáng kể nữa.'),
      p('Đây là nền của ngành bảo hiểm: không ai biết nhà nào sẽ cháy, nhưng với một triệu ngôi nhà độc lập, tổng số vụ cháy gần như đoán trước được.'),
    ] },
    { title: 'Vì sao luật này đúng', idea: 'Độ dao động của trung bình co lại theo căn của n, nên khả năng sai xa cũng teo dần.', blocks: [
      p('Chương trước cho biết độ lệch chuẩn của trung bình mẫu là σ/√n. Khi n lớn, nó tiến về 0. Một thứ gần như không dao động thì phải nằm sát trung bình của nó, tức là μ.'),
      p('Câu "gần như không dao động thì nằm sát" có thể chứng minh chặt chẽ nhờ một quy tắc đúng với **mọi** hình dạng phân phối:'),
      m('P\\left(|X - \\mu| \\ge k\\sigma\\right) \\le \\frac{1}{k^2}', '**Bất đẳng thức Chebyshev**: khả năng cách trung bình từ k độ lệch chuẩn trở lên không bao giờ quá 1/k².'),
      table(['Khoảng quanh trung bình', 'Mọi phân phối: ít nhất', 'Đường chuông'], ['± 2 độ lệch chuẩn', '75%', '95%'], ['± 3 độ lệch chuẩn', '89%', '99,7%']),
      ex('Giao hàng mất trung bình 30 phút, độ lệch chuẩn 5 phút, không biết hình dạng. Vẫn chắc chắn rằng ít nhất 75% số đơn giao trong khoảng 20 tới 40 phút.'),
      p('Vì sao không thể nhiều hơn 1/k² ở xa? Vì mỗi giá trị ở xa đóng góp rất lớn vào phương sai. Nếu có quá nhiều, phương sai đã phải lớn hơn σ² rồi.'),
    ] },
    { title: 'Trung bình của nhiều thứ thì thành chuông', idea: 'Dữ liệu gốc có méo thì trung bình của nhiều quan sát độc lập vẫn thường gần với đường chuông.', blocks: [
      p('Chọn hình của tổng thể: méo, phẳng hay hai cụm. Rút n người, tính trung bình, ghi lại. Làm vậy 2.000 lần rồi vẽ các trung bình đó.'),
      lab('clt'),
      p('Đó là **định lý giới hạn trung tâm**. Vì sao lại thành chuông? Để trung bình lên rất cao, gần như **mọi** người được rút phải cùng cao, điều đó hiếm. Để trung bình ở giữa thì có vô số cách pha trộn cao với thấp.'),
      m('\\bar{X} \\approx N\\left(\\mu, \\frac{\\sigma^2}{n}\\right)', 'Đọc: khi n đủ lớn, trung bình mẫu gần theo phân phối chuẩn N, tâm μ, phương sai σ²/n. Cần các quan sát độc lập và σ hữu hạn, tức là đuôi không quá dày (bài cuối chương nói kỹ).'),
      p('Ở chương 8 bạn đã thấy bước đầu: bốn giá trị trải đều, chỉ cần lấy trung bình hai người đã ra hình dốc lên rồi dốc xuống.'),
    ] },
    { title: 'Dùng định lý để tính', idea: 'Muốn hỏi về trung bình của cả nhóm, hãy đổi sang z bằng sai số chuẩn, không phải bằng σ.', blocks: [
      p('Mỗi khách tiêu trung bình $12, độ lệch chuẩn $8, phân phối méo phải. Hôm nay có 64 khách. Khả năng **trung bình** của họ vượt $14 là bao nhiêu?'),
      steps('Ba bước', 'Sai số chuẩn: 8 ÷ √64 = $1.', 'z = (14 − 12) ÷ 1 = 2.', 'Phần bên phải z = 2 của đường chuông: khoảng **2,3%**.'),
      p('So sánh: **một** khách tiêu trên $14 thì rất bình thường. Trung bình của 64 người vượt $14 thì hiếm.'),
      p('Với **tổng** thì nhân lên thay vì chia. Tổng của 64 khách có trung bình 64 × 12 = $768, độ lệch chuẩn √64 × 8 = $64.'),
      ex('Khả năng doanh thu trong ngày dưới $640: z = (640 − 768) ÷ 64 = −2, tức khoảng 2,3%. Anna có thể yên tâm chuẩn bị tiền trả lương.'),
      bars('Độ lệch chuẩn của trung bình, khi σ = $8', '$', [['1 khách', 8], ['4 khách', 4], ['16 khách', 2], ['64 khách', 1]]),
    ] },
    { title: 'Đếm số lần cũng thành chuông', idea: 'Số lần "có" là tổng của những số 0 và 1, nên khi n lớn nó cũng theo đường chuông.', blocks: [
      p('Tung đồng xu cân 100 lần. Khả năng được từ 60 mặt ngửa trở lên? Tính bằng nhị thức phải cộng 41 số. Dùng đường chuông thì nhanh hơn nhiều.'),
      steps('Dùng đường chuông', 'Trung bình np = 50. Độ lệch chuẩn √(100 × 0,5 × 0,5) = 5.', 'Đường chuông liên tục, còn số lần ngửa thì nguyên. Cột "60" chiếm từ 59,5 tới 60,5, nên bắt đầu từ 59,5.', 'z = (59,5 − 50) ÷ 5 = 1,9. Phần bên phải: 2,87%.', 'Tính chính xác bằng nhị thức: 2,84%. Rất sát.'),
      p('Dịch nửa đơn vị như vậy gọi là **hiệu chỉnh liên tục**. Không dịch thì được 2,28%, lệch hơn nhiều. Khi n rất lớn thì không cần nữa.'),
      f('Dùng được khi n × p và n × (1 − p) đều từ khoảng 10 trở lên', 'Đây là mẹo kinh nghiệm. Nếu p quá gần 0 hoặc 1 thì hình còn lệch, nên dùng Poisson hoặc tính thẳng.'),
    ] },
    { title: 'Khi nào không được dùng', idea: 'Định lý cần nhiều quan sát, tương đối độc lập, và không quan sát nào lấn át tất cả.', blocks: [
      table(['Điều kiện hỏng', 'Chuyện xảy ra'], ['**Quá ít quan sát** từ một phân phối rất méo', 'Trung bình vẫn còn méo. Câu "n từ 30 là đủ" chỉ là mẹo, không phải luật'], ['**Phụ thuộc nhau**', 'Mọi khoản vay cùng vỡ nợ thì trung bình của 10.000 khoản vẫn dao động mạnh'], ['**Đuôi quá dày**', 'Một siêu tỉ phú hay một thảm hoạ quyết định cả trung bình']),
      ex('Trung bình tài sản của 100 người ngẫu nhiên: chỉ cần một tỉ phú lọt vào là con số nhảy vọt. Muốn trung bình ổn định phải rút rất nhiều người.'),
      p('Dữ liệu gốc **không** cần theo đường chuông. Chính trung bình mẫu mới theo đường chuông. Đây là lý do thống kê dùng được cho thu nhập, giá nhà và nhiều thứ méo mó khác.'),
      flow(['ask', 'Các quan sát có độc lập?'], ['eye', 'Có giá trị quá lớn không?'], ['data', 'n đủ lớn chưa?'], ['check', 'Dùng đường chuông']),
      list('Nghi ngờ thì hãy mô phỏng: rút thử nhiều lần trên máy tính và nhìn hình.'),
    ] },
  ],
  quiz: [
    mcq('Tung đồng xu cân 20 lần, được 14 ngửa. Tung tiếp 1.000 lần nữa. Luật số lớn nói gì?', 'Tỉ lệ ngửa chung sẽ tiến gần 50%', ['1.000 lần sau sẽ ra nhiều sấp hơn để bù lại', 'Số lần ngửa sẽ đúng bằng số lần sấp', 'Đồng xu đang nóng nên tỉ lệ ngửa giữ quanh 70%'], '1.000 lần sau vẫn khoảng 50–50. 4 lần ngửa dư ra chỉ bị pha loãng, không có gì bù.'),
    num('Chi tiêu có trung bình $50, độ lệch chuẩn $30. Rút 36 khách. Sai số chuẩn của trung bình là bao nhiêu?', 5, '$', '30 ÷ √36.'),
    num('Chi tiêu có trung bình $50, độ lệch chuẩn $30. Rút 36 khách. Khả năng trung bình mẫu trên $55 là bao nhiêu %? (làm tròn 1 chữ số, bên trái z = 1 là 84,1%)', 100 * (1 - normCdf(1)), '%', 'z = (55 − 50) ÷ 5 = 1. Phần bên phải là 15,9%.', 0.1),
    num('Mỗi hành lý nặng trung bình 20 kg, độ lệch chuẩn 6 kg. Độ lệch chuẩn của **tổng** 100 hành lý là bao nhiêu kg?', 60, 'kg', '√100 × 6. Không phải 100 × 6 = 600, vì cái nặng cái nhẹ bù nhau.'),
    num('Theo Chebyshev, tối đa bao nhiêu % quan sát nằm cách trung bình từ 4 độ lệch chuẩn trở lên?', 100 / 16, '%', '1 ÷ 4².'),
    dir('Tổng thể bị méo phải. Bạn tăng cỡ mẫu từ 25 lên 100 (rút ngẫu nhiên). Điều gì xảy ra với phân phối của trung bình mẫu?', [['Tâm của nó', 'same'], ['Độ rộng của nó', 'down'], ['Độ giống đường chuông', 'up']], 'Tâm luôn ở μ. Độ rộng là σ/√n nên giảm còn một nửa.'),
    mcq('Định lý giới hạn trung tâm nói điều gì có dạng đường chuông khi n lớn?', 'Phân phối của trung bình mẫu', ['Phân phối của dữ liệu trong tổng thể', 'Phân phối của dữ liệu trong một mẫu', 'Mọi con số có trong tự nhiên'], 'Rút mẫu thật to từ tổng thể thu nhập thì biểu đồ của mẫu vẫn méo như tổng thể. Chỉ trung bình qua nhiều mẫu mới thành chuông.'),
    num('Tung xu cân 400 lần. Độ lệch chuẩn của số lần ngửa là bao nhiêu?', 10, 'lần', '√(400 × 0,5 × 0,5).'),
    num('Tung xu cân 400 lần. Khoảng bao nhiêu % số lần làm thí nghiệm sẽ cho từ 180 tới 220 mặt ngửa? (dùng quy tắc 68–95–99,7)', 95, '%', 'Trung bình 200, độ lệch chuẩn 10, nên đây là ± 2 độ lệch chuẩn. Tính kỹ là khoảng 96%.', 1),
    multi('Trường hợp nào đường chuông là lựa chọn **tồi** cho trung bình?', ['Trung bình thiệt hại của 40 trận động đất', 'Trung bình của 1.000 khoản vay cùng phụ thuộc giá nhà'], ['Trung bình của 200 lần tung xúc xắc', 'Trung bình chiều cao của 50 người chọn ngẫu nhiên'], 'Động đất có vài trận khổng lồ lấn át tất cả, còn các khoản vay thì không độc lập.'),
    mcq('Vì sao sòng bạc giới hạn mức cược tối đa?', 'Để không một ván nào lấn át trung bình của hàng nghìn ván', ['Để xác suất thắng của khách trong mỗi ván giảm xuống', 'Để kỳ vọng của mỗi ván trở thành số dương cho khách', 'Để khách phải chơi ít ván hơn'], 'Luật số lớn cần rất nhiều ván cỡ gần nhau. Một ván khổng lồ sẽ làm kết quả cả năm phụ thuộc vào may rủi.'),
  ],
  study: { title: 'Hãng bảo hiểm xe', story: 'Mỗi xe được bảo hiểm có chi phí đền bù trung bình $400 mỗi năm, độ lệch chuẩn $3.000 (đa số bằng 0, vài vụ rất lớn). Các xe coi như độc lập. (Số liệu giả định.)', steps: [
    num('Hãng có 10.000 xe. Sai số chuẩn của chi phí trung bình mỗi xe là bao nhiêu?', 30, '$', '3.000 ÷ √10.000 = 3.000 ÷ 100.'),
    num('Hãng thu $460 mỗi xe. Mức này cách trung bình mấy sai số chuẩn?', 2, '', '(460 − 400) ÷ 30.'),
    num('Khả năng hãng bị lỗ trong năm là bao nhiêu %? (làm tròn 1 chữ số, bên trái z = 2 là 97,7%)', 100 * (1 - normCdf(2)), '%', 'Lỗ khi chi phí trung bình vượt $460, tức z trên 2.', 0.1),
    num('Hãng nhỏ chỉ có 100 xe. Sai số chuẩn của chi phí trung bình là bao nhiêu?', 300, '$', '3.000 ÷ 10. Phí dư $60 gần như không bảo vệ được gì.'),
    mcq('Một cơn bão làm hỏng hàng nghìn xe cùng lúc. Phép tính trên sai ở giả định nào?', 'Các xe độc lập với nhau', ['Trung bình là $400', 'Phân phối của từng xe bị méo', 'Số xe đủ lớn'], 'Từng xe méo thì không sao vì có 10.000 xe. Nhưng khi chúng hỏng cùng nhau, rủi ro không còn bù trừ. Vì thế hãng bảo hiểm tự mua tái bảo hiểm.'),
  ] },
  terms: [
    ['Luật số lớn', 'Law of large numbers (LLN)', 'Mẫu càng lớn, trung bình mẫu càng sát trung bình thật.'],
    ['Định lý giới hạn trung tâm', 'Central limit theorem (CLT)', 'Trung bình của nhiều quan sát độc lập gần theo đường chuông.'],
    ['Bất đẳng thức Chebyshev', "Chebyshev's inequality", 'Giới hạn khả năng đi xa trung bình, đúng với mọi phân phối.'],
    ['Hiệu chỉnh liên tục', 'Continuity correction', 'Dịch nửa đơn vị khi dùng đường chuông cho số đếm.'],
    ['Đuôi dày', 'Heavy tail', 'Giá trị cực lớn xảy ra nhiều hơn hẳn so với đường chuông.'],
  ],
});
