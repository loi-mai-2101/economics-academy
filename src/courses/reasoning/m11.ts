import { defineModule, ex, flow, list, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';

export default defineModule({
  id: 11, title: 'Viết một bài luận ngắn', refs: 'Harvard, Writing Economics: phần One, Four, Five',
  goal: 'Viết được một bài 800–1.000 chữ có câu trả lời rõ, từng đoạn có việc, và trích nguồn thật thà.',
  lessons: [
    { title: 'Câu trả lời đặt lên đầu', idea: 'Đây không phải truyện trinh thám. Người đọc cần biết kết luận ngay từ đoạn đầu.', blocks: [
      pic('essay'),
      p('Đề: “Có nên bỏ trần giá thuê không?”. Mở bài tốt trả lời ngay: “Nên thay dần trần giá bằng trợ cấp tiền thuê, vì trần giá giúp người đang ở nhưng làm nguồn nhà co lại.” Câu đó gọi là **luận điểm**.'),
      table(['Mở bài', 'Nhận xét'], ['“Từ xa xưa, nhà ở đã luôn là vấn đề của loài người.”', 'Đúng với mọi bài, nên không nói gì'], ['“Bài này sẽ bàn về ưu và nhược điểm của trần giá thuê.”', 'Báo sẽ nói, mà chưa nói'], ['“Nên thay trần giá bằng trợ cấp, vì trần giá làm giảm nguồn nhà.”', 'Có lập trường, có lý do, cãi lại được'], ['“Nên giữ trần giá, vì nó giúp người đang thuê khỏi bị đẩy khỏi khu mình sống.”', 'Kết luận ngược lại mà cũng tốt ngang vậy']),
      p('Phép thử cho luận điểm: có người hiểu biết nào **không đồng ý** được không? Nếu không ai cãi nổi thì đó là chuyện hiển nhiên, không phải luận điểm.'),
    ] },
    { title: 'Mỗi đoạn một việc', idea: 'Câu đầu nói ý. Các câu sau chứng minh ý đó. Câu cuối nói vậy thì sao.', blocks: [
      flow(['flag', 'Ý', 'một câu'], ['idea', 'Vì sao', 'cơ chế'], ['data', 'Bằng chứng', 'số, nguồn'], ['target', 'Vậy thì sao', 'nối về luận điểm']),
      ex('“**Trần giá thuê làm nguồn nhà co lại.** Giá bị giữ thấp thì chủ nhà bán căn hộ hoặc đổi sang việc khác. Ở San Francisco, chủ nhà bị áp trần đã giảm 15% số nhà cho thuê (Diamond, McQuade và Qian, 2019). Vậy người đang thuê được lợi, còn người tới sau phải trả giá.”'),
      p('Kiểm nhanh cả bài: chỉ đọc **câu đầu của mỗi đoạn**. Nếu ghép lại thành một lập luận trôi chảy thì bố cục ổn. Nếu nghe như danh sách rời rạc thì phải sắp lại.'),
      warn('Có số liệu mà thiếu câu “vậy thì sao” thì người đọc phải tự đoán vì sao bạn kể chuyện đó. Họ thường đoán sai.'),
    ] },
    { title: 'Câu nào cũng phải làm việc', idea: 'Bỏ một chữ mà câu không mất nghĩa thì bỏ.', blocks: [
      table(['Trước', 'Sau'], ['Có thể thấy rằng việc tăng giá sẽ dẫn tới sự sụt giảm trong lượng cầu', 'Giá tăng thì người ta mua ít đi'], ['Chính sách này đã được thực hiện bởi chính quyền địa phương', 'Thành phố đã làm việc này'], ['Vấn đề này có ảnh hưởng tiêu cực rất lớn và nghiêm trọng', 'Mỗi hộ mất khoảng $900 một năm'], ['Nhiều người cho rằng', 'Card và Krueger (1994) cho rằng']),
      list('Để **người** làm chủ câu, và động từ làm việc', 'Tính từ mạnh thì thay bằng con số', 'Một khái niệm chỉ dùng **một** tên: đừng đổi “hãng” thành “doanh nghiệp” rồi “công ty” cho đỡ lặp', 'Đọc to lên. Hụt hơi ở đâu thì cắt câu ở đó'),
      p('Kinh tế học cần rõ trước, hay sau. Người đọc có đồng ý hay không thì chưa biết, nhưng họ phải hiểu đúng điều bạn nói.'),
    ] },
    { title: 'Trích nguồn thật thà', idea: 'Ý của ai thì ghi tên người đó, để người đọc tự đi kiểm được.', blocks: [
      p('Cách ghi quen dùng trong ngành là **tác giả và năm**: “Card và Krueger (1994) không thấy dấu hiệu mất việc.” Cuối bài có danh sách ghi đủ tên, năm, tựa, nơi đăng.'),
      table(['Dùng gì', 'Có cần ghi nguồn?'], ['Con số, kết quả, ý tưởng của người khác, dù đã viết lại bằng lời mình', '**Có**'], ['Chép nguyên câu', '**Có**, và phải để trong ngoặc kép'], ['Điều ai trong ngành cũng biết, như “cầu dốc xuống”', 'Không'], ['Phép tính và lập luận của chính bạn', 'Không, nhưng ghi rõ là bạn tính']),
      warn('Đổi vài chữ trong câu của người ta vẫn là chép. Cách an toàn: đọc xong, **gấp lại**, kể bằng lời mình, rồi mở ra đối chiếu số.'),
      list('Đọc bài gốc chứ đừng trích lại của người trích. Nếu không tìm được thì ghi “dẫn theo…”', 'Trích cả nghiên cứu **trái ý** bạn. Giấu đi là lừa người đọc', 'Dùng công cụ AI thì tự mở từng nguồn: nó có thể bịa ra bài không tồn tại'),
    ] },
    { title: 'Nói đúng mức chắc chắn', idea: 'Bằng chứng mạnh tới đâu thì dùng động từ mạnh tới đó.', blocks: [
      table(['Bạn có gì', 'Bạn được viết'], ['Bốc thăm tốt, nhiều nơi làm lại vẫn thấy', '“làm giảm”, “gây ra”'], ['Một thí nghiệm tự nhiên tốt', '“có vẻ đã làm giảm”, “ở New Jersey, …”'], ['Chỉ thấy hai thứ đi cùng nhau', '“đi cùng”, “liên quan tới”'], ['Các nghiên cứu cãi nhau', '“bằng chứng còn trái chiều: A thấy…, B thấy…”']),
      p('Rào đón quá cũng hỏng. “Có lẽ trong một số trường hợp, chính sách này phần nào có thể có tác động” thì chẳng ai cãi được, và cũng chẳng ai học được gì. Nói thẳng **điều gì** chưa chắc và **vì sao**.'),
      ex('“Trần giá làm giảm số nhà cho thuê ở San Francisco. Tôi chưa biết điều này có đúng ở nơi được xây thêm dễ dàng hay không, vì nghiên cứu trên chỉ xét một thành phố chật đất.”'),
    ] },
    { title: 'Từ trang trắng tới bài xong', idea: 'Viết là để biết mình nghĩ gì. Bản đầu chỉ cần có, bản sau mới cần hay.', blocks: [
      steps('Một bài 1.000 chữ trong một tuần', 'Ngày 1: viết câu hỏi và câu trả lời **tạm**, mỗi thứ một câu.', 'Ngày 2–3: tìm ba nguồn ủng hộ và hai nguồn trái ý. Ghi con số kèm tên và năm ngay lúc đọc.', 'Ngày 4: viết câu đầu của từng đoạn. Đọc nối lại xem có thành lập luận không.', 'Ngày 5: lấp đầy các đoạn, viết nhanh, chưa sửa chữ.', 'Ngày 6: đổi luận điểm nếu bằng chứng bắt phải đổi. Rồi cắt bỏ một phần năm.', 'Ngày 7: đọc to, kiểm từng con số và từng nguồn.'),
      p('Để ý ngày 6. Đổi ý vì bằng chứng không phải thất bại, đó là lúc bài viết làm đúng việc của nó.'),
      table(['Phần', 'Bao nhiêu chữ trong 1.000'], ['Mở bài, có luận điểm', '100'], ['Hai hoặc ba lý do kèm bằng chứng', '550'], ['Phản biện mạnh nhất và câu trả lời', '200'], ['Kết: vậy nên làm gì, còn chưa biết gì', '150']),
    ] },
  ],
  quiz: [
    mcq('Câu nào là luận điểm tốt nhất?', 'Nên thu phí kẹt xe, vì phí làm bớt xe nhanh hơn mở đường', ['Bài này sẽ phân tích các mặt của phí kẹt xe trong thành phố', 'Kẹt xe là một vấn đề phức tạp và có rất nhiều nguyên nhân', 'Phí kẹt xe là khoản tiền người lái xe trả khi vào trung tâm'], 'Nó có lập trường, có lý do và cãi lại được. Các câu kia là lời báo trước, chuyện hiển nhiên và định nghĩa.'),
    mcq('Xếp bốn câu thành một đoạn tốt: (1) Ở Oregon, tiền viện phí quá sức gần như biến mất. (2) Bảo hiểm trước hết là để đỡ sốc tiền. (3) Vậy đừng chỉ chấm nó bằng huyết áp. (4) Một lần nằm viện có thể ngốn cả năm lương.', '2 → 4 → 1 → 3', ['1 → 2 → 3 → 4', '3 → 1 → 4 → 2', '4 → 3 → 2 → 1'], 'Ý (2), vì sao (4), bằng chứng (1), vậy thì sao (3).'),
    mcq('Câu nào nói cùng một ý mà rõ nhất?', 'Phí tăng $1 thì mỗi ngày bớt 4.000 xe', ['Việc tăng phí mang tới sự suy giảm đáng kể về số xe', 'Có thể nhận thấy số xe đã được làm giảm bởi việc tăng phí', 'Phí tăng có tác động rất tích cực và mạnh mẽ tới lượng xe'], 'Có chủ ngữ, có con số. “Đáng kể”, “mạnh mẽ” bắt người đọc phải đoán.'),
    multi('Trường hợp nào **phải** ghi nguồn?', ['Bạn viết lại kết quả của một bài báo bằng lời của mình', 'Bạn dùng con số 15% lấy từ một nghiên cứu'], ['Bạn viết rằng giá tăng thì thường mua ít đi', 'Bạn tự tính tổng chi phí từ các số đã ghi nguồn'], 'Ý và số của người khác luôn phải ghi, dù đã đổi lời. Kiến thức chung và phép tính của bạn thì không.'),
    mcq('Bạn đọc trong sách của Lee (2020): “Theo Park (1998), giá nhà tăng 5%.” Bạn không tìm được bài của Park. Ghi thế nào cho thật thà?', 'Park (1998), dẫn theo Lee (2020)', ['Park (1998), vì ông là người tìm ra con số', 'Lee (2020), vì đó là sách bạn đã đọc, bỏ tên Park', 'Không ghi gì, vì con số này đã có trong sách'], 'Cách ghi này nói đúng con số của ai và bạn thấy nó ở đâu. Chỉ ghi Park là giả vờ đã đọc.'),
    mcq('Bạn chỉ có dữ liệu cho thấy người chơi thể thao có lương cao hơn. Câu nào viết đúng mức?', 'Chơi thể thao đi cùng với lương cao hơn', ['Chơi thể thao làm lương cao hơn', 'Lương cao hơn là nhờ chơi thể thao', 'Chơi thể thao không liên quan gì tới lương'], 'Chưa loại được yếu tố khác như sức khoẻ hay gia cảnh thì chỉ được nói “đi cùng”.'),
    mcq('Câu nào rào đón quá mức?', '“Có lẽ trong vài trường hợp chính sách phần nào có thể có tác động”', ['“Ở New Jersey năm 1992, tăng lương không thấy làm mất việc”', '“Bằng chứng còn trái chiều: Card không thấy, Borjas thấy giảm”', '“Kết quả này có thể không đúng ở nơi thất nghiệp đang cao”'], 'Câu đó đúng với mọi chính sách nên không nói gì. Ba câu kia nêu rõ chỗ chưa chắc.'),
    mcq('Bạn tìm được một nghiên cứu tốt trái với luận điểm của mình. Làm gì?', 'Đưa vào bài, trả lời nó, hoặc sửa luận điểm', ['Bỏ qua, vì bài của bạn thì phải bênh ý của bạn', 'Đưa vào phần tài liệu cuối bài mà không nhắc trong bài', 'Đưa vào bài nhưng nói rằng tác giả của nó thiên vị'], 'Người đọc giỏi sẽ biết nghiên cứu đó. Trả lời được nó thì bài mạnh hơn nhiều.'),
    num('Bài 1.000 chữ, bạn định cắt một phần năm sau khi viết nháp, để bản cuối còn đúng 1.000 chữ. Bản nháp cần bao nhiêu chữ?', 1000 / 0.8, 'chữ', '1.000 ÷ 0,8 = 1.250. Cắt một phần năm của 1.250 là 250.'),
    mcq('Câu đầu các đoạn của một bài: “Thuế carbon làm giảm khí thải.” “Lịch sử của thuế rất dài.” “Người nghèo chịu nặng hơn.” “Nên trả lại tiền thuế cho hộ nghèo.” Sửa gì trước?', 'Bỏ đoạn lịch sử, vì nó không giúp gì cho lập luận', ['Bỏ đoạn người nghèo, vì nó trái với việc ủng hộ thuế', 'Thêm một đoạn định nghĩa thuế ở ngay đầu bài', 'Đổi đoạn cuối thành một câu hỏi cho người đọc nghĩ tiếp'], 'Ba câu còn lại nối thành: có ích, có cái giá, cách xử lý cái giá đó. Đoạn lịch sử không làm việc gì.'),
    mcq('Trong cùng một bài, bạn viết “hãng”, rồi “công ty”, rồi “doanh nghiệp”, cùng chỉ một thứ. Vì sao nên sửa?', 'Người đọc tưởng đó là ba thứ khác nhau', ['Vì từ “hãng” là từ duy nhất đúng trong kinh tế học', 'Vì lặp lại từ thì bài sẽ hay và giàu nhạc điệu hơn', 'Vì bài luận không được dùng từ nào đồng nghĩa'], 'Trong bài phân tích, đổi từ báo hiệu đổi nghĩa. Lặp từ không phải là lỗi.'),
  ],
  study: { title: 'Sửa bài của Ben', story: 'Đề: “Có nên miễn vé xe buýt?”. Bài của Ben mở đầu: “Giao thông luôn là vấn đề quan trọng của mọi thời đại.” Thân bài: “Nghiên cứu cho thấy miễn vé làm số chuyến tăng đáng kể.” Kết: “Tóm lại, miễn vé có cả ưu và nhược điểm.”', steps: [
    mcq('Câu mở bài nên thay bằng câu nào?', 'Nên miễn vé, vì vé rẻ hơn thì nhiều người sẽ bỏ xe hơi đi xe buýt', ['Giao thông là gì? Trước tiên ta cần định nghĩa thật rõ ràng', 'Trong bài này tôi sẽ nói về việc miễn vé xe buýt trong thành phố', 'Ai cũng biết rằng xe buýt rất có ích và rất cần cho xã hội'], 'Trả lời thẳng câu hỏi, kèm lý do. Các câu kia chưa trả lời gì.'),
    multi('Câu “Nghiên cứu cho thấy miễn vé làm số chuyến tăng đáng kể” thiếu gì?', ['Tên tác giả và năm', 'Con số tăng bao nhiêu, ở đâu'], ['Lời khen rằng nghiên cứu này rất uy tín', 'Ý kiến của Ben về các tác giả'], 'Không có hai thứ đó thì người đọc không kiểm được và không biết lớn hay nhỏ.'),
    mcq('Ben tìm ra nguồn: số chuyến tăng 30%, nhưng phần lớn khách mới trước đó **đi bộ**. Điều này làm gì với luận điểm “miễn vé để bớt xe hơi”?', 'Làm yếu đi, vì khách mới không bỏ xe hơi', ['Làm mạnh lên, vì số chuyến tăng tới 30%', 'Không ảnh hưởng, vì đi bộ cũng là giao thông', 'Chứng minh miễn vé là chính sách có hại'], 'Giả định ngầm là khách mới bỏ lái xe. Ben phải thu hẹp hoặc đổi luận điểm, ví dụ sang giúp người thu nhập thấp.'),
    mcq('Câu kết nào tốt nhất cho bài đã sửa?', '“Nên miễn vé cho người thu nhập thấp trong một năm rồi đo lại; hiện chưa biết bao nhiêu người bỏ lái xe”', ['“Tóm lại, miễn vé có cả ưu điểm và nhược điểm, tuỳ vào cách nhìn của mỗi người chúng ta”', '“Hy vọng trong tương lai mọi người sẽ cùng nhau suy nghĩ thêm về vấn đề giao thông này”', '“Như vậy, đã chứng minh được rằng miễn vé là chính sách đúng ở mọi thành phố trên thế giới”'], 'Kết bài tốt nói nên làm gì và còn chưa biết gì. “Có cả ưu và nhược” và “hy vọng” thì rỗng, còn “đúng ở mọi thành phố” thì nói quá bằng chứng.'),
  ] },
  terms: [
    ['Luận điểm', 'Thesis statement', 'Câu trả lời của bạn cho đề bài, kèm lý do chính.'],
    ['Câu chủ đề', 'Topic sentence', 'Câu đầu đoạn, nói ý của cả đoạn.'],
    ['Diễn đạt lại', 'Paraphrase', 'Kể ý người khác hoàn toàn bằng lời mình, vẫn phải ghi nguồn.'],
    ['Đạo văn', 'Plagiarism', 'Dùng chữ hoặc ý của người khác như thể của mình.'],
    ['Trích theo tác giả – năm', 'Author–date citation', 'Ghi tên và năm trong bài, thông tin đủ ở cuối bài.'],
    ['Rào đón', 'Hedging', 'Dùng chữ “có thể”, “có vẻ”. Vừa đủ thì thật thà, quá tay thì rỗng.'],
  ],
});
