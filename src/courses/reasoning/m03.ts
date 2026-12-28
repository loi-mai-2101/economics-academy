import { defineModule, ex, flow, list, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';

export default defineModule({
  id: 3, title: 'Dựng một lập luận', refs: 'LSE EC1P1: dùng lý thuyết để lập luận · Harvard, Writing Economics: phần One',
  goal: 'Tách một lập luận thành từng mảnh, tìm giả định bị giấu, và trả lời phản biện ở dạng mạnh nhất.',
  lessons: [
    { title: 'Năm mảnh của một lập luận', idea: 'Lập luận không phải là nói to hơn. Nó là đưa lý do và bằng chứng cho một kết luận.', blocks: [
      pic('argument'),
      table(['Mảnh', 'Trả lời câu', 'Ví dụ'], ['**Kết luận**', 'Bạn muốn tôi tin gì?', 'Thành phố nên miễn vé xe buýt'], ['**Lý do**', 'Vì sao?', 'Có thêm người đi xe buýt, bớt xe trên đường'], ['**Bằng chứng**', 'Sao bạn biết?', 'Nơi miễn vé, số chuyến tăng'], ['**Giả định**', 'Còn cần gì đúng nữa?', 'Khách mới là người bỏ lái xe, không phải người đi bộ'], ['**Phản biện**', 'Người không đồng ý sẽ nói gì?', 'Tiền vé mất đi phải lấy ở đâu bù?']),
      p('Thiếu lý do thì chỉ là ý kiến. Thiếu bằng chứng thì chỉ là phỏng đoán. Thiếu giả định và phản biện thì chưa nghĩ xong.'),
    ] },
    { title: 'Tìm kết luận trước', idea: 'Đọc đoạn văn nào cũng hỏi trước: người viết muốn tôi tin điều gì?', blocks: [
      ex('“Tiền thuê ở London tăng nhanh hơn lương. Người trẻ phải ở ghép tới ngoài 30 tuổi. Rõ ràng thành phố cần cho xây cao hơn. Paris và Tokyo cho xây dày hơn nhiều.”'),
      p('Kết luận nằm ở **câu thứ ba**, không phải câu cuối. Mẹo: thử đặt chữ “vì” trước mỗi câu. Câu nào không đứng sau “vì” được, mà phải đứng sau “nên”, là kết luận.'),
      list('Từ báo hiệu kết luận: nên, vì vậy, do đó, rõ ràng, cho thấy', 'Từ báo hiệu lý do: vì, bởi, do, theo số liệu', 'Không có từ nào thì tự thêm “vì” và “nên” rồi đọc lại'),
      warn('Chữ “rõ ràng” thường đứng đúng chỗ kém rõ ràng nhất. Thấy nó thì dừng lại hỏi: vì sao?'),
    ] },
    { title: 'Giả định bị giấu', idea: 'Giữa lý do và kết luận thường có một câu người nói quên nói ra. Đi tìm câu đó.', blocks: [
      ex('“Số việc trong ngành ô tô giảm từ khi có nhà máy ở nước ngoài. Nên cấm mở nhà máy ở nước ngoài thì việc sẽ quay về.” Câu bị giấu: **nếu bị cấm, hãng sẽ mở nhà máy trong nước**, chứ không dùng robot hay thu nhỏ lại.'),
      steps('Phép thử phủ định: câu nào là giả định cần có?', 'Lấy lập luận: “Quán thêm món chay, nên khách sẽ đông hơn.”', 'Đoán một giả định: “Có người đang không tới vì thiếu món chay.”', 'Phủ định nó: “Không ai vắng mặt vì thiếu món chay.”', 'Lập luận sụp ngay. Vậy đó đúng là giả định cần có. Nếu phủ định mà lập luận vẫn đứng, câu đó không cần.'),
      p('Tìm được giả định là tìm được chỗ để kiểm. Bạn không cần cãi cả lập luận, chỉ cần hỏi: câu đó có đúng không?'),
    ] },
    { title: 'Suy luận đúng, tiền đề sai', idea: 'Lập luận tốt cần hai thứ: tiền đề đúng, và kết luận thật sự theo sau.', blocks: [
      p('Tiền đề là những câu được lấy làm điểm xuất phát. Có hai cách để một lập luận hỏng, và chúng khác nhau.'),
      table(['Lập luận', 'Suy luận', 'Tiền đề'], ['Nước nào in nhiều tiền cũng giàu. Nước X in nhiều tiền. Vậy X giàu.', 'Đúng', 'Sai ngay câu đầu'], ['Suy thoái làm thất nghiệp tăng. Thất nghiệp đang tăng. Vậy đang suy thoái.', 'Sai', 'Đúng cả hai câu'], ['Thuế làm giá người mua trả tăng. Bang này vừa đánh thuế. Vậy giá ở đây tăng.', 'Đúng', 'Đúng trong đa số trường hợp']),
      p('Dòng giữa là lỗi rất hay gặp: “A gây ra B, có B, vậy có A”. B còn nhiều nguyên nhân khác. Thất nghiệp có thể tăng vì có thêm nhiều người đi tìm việc.'),
      p('Suy luận theo đúng khuôn gọi là **hợp lệ**. Hợp lệ mà tiền đề cũng đúng thì gọi là **vững**. Khi phản bác, hãy nói rõ bạn đánh vào chỗ nào: “tôi không tin câu đầu” khác với “tin hết cũng chưa ra kết luận đó”.'),
    ] },
    { title: 'Phản biện ở dạng mạnh nhất', idea: 'Hãy viết ý của người không đồng ý sao cho chính họ đọc phải gật đầu.', blocks: [
      table(['Cách trả lời', 'Ví dụ: “Miễn vé thì lấy tiền đâu?”'], ['**Dựng bù nhìn** (đừng làm)', '“Họ cho rằng người nghèo không đáng được đi xe buýt.”'], ['**Bác bỏ**', '“Tiền vé chỉ bằng 10% ngân sách xe buýt, và ta bỏ được cả chi phí soát vé.”'], ['**Nhận và cân lại**', '“Đúng là mất 10%. Nhưng bớt kẹt xe đáng giá hơn.”'], ['**Thu hẹp kết luận**', '“Vậy chỉ miễn vé cho học sinh và người thu nhập thấp.”']),
      p('Dựng bù nhìn là bóp méo ý người khác cho dễ đánh. Bạn thắng bù nhìn, còn ý thật vẫn đứng nguyên. Người đọc biết chuyện sẽ thôi tin bạn.'),
      flow(['talk', 'Nêu ý họ', 'ở dạng mạnh nhất'], ['check', 'Nhận phần đúng', 'có gì đáng nhận?'], ['scale', 'Trả lời', 'bác, cân lại, hoặc thu hẹp']),
      p('Nếu không nghĩ ra phản biện nào, thường là bạn chưa hiểu vấn đề, không phải bạn đã đúng.'),
    ] },
  ],
  quiz: [
    mcq('“Phí gửi xe quá rẻ khiến người ta lái vòng vòng tìm chỗ. Chicago đã tăng phí. Thành phố ta cũng nên tăng. Mỗi vòng tìm chỗ tốn xăng và gây khói.” Kết luận là câu nào?', 'Thành phố ta cũng nên tăng phí', ['Phí quá rẻ khiến người ta lái vòng vòng', 'Chicago đã tăng phí gửi xe', 'Mỗi vòng tìm chỗ tốn xăng và gây khói'], 'Ba câu kia đều đứng sau chữ “vì” được. Chỉ câu này phải đứng sau chữ “nên”.'),
    mcq('“Trường A có điểm thi cao nhất bang. Nên giáo viên trường A dạy giỏi nhất.” Giả định bị giấu là gì?', 'Học sinh vào trường A không giỏi sẵn hơn trường khác', ['Trường A trả lương cao nhất cho giáo viên', 'Điểm thi là thứ duy nhất phụ huynh quan tâm', 'Mọi trường trong bang đều có số học sinh dự thi như nhau'], 'Phủ định thử: nếu học sinh trường A vốn giỏi sẵn thì điểm cao không nói gì về giáo viên. Lập luận sụp, nên đây là giả định cần có.'),
    mcq('“Miễn thuế cho hãng phim thì hãng tới quay nhiều hơn. Nên miễn thuế sẽ làm bang giàu lên.” Giả định nào đang gánh kết luận?', 'Tiền phim mang tới lớn hơn tiền thuế bang bỏ đi', ['Người dân trong bang rất thích xem phim ở rạp', 'Hãng phim nào cũng phải trả thuế như nhau', 'Phim quay ở bang này sẽ hay hơn phim quay ở nơi khác'], 'Hãng tới nhiều hơn chưa đủ. Nếu thuế mất đi lớn hơn tiền thu về, bang nghèo đi.'),
    mcq('“Khi lãi suất tăng thì giá nhà giảm. Giá nhà vừa giảm. Vậy lãi suất đã tăng.” Lập luận này sao?', 'Suy luận sai, giá nhà còn giảm vì nhiều lý do khác', ['Suy luận đúng, vì tiền đề đúng thì kết luận cũng phải đúng', 'Suy luận đúng nhưng tiền đề đầu tiên là sai', 'Không phải lập luận, vì không có kết luận nào'], '“A gây ra B, có B, vậy có A” là suy luận sai. Dân bỏ đi hay xây thêm nhà cũng làm giá giảm.'),
    mcq('“Mọi loại thuế đều làm kinh tế co lại. Phí khí thải là một loại thuế. Vậy phí khí thải làm kinh tế co lại.” Muốn bác thì nên nhắm vào đâu?', 'Tiền đề đầu tiên, vì nó nói về mọi loại thuế', ['Suy luận, vì kết luận không theo sau tiền đề', 'Kết luận, vì kết luận nào khó nghe thì đều sai', 'Tiền đề thứ hai, vì phí thì không thu bằng tiền'], 'Suy luận ở đây đúng khuôn. Chỗ yếu là chữ “mọi”: thuế đánh vào thứ gây hại có thể làm tổng lợi ích tăng.'),
    mcq('Anna: “Nên tăng thuế bất động sản để xây trường.” Câu trả lời nào là dựng bù nhìn?', '“Anna muốn tịch thu nhà của mọi người, thật vô lý”', ['“Người già ít tiền mặt sẽ khó trả khoản thuế này”', '“Có thể xây trường bằng cách cắt khoản chi khác”', '“Xây trường mới chưa chắc làm học sinh học tốt hơn”'], 'Anna không hề nói tịch thu nhà. Ba câu còn lại trả lời đúng điều Anna nói.'),
    multi('Lập luận: “Hãng ta giảm giá 10% thì doanh thu sẽ tăng.” Điều nào phải đúng thì lập luận mới đứng được?', ['Lượng bán tăng đủ nhiều để bù phần giá giảm', 'Đối thủ không giảm giá theo tới mức kéo hết khách đi'], ['Sản phẩm của hãng là tốt nhất trên thị trường', 'Chi phí làm ra mỗi sản phẩm cũng giảm 10%'], 'Doanh thu là giá nhân lượng, chi phí không nằm trong đó. Không cần tốt nhất mới bán thêm được.'),
    num('Quán bán 200 suất mỗi ngày, giá $10. Chủ định giảm giá còn $9 và nói doanh thu sẽ tăng. Phải bán hơn bao nhiêu suất thì câu đó mới đúng? (làm tròn 1 chữ số)', 2000 / 9, 'suất', 'Doanh thu cũ 200 × 10 = 2.000. Chia cho 9 được 222,2.', 0.06),
    num('“Miễn vé thì xe buýt mất hết nguồn sống.” Kiểm bằng số: hệ thống tốn $80 triệu mỗi năm, vé thu về $12 triệu. Vé trả được bao nhiêu phần trăm chi phí?', (12 / 80) * 100, '%', '12 ÷ 80 = 15%. Mất một phần, không phải mất hết.'),
    mcq('Phản biện nào là dạng **mạnh nhất** của ý “không nên miễn học phí đại học”?', 'Con nhà khá giả học đại học nhiều hơn, nên tiền thuế chung sẽ chảy về phía họ', ['Sinh viên bây giờ lười, cho học miễn phí thì họ càng lười hơn nữa', 'Xưa nay ai đi học cũng phải trả tiền, không có lý do gì để thay đổi', 'Người đòi miễn học phí toàn là người không chịu đi làm'], 'Đây là một lý do kiểm được và khó bác. Ba câu kia là định kiến hoặc thói quen, bác quá dễ.'),
    mcq('Bạn viết: “Nên cấm túi nhựa.” Có người đáp: “Túi giấy tốn nhiều nước và năng lượng hơn.” Cách trả lời nào là **thu hẹp kết luận**?', '“Vậy chỉ cấm ở nơi có sẵn túi dùng lại nhiều lần”', ['“Số liệu đó sai, túi giấy tốn ít hơn nhiều”', '“Đúng vậy, nhưng nhựa ngoài biển vẫn tệ hơn”', '“Người nói câu đó chắc làm cho hãng nhựa”'], 'Thu hẹp là giữ kết luận ở phạm vi nó còn đúng. Nói số liệu sai là bác bỏ, “đúng vậy, nhưng” là nhận và cân lại, còn chuyện hãng nhựa là công kích người nói.'),
  ],
  study: { title: 'Bài diễn văn của thị trưởng', story: 'Thị trưởng một thành phố giả định nói: “Năm ngoái ta mở sân vận động mới. Số việc trong thành phố tăng 3.000. Rõ ràng sân vận động tạo ra việc làm. Vậy ta nên xây thêm một sân nữa, giá $300 triệu.”', steps: [
    mcq('Kết luận cuối cùng của thị trưởng là gì?', 'Nên xây thêm một sân vận động', ['Sân vận động đã tạo ra việc làm', 'Số việc trong thành phố tăng 3.000', 'Sân vận động mới tốn $300 triệu'], 'Câu “tạo ra việc làm” là kết luận giữa đường, dùng làm lý do cho kết luận cuối.'),
    mcq('Giả định nào bị giấu ở bước “rõ ràng sân vận động tạo ra việc làm”?', 'Không có sân thì số việc đã không tăng như vậy', ['Ai cũng thích xem thể thao', 'Sân vận động được xây xong đúng hạn', 'Việc làm nào trong thành phố cũng có lương cao'], 'Nếu cả nước đang tăng trưởng và thành phố đằng nào cũng thêm 3.000 việc, con số này không phải nhờ sân.'),
    num('Các thành phố tương tự không xây sân có số việc tăng 2%. Thành phố này lúc đầu có 100.000 việc. Phần nào trong 3.000 việc có thể do sân?', 3000 - 0.02 * 100000, 'việc', 'Đằng nào cũng tăng khoảng 2.000. Còn lại 1.000.'),
    num('Nếu sân mới tốn $300 triệu và cũng tạo 1.000 việc, mỗi việc tốn bao nhiêu tiền?', 300e6 / 1000, '$', '300 triệu ÷ 1.000.', 1),
    mcq('Phản biện nào mạnh nhất với kế hoạch xây sân thứ hai?', 'Cùng $300 triệu đó dùng vào việc khác có thể được lợi nhiều hơn', ['Thể thao chỉ là trò giải trí nên không đáng để ai bàn', 'Thị trưởng chỉ muốn được dân yêu mến để tái đắc cử', 'Sân vận động nào cũng gây ồn ào cho người sống gần'], 'Nó đánh vào chi phí cơ hội, điều thị trưởng chưa nhắc. Các câu kia coi thường, đoán ý đồ, hoặc nêu chuyện nhỏ.'),
  ] },
  terms: [
    ['Kết luận', 'Conclusion / Claim', 'Điều người nói muốn bạn tin.'],
    ['Tiền đề', 'Premise', 'Câu được dùng làm lý do cho kết luận.'],
    ['Giả định ngầm', 'Hidden assumption', 'Điều phải đúng thì lập luận mới đứng, nhưng không được nói ra.'],
    ['Suy luận hợp lệ', 'Validity', 'Nếu mọi tiền đề đúng thì kết luận buộc phải đúng.'],
    ['Lập luận vững', 'Soundness', 'Suy luận hợp lệ và mọi tiền đề đều đúng.'],
    ['Dựng bù nhìn', 'Straw man', 'Bóp méo ý người khác cho dễ bác.'],
  ],
});
