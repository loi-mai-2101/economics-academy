import { defineModule, dir, ex, flow, lab, list, m, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { REG } from './model';

export default defineModule({
  id: 7, title: 'Biến bị bỏ quên', refs: 'LSE EC1C1 (2026/27): lệch do bỏ sót biến · MIT 14.32 (2022): ghi chú bài giảng 6 (công thức OVB) · MIT 14.32 (2007): mục 11 · Mastering ’Metrics: chương 2',
  goal: 'Đoán được một hệ số đang bị kéo lên hay kéo xuống, và biết biến nào không nên đưa vào.',
  lessons: [
    { title: 'Phần lệch đến từ đâu', idea: 'Khi quên một biến, X gánh luôn phần công của biến đó.', blocks: [
      p('Nhớ lại 20 người ở chương 6. So trong cùng mức điểm thi: mỗi năm học đi cùng **$1**. So gộp, quên điểm thi: **$1,90**. Dư 0,90. Nó từ đâu ra?'),
      steps('Lần theo dấu vết', 'Cùng số năm học, người điểm cao kiếm hơn người điểm thấp **$6**.', 'Học 12 năm có 2 trên 10 người điểm cao, học 16 năm có 8 trên 10. Tỉ lệ điểm cao tăng 0,6 qua 4 năm, tức **0,15 mỗi năm**.', 'Mỗi năm học thêm kéo theo 0,15 phần "điểm cao", mỗi phần đáng $6: 6 × 0,15 = **0,90**.', '1,90 = 1 + 0,90. Khớp.'),
      p('Vậy hồi quy thiếu biến không tính sai. Nó trả lời đúng một câu hỏi khác: người học thêm một năm **và mọi thứ hay đi kèm với điều đó** thì kiếm hơn bao nhiêu.'),
    ] },
    { title: 'Công thức lệch do bỏ sót biến', idea: 'Lệch = biến bị quên ảnh hưởng tới Y bao nhiêu × nó đi cùng X bao nhiêu.', blocks: [
      m('\\text{hệ số khi quên } W = \\beta_1 + \\beta_2 \\times \\delta', 'β₁ là hệ số của X khi có đủ W. β₂ là W ảnh hưởng tới Y bao nhiêu. δ (đọc là "đen-ta") là độ dốc khi hồi quy W theo X. Nếu hồi quy còn biến kiểm soát khác thì hồi quy W theo X **và** các biến đó, rồi lấy hệ số của X.'),
      lab('ovb'),
      steps('Kiểm trên 400 nhân viên', 'Chỉ có số năm học: hệ số 1,725. Thêm điểm thi: còn 1,418. Lệch **0,307**.', 'Mỗi điểm thi đi cùng lương cao hơn $0,144 (cùng số năm học).', 'Mỗi năm học đi cùng điểm thi cao hơn 2,132 điểm.', '0,144 × 2,132 = **0,307**. Khớp, vì đây là phép tính đúng tuyệt đối chứ không phải xấp xỉ.'),
      p('Chỉ cần **một** trong hai thừa số bằng 0 là hết lệch. Vì vậy không cần đưa mọi thứ trên đời vào hồi quy, chỉ cần thứ vừa ảnh hưởng Y vừa đi cùng X, miễn không phải do X gây ra (bài 4).'),
    ] },
    { title: 'Đoán dấu khi không có dữ liệu', idea: 'Không đo được W vẫn đoán được nó kéo hệ số lên hay xuống.', blocks: [
      table(['', 'W đi **cùng chiều** X', 'W đi **ngược chiều** X'], ['W làm Y **tăng**', 'Lệch lên (+)', 'Lệch xuống (−)'], ['W làm Y **giảm**', 'Lệch xuống (−)', 'Lệch lên (+)']),
      steps('Lớp đông có làm điểm thấp?', 'Hồi quy điểm thi theo sĩ số lớp ra −2 điểm cho mỗi học sinh thêm.', 'Biến bị quên: khu nhà nghèo. Nghèo làm điểm **giảm** (−).', 'Trường khu nghèo có lớp **đông** hơn (+).', '(−) × (+) = **lệch xuống**. Con số −2 phóng đại tác hại của lớp đông, tác hại thật nhẹ hơn.'),
      p('Biết dấu là đã có ích. Nếu biết chắc hệ số bị kéo **lên** mà nó vẫn chỉ là 0,1, thì tác dụng thật còn nhỏ hơn nữa.'),
      warn('"Lệch xuống" là đi về phía số âm, không phải nhỏ đi. −2 thay vì −0,5 cũng là lệch xuống. Có hai biến bị quên trở lên thì các lệch cộng dồn, có thể bù nhau.'),
    ] },
    { title: 'Không phải biến nào cũng nên thêm', idea: 'Đưa vào thứ có trước X. Đừng đưa vào thứ do X gây ra.', blocks: [
      p('Vẽ mũi tên "cái gì gây ra cái gì" rồi xem biến định thêm đứng ở đâu:'),
      pic('dags'),
      list('**Gây nhiễu**: W tác động cả X lẫn Y. Nên giữ cố định.', '**Trung gian**: X tác động Y **qua** M. Giữ M cố định là chặn mất một phần chính tác dụng ta muốn đo.', '**Va chạm**: X và Y cùng tác động C. Giữ C cố định tạo ra một quan hệ không có thật.'),
      ex('Muốn biết học đại học làm lương tăng bao nhiêu mà giữ **nghề nghiệp** cố định, ta so người thu ngân có bằng với người thu ngân không bằng. Nhưng lợi ích lớn của bằng cấp là khỏi làm thu ngân. Ta vừa xoá mất nó.'),
      p('Những biến trung gian và va chạm như thế gọi chung là **biến kiểm soát tồi**. Mẹo nhanh: biến này được quyết định trước hay sau X? Sau X thì cẩn thận.'),
    ] },
    { title: 'Quan hệ ma do chọn người', idea: 'Chỉ nhìn người đã qua một vòng tuyển chọn có thể tạo ra quan hệ không hề tồn tại.', blocks: [
      lab('collider'),
      p('Vì sao? Người được nhận mà gia cảnh kém thì **phải** rất tài năng mới lọt vào. Người gia cảnh tốt thì không cần. Nên trong trường, hai thứ trông như chống nhau.'),
      ex('Nhà hàng ở chỗ đẹp hay có món dở? Quán vừa chỗ xấu vừa dở thì đã đóng cửa. Trong những quán còn sống, chỗ xấu thì món phải ngon.'),
      p('Đây cũng là biến va chạm, chỉ khác là nó nằm sẵn trong **cách lấy mẫu**, không phải trong danh sách biến. Vì vậy câu đầu tiên khi mở một bộ dữ liệu là: ai lọt được vào đây?'),
      flow(['data', 'Ai có trong dữ liệu?'], ['ask', 'W nào dính cả X và Y?'], ['scale', 'Lệch lên hay xuống?'], ['alert', 'Có biến nào do X gây ra?']),
    ] },
  ],
  quiz: [
    num('Có W: hệ số của X là 0,8. W ảnh hưởng Y với hệ số 5. W theo X có độ dốc 0,2. Nếu quên W, hệ số của X là bao nhiêu?', 0.8 + 5 * 0.2, '', '0,8 + 5 × 0,2.'),
    num('Hồi quy ngắn ra 3,0. Thêm W thì còn 2,2, hệ số của W là 4. Độ dốc của W theo X là bao nhiêu?', (3 - 2.2) / 4, '', 'Lệch 0,8 = 4 × δ.'),
    dir('Hồi quy lương theo số năm học, quên năng lực. Năng lực làm lương tăng và đi cùng học nhiều. Hệ số số năm học bị kéo đi đâu so với sự thật?', [['Hệ số ước lượng', 'up']], '(+) × (+) = lệch lên. Học được ghi công thay cho năng lực.'),
    dir('Hồi quy số vụ trộm theo số cảnh sát của từng thành phố, quên "khu vốn nhiều tội phạm". Khu đó có nhiều trộm và được cử nhiều cảnh sát. Hệ số của cảnh sát bị kéo đi đâu?', [['Hệ số ước lượng', 'up']], '(+) × (+) = lên. Cảnh sát có thể làm giảm trộm mà hồi quy vẫn ra số dương.'),
    dir('Hồi quy điểm thi theo số giờ học thêm, quên "đang học đuối". Học đuối làm điểm giảm và làm người ta đi học thêm nhiều hơn. Hệ số giờ học thêm bị kéo đi đâu?', [['Hệ số ước lượng', 'down']], '(−) × (+) = xuống. Học thêm có ích vẫn có thể trông vô ích.'),
    mcq('Bỏ quên biến nào **không** làm lệch hệ số của X?', 'Biến ảnh hưởng mạnh tới Y nhưng không tương quan với X', ['Biến tương quan mạnh với X và ảnh hưởng mạnh tới Y', 'Biến ảnh hưởng cả X lẫn Y nhưng không đo được', 'Biến tương quan âm với X và ảnh hưởng Y'], 'δ = 0 thì lệch bằng 0. Đây cũng là lý do bốc thăm có ích: nó làm X không tương quan với mọi thứ.'),
    mcq('Muốn đo tác dụng của thuốc hạ huyết áp lên đột quỵ. Có nên giữ "huyết áp sau 6 tháng" cố định?', 'Không, vì thuốc tác dụng chính qua huyết áp', ['Có, vì huyết áp ảnh hưởng mạnh tới đột quỵ', 'Có, vì càng nhiều biến thì kết quả càng đúng', 'Không, vì huyết áp không liên quan tới đột quỵ'], 'Huyết áp sau điều trị là biến trung gian. Giữ nó cố định thì xoá mất tác dụng. Huyết áp **trước** điều trị thì nên đưa vào.'),
    mcq('Một nghiên cứu chỉ gồm vận động viên chuyên nghiệp thấy chiều cao và kỹ thuật tương quan âm. Giải thích nào hợp lý?', 'Người thấp phải rất khéo mới lên được chuyên nghiệp', ['Người cao bẩm sinh kém khéo léo hơn người thấp', 'Luyện kỹ thuật nhiều làm người ta thấp đi', 'Chiều cao bị quên trong hồi quy nên lệch'], 'Cả hai thứ cùng quyết định ai được vào mẫu: chọn theo biến va chạm.'),
    multi('Đo tác dụng của việc học đại học lên lương lúc 40 tuổi. Biến nào hợp lý để giữ cố định?', ['Điểm thi lúc 15 tuổi', 'Học vấn của cha mẹ'], ['Chức vụ lúc 40 tuổi', 'Khu nhà đang ở lúc 40 tuổi'], 'Hai biến đầu có trước việc học đại học. Hai biến sau là kết quả của việc học và của lương.'),
    num('Trong bộ 400 người: quên điểm thi, hệ số là 1,725. Điểm thi có hệ số 0,144 và theo số năm học với độ dốc 2,132. Hệ số khi có điểm thi là bao nhiêu? (làm tròn 2 chữ số)', REG.long.b[1], '', '1,725 − 0,144 × 2,132 = 1,725 − 0,307.', 0.01),
    mcq('Hồi quy ra "uống sữa đi cùng cao hơn 1 cm". Biến bị quên là gia đình khá giả (con cao hơn, uống nhiều sữa hơn). Kết luận?', 'Tác dụng thật của sữa có lẽ nhỏ hơn 1 cm', ['Tác dụng thật của sữa có lẽ lớn hơn 1 cm', 'Sữa chắc chắn không có tác dụng gì tới chiều cao', 'Con số 1 cm đúng, vì gia cảnh không phải là sữa'], '(+) × (+) = lệch lên, nên con số đang phóng đại. Chưa đủ để nói bằng 0.'),
    num('Có hai biến bị quên. Biến thứ nhất gây lệch +0,5, biến thứ hai gây lệch −0,3. Hệ số ước lượng là 1,1. Sự thật là bao nhiêu? (coi hai lệch cộng được với nhau)', 1.1 - 0.5 + 0.3, '', '1,1 − (0,5 − 0,3).'),
  ],
  study: { title: 'Trường tư có dạy tốt hơn?', story: 'Hồi quy điểm thi theo "học trường tư" ra +12 điểm. Khi giữ thu nhập gia đình cố định, còn +5. Cứ thêm 10 nghìn $ thu nhập thì điểm cao hơn 2 điểm (cùng loại trường). Nhà có con học trường tư giàu hơn trung bình 35 nghìn $. (Số liệu giả định.)', steps: [
    num('Phần lệch do quên thu nhập là bao nhiêu điểm?', 12 - 5, 'điểm', '12 − 5.'),
    num('Kiểm bằng công thức: 2 điểm cho mỗi 10 nghìn $, nhân chênh lệch 35 nghìn $. Ra bao nhiêu?', 2 * 3.5, 'điểm', '2 × 3,5. Khớp với 7.'),
    dir('Còn một biến chưa đo: cha mẹ quan tâm việc học. Nó làm điểm tăng và đi cùng trường tư. Con số +5 đang bị kéo đi đâu?', [['Con số +5 so với sự thật', 'up']], '(+) × (+) = lệch lên. Tác dụng thật có lẽ dưới 5.'),
    mcq('Có người đề nghị thêm biến "được nhận vào đại học tốt". Bạn nói gì?', 'Không thêm: nó do điểm thi và loại trường gây ra', ['Thêm ngay: nó dự đoán điểm thi rất tốt', 'Thêm: biến nào có dữ liệu cũng nên dùng', 'Không thêm: nó chẳng liên quan gì tới điểm thi cả'], 'Đó là biến va chạm, xảy ra sau cả X lẫn Y.'),
    mcq('Cách nào trả lời thuyết phục hơn?', 'So người trúng với người trượt khi trường bốc thăm', ['Lấy mẫu gấp mười lần với cùng các biến đó', 'Thêm bình phương của thu nhập gia đình vào hồi quy đang có', 'Chỉ giữ lại các học sinh có điểm thi cao'], 'Bốc thăm cắt đứt mọi mắt xích giữa trường và gia đình, kể cả thứ không đo được.'),
  ] },
  terms: [
    ['Lệch do bỏ sót biến', 'Omitted variable bias (OVB)', 'Hệ số của X gánh thêm phần của biến bị quên.'],
    ['Biến gây nhiễu', 'Confounder', 'Biến tác động cả X lẫn Y.'],
    ['Biến trung gian', 'Mediator', 'Biến nằm trên đường X tác động tới Y.'],
    ['Biến va chạm', 'Collider', 'Biến do cả X và Y cùng gây ra.'],
    ['Biến kiểm soát tồi', 'Bad control', 'Biến do X gây ra, đưa vào thì làm kết quả sai đi.'],
    ['Hồi quy ngắn và dài', 'Short and long regression', 'Cùng một hồi quy, bản thiếu W và bản có W.'],
  ],
});
