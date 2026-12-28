import { defineModule, bars, dir, ex, f, lab, list, mcq, multi, num, p, pic, table, warn } from '../../dsl';

export default defineModule({
  id: 4, title: 'Lựa chọn của người tiêu dùng', refs: 'MIT 14.01: bài 2–4 · CORE Econ: chương 3',
  goal: 'Giải thích đường cầu từ sở thích và túi tiền của một người.',
  lessons: [
    { title: 'Sở thích và hữu dụng', idea: 'Hữu dụng là điểm hài lòng. Điểm chỉ cho biết bạn thích giỏ nào hơn.', blocks: [
      p('Mô hình giả định ba điều: bạn so sánh được mọi giỏ hàng, bạn nhất quán (thích A hơn B, B hơn C thì thích A hơn C), và **càng nhiều càng tốt**.'),
      p('**Hữu dụng biên** (MU) giảm dần: lát pizza thứ tư ít sướng hơn lát đầu.'),
      bars('Độ sướng thêm từ mỗi lát pizza (giả định)', 'điểm', [['Lát 1', 10], ['Lát 2', 7], ['Lát 3', 4], ['Lát 4', 1]]),
      p('Các điểm số chỉ để dễ hình dung. Thứ đo được thật là bạn chịu đổi bao nhiêu món này lấy món kia (bài sau).'),
      ex('U = √(phim × hoà nhạc). Giỏ (4, 4) cho U = 4, giỏ (2, 8) cũng cho U = 4. Hai giỏ **vui như nhau**.'),
    ] },
    { title: 'Đường bàng quan', idea: 'Mọi điểm trên một đường bàng quan làm bạn vui như nhau.', blocks: [
      pic('indiff'),
      list('Đường càng xa gốc càng tốt', 'Dốc xuống: bớt món này phải thêm món kia', 'Không bao giờ cắt nhau', 'Võng về phía gốc: càng nhiều phim, bạn càng ít chịu bỏ hoà nhạc để đổi thêm phim'),
      p('Bạn chịu bỏ mấy buổi hoà nhạc để có thêm một phim? Con số đó là **tỉ lệ thay thế biên** (MRS), cũng là độ dốc của đường bàng quan.'),
      f('MRS = MU phim ÷ MU hoà nhạc'),
    ] },
    { title: 'Ngân sách và điểm chọn tối ưu', idea: 'Chọn chỗ đường bàng quan vừa chạm đường ngân sách.', blocks: [
      f('Giá phim × số phim + giá hoà nhạc × số buổi = ngân sách'),
      p('Nếu $1 thêm cho phim vui hơn $1 thêm cho hoà nhạc, hãy chuyển tiền sang phim. Cứ thế tới khi hai bên vui như nhau.'),
      f('Tối ưu: MU phim ÷ giá phim = MU hoà nhạc ÷ giá hoà nhạc'),
      lab('budget'),
      p('Tại điểm chạm, tỉ lệ bạn **chịu** đổi (MRS) bằng tỉ lệ thị trường **bắt** đổi (tỉ lệ hai giá). Hai số còn lệch nhau thì đổi giỏ hàng vẫn vui hơn.'),
    ] },
    { title: 'Vì sao đường cầu dốc xuống', idea: 'Giá tăng thì bạn vừa muốn đổi món, vừa thấy mình nghèo đi.', blocks: [
      table(['Hiệu ứng', 'Ý nghĩa khi giá tăng', 'Lượng mua'], ['**Thay thế**', 'Món này đắt hơn so với món khác, nên bạn chuyển bớt đi', 'Luôn giảm'], ['**Thu nhập**', 'Bạn nghèo đi một chút', 'Hàng thông thường: giảm. Hàng thứ cấp: tăng']),
      warn('**Hàng Giffen**: hàng thứ cấp mà hiệu ứng thu nhập thắng hiệu ứng thay thế, nên giá tăng lại mua nhiều hơn. Rất hiếm.'),
      p('Lương cũng vậy. Lương tăng làm giờ nghỉ đắt hơn (muốn làm thêm), nhưng cũng làm bạn giàu hơn (muốn nghỉ thêm).'),
    ] },
  ],
  quiz: [
    mcq('Vì sao hai đường bàng quan không thể cắt nhau?', 'Sẽ mâu thuẫn với tính nhất quán của sở thích', ['Vì giá của hai món hàng luôn khác nhau rất nhiều', 'Vì thu nhập có hạn', 'Vì hữu dụng biên luôn giảm dần'], 'Nếu cắt, hai giỏ phải vui như nhau dù một giỏ có nhiều hơn cả hai món.'),
    num('Thu nhập $400, phim $20, hoà nhạc $40. Nếu chỉ xem phim thì được mấy vé?', 400 / 20, 'vé', '400 ÷ 20.'),
    num('Vẫn giá đó, 1 vé phim "tốn" bao nhiêu vé hoà nhạc?', 20 / 40, 'vé', '20 ÷ 40. Đây là độ dốc của đường ngân sách.'),
    mcq('MU phim = 10, giá phim $5. MU hoà nhạc = 30, giá $20. Nên làm gì?', 'Chuyển bớt tiền sang phim', ['Chuyển bớt tiền sang hoà nhạc', 'Giữ nguyên như hiện tại', 'Bớt cả hai món'], 'Mỗi đô cho phim được 2, cho hoà nhạc chỉ được 1,5.'),
    dir('Giá phim giảm. Riêng hiệu ứng thay thế làm lượng mỗi món đổi ra sao?', [['Phim', 'up'], ['Hoà nhạc', 'down']], 'Phim rẻ tương đối nên thay cho hoà nhạc.'),
    mcq('Thu nhập tăng gấp đôi, giá cả cũng tăng gấp đôi. Đường ngân sách thế nào?', 'Không đổi', ['Dịch ra ngoài', 'Dịch vào trong', 'Xoay quanh một trục'], 'Mua được đúng những giỏ như trước.'),
    multi('Điều nào làm đường ngân sách đổi độ dốc?', ['Chỉ giá phim tăng', 'Chỉ giá hoà nhạc giảm'], ['Thu nhập tăng', 'Bạn bỗng thích phim hơn'], 'Độ dốc là tỉ lệ hai giá. Thu nhập chỉ dịch song song, sở thích đổi đường bàng quan.'),
    dir('Lương giờ tăng, và với bạn hiệu ứng thu nhập mạnh hơn hiệu ứng thay thế. Bạn sẽ?', [['Giờ nghỉ', 'up'], ['Giờ làm', 'down']], 'Giàu hơn nên "mua" thêm giờ nghỉ, thắng lực kéo làm thêm.'),
    mcq('Điều kiện để một món là hàng Giffen?', 'Thứ cấp, và hiệu ứng thu nhập thắng thay thế', ['Xa xỉ, và giá càng cao càng sang', 'Thông thường, và không có món nào để thay thế', 'Thứ cấp, và hiệu ứng thay thế thắng thu nhập'], 'Hàng xa xỉ khoe giá là chuyện khác (hàng Veblen).'),
    mcq('Bạn chịu bỏ 2 buổi hoà nhạc để có thêm 1 phim, nhưng ở quầy vé 1 phim chỉ đổi mất nửa buổi hoà nhạc. Nên làm gì?', 'Xem thêm phim, bớt hoà nhạc', ['Xem thêm hoà nhạc, bớt phim', 'Giữ nguyên vì đang tối ưu', 'Bớt cả hai để tiết kiệm'], 'Bạn quý phim hơn giá thị trường đòi, nên đổi là có lời.'),
  ],
  study: { title: 'Giỏ hàng của Anna', story: 'Anna có $400/tháng cho phim ($20) và hoà nhạc ($40). U = √(x·y), với sở thích này Anna luôn chia đôi tiền cho hai món.', steps: [
    num('Anna xem mấy phim?', 200 / 20, 'vé', '$200 ÷ $20.'),
    num('Mấy buổi hoà nhạc?', 200 / 40, 'vé', '$200 ÷ $40.'),
    num('Giá phim lên $25. Giờ Anna xem mấy phim?', 200 / 25, 'vé', '$200 ÷ $25. Vậy là có hai điểm trên đường cầu: ($20, 10) và ($25, 8).'),
    mcq('Tiền chi cho phim vẫn là $200 dù giá đổi. Cầu phim của Anna có |E| bằng?', 'Đúng bằng 1', ['Lớn hơn 1', 'Nhỏ hơn 1', 'Bằng 0'], 'Doanh thu không đổi khi giá đổi là dấu hiệu co giãn đơn vị.'),
  ] },
  terms: [
    ['Hữu dụng', 'Utility', 'Mức hài lòng từ việc tiêu dùng.'],
    ['Đường bàng quan', 'Indifference curve', 'Các giỏ hàng cho cùng mức hài lòng.'],
    ['Tỉ lệ thay thế biên', 'Marginal rate of substitution (MRS)', 'Số món này chịu bỏ để được thêm một món kia.'],
    ['Đường ngân sách', 'Budget constraint', 'Các giỏ vừa hết số tiền đang có.'],
    ['Hiệu ứng thay thế', 'Substitution effect', 'Đổi lượng mua do giá tương đối đổi.'],
    ['Hiệu ứng thu nhập', 'Income effect', 'Đổi lượng mua do sức mua đổi.'],
  ],
});
