import { bars, defineModule, flow, lab, list, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { didOf, soda } from './model';

export default defineModule({
  id: 12, title: 'Trọn một chính sách: thuế nước ngọt', refs: 'CORE Doing Economics: dự án 3 (thuế đường) · Roberto và cộng sự, JAMA (2019) · Seiler, Tuchman và Yao (2021) · Scarborough và cộng sự (2020) · LSE EC1P1: đo, mô hình, bằng chứng, chính sách',
  goal: 'Đi từ câu hỏi tới kết luận với một chính sách có thật, dùng mọi công cụ của cả khoá.',
  lessons: [
    { title: 'Đặt câu hỏi', idea: '“Thuế nước ngọt có tốt không?” là ba câu hỏi. Tách ra thì mới trả lời được.', blocks: [
      p('Từ tháng 1/2017, thành phố Philadelphia đánh thuế nước ngọt **1,5 xu mỗi ounce** (1 ounce khoảng 30 ml), thu từ người phân phối, tính cả loại dùng đường hoá học. Một lon 12 ounce tức là 18 xu.'),
      table(['Câu hỏi', 'Loại', 'Cần gì'], ['Người Philadelphia có uống ít đi không, và bao nhiêu?', 'Thực chứng', 'Dữ liệu và cái để so'], ['Ai trả khoản thuế này?', 'Thực chứng', 'Giá trước và sau'], ['Vậy có nên giữ thuế?', 'Chuẩn tắc', 'Hai câu trên, cộng với mục tiêu']),
      flow(['search', 'Đo'], ['brain', 'Mô hình'], ['data', 'Bằng chứng'], ['law', 'Chính sách']),
      p('Viết câu hỏi ra trước khi đọc số liệu. Làm ngược lại thì rất dễ chỉ nhìn thấy con số hợp ý mình.'),
    ] },
    { title: 'Đo cái gì?', idea: 'Ta muốn biết sức khoẻ. Ta chỉ đo được lượng bán. Phải nhớ hai thứ đó cách nhau bao xa.', blocks: [
      flow(['cart', 'Lượng bán', 'đo được'], ['person', 'Lượng uống', 'mua ở đâu?'], ['heal', 'Lượng đường', 'đổi sang gì?'], ['shield', 'Sức khoẻ', 'nhiều năm sau']),
      p('Mỗi mũi tên là một chỗ câu chuyện có thể đứt. Bán ít đi mà người ta mua ở vùng bên cạnh thì không uống ít đi. Bỏ nước ngọt mà ăn thêm bánh kẹo thì đường vẫn vậy.'),
      list('**Dữ liệu**: máy quét ở 291 cửa hàng thuộc các chuỗi lớn, năm 2016 và 2017', '**Thiếu**: tiệm tạp hoá nhỏ, quán ăn, máy bán hàng. Số liệu này chỉ gồm khoảng một phần tư lượng bán trong thành phố', '**Đơn vị**: ounce, không phải số chai, vì chai to nhỏ khác nhau'),
    ] },
    { title: 'Mô hình nói gì?', idea: 'Trước khi nhìn dữ liệu, hãy ghi ra mình đoán gì và giả định nào có thể gãy.', blocks: [
      table(['Dự đoán', 'Vì sao', 'Gãy khi'], ['Giá ở quầy tăng, nhưng có thể ít hơn 1,5 xu', 'Người mua và người bán chia nhau gánh thuế', 'Người mua không né được chút nào: khi đó họ gánh gần hết'], ['Lượng bán giảm', 'Cầu dốc xuống', 'Người ta uống theo thói quen, giá nào cũng mua'], ['Nơi gần ranh giới bán thêm', 'Chạy xe vài phút là tránh được thuế', 'Đi xa tốn hơn tiền thuế'], ['Người thu nhập thấp trả phần lớn hơn so với thu nhập', 'Cùng một khoản thuế mỗi chai, thu nhập nhỏ hơn thì nặng hơn', 'Họ bớt mua nhiều hơn hẳn người khác']),
      p('Dòng thứ ba quan trọng vì Philadelphia là **thành phố**, không phải cả nước. Cùng một mức thuế ở cấp quốc gia sẽ khó né hơn nhiều.'),
      lab('soda'),
    ] },
    { title: 'Bằng chứng: Philadelphia và Baltimore', idea: 'So thay đổi ở Philadelphia với thay đổi ở Baltimore, nơi không có thuế.', blocks: [
      table(['Siêu thị, triệu ounce mỗi 4 tuần', '2016', '2017', 'Thay đổi'], ['Philadelphia', '4,85', '1,99', '−2,86'], ['Baltimore', '2,83', '2,81', '−0,02'], ['Chênh hai thay đổi', '', '', '**−2,84**']),
      p('Baltimore gần như đứng yên, nên khó đổ cho thời tiết hay trào lưu chung. Bài gốc tính từ số chưa làm tròn nên ra −2,85, tức giảm khoảng 59% ở siêu thị. Khoảng tin cậy 95% từ −4,10 tới −1,60, cách xa số 0.'),
      steps('Trừ phần mua ở bên kia ranh', 'Tổng lượng bán ở các cửa hàng Philadelphia được khảo sát giảm 51%.', 'Vùng giáp ranh thuộc Pennsylvania bán thêm, bù lại 24,4% phần giảm đó.', 'Phần giảm thật: 51% × (1 − 0,244) = 38,6%.', 'Nhớ rằng chưa tính tiệm nhỏ, và nếu có người mua ở nơi không được đếm thì phần giảm thật còn thấp hơn.'),
      bars('Giá tăng thêm so với Baltimore, trong 1,5 xu thuế', 'xu', [['Siêu thị', 0.65], ['Đại siêu thị', 0.87], ['Nhà thuốc', 1.56]], ['Mức thuế 1,5 xu', 1.5]),
      p('Siêu thị chỉ đẩy khoảng 43% thuế sang người mua, nhà thuốc đẩy gần như hết. Mô hình chia gánh thuế nói đúng, và mỗi loại cửa hàng chia một kiểu.'),
      p('Một bài chưa đủ. Seiler, Tuchman và Yao (2021) cũng xét Philadelphia, với bộ cửa hàng khác. Họ thấy 97% thuế đẩy sang giá, lượng bán giảm 46%, nhưng vùng bên bù lại **hơn một nửa**, nên chỉ còn giảm thật 22%. Viết “giảm khoảng 22–39%, tuỳ nghiên cứu” là thật thà nhất.'),
    ] },
    { title: 'Cân rồi mới khuyên', idea: 'Biết thuế có tác dụng rồi vẫn chưa biết nên giữ hay bỏ. Còn phải so với cách khác.', blocks: [
      table(['Được', 'Mất'], ['Người mua uống ít nước ngọt đi', 'Người thích uống mất phần vui, phải trả thêm hoặc đi xa'], ['Thành phố có tiền cho trường mẫu giáo, công viên (tiền chuyển tay)', 'Người thu nhập thấp trả nặng hơn so với thu nhập'], ['Có thể bớt bệnh sau nhiều năm, phần này chưa đo được', 'Cửa hàng trong thành phố mất khách']),
      p('**Cách khác** đáng so: Anh đánh theo **độ ngọt** từ tháng 4/2018. Dưới 5 g đường mỗi 100 ml thì miễn, từ 8 g trở lên thì chịu mức cao hơn. Các hãng bèn bớt đường: tới tháng 2/2019, loại trên 5 g chỉ còn 15% số loại bán ở siêu thị, trong khi không có thuế thì dự kiến là 49% (Scarborough và cộng sự, 2020).'),
      p('Khác nhau ở động lực. Philadelphia tính theo **ounce**, kể cả loại không đường, nên bớt đường không bớt thuế. Anh tính theo đường, nên hãng có lý do đổi công thức. Muốn giảm **đường** thì cách của Anh nhắm trúng hơn.'),
      warn('Phần lớn lợi ích sức khoẻ ở đây còn là dự đoán. Phải nói thẳng điều đó, đừng để con số 51% nói thay.'),
    ] },
    { title: 'Viết kết luận', idea: 'Một đoạn văn: trả lời, lý do, bằng chứng, phản biện, chỗ chưa biết.', blocks: [
      p('“Philadelphia nên giữ thuế nước ngọt nhưng đổi sang tính theo lượng đường. Thuế có tác dụng: trừ phần mua ở vùng bên rồi, lượng mua vẫn giảm khoảng 22–39% (Seiler và cộng sự, 2021; Roberto và cộng sự, 2019).'),
      p('Người phản đối nói đúng một điều: người thu nhập thấp trả nặng hơn. Vì vậy tiền thu được nên quay về khu họ sống. Tính theo đường, như Anh, còn khiến hãng tự bớt đường. Điều chưa biết là sức khoẻ có khá lên không, nên cần hẹn đo lại.”'),
      table(['Câu', 'Đang làm việc gì'], ['Nên giữ nhưng đổi cách tính', 'Luận điểm'], ['Giảm khoảng 22–39%, kèm hai nguồn', 'Bằng chứng, đã trừ phần thay thế'], ['Người thu nhập thấp trả nặng hơn', 'Phản biện mạnh nhất, được nhận'], ['Tiền quay về khu họ sống', 'Trả lời phản biện'], ['Chưa biết sức khoẻ có khá lên', 'Nói đúng mức chắc chắn']),
      p('Bạn có thể kết luận **bỏ thuế** mà vẫn viết một đoạn tốt ngang vậy, nếu bạn coi trọng tự do chọn lựa hơn và nói thẳng ra. Lập luận hay không phải là lập luận mà ai cũng đồng ý. Đó là lập luận mà người không đồng ý biết chính xác mình không đồng ý ở **đâu**.'),
    ] },
  ],
  quiz: [
    num('Thuế 1,5 xu mỗi ounce. Một chai 67 ounce (khoảng 2 lít) chịu bao nhiêu xu thuế?', 1.5 * 67, 'xu', '1,5 × 67 = 100,5 xu, tức hơn một đô la.'),
    num('Siêu thị Philadelphia bán từ 4,85 xuống 1,99 triệu ounce mỗi 4 tuần, Baltimore từ 2,83 xuống 2,81. Khác biệt trong khác biệt là bao nhiêu triệu ounce? (giảm thì ghi dấu trừ)', didOf(4.85, 1.99, 2.83, 2.81), 'triệu ounce', '−2,86 − (−0,02) = −2,84.'),
    num('Một thành phố khác: thuế làm lượng bán trong thành phố giảm 40%, vùng bên bù lại 30% phần giảm. Lượng mua thật sự giảm bao nhiêu phần trăm?', 40 * 0.7, '%', '40% × (1 − 0,3) = 28%.'),
    num('Thuế 1,5 xu mà giá ở nhà thuốc tăng thêm 1,56 xu so với Baltimore. Người mua gánh bao nhiêu phần trăm thuế?', (1.56 / 1.5) * 100, '%', '1,56 ÷ 1,5 = 104%. Hơn 100% một chút, có thể do sai số hoặc do cửa hàng làm tròn giá lên.'),
    mcq('Philadelphia đánh thuế nước ngọt năm 2017. Nghiên cứu so với Baltimore, nơi không có thuế. Vì sao cần Baltimore?', 'Để biết Philadelphia sẽ đổi ra sao nếu không có thuế', ['Để tăng số cửa hàng được khảo sát cho con số tròn hơn', 'Để xem người Baltimore có sang Philadelphia mua hay không', 'Để chứng minh rằng Baltimore cũng nên đánh thuế nước ngọt'], 'Baltimore đóng vai phản thực: lượng bán ở đó gần như không đổi.'),
    mcq('Người ta so mức thay đổi lượng nước ngọt bán ra ở Philadelphia (có thuế từ 2017) với Baltimore (không thuế). Điều gì, nếu đúng, làm tác dụng của thuế bị thổi phồng?', 'Năm 2017 có chiến dịch kêu gọi bớt nước ngọt chỉ chạy ở Philadelphia', ['Lượng bán ở Philadelphia đã cao hơn Baltimore từ trước đó', 'Baltimore và Philadelphia có mùa hè năm 2017 nóng như nhau', 'Người Philadelphia và người Baltimore thích cùng một loại nước'], 'Đó là cú sốc riêng của Philadelphia, làm bán ít đi mà không phải do thuế. Mức cao hơn từ trước và thời tiết chung thì cách so này đã trừ đi.'),
    mcq('Thành phố công bố: “Lượng bán giảm 51%, vậy dân ta khoẻ hơn hẳn.” Mắt xích nào bị nhảy qua?', 'Từ lượng bán tới lượng đường ăn vào, rồi mới tới sức khoẻ', ['Từ mức thuế tới giá mà khách phải trả ở quầy tính tiền', 'Từ năm 2016 tới năm 2017, vì thiếu số liệu của hai năm', 'Từ Philadelphia tới Baltimore, vì hai nơi rất khác nhau'], 'Người ta có thể mua nơi khác hoặc đổi sang món ngọt khác. Sức khoẻ thì phải nhiều năm sau mới đo được.'),
    mcq('Muốn hãng bớt đường trong công thức thì nên đánh thuế thế nào?', 'Theo gam đường, và miễn cho loại ít ngọt', ['Theo số ounce, mức như nhau cho mọi loại nước', 'Theo số chai, bất kể chai to hay chai nhỏ', 'Theo doanh thu của hãng, bất kể bán thứ gì'], 'Hãng chỉ đổi công thức khi đổi thì được bớt thuế. Ba cách kia bớt đường cũng không được lợi gì.'),
    multi('Vì sao thuế ở cấp thành phố có thể kém tác dụng hơn thuế cả nước?', ['Người dân dễ sang vùng bên mua hơn', 'Hãng lớn khó đổi công thức chỉ vì một thành phố'], ['Người thành phố không phản ứng với giá', 'Thành phố không được phép tiêu số tiền thu về'], 'Phạm vi càng nhỏ càng dễ né. Ở Philadelphia, từ một phần tư tới hơn một nửa lượng giảm chạy sang vùng bên, tuỳ nghiên cứu.'),
    mcq('Hai người đọc cùng kết quả, một người muốn giữ thuế, một người muốn bỏ vì “nhà nước không nên dạy tôi uống gì”. Họ bất đồng ở đâu?', 'Giá trị: tự do chọn lựa nặng tới đâu so với sức khoẻ', ['Bằng chứng: thuế có làm lượng bán giảm hay không', 'Đo lường: ounce có phải là đơn vị đúng hay không', 'Mô hình: đường cầu dốc xuống hay là dốc lên'], 'Người thứ hai không cãi con số nào. Thêm dữ liệu về lượng bán không làm người đó đổi ý.'),
    mcq('Dòng nào phải nằm ở cột “tiền chuyển tay”, không phải lợi ích ròng cho xã hội?', 'Số tiền thuế thành phố thu được', ['Số ca bệnh giảm đi sau nhiều năm', 'Thời gian chạy xe sang vùng bên mua', 'Phần vui mất đi của người thích uống'], 'Thành phố được đúng bằng số người mua và người bán trả. Ba thứ kia là được hoặc mất thật.'),
    mcq('Hai nghiên cứu cùng xét thuế nước ngọt ở Philadelphia. Trừ phần mua ở vùng bên, một bài thấy lượng mua giảm 39%, bài kia thấy 22%. Viết thế nào cho đúng mức?', 'Cả hai đều thấy giảm, còn mức giảm thì khoảng 22–39%', ['Giảm 30,5%, vì trung bình cộng luôn gần sự thật nhất', 'Giảm 39%, vì bài nào thấy tác động lớn thì đáng tin hơn', 'Chưa biết gì, vì hai bài ra hai con số khác nhau'], 'Hai bài đồng ý về hướng, khác nhau về cỡ. Nói rõ phần chắc và phần chưa chắc, đừng chọn con số hợp ý mình.'),
  ],
  study: { title: 'Bạn là cố vấn', story: 'Thành phố giả định Rivertown bán 500 triệu ounce nước ngọt mỗi năm. Hội đồng định đánh thuế 1,5 xu mỗi ounce. Bạn giả sử phản ứng giống Philadelphia: lượng bán trong thành phố giảm 51%. Rivertown nhỏ hơn, nên bạn đoán vùng bên bù tới 40% phần giảm.', steps: [
    num('Sau thuế, thành phố còn bán bao nhiêu triệu ounce?', 500 * 0.49, 'triệu ounce', '500 × 0,49.'),
    num('Thu được bao nhiêu triệu đô la tiền thuế mỗi năm?', (500 * 0.49 * 1.5) / 100, 'triệu $', '245 triệu ounce × $0,015 = 3,675 triệu.', 0.01),
    num('Lượng nước ngọt dân Rivertown thật sự mua giảm bao nhiêu phần trăm?', soda(1.5, 0.4).netShare * 100, '%', '51% × (1 − 0,4) = 30,6%.', 0.1),
    mcq('Hội đồng dự toán thu $7,5 triệu, bằng 500 triệu × 1,5 xu. Họ quên điều gì?', 'Người ta sẽ mua ít đi khi có thuế', ['Thuế phải chia cho cả người bán lẫn người mua', 'Tiền thuế phải đợi tới cuối năm mới thu đủ', 'Người ở vùng bên cũng phải đóng thuế này'], 'Đó là lỗi bỏ qua phản ứng. Số thu thật chỉ bằng khoảng một nửa dự toán.'),
    mcq('Câu nào nên mở đầu bản khuyến nghị của bạn?', 'Nên thử thuế theo lượng đường trong 2 năm, vì vùng bên quá gần khiến thuế theo ounce dễ bị né và hãng không có lý do bớt đường', ['Thuế nước ngọt là đề tài gây tranh cãi, có người ủng hộ và có người phản đối, bản này sẽ lần lượt trình bày ý của cả hai phía', 'Dữ liệu chứng minh thuế nước ngọt giúp dân khoẻ hơn, nên hội đồng cần đánh thuế thật cao ngay trong tháng tới để cứu được nhiều người', 'Nước ngọt đã có từ rất lâu đời và ngày càng phổ biến, vì vậy hội đồng cần quan tâm nhiều hơn tới sức khoẻ của toàn thể người dân'], 'Câu này trả lời, nêu lý do hợp với hoàn cảnh và hẹn ngày xem lại. Câu “chứng minh dân khoẻ hơn” nói quá: chưa ai đo được sức khoẻ.'),
  ] },
  terms: [
    ['Thuế hàng hoá', 'Excise tax', 'Thuế đánh trên mỗi đơn vị của một mặt hàng.'],
    ['Đẩy thuế sang giá', 'Pass-through', 'Phần thuế hiện ra trong giá người mua trả.'],
    ['Mua bên kia ranh giới', 'Cross-border shopping', 'Đi nơi không có thuế để mua, làm thuế kém tác dụng.'],
    ['Đổi công thức', 'Reformulation', 'Hãng thay thành phần sản phẩm để tránh thuế hoặc luật.'],
    ['Thuế luỹ thoái', 'Regressive tax', 'Người thu nhập thấp trả tỉ lệ lớn hơn so với thu nhập.'],
    ['Khuyến nghị chính sách', 'Policy recommendation', 'Nên làm gì, vì sao, và hẹn đo lại điều gì.'],
  ],
});
