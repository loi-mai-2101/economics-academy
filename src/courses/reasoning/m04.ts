import { bars, defineModule, ex, flow, lab, list, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';

export default defineModule({
  id: 4, title: 'Những cái bẫy hay gặp', refs: 'Bastiat (1850), chương Cửa kính vỡ · Econlib: mục Kahneman · Vi mô 1: chương 1 và 15',
  goal: 'Nghe một câu nói về kinh tế là nhận ra nó vướng bẫy nào, và nói lại cho đúng.',
  lessons: [
    { title: 'Tưởng việc làm là chiếc bánh cố định', idea: 'Số việc không cố định. Người mới đến vừa làm việc, vừa mua hàng nên tạo thêm việc.', blocks: [
      p('“Phụ nữ đi làm thì đàn ông mất việc.” “Máy làm thì người thất nghiệp mãi.” Những câu này ngầm coi tổng số việc là một con số đứng yên. Bẫy này gọi là **lượng việc cố định**.'),
      bars('Số người có việc ở Mỹ', 'triệu', [['1960', 65.8], ['2024', 161.3]]),
      p('Trong thời gian đó, tỉ lệ phụ nữ có việc tăng từ 35,5% lên 55,2%. Có thêm hàng chục triệu phụ nữ đi làm mà số việc cứ nở ra theo. Vì người làm đông lên thì người mua cũng đông lên: ai có lương cũng tiêu, và số tiền đó trả lương cho người khác.'),
      warn('Đừng nhảy sang cực kia. **Tổng** số việc không cố định, nhưng **từng người** vẫn có thể mất việc thật, và có khi rất lâu mới tìm được việc mới. Phải nói rõ đang bàn về tổng hay về ai.'),
      p('Họ hàng gần của nó là **tư duy tổng bằng không**: cứ có người được thì phải có người mất. Đánh bài thì đúng vậy. Mua bán tự nguyện thì không: bạn thích ổ bánh hơn $3, chủ tiệm thích $3 hơn ổ bánh.'),
    ] },
    { title: 'Cửa kính vỡ', idea: 'Thấy tiền được tiêu thì hãy hỏi: nếu không, số tiền đó đã đi đâu?', blocks: [
      p('Năm 1850, Frédéric Bastiat kể chuyện một đứa trẻ ném vỡ cửa kính tiệm. Hàng xóm an ủi: nhờ vậy thợ kính có việc. Nghe hợp lý, cho tới khi hỏi chủ tiệm **đã định** làm gì với số tiền đó.'),
      flow(['alert', 'Kính vỡ', 'chủ tiệm trả thợ kính'], ['eye', 'Thấy được', 'thợ kính có thêm tiền'], ['search', 'Không thấy', 'thợ giày mất một đơn hàng'], ['down', 'Kết quả', 'cả làng nghèo đi một tấm kính']),
      table(['', 'Kính không vỡ', 'Kính vỡ'], ['Chủ tiệm có', 'Kính + giày mới', 'Kính'], ['Thợ được trả công', 'Thợ giày', 'Thợ kính']),
      p('Nên “bão làm GDP tăng vì phải xây lại” là câu đáng ngờ. GDP đếm tiền xây nhà mới mà không trừ ngôi nhà đã mất.'),
      p('Có một ngoại lệ còn tranh luận: khi suy thoái sâu, thợ và máy đang ngồi không, tiền chi thêm có thể đánh thức họ mà không lấy đi việc nào khác. Kể cả vậy, chi để xây cầu vẫn hơn chi để thay kính vỡ.'),
    ] },
    { title: 'Đúng cho một người, sai cho tất cả', idea: 'Một người đứng dậy thì nhìn rõ hơn. Cả sân đứng dậy thì chẳng ai nhìn rõ hơn.', blocks: [
      pic('stand'),
      p('Lỗi này gọi là **nguỵ biện hợp thành**: lấy điều đúng với một phần rồi gán cho toàn thể. Nó hay xảy ra vì khi một người đổi thì mọi thứ khác đứng yên, còn khi ai cũng đổi thì mọi thứ khác đổi theo.'),
      table(['Một người', 'Tất cả cùng làm'], ['Tôi có thêm bằng cấp nên dễ xin việc hơn', 'Ai cũng có thêm bằng thì hãng chỉ việc đòi bằng cao hơn'], ['Một nông dân trồng được gấp đôi thì giàu lên', 'Cả ngành trồng gấp đôi thì giá rớt'], ['Một nước hạ giá đồng tiền thì bán được nhiều hơn', 'Nước nào cũng hạ thì tỉ giá như cũ']),
      p('Phép thử nhanh: cứ hỏi **“nếu ai cũng làm vậy thì sao?”**.'),
    ] },
    { title: 'Tiền đã mất thì thôi', idea: 'Khoản đã chi mà không lấy lại được thì đừng tính vào quyết định hôm nay.', blocks: [
      p('Thành phố đã đổ $80 triệu vào một toà nhà, cần thêm $50 triệu để xong. Xong rồi nó đáng giá $40 triệu. “Bỏ thì phí $80 triệu quá!” Nhưng $80 triệu mất trong **cả hai** trường hợp.'),
      steps('Làm tiếp hay dừng?', 'Gạch bỏ thứ giống nhau ở hai phương án: $80 triệu đã chi.', 'Làm tiếp: chi thêm 50, được 40, tức lỗ thêm $10 triệu.', 'Dừng: chi thêm 0, được 0.', 'Vậy nên dừng, dù trong lòng rất tiếc.'),
      ex('Nếu xong rồi toà nhà đáng giá $70 triệu thì nên làm tiếp: chi 50, được 70. Để ý rằng tính cả đời dự án vẫn lỗ 60, nhưng dừng thì lỗ 80.'),
      warn('Chi phí chìm không cấm ta **học** từ quá khứ. Dự án đội vốn ba lần là tin xấu về lần thứ tư. Ta dùng quá khứ để đoán tương lai, chứ không để đòi lại tiền.'),
    ] },
    { title: 'Xảy ra sau nên do nó gây ra?', idea: 'Chọn đúng lúc tệ nhất để ra tay thì gần như làm gì cũng thấy khá lên.', blocks: [
      p('Bạn uống lá cây lúc cảm nặng nhất, mai thấy đỡ. Lá cây hay là cảm tự khỏi? Lấy “sau đó” làm “do đó” là một bẫy rất cũ. Nó nguy hiểm nhất khi ta chỉ can thiệp vào chỗ đang tệ nhất.'),
      lab('regress'),
      p('Nút giao có 18 vụ một năm thường là nút **vừa nguy hiểm vừa xui**. Năm sau vẫn nguy hiểm, nhưng ít khi xui tiếp, nên số vụ tự giảm. Hiện tượng này gọi là **hồi quy về trung bình**.'),
      list('Muốn khỏi bị lừa: so với nhóm **không** được can thiệp', 'Tốt nhất là bốc thăm xem nơi nào được làm trước', 'Nghe “từ khi tôi lên thì tốt hơn”, hỏi ngay: trước đó có đang ở đáy không?'),
    ] },
  ],
  quiz: [
    mcq('“Rút tuổi nghỉ hưu xuống 60 thì người trẻ sẽ có đủ việc, vì người già nhường chỗ.” Bẫy nào?', 'Lượng việc cố định', ['Chi phí chìm', 'Cửa kính vỡ', 'Hồi quy về trung bình'], 'Câu này coi tổng số việc là cố định. Người già nghỉ cũng tiêu ít đi, và một phần việc biến mất theo.'),
    mcq('“Trận động đất này tốt cho kinh tế: ngành xây dựng sẽ có việc cả năm.” Trả lời sao cho đúng nhất?', 'Tiền xây lại đáng ra đã mua được thứ khác, còn nhà cũ thì mất hẳn', ['Đúng, vì việc nào có người được trả lương thì đều làm xã hội giàu lên', 'Sai, vì sau động đất ngành xây dựng thường không có thêm việc nào', 'Đúng, vì GDP tăng nghĩa là mọi người có nhiều của cải hơn trước'], 'Ngành xây dựng có thêm việc thật. Cái không thấy là những thứ đáng ra được mua, và những căn nhà đã mất.'),
    mcq('“Tôi về sớm 30 phút thì tránh được kẹt xe. Vậy cho cả thành phố về sớm 30 phút là hết kẹt.” Bẫy nào?', 'Hợp thành', ['Lượng việc cố định', 'Chi phí chìm', 'Hồi quy về trung bình'], 'Về sớm có lợi vì người khác **không** về sớm. Cả thành phố cùng về thì giờ kẹt chỉ dời đi.'),
    num('Một dự án đã chi $12 triệu, cần thêm $5 triệu để xong. Xong thì thu về $8 triệu. So với dừng ngay, làm tiếp được thêm bao nhiêu?', 8 - 5, 'triệu $', '8 − 5 = 3. Khoản 12 đã mất ở cả hai phương án nên không tính.'),
    num('Ben mua vé trượt tuyết $90, không hoàn lại. Hôm đó mưa. Đi thì vui đáng $20 nhưng tốn thêm $35 tiền xe. Ở nhà vui đáng $0. So với ở nhà, đi thì thiệt thêm bao nhiêu? (ghi số dương)', 35 - 20, '$', '20 − 35 = −15. Tiền vé $90 không lấy lại được dù đi hay ở.'),
    mcq('Bảy học sinh điểm thấp nhất lớp được học kèm một tháng. Lần thi sau điểm trung bình nhóm này tăng 1,2. Kết luận nào đúng?', 'Chưa biết, vì nhóm chọn lúc tệ nhất thường tự khá lên', ['Học kèm có tác dụng, vì điểm tăng ngay sau đúng một tháng học', 'Học kèm vô ích, vì điểm chỉ tăng có 1,2', 'Học kèm làm tăng điểm cho mọi học sinh trong lớp'], 'Một phần điểm thấp là do xui. Phải so với một nhóm điểm thấp tương tự không được học kèm.'),
    mcq('Bảy học sinh điểm thấp nhất lớp được học kèm, và điểm tăng. Muốn biết học kèm có tác dụng thật không thì lần tới nên làm gì?', 'Bốc thăm một nửa số học sinh yếu cho học, rồi so hai nửa', ['Cho cả bảy bạn học thêm một tháng nữa rồi xem điểm có tăng tiếp', 'Hỏi bảy bạn đó xem họ có thấy mình tiến bộ hơn không', 'So điểm bảy bạn đó với bảy bạn giỏi nhất lớp sau một tháng'], 'Hai nửa bốc thăm cùng có phần xui như nhau, nên chỗ khác nhau còn lại là do học kèm.'),
    multi('Câu nào vướng tư duy tổng bằng không?', ['Trung Quốc giàu lên thì Mỹ phải nghèo đi', 'Hãng có lãi nghĩa là khách đã bị thiệt đúng bằng đó'], ['Hai đội đấu chung kết thì chỉ một đội được cúp', 'Chia thừa kế $100.000 cho hai người, người này thêm thì người kia bớt'], 'Buôn bán và sản xuất có thể làm cả hai bên khá lên. Cúp và khoản thừa kế thì đúng là cố định.'),
    mcq('Một nhà hàng mở cửa lỗ $2.000 mỗi tháng, trong đó $5.000 là tiền thuê đã ký không huỷ được. Chủ định đóng cửa ngay “cho khỏi lỗ”. Nên khuyên gì?', 'Mở tiếp tới hết hạn thuê, vì đóng cửa sẽ lỗ $5.000', ['Đóng ngay, vì tháng nào mở cửa cũng lỗ $2.000', 'Mở tiếp mãi mãi, vì tiền thuê là chi phí chìm', 'Đóng ngay, vì tiền thuê đã ký thì khỏi phải trả nữa'], 'Tiền thuê phải trả ở cả hai phương án. Mở cửa còn kiếm được $3.000 để bù. Hết hạn thuê thì mới nên nghỉ.'),
    num('Cửa kính vỡ, chủ tiệm trả $60 thay kính. Nếu không vỡ, ông đã dùng $60 đó mua giày. Tính cả làng, tổng tiền công của các thợ tăng bao nhiêu nhờ kính vỡ?', 60 - 60, '$', 'Thợ kính thêm 60, thợ giày mất 60. Tổng bằng 0, còn làng mất một tấm kính.'),
    mcq('Thị trưởng nhậm chức đúng năm tội phạm cao kỷ lục. Hai năm sau tội phạm giảm 15%, và ông nhận công. Câu hỏi nào nên hỏi đầu tiên?', 'Các thành phố khác cùng thời gian đó giảm bao nhiêu?', ['Tội phạm giảm 15% là bao nhiêu vụ mỗi tháng?', 'Người dân có thấy yên tâm hơn trước không?', 'Hai năm sau nữa tội phạm sẽ tăng hay giảm?'], 'Năm kỷ lục thường tự giảm. So với nơi khác mới thấy phần do ông.'),
  ],
  study: { title: 'Nhà máy sắp đóng cửa', story: 'Một bang giả định đã trợ cấp $50 triệu cho nhà máy thép có 1.000 thợ. Hãng xin thêm $30 triệu để chạy 1 năm nữa, không thì đóng cửa. Nếu đóng, dự kiến 800 thợ tìm được việc khác trong vòng một năm.', steps: [
    mcq('Nghị sĩ A nói: “Đã bỏ $50 triệu rồi, không thể dừng lúc này.” Bẫy nào?', 'Chi phí chìm', ['Hợp thành', 'Lượng việc cố định', 'Tổng bằng không'], '$50 triệu mất rồi dù chọn thế nào. Chỉ $30 triệu sắp tới mới đáng bàn.'),
    mcq('Nghị sĩ B nói: “Cứu nhà máy là cứu 1.000 việc.” Ông quên điều gì?', 'Phần lớn thợ sẽ có việc khác, và $30 triệu còn dùng được chỗ khác', ['Thép là ngành quan trọng cho nên bao nhiêu tiền cũng đáng bỏ ra', 'Nhà máy có thể có nhiều hơn 1.000 thợ nếu được trợ cấp thêm nữa', 'Thợ thép có lương cao hơn hẳn so với thợ ở tất cả những ngành còn lại'], 'Tình huống để so không phải là “1.000 người thất nghiệp mãi”. Đó là cái không thấy.'),
    num('Theo dự kiến, trợ cấp thật sự giữ được bao nhiêu việc so với không trợ cấp?', 1000 - 800, 'việc', '800 người đằng nào cũng có việc khác trong năm đó.'),
    num('Mỗi việc giữ được tốn bao nhiêu tiền trợ cấp?', 30e6 / 200, '$', '30 triệu ÷ 200 việc.', 1),
    mcq('Bang bác đơn. Nghị sĩ C nói: “Không ai bị thiệt cả, thị trường tự lo.” Sửa câu này thế nào?', 'Tổng số việc có thể hồi phục, nhưng khoảng 200 thợ thiệt nặng và cần giúp', ['Câu này đúng, vì số việc trong một bang không bao giờ thay đổi', 'Câu này đúng, vì ai mất việc rồi cũng tìm được việc tốt hơn', 'Câu này sai, vì đóng nhà máy thì cả bang chắc chắn sẽ nghèo đi'], 'Tránh bẫy lượng việc cố định không có nghĩa là quên người thật. Giúp thẳng người thợ có thể rẻ hơn nuôi cả nhà máy.'),
  ] },
  terms: [
    ['Lượng việc cố định', 'Lump of labour fallacy', 'Nhầm rằng tổng số việc đứng yên, ai vào thì có người ra.'],
    ['Cửa kính vỡ', 'Broken window fallacy', 'Chỉ thấy tiền được tiêu, quên thứ đáng ra đã có.'],
    ['Nguỵ biện hợp thành', 'Fallacy of composition', 'Điều đúng với một người bị gán cho tất cả.'],
    ['Chi phí chìm', 'Sunk cost', 'Khoản đã chi, không lấy lại được dù chọn gì.'],
    ['Sau đó nên do đó', 'Post hoc fallacy', 'Thấy B xảy ra sau A rồi kết luận A gây ra B.'],
    ['Hồi quy về trung bình', 'Regression to the mean', 'Kết quả quá tốt hay quá tệ thường kéo theo kết quả bình thường hơn.'],
  ],
});
