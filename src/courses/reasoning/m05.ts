import { defineModule, dir, ex, flow, lab, list, mcq, multi, num, p, pic, table, warn } from '../../dsl';
import { commute, rentCap } from './model';

export default defineModule({
  id: 5, title: 'Bước kế tiếp và hệ quả ngoài ý muốn', refs: 'LSE EC1P1: mặt mạnh và mặt yếu của thị trường, giải thích hành vi có vẻ phi lý · CORE ESPP: mục 3.9–3.10',
  goal: 'Đoán người ta sẽ phản ứng ra sao trước một luật mới, cho tới khi không ai còn muốn đổi nữa.',
  lessons: [
    { title: 'Hỏi về bước kế tiếp', idea: 'Đừng hỏi “có đáng không?”. Hãy hỏi “thêm một chút nữa có đáng không?”.', blocks: [
      pic('next'),
      p('Bệnh viện đã có ba máy, định mua thêm một. Tính trung bình bốn máy, mỗi máy cứu 20 người, nghe rất đáng. Nhưng máy **thứ tư** chỉ cứu thêm 2 người, vì ba máy đầu đã phục vụ gần hết ca nặng. Quyết định mua máy thứ tư phải dựa vào số 2, không phải số 20.'),
      p('Con số trung bình trộn cả những bước đã xong. Chỉ bước kế tiếp là còn trong tay ta. Đó là **tư duy cận biên**.'),
      ex('Nước cần cho sự sống mà rẻ, kim cương không cần mà đắt. Vì giá đi theo **ly nước kế tiếp**, và ly thứ mười trong ngày thì chẳng đáng bao nhiêu.'),
    ] },
    { title: 'Người ta sẽ phản ứng', idea: 'Luật thay đổi thì người bị luật chạm tới cũng đổi cách cư xử.', blocks: [
      table(['Nơi và lúc', 'Luật', 'Người ta làm gì'], ['Anh, 1696–1851', 'Đánh thuế nhà theo số cửa sổ', 'Nhiều nhà xây bít cửa sổ, dân thiếu sáng, thiếu gió'], ['Hà Nội, 1902', 'Chính quyền Pháp trả tiền theo số đuôi chuột nộp', 'Có người cắt đuôi rồi thả chuột, có người nuôi chuột lấy đuôi'], ['Haifa, Israel, bài báo năm 2000', 'Nhà trẻ phạt tiền phụ huynh đón con muộn', 'Số người đón muộn **tăng**, bỏ phạt rồi vẫn không giảm']),
      p('Chuyện nhà trẻ lạ nhất. Gneezy và Rustichini cho rằng trước đó phụ huynh ngại vì làm phiền cô giáo. Có tiền phạt rồi, họ hiểu thành **giá** của việc đón muộn: trả tiền là xong, hết ngại.'),
      list('Luật thưởng **cái đo được**, không phải cái ta muốn: đuôi chuột, không phải ít chuột', 'Hỏi: người thông minh và lười sẽ lách chỗ nào?', 'Tiền có thể đẩy lùi lòng tự trọng hay sự tử tế'),
    ] },
    { title: 'Hệ quả đến chậm', idea: 'Ngày đầu chỉ thấy phần được. Phần mất đến sau, khi người ta có thời gian xoay xở.', blocks: [
      p('Trần giá thuê nhà giúp ngay người đang thuê. Cái giá xuất hiện chậm hơn: chủ nhà bán căn hộ, đổi thành khách sạn, hoặc thôi xây mới.'),
      lab('rent'),
      p('Đo thật ở San Francisco: năm 1994 luật mở rộng cho các toà nhà ít căn xây trước năm 1980. Sau đó chủ nhà bị áp trần giảm 15% số nhà cho thuê (Diamond, McQuade và Qian, 2019). Cũng nghiên cứu đó thấy người đang thuê **được lợi thật**: họ ít phải dọn đi hơn.'),
      warn('“Có hệ quả ngoài ý muốn” chưa có nghĩa là “luật xấu”. Nó có nghĩa là phải cân cả hai phía, và nhìn đủ lâu.'),
    ] },
    { title: 'Đi tới lúc hết muốn đổi', idea: 'Cân bằng là lúc không ai còn cách nào hơn. Muốn đoán kết cục thì đi tới tận đó.', blocks: [
      p('Đường kẹt thì mở rộng ra. Ngày đầu chạy nhanh hẳn. Nhưng thấy nhanh, người đi tàu bỏ tàu lái xe. Họ còn đổi cho tới khi lái xe hết nhanh hơn tàu.'),
      lab('road'),
      p('Nên mở đường có khi chỉ thêm xe mà không bớt phút nào, và cách làm đường thông nhất lại là **cho tàu chạy nhanh hơn**. Kết luận này dựa vào giả định có nhiều người sẵn sàng đổi qua đổi lại. Nơi không có tàu thì khác.'),
      flow(['flag', 'Thay đổi', 'đường rộng ra'], ['person', 'Ai được lợi khi đổi?', 'người đi tàu'], ['loop', 'Họ đổi', 'đường đông lại'], ['scale', 'Dừng', 'hai cách mất giờ như nhau']),
    ] },
    { title: 'Khi hành vi trông có vẻ ngu', idea: 'Trước khi nói người ta dại, hãy tìm cái giá mà bạn chưa thấy.', blocks: [
      table(['Trông có vẻ dại', 'Cái giá bạn chưa thấy'], ['Người nghèo mua gạo gói nhỏ, đắt hơn tính theo cân', 'Không đủ tiền mặt cho bao lớn, nhà không có chỗ chứa'], ['Nông dân không dùng giống lúa mới năng suất cao', 'Mất mùa một vụ là đói, giống cũ chắc ăn hơn'], ['Cử tri không đọc chương trình tranh cử', 'Một lá phiếu gần như không đổi được kết quả, đọc thì mất cả buổi tối']),
      p('Tìm hết các cái giá mà vẫn không giải thích nổi thì lúc đó mới nghĩ tới **thiên lệch**. Ở một hãng Mỹ, việc duy nhất thay đổi là quỹ hưu từ “tự đăng ký” thành “tự động vào, ai không thích thì rút”. Tỉ lệ nhân viên mới tham gia tăng vọt (Madrian và Shea, 2001).'),
      p('Rút ra chỉ mất vài phút, nên khó nói phiền phức là lý do duy nhất. Sức ỳ và chuyện “để mai tính” giải thích hợp hơn.'),
      p('Hai lối giải thích dẫn tới hai chính sách khác nhau. Thiếu tiền thì trợ cấp. Do sức ỳ thì đổi lựa chọn mặc định có khi đã đủ.'),
    ] },
  ],
  quiz: [
    num('Ba máy đầu cứu 45, 10 và 5 người mỗi năm. Máy thứ tư cứu 2 người. Trung bình mỗi máy trong bốn máy cứu bao nhiêu người?', (45 + 10 + 5 + 2) / 4, 'người', '62 ÷ 4. Con số này cao gần gấp tám lần tác dụng của chính máy thứ tư.'),
    mcq('Mua máy thứ tư (cứu thêm 2 người mỗi năm) hay dùng tiền đó tiêm vắc-xin (cứu thêm 6 người)? Ba máy đầu trung bình cứu 20 người.', 'Tiêm vắc-xin, vì 6 lớn hơn 2', ['Mua máy, vì trung bình mỗi máy cứu tới 20 người', 'Mua máy, vì ba máy đầu đã chứng tỏ hiệu quả', 'Không chọn được khi chưa biết giá của ba máy đầu'], 'So bước kế tiếp với bước kế tiếp. Ba máy đầu đã mua rồi.'),
    mcq('Bang thưởng tiền cho trường theo tỉ lệ học sinh thi đậu. Hệ quả ngoài ý muốn nào dễ xảy ra nhất?', 'Trường khuyên học sinh yếu đừng dự thi', ['Trường dạy tốt hơn cho mọi học sinh như nhau', 'Học sinh giỏi chuyển sang bang khác học', 'Phụ huynh thôi quan tâm tới việc học của con'], 'Luật thưởng cái đo được là **tỉ lệ đậu**. Bỏ bớt người dễ rớt là cách nâng tỉ lệ rẻ nhất.'),
    dir('Trần giá thuê thấp hơn mức cân bằng, áp dụng 10 năm. So với không có trần thì sao?', [['Tiền thuê của người đang ở', 'down'], ['Số căn nhà cho thuê', 'down'], ['Số người tìm mà không ra nhà', 'up']], 'Người đang thuê được lợi, còn chủ nhà rút dần nên người tới sau khó tìm nhà.'),
    num('Cầu thuê nhà: 100 − 2P nghìn căn. Ngày đầu có đúng 60 nghìn căn. Đặt trần P = 15 (trăm $). Thiếu bao nhiêu nghìn căn?', rentCap(15, 0).gap, 'nghìn căn', 'Người muốn thuê: 100 − 30 = 70. Có 60.'),
    num('Lái xe mất 20 + 4x phút, x là số nghìn xe. Đi tàu mất 40 phút. Có 10 nghìn người, ai cũng chọn cách nhanh hơn. Cuối cùng có bao nhiêu nghìn xe trên đường?', commute(1, 40).cars, 'nghìn xe', '20 + 4x = 40 → x = 5. Lúc đó đi cách nào cũng 40 phút.'),
    num('Mở rộng con đường đó: giờ lái xe chỉ mất 20 + 2x phút. Tàu vẫn 40 phút, vẫn 10 nghìn người. Khi mọi người đổi xong, lái xe mất bao nhiêu phút?', 20 + 2 * 10, 'phút', '20 + 2x = 40 → x = 10: mọi người bỏ tàu, và lái xe vẫn mất 40 phút.'),
    dir('Tàu chạy nhanh hơn trước, con đường không đổi. Khi mọi người đổi xong thì sao?', [['Số người đi tàu', 'up'], ['Số xe trên đường', 'down'], ['Thời gian lái xe', 'down']], 'Người lái xe chuyển sang tàu cho tới khi hai cách lại mất thời gian như nhau, ở mức thấp hơn trước.'),
    mcq('Nhà trẻ phạt tiền đón muộn, số người đón muộn tăng. Lời giải thích nào hợp nhất?', 'Phụ huynh coi tiền phạt là giá mua thêm giờ, nên hết ngại', ['Phụ huynh không biết là có tiền phạt nên cứ đón muộn', 'Tiền phạt cao tới mức phụ huynh phải làm thêm giờ để trả', 'Phụ huynh muốn góp thêm tiền để nhà trẻ hoạt động tốt hơn'], 'Tiền phạt thay sự áy náy bằng một cái giá, mà giá này lại rẻ. Phạt thật cao thì kết quả có thể khác.'),
    mcq('Một nông dân nghèo không mua phân bón dù nó làm lời trung bình 30%. Trước khi nói ông thiếu hiểu biết, nên hỏi gì?', 'Năm xấu nhất ông mất bao nhiêu, và có chịu nổi không?', ['Trung bình của cả vùng là 30% hay chỉ có 25%?', 'Hàng xóm có thấy ông là người lười biếng không?', 'Nhà sản xuất phân bón lời bao nhiêu mỗi bao?'], 'Trung bình 30% có thể kèm năm mất trắng. Với người không có gì dự phòng, từ chối là hợp lý.'),
    multi('Luật mới: đi làm bằng xe chở từ 3 người trở lên thì miễn phí cầu đường $5. Phản ứng nào dễ đoán trước?', ['Có người đón thêm khách lạ ở đầu cầu cho đủ ba người', 'Có người rủ đồng nghiệp đi chung xe'], ['Số xe qua cầu tăng gấp ba lần ngay tuần đầu', 'Người đi một mình qua cầu nhiều hơn để ủng hộ luật'], 'Ai có lợi khi đổi thì đổi: tìm thêm người đi cùng. Đi một mình không được lợi gì hơn trước.'),
    mcq('“Trần giá thuê có hệ quả ngoài ý muốn, vậy phải bỏ.” Câu này còn thiếu gì?', 'So phần người đang thuê được với phần người khác mất', ['Bằng chứng rằng luật này có hệ quả ngoài ý muốn', 'Một ví dụ về luật không có hệ quả nào', 'Tên người đã viết ra luật và lý do của họ'], 'Luật nào cũng có hệ quả phụ. Phải cân được và mất, rồi so với cách khác, ví dụ trợ cấp tiền thuê.'),
  ],
  study: { title: 'Phí túi nhựa', story: 'Một thành phố giả định thu 10 xu mỗi túi nhựa. Trước đó dân dùng 100 triệu túi mỗi năm. Sau khi có phí còn 40 triệu. Nhưng nhiều người từng dùng lại túi cũ để lót thùng rác, nay phải mua túi rác: thêm 12 triệu túi rác, mỗi túi nặng gấp 3 túi nhựa thường.', steps: [
    num('Số túi nhựa đi chợ giảm bao nhiêu phần trăm?', 60, '%', '(100 − 40) ÷ 100.'),
    num('Tính theo cân nặng, 12 triệu túi rác bằng bao nhiêu triệu túi đi chợ?', 12 * 3, 'triệu túi', '12 × 3.'),
    num('Vậy lượng nhựa thật sự giảm bao nhiêu phần trăm so với lúc đầu?', 60 - 36, '%', 'Giảm 60, tăng lại 36, còn 24 trên 100.'),
    mcq('Báo viết: “Phí túi nhựa cắt 60% rác nhựa.” Sửa câu này sao cho đúng?', 'Phí cắt 60% túi đi chợ, còn lượng nhựa giảm khoảng 24%', ['Phí không có tác dụng gì, vì dân lại đi mua túi rác', 'Phí cắt 60% rác nhựa, nhưng chỉ đúng được trong năm đầu tiên', 'Phí làm rác nhựa tăng, vì túi rác nặng gấp ba'], 'Phải trừ phần thay thế. Tác dụng nhỏ hơn quảng cáo nhưng không phải bằng 0.'),
    mcq('Hội đồng bàn có nên nâng phí lên 15 xu. Câu hỏi cận biên đúng là gì?', 'Tăng từ 10 lên 15 xu thì lợi và phiền thêm bao nhiêu?', ['Trung bình mỗi túi nhựa trước nay hại bao nhiêu?', 'Từ khi có nhựa tới giờ đã thải ra bao nhiêu túi?', 'Có thành phố nào không dùng túi nhựa nào không?'], 'Nâng mức phí là chuyện của bước kế tiếp: so phần được thêm với phần mất thêm.'),
  ] },
  terms: [
    ['Tư duy cận biên', 'Marginal thinking', 'Quyết định dựa trên bước kế tiếp, không phải trung bình.'],
    ['Động lực', 'Incentive', 'Thứ làm một lựa chọn trở nên đáng hoặc kém đáng hơn.'],
    ['Hệ quả ngoài ý muốn', 'Unintended consequence', 'Kết quả người làm luật không định tạo ra, thường do người ta phản ứng.'],
    ['Cân bằng', 'Equilibrium', 'Trạng thái không ai còn lợi gì khi tự mình đổi.'],
    ['Lựa chọn mặc định', 'Default option', 'Điều xảy ra nếu bạn không làm gì cả.'],
  ],
});
