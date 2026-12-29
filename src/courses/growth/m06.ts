import { defineModule, dir, ex, f, flow, lab, list, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { HAND, MACHINE, unitCost } from './model';

export default defineModule({
  id: 6, title: 'Vì sao là nước Anh', refs: 'Allen (2009), The British Industrial Revolution in Global Perspective · Allen (2013), The High Wage Economy: A Restatement · Humphries và Schneider (2019) · Kelly, Mokyr và Ó Gráda (2023) · Pincus và Robinson (2011) · CORE Econ: mục 2.7, 2.12',
  goal: 'Đặt ba lời giải thích lên bàn, và biết mỗi lời yếu ở đâu.',
  lessons: [
    { title: 'Người đắt, than rẻ', idea: 'Máy chỉ đáng lắp ở nơi thuê người đắt hơn đốt than. Theo Allen, nơi đó là nước Anh.', blocks: [
      steps('Dệt 100 mét vải: làm tay cần 10 ngày công và 1 tấn than, dùng máy cần 4 ngày công và 10 tấn than. Nên chọn cách nào? (số giả định)', 'Ở nơi lương $12, than $4: làm tay 10 × 12 + 1 × 4 = **$124**. Dùng máy 4 × 12 + 10 × 4 = **$88**. Máy thắng.', 'Ở nơi lương $4, than $12: làm tay 40 + 12 = **$52**. Dùng máy 16 + 120 = **$136**. Tay thắng.', 'Cùng một cái máy, cùng những người thông minh như nhau. Chỉ có **giá** khác nhau.'),
      lab('technique'),
      p('Robert Allen thu thập lương và giá than khắp nơi. Đầu thế kỷ 18, so với giá than thì lương ở Anh cao hơn Paris và Strasbourg, và cao hơn Bắc Kinh rất nhiều. Vì thế máy jenny có lời ở Anh mà không có lời ở Pháp hay Ấn Độ.'),
      p('Chuyện đi tiếp: máy có người dùng thì có người sửa cho tốt hơn. Khi máy đã đỡ tốn than, nó có lời ở cả những nơi lương thấp. Lúc đó cách mạng công nghiệp mới lan ra được.'),
    ] },
    { title: 'Lương có cao thật không?', idea: 'Người bị máy thay đầu tiên là phụ nữ kéo sợi. Câu hỏi là lương của họ có cao không.', blocks: [
      p('Nhiều nhà nghiên cứu đồng ý lý lẽ của Allen là đẹp, nhưng nghi ngờ **số liệu**.'),
      list('**Jane Humphries và Benjamin Schneider** gom rất nhiều ghi chép về tiền công kéo sợi. Kết quả: người kéo sợi chỉ vừa đủ nuôi thân suốt hai thế kỷ, và không có đợt tăng lương nào ngay trước khi có máy.', '**Morgan Kelly, Joel Mokyr và Cormac Ó Gráda** so các hạt của nước Anh. Nơi công nghiệp hoá trước lại là nơi **lương thấp** nhưng thợ cơ khí giỏi. Gần mỏ than cũng ít giúp giải thích ngành dệt.', '**Chính ba người này** còn nói: thợ Anh ăn khoẻ và khéo tay hơn, nên lương cao mà mỗi việc làm ra chưa chắc đắt.'),
      f('Chi phí mỗi việc = lương một ngày / số việc làm được một ngày'),
      ex('Thợ Anh $12 một ngày, làm 6 việc: $2 mỗi việc. Thợ Pháp $8, làm 4 việc: cũng $2. Lương Anh cao hơn một nửa mà chủ xưởng không có lý do gì để thích máy hơn.'),
      p('Allen đã trả lời: với giá máy và lương phụ nữ mà ông tính, giả như máy jenny có sẵn từ trước 1700 thì mua nó lời chưa tới 3% một năm, còn tới giữa thế kỷ 18 lời khoảng 33%. Cuộc cãi này vẫn chưa xong, và nó xoay quanh **sổ lương của phụ nữ**.'),
    ] },
    { title: 'Khai sáng công nghiệp', idea: 'Theo Mokyr, thứ khan hiếm không phải động cơ kiếm lời mà là hiểu biết và người biết dùng nó.', blocks: [
      p('Joel Mokyr hỏi ngược lại: người ta lúc nào cũng muốn đỡ tốn công, sao tới thế kỷ 18 mới làm được? Câu trả lời của ông là một thay đổi trong **cách nghĩ và cách chuyền tay kiến thức**.'),
      flow(['search', 'Thí nghiệm, đo đạc', 'thay cho sách cổ'], ['book', 'Viết ra, vẽ hình', 'ai cũng đọc được'], ['talk', 'Hội, câu lạc bộ', 'học giả gặp thợ'], ['tool', 'Thợ khéo làm được', 'đồng hồ, cối xay, kính']),
      p('Ông gọi đó là **Khai sáng công nghiệp**. Khắp châu Âu đều có nhà khoa học giỏi. Nước Anh có thêm rất nhiều thợ đồng hồ, thợ khoá, thợ cối xay, người biến bản vẽ thành máy chạy được.'),
      p('Điểm mạnh: giải thích được vì sao tiến bộ **không tắt**. Hiểu vì sao máy chạy thì mới biết sửa tiếp chỗ nào.'),
      warn('Điểm yếu: "văn hoá ưa tiến bộ" khó đo, và dễ nói ngược sau khi đã biết kết quả. Trong ngành bông thời đầu, nhiều phát minh đến từ thợ ít học, dựa vào thử đi thử lại hơn là dựa vào khoa học.'),
    ] },
    { title: '1688 và lời hứa của nhà vua', idea: 'Nếu vua có thể quỵt nợ và lấy của, ai dám bỏ vốn? North và Weingast nói nước Anh gỡ được điều đó năm 1688.', blocks: [
      p('Trước đó các vua Stuart nhiều lần ép vay rồi không trả. Sau **Cách mạng Vinh quang** 1688, vua muốn thu thuế hay vay tiền phải qua Nghị viện, nơi có chính những người cho vay ngồi. Lời hứa trả nợ giờ có người canh.'),
      p('Douglass North và Barry Weingast (1989) cho rằng nhờ vậy nước Anh vay được nhiều, thị trường vốn lớn lên và quyền tài sản chắc chắn hơn.'),
      table(['Phản biện', 'Ý chính'], ['Gregory Clark (1996)', 'Lãi suất tư nhân không hề giảm sau 1688. Tài sản đã an toàn từ lâu trước đó.'], ['Sussman và Yafeh', 'Lãi suất nợ của nhà nước cũng không giảm trong mấy chục năm sau 1688.'], ['Allen', 'Thuế ở Anh sau 1688 nặng hơn, không nhẹ hơn.'], ['Pincus và Robinson (2011)', 'Vẫn là bước ngoặt, nhưng vì lý do khác: quyền lực chuyển sang Nghị viện và nhóm ủng hộ công nghiệp.']),
      p('Pincus và Robinson còn chỉ ra: khi người cho vay từng từ chối thẳng, thì dấu hiệu của lòng tin là **vay được nhiều hơn**, không nhất thiết là lãi suất thấp hơn. Số nợ nhà nước Anh vay được đúng là tăng vọt.'),
    ] },
    { title: 'Ghép các lời lại', idea: 'Các lời giải thích trả lời những câu hỏi khác nhau, nên có thể cùng đúng một phần.', blocks: [
      table(['Câu hỏi', 'Lời giải thích hợp nhất'], ['Vì sao người ta **muốn** có máy thay người?', 'Giá: lương so với than và vốn'], ['Vì sao người ta **làm được** cái máy đó?', 'Hiểu biết và thợ khéo'], ['Vì sao người ta **dám bỏ tiền** ra?', 'Thể chế: hợp đồng, nhà nước giữ lời'], ['Vì sao làm ra **bán hết** được?', 'Thị trường rộng, trong nước và thuộc địa']),
      p('Hãy hình dung một phép nhân: cầu máy × làm được máy × dám đầu tư × bán được. Một thừa số bằng 0 thì kết quả bằng 0. Hà Lan có lương cao và thương nhân giỏi nhưng ít than. Pháp có khoa học nhưng giá không ủng hộ.'),
      warn('Phép nhân này là cách nghĩ, không phải công thức đo được. Nó cũng nhắc rằng hỏi "nguyên nhân nào là **thật**" thường là hỏi sai.'),
      p('Nói thêm về may rủi. Chỉ có **một** cuộc cách mạng công nghiệp đầu tiên để nghiên cứu. Với một quan sát, luôn có nhiều câu chuyện khớp. Vì vậy các nghiên cứu tốt gần đây so **các vùng trong nước Anh** với nhau, để có nhiều quan sát hơn.'),
    ] },
  ],
  quiz: [
    num('Làm tay cần 10 ngày công + 1 tấn than, dùng máy cần 4 ngày công + 10 tấn than. Lương $10, than $6. Cách rẻ hơn tốn bao nhiêu $?', Math.min(unitCost(HAND, 10, 6), unitCost(MACHINE, 10, 6)), '$', 'Làm tay 100 + 6 = 106. Dùng máy 40 + 60 = 100. Máy rẻ hơn.'),
    num('Vẫn hai cách đó. Than giá $8 một tấn. Lương từ bao nhiêu $ một ngày trở lên thì dùng máy bắt đầu có lợi?', (9 * 8) / 6, '$', 'Máy bớt 6 ngày công, tốn thêm 9 tấn than. Hoà khi 6 × lương = 9 × 8, lương = 12.'),
    dir('Máy tiết kiệm người nhưng tốn than. Điều nào làm chủ xưởng **càng muốn** lắp máy? Chọn hướng thay đổi.', [['Lương thợ', 'up'], ['Giá than', 'down']], 'Thứ được máy thay phải đắt, thứ máy ăn phải rẻ.'),
    mcq('Theo Allen, vì sao Ấn Độ không phát minh ra máy jenny?', 'Vì lương ở đó thấp nên máy không có lời', ['Vì người Ấn Độ không biết làm nghề dệt vải bông', 'Vì người Anh cấm Ấn Độ sử dụng máy móc mới', 'Vì Ấn Độ thiếu nguyên liệu bông để kéo sợi'], 'Ấn Độ là nước dệt bông hàng đầu thế giới lúc đó. Lý lẽ của Allen chỉ nói về giá, không nói về tài năng.'),
    num('Thợ Anh $15 một ngày làm 5 việc. Thợ Pháp $9 một ngày làm 3 việc. Mỗi việc ở Anh tốn hơn ở Pháp bao nhiêu $?', 15 / 5 - 9 / 3, '$', 'Đều $3 mỗi việc. Lương cao do làm giỏi thì không phải là lý do để thay người bằng máy.'),
    mcq('Humphries và Schneider đánh vào mắt xích nào trong lời giải thích của Allen?', 'Tiền công kéo sợi trước khi có máy không hề cao', ['Nước Anh thời đó thật ra không có nhiều than', 'Máy jenny không giúp tiết kiệm công kéo sợi', 'Người Pháp mới là người phát minh ra máy jenny'], 'Việc bị thay là việc của phụ nữ kéo sợi. Nếu việc ấy vốn rẻ, động cơ tiết kiệm nó yếu đi.'),
    mcq('Kelly, Mokyr và Ó Gráda thấy nơi công nghiệp hoá trước ở Anh có đặc điểm gì?', 'Lương thấp, nhưng nhiều thợ cơ khí giỏi', ['Lương cao, và rất nhiều ngân hàng lớn', 'Lương cao, và gần như không có thợ giỏi', 'Lương thấp, nhưng tỉ lệ biết chữ rất cao'], 'Họ thấy tỉ lệ biết chữ, ngân hàng và việc gần mỏ than đều ít giải thích được sự khác nhau giữa các hạt.'),
    mcq('Điểm mạnh nhất của lời giải thích "Khai sáng công nghiệp" là gì?', 'Giải thích vì sao tiến bộ cứ tiếp tục mà không tắt', ['Giải thích vì sao lương ở nước Anh lại cao đến vậy', 'Dễ đo bằng con số hơn mọi lời giải thích khác', 'Chứng minh được rằng chỉ nước Anh mới có khoa học'], 'Mày mò mù thì tới lúc hết ý. Hiểu nguyên lý thì biết hướng để sửa tiếp. Khó đo lại chính là điểm yếu.'),
    mcq('North và Weingast cho rằng sau 1688 lời hứa trả nợ của nhà vua đáng tin hơn, vì sao?', 'Vì Nghị viện nắm quyền thu thuế và canh việc trả nợ', ['Vì nhà vua mới là người giữ chữ tín hơn vua cũ', 'Vì nước Anh tìm được nhiều vàng ở thuộc địa', 'Vì người dân Anh bị bắt buộc phải cho vua vay'], 'Không trông vào tính tốt của vua, mà vào việc vua **không thể** tự ý quỵt.'),
    mcq('Lãi suất không giảm sau 1688 có đủ để bác North và Weingast không?', 'Chưa đủ, vì lòng tin có thể hiện ra ở việc vay được nhiều hơn', ['Đủ, vì lòng tin tăng thì lãi suất luôn luôn phải giảm', 'Đủ, vì lãi suất là thứ duy nhất đo được trong lịch sử', 'Chưa đủ, vì số liệu lãi suất thời đó đều là bịa đặt'], 'Nếu trước kia người ta từ chối cho vay, bước đầu của lòng tin là chịu cho vay. Đó là ý của Pincus và Robinson.'),
    multi('Bằng chứng nào **gây khó** cho lời giải thích "lương cao, than rẻ"?', ['Vùng công nghiệp hoá trước ở Anh là vùng lương thấp', 'Tiền công kéo sợi không tăng trước khi có máy'], ['Máy jenny có lời ở Anh mà không có lời ở Pháp', 'Lương ở Anh cao hơn Bắc Kinh khi so với giá than'], 'Máy jenny có lời ở Anh, lương cao so với giá than: đó là bằng chứng Allen dùng để ủng hộ mình.'),
  ],
  study: { title: 'Ba xưởng vải năm 1790', story: 'Một nhà buôn có xưởng ở ba nơi (số giả định). Newcastle: lương $10, than $2. Amsterdam: lương $10, than $8. Quảng Châu: lương $3, than $6. Làm tay cần 10 ngày công + 1 tấn than, dùng máy cần 4 ngày công + 10 tấn than cho 100 mét vải.', steps: [
    num('Ở Newcastle, dùng máy tiết kiệm được bao nhiêu $ so với làm tay?', unitCost(HAND, 10, 2) - unitCost(MACHINE, 10, 2), '$', 'Tay 102, máy 40 + 20 = 60. Tiết kiệm 42.'),
    num('Ở Amsterdam, cách rẻ nhất tốn bao nhiêu $?', Math.min(unitCost(HAND, 10, 8), unitCost(MACHINE, 10, 8)), '$', 'Tay 108, máy 40 + 80 = 120. Lương cao nhưng than đắt, vẫn làm tay.'),
    mcq('Kỹ sư sửa máy: giờ chỉ tốn 5 tấn than thay vì 10. Nơi nào **mới** chuyển sang dùng máy?', 'Chỉ Amsterdam', ['Chỉ Quảng Châu', 'Cả Amsterdam lẫn Quảng Châu', 'Không nơi nào mới cả'], 'Amsterdam: 40 + 40 = 80 < 108. Quảng Châu: máy 12 + 30 = 42, tay 30 + 6 = 36, vẫn làm tay. Newcastle đã dùng từ trước.'),
    num('Máy được sửa tiếp, còn 3 tấn than. Ở Quảng Châu dùng máy tốn bao nhiêu $?', 4 * 3 + 3 * 6, '$', '12 + 18 = 30, giờ rẻ hơn làm tay (36).'),
    mcq('Ba nơi chuyển sang máy theo thứ tự Newcastle, Amsterdam, Quảng Châu. Bài học là gì?', 'Kỹ thuật phải được cải tiến ở nơi có lời trước, rồi mới lan ra', ['Người Quảng Châu cần nhiều thời gian hơn để hiểu máy móc', 'Nơi có lương thấp sẽ không bao giờ có lý do để dùng máy', 'Nơi có lương cao nhất luôn là nơi dùng máy đầu tiên'], 'Newcastle và Amsterdam lương như nhau. Khác nhau là than. Và khi máy đủ tốt, nơi lương thấp cũng dùng.'),
  ] },
  terms: [
    ['Giả thuyết lương cao', 'High wage hypothesis', 'Ý của Allen: người đắt, than rẻ khiến máy thay người có lời ở Anh trước.'],
    ['Đổi mới do giá thúc đẩy', 'Induced innovation', 'Phát minh nhắm vào việc tiết kiệm thứ đang đắt.'],
    ['Khai sáng công nghiệp', 'Industrial Enlightenment', 'Ý của Mokyr: kiến thức khoa học được viết ra, chuyền tới thợ và đem dùng.'],
    ['Cách mạng Vinh quang', 'Glorious Revolution', 'Năm 1688, Nghị viện Anh thay vua và nắm quyền thu thuế, vay nợ.'],
    ['Cam kết đáng tin', 'Credible commitment', 'Lời hứa mà người hứa có muốn cũng khó nuốt lời.'],
  ],
});
