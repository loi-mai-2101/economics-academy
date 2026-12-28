import { defineModule, dir, ex, f, lab, list, mcq, multi, num, p, pic, table, warn } from '../../dsl';
import { stimulus } from './model';

export default defineModule({
  id: 9, title: 'Lược sử tư tưởng kinh tế', refs: 'CORE ESPP: mục Great economists và When economists disagree · Econlib: tiểu sử các nhà kinh tế',
  goal: 'Biết mỗi trường phái sinh ra để trả lời câu hỏi nào, và vì sao họ vẫn cãi nhau.',
  lessons: [
    { title: 'Smith và Ricardo', idea: 'Ngành này bắt đầu bằng một câu hỏi: vì sao có nước giàu lên?', blocks: [
      pic('timeline'),
      p('**Adam Smith** (1776) trả lời: nhờ chia nhỏ công việc. Trong xưởng làm đinh ghim của ông, mười người chia nhau các công đoạn làm được 48.000 cây mỗi ngày. Một người làm hết từ đầu tới cuối thì may ra được một cây.'),
      p('Ai sắp xếp cho người ta chia việc với nhau? Không ai. Mỗi người lo phần lợi của mình, và cạnh tranh khiến họ phải phục vụ người khác. Smith không phản đối nhà nước: ông muốn nhà nước giữ hợp đồng, làm đường, làm cầu.'),
      p('**David Ricardo** (1817) hỏi tiếp: của cải chia cho ai, và có nên mua bán với nước khác không? Ông chỉ ra rằng nước kém hơn ở mọi thứ vẫn có lợi khi buôn bán, nhờ **lợi thế so sánh**. Ông chống lại luật hạn chế nhập lúa mì của Anh, vì nó làm lợi cho chủ đất.'),
    ] },
    { title: 'Marx và cuộc cách mạng cận biên', idea: 'Thứ gì làm nên giá trị: công sức bỏ vào, hay điều người mua cần thêm?', blocks: [
      table(['', 'Marx', 'Jevons, Menger, Walras'], ['Khi nào', 'Bộ Tư bản, tập 1: 1867', 'Đầu những năm 1870'], ['Giá trị từ đâu', 'Lượng lao động xã hội cần để làm ra món hàng', 'Mức hữu ích của **đơn vị kế tiếp**'], ['Lợi nhuận là gì', 'Phần lao động không được trả công', 'Phần trả cho vốn, công quản lý và rủi ro'], ['Câu hỏi chính', 'Ai có quyền, ai bị bóc lột?', 'Giá cả hình thành ra sao?']),
      p('Người cận biên giải được câu đố của Smith: nước cần hơn kim cương mà sao rẻ hơn? Vì giá đi theo ly nước **kế tiếp**, không theo toàn bộ nước. Kinh tế học chính thống từ đó xây trên nền này, và phần lớn không dùng thuyết giá trị lao động nữa.'),
      p('Câu hỏi của Marx về quyền lực và chia phần thì chưa cũ. Ngày nay người ta nghiên cứu nó bằng công cụ khác, như độc quyền mua hay sức mặc cả của thợ.'),
    ] },
    { title: 'Keynes và Friedman', idea: 'Kinh tế có tự khoẻ lại không? Hai cuộc khủng hoảng cho hai câu trả lời.', blocks: [
      p('**1936, John Maynard Keynes.** Ở Anh thất nghiệp có lúc khoảng 20%. Người ta khuyên cứ chờ lương giảm. Keynes nói: lương giảm thì thu nhập giảm, chi tiêu giảm, hàng ế, việc càng mất. Khi tư nhân không chi, nhà nước phải chi.'),
      p('**1963, Milton Friedman và Anna Schwartz.** Đọc lại sử tiền tệ Mỹ, họ kết luận chính Cục Dự trữ Liên bang để lượng tiền co lại, biến một cơn suy thoái thành Đại khủng hoảng. Theo họ, lỗi nặng nhất nằm ở một cơ quan nhà nước, không phải ở thị trường.'),
      p('Những năm 1960, nhiều người tin có thể đổi chút lạm phát lấy bớt thất nghiệp mãi mãi. Friedman và Edmund Phelps cảnh báo: người ta sẽ quen với lạm phát, rồi thất nghiệp quay về mức cũ. Thập niên 1970 ở Mỹ, **cả hai cùng tăng**. Giá dầu tăng sốc cũng góp phần, nhưng từ đó lời cảnh báo này thắng thế.'),
      ex('Gộp mọi người mua trong nước lại thì có **tổng cầu**, gộp mọi hãng lại thì có **tổng cung**. Nhà nước chi thêm 10 tỉ. Thợ và máy đang rảnh thì hãng làm thêm hàng mà chưa cần tăng giá: cung **thoải**. Ai cũng bận rồi thì tiền thêm chủ yếu đẩy giá lên: cung **dốc**.'),
      lab('schools'),
      f('Sản lượng tăng = cú đẩy ÷ (1 + độ dốc của cung)', 'Cú đẩy 10 tỉ: cung dốc 0,25 thì được 10 ÷ 1,25 = 8 tỉ hàng. Cung dốc 4 thì chỉ còn 10 ÷ 5 = 2 tỉ, phần kia mất vào giá.'),
      p('Để ý: hai bên có thể đồng ý về cả hai đường. Họ chỉ khác nhau ở một con số: giá và lương đổi nhanh tới đâu. Con số đó còn thay đổi theo lúc và theo nơi.'),
    ] },
    { title: 'Luật chơi và con người thật', idea: 'Thị trường cần luật chơi để chạy, và người chơi không phải cái máy.', blocks: [
      table(['Ai', 'Câu hỏi', 'Câu trả lời ngắn'], ['Ronald Coase (1937, 1960)', 'Thị trường tốt vậy thì sao còn cần công ty?', 'Vì mặc cả từng việc rất tốn kém'], ['Friedrich Hayek (1945)', 'Ai biết đủ để sắp xếp cả nền kinh tế?', 'Không ai. Giá cả gom những điều mỗi người chỉ biết một mẩu'], ['Elinor Ostrom (1990)', 'Đồng cỏ chung có chắc sẽ bị phá?', 'Không, nếu người dùng tự đặt luật và tự canh nhau'], ['Acemoglu, Johnson, Robinson (Nobel 2024)', 'Vì sao có nước giàu, nước nghèo?', 'Theo họ, phần lớn do thể chế: ai được giữ thành quả của mình'], ['Kahneman và Tversky (1974, 1979)', 'Người ta có tính toán đúng không?', 'Sai theo khuôn, nên đoán trước được'], ['Richard Thaler (Nobel 2017)', 'Biết vậy thì làm gì?', 'Đổi lựa chọn mặc định, giúp mà không ép']),
      p('Bảng này có hai mạch: luật chơi, và con người thật. Phần lớn họ không bỏ cung cầu. Họ sửa hai giả định: rằng luật chơi có sẵn, và rằng người chơi luôn tính đúng.'),
      warn('Nobel kinh tế do Ngân hàng trung ương Thuỵ Điển lập năm 1968, không có trong di chúc của Alfred Nobel. Được giải nghĩa là có ảnh hưởng, không có nghĩa là hết tranh luận.'),
    ] },
    { title: 'Vì sao họ cứ cãi nhau?', idea: 'Phần lớn cuộc cãi nhau rơi vào bốn chỗ. Biết chỗ nào thì biết cách gỡ.', blocks: [
      table(['Khác nhau ở', 'Ví dụ', 'Gỡ bằng'], ['Câu hỏi', 'Marx hỏi ai có quyền, Walras hỏi giá là bao nhiêu', 'Nhận ra hai câu khác nhau'], ['Giả định', 'Giá đổi nhanh hay chậm?', 'Nhìn xem nơi này, lúc này giống bên nào'], ['Bằng chứng', 'Lương tối thiểu có làm mất việc?', 'Dữ liệu và cách so tốt hơn'], ['Giá trị', 'Chia đều hơn hay lớn nhanh hơn?', 'Nói thẳng ra và bỏ phiếu']),
      p('Người ngoài chỉ thấy chỗ cãi nhau, vì chỗ đồng ý không lên báo. Đa số nhà kinh tế đồng ý rằng buôn bán làm chiếc bánh lớn hơn, dù cãi nhau về việc giúp người thua thiệt ra sao.'),
      list('Đừng hỏi “trường phái nào đúng?”', 'Hãy hỏi “hoàn cảnh này giống giả định của ai hơn?”', 'Keynes hợp với suy thoái sâu. Friedman hợp với lạm phát kéo dài'),
      ex('Bác sĩ mang cả nhiệt kế lẫn ống nghe. Họ không thuộc “phe nhiệt kế”.'),
    ] },
  ],
  quiz: [
    num('Xưởng ghim của Adam Smith: 10 người làm 48.000 cây mỗi ngày. Trung bình mỗi người bao nhiêu cây?', 48000 / 10, 'cây', '48.000 ÷ 10. Làm một mình từ đầu tới cuối thì được chừng một cây.'),
    mcq('Theo lối nghĩ cận biên, vì sao nước rẻ hơn kim cương?', 'Vì ly nước kế tiếp đáng ít, do nước đã có nhiều', ['Vì nước không cần thiết cho đời sống bằng kim cương', 'Vì đào kim cương tốn nhiều công lao động hơn lấy nước', 'Vì chính phủ các nước giữ giá nước ở mức thấp'], 'Giá đi theo đơn vị kế tiếp. Giải thích bằng công lao động là cách của thuyết giá trị lao động.'),
    mcq('Ai sẽ nói: “Suy thoái sâu thì đừng chờ lương giảm, nhà nước phải chi tiêu”?', 'Keynes', ['Friedman', 'Ricardo', 'Menger'], 'Keynes cho rằng giảm lương làm chi tiêu giảm theo, nên hàng càng ế.'),
    mcq('Friedman và Schwartz đổ lỗi cho ai về việc cơn suy thoái 1929 thành Đại khủng hoảng?', 'Cục Dự trữ Liên bang, vì để lượng tiền co lại', ['Nhà nước, vì chi tiêu quá nhiều trong suy thoái', 'Công đoàn, vì không chịu cho giảm lương', 'Người tiêu dùng, vì tiết kiệm quá ít tiền'], 'Lượng tiền ở Mỹ giảm gần 30% từ mùa thu 1930 tới mùa đông 1933. Theo hai ông, Cục Dự trữ Liên bang đáng ra ngăn được.'),
    dir('Thập niên 1970 ở Mỹ so với thập niên 1960. Hai con số này đi hướng nào?', [['Lạm phát', 'up'], ['Thất nghiệp', 'up']], 'Cả hai cùng tăng, trái với niềm tin rằng luôn đổi được cái này lấy cái kia.'),
    num('Nhà nước đẩy tổng cầu lên 12 đơn vị. Đường tổng cầu dốc −1, tổng cung dốc 0,5. Sản lượng tăng bao nhiêu? (sản lượng tăng = cú đẩy ÷ (1 + độ dốc cung))', stimulus(12, 0.5).dy, 'đơn vị', '12 ÷ 1,5 = 8. Bốn đơn vị còn lại mất vào giá tăng.'),
    num('Tổng cầu được đẩy lên 12 đơn vị, nhưng giá đổi nhanh nên tổng cung dốc 5. Sản lượng tăng bao nhiêu? (sản lượng tăng = cú đẩy ÷ (1 + độ dốc cung))', stimulus(12, 5).dy, 'đơn vị', '12 ÷ 6 = 2. Nếu cung chỉ dốc 0,5 thì được tới 8. Cùng một chính sách, khác một giả định.'),
    mcq('Coase hỏi: nếu mua bán trên thị trường tốt vậy, sao còn có công ty? Câu trả lời của ông?', 'Tìm người, mặc cả và ký hợp đồng cho từng việc rất tốn kém', ['Công ty có thể ép giá thấp hơn mức mà thị trường trả', 'Chỉ công ty mới có đủ vốn để mua máy móc lớn', 'Người ta làm chung một mái nhà thì siêng năng hơn'], 'Đó là chi phí giao dịch. Khi thuê luôn một người rẻ hơn mặc cả từng ngày thì công ty ra đời.'),
    mcq('Một làng chài tự đặt luật mùa cấm bắt và tự canh nhau, cá không cạn suốt trăm năm. Ví dụ này hợp với ý của ai?', 'Ostrom', ['Marx', 'Friedman', 'Jevons'], 'Elinor Ostrom chỉ ra rằng cộng đồng có thể tự giữ tài nguyên chung mà không cần tư nhân hoá hay lệnh từ trên.'),
    mcq('Hai nhà kinh tế cùng đồng ý trợ cấp sẽ tạo 1.000 việc và tốn $50 triệu. Một người ủng hộ, một người không. Họ khác nhau ở đâu?', 'Giá trị: 1.000 việc đó có đáng $50 triệu không', ['Bằng chứng: có bao nhiêu việc được tạo ra', 'Giả định: trợ cấp có tác dụng hay không', 'Tính toán: một trong hai người chia sai'], 'Họ đã đồng ý về sự thật. Phần còn lại là coi trọng điều gì hơn.'),
    multi('Câu nào mô tả đúng các trường phái?', ['Ricardo chỉ ra nước kém mọi mặt vẫn có lợi khi buôn bán', 'Kahneman và Tversky chỉ ra người ta tính sai theo khuôn đoán được'], ['Smith cho rằng nhà nước không nên làm bất cứ việc gì', 'Marx cho rằng giá trị đến từ mức hữu ích của đơn vị kế tiếp'], 'Smith muốn nhà nước giữ hợp đồng, làm đường, làm cầu. Giá trị từ đơn vị kế tiếp là ý của Jevons, Menger, Walras.'),
    mcq('Bão làm hỏng vườn cam. Giá cam tăng, người mua khắp nơi tự bớt dùng cam dù không ai báo cho họ về cơn bão. Ví dụ này minh hoạ ý của ai?', 'Hayek: giá cả gom và truyền tin mà không ai cần biết hết', ['Marx: giá trị đến từ lượng lao động để làm ra món hàng', 'Keynes: người ta bớt chi tiêu thì hàng ế và việc mất đi', 'Ostrom: người dùng chung tự đặt luật và tự canh nhau'], 'Người mua chỉ thấy giá, vậy mà vẫn làm đúng điều cần làm khi cam hiếm đi.'),
  ],
  study: { title: 'Một cuộc suy thoái, bốn vị khách', story: 'Một nước giả định đang suy thoái: thất nghiệp 11%, lạm phát 0%, nhà máy chạy 60% công suất. Chính phủ mời bốn nhà kinh tế thuộc bốn lối nghĩ tới góp ý. Một cú đẩy tổng cầu 9 tỉ đang được bàn.', steps: [
    mcq('Hoàn cảnh này giống giả định của ai hơn, về đường tổng cung?', 'Keynes: cung thoải, vì máy và thợ đang ngồi không', ['Friedman: cung dốc đứng, vì lạm phát lúc này đang bằng 0', 'Ricardo: cung dốc xuống, vì đất tốt đã dùng hết', 'Không ai, vì mô hình cũ không dùng cho hôm nay'], 'Nhà máy còn trống 40% thì làm thêm hàng mà chưa cần tăng giá.'),
    num('Giả sử cung dốc 0,2. Sản lượng tăng bao nhiêu tỉ? (cú đẩy ÷ (1 + độ dốc cung))', stimulus(9, 0.2).dy, 'tỉ $', '9 ÷ 1,2.'),
    num('Ba năm sau, thất nghiệp còn 4%, cung dốc 8. Cùng cú đẩy 9 tỉ thì sản lượng tăng bao nhiêu tỉ?', stimulus(9, 8).dy, 'tỉ $', '9 ÷ 9 = 1. Gần hết cú đẩy biến thành giá tăng.'),
    mcq('Nhà kinh tế theo lối thể chế sẽ hỏi câu nào trước?', 'Tiền chi ra có tới đúng chỗ, hay bị người quen của quan chức lấy?', ['Độ dốc chính xác của đường tổng cầu là bao nhiêu?', 'Lượng tiền trong nền kinh tế tháng này tăng mấy phần trăm?', 'Người dân có bị thiên lệch mất mát khi mua hàng không?'], 'Lối nghĩ này nhìn luật chơi: ai quyết định, ai bị ai giám sát.'),
    mcq('Bộ trưởng than: “Bốn người bốn ý, vậy kinh tế học vô dụng.” Trả lời thế nào?', 'Mỗi người nêu một điều kiện, và ta kiểm được nước mình đang ở điều kiện nào', ['Đúng vậy, tốt nhất là chọn đại một người rồi làm theo hết', 'Cứ lấy trung bình bốn con số của họ là ra câu trả lời đúng', 'Chỉ nên nghe người đoạt giải Nobel, còn lại thì bỏ qua'], 'Bất đồng có địa chỉ rõ ràng thì có ích: nó chỉ cho ta biết phải đi đo cái gì.'),
  ] },
  terms: [
    ['Lợi thế so sánh', 'Comparative advantage', 'Làm thứ mình phải bỏ ít cơ hội khác hơn người ta.'],
    ['Thuyết giá trị lao động', 'Labour theory of value', 'Cho rằng giá trị món hàng đến từ công sức bỏ vào.'],
    ['Cách mạng cận biên', 'Marginal revolution', 'Bước ngoặt những năm 1870: giá đi theo đơn vị kế tiếp.'],
    ['Trường phái Keynes', 'Keynesian economics', 'Suy thoái sâu cần chi tiêu công vì kinh tế không tự hồi đủ nhanh.'],
    ['Trường phái tiền tệ', 'Monetarism', 'Lượng tiền là thứ quyết định, chính sách nên theo quy tắc ổn định.'],
    ['Thể chế', 'Institutions', 'Luật chơi của xã hội: luật pháp, quyền sở hữu, thói quen chung.'],
  ],
});
