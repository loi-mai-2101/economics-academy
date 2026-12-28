import { defineModule, ex, f, list, mcq, multi, num, p, pic, table, warn } from '../../dsl';

export default defineModule({
  id: 15, title: 'Kinh tế học hành vi', refs: 'MIT 14.01: bài 25 · CORE Econ: chương 3–4 (đọc thêm)',
  goal: 'Nhận ra lúc con người lệch khỏi mô hình lý trí và cách thiết kế lựa chọn tốt hơn.',
  lessons: [
    { title: 'Con người không phải máy tính', idea: 'Người thật lệch khỏi lý trí theo những kiểu lặp lại được.', blocks: [
      table(['Mô hình chuẩn', 'Người thật'], ['Tính mọi phương án', 'Dùng mẹo nhanh, chọn "đủ tốt"'], ['Kiên định theo thời gian', 'Hứa mai tập gym, mai lại hứa tiếp'], ['Chỉ lo cho mình', 'Quan tâm công bằng']),
      p('Mô hình chuẩn vẫn hữu ích. Kinh tế học hành vi **sửa thêm**, không vứt bỏ.'),
    ] },
    { title: 'Sợ mất và cách đóng khung', idea: 'Mất $100 đau hơn được $100 sướng.', blocks: [
      p('**Lý thuyết triển vọng** (Kahneman và Tversky, 1979): người ta đánh giá so với một **mốc**, không theo tổng tài sản.'),
      pic('prospect'),
      list('**Sợ mất mát**: khó bán cổ phiếu đang lỗ', '**Hiệu ứng sở hữu**: đồ của mình bỗng quý hơn', '**Đóng khung**: "90% sống sót" nghe hay hơn "10% tử vong"', '**Mỏ neo**: giá gạch bỏ $200 làm $120 có vẻ rẻ'),
    ] },
    { title: 'Thiên vị hiện tại', idea: 'Ta coi trọng hôm nay quá mức, nên kế hoạch hay vỡ.', blocks: [
      f('Giá trị = lợi ích hôm nay + β × lợi ích tương lai, với β < 1', 'β là sức nặng của tương lai trong đầu bạn. β = ½: lợi ích mai sau chỉ còn tính một nửa.'),
      ex('β = ½. Tập gym tốn 6 hôm nay, được 10 mai sau. Hôm nay: −6 + ½ × 10 = **−1**, nên bỏ. Lên kế hoạch cho tuần sau: ½ × (−6 + 10) = **+2**, nên hứa.'),
      p('Lối ra: **cam kết trước**, như tự trích tiết kiệm, đặt cọc, hẹn bạn cùng tập.'),
    ] },
    { title: 'Cú hích và sự công bằng', idea: 'Đổi cách bày lựa chọn có thể mạnh như đổi giá.', blocks: [
      p('**Cú hích** (nudge, Thaler và Sunstein): giữ nguyên quyền chọn, chỉ đổi mặc định hoặc cách trình bày.'),
      ex('Tự động đưa nhân viên vào quỹ hưu, ai không muốn thì rút ra. Số người tham gia tăng mạnh so với bắt tự đăng ký.'),
      p('**Trò chơi tối hậu thư**: A chia tiền, B từ chối thì cả hai trắng tay. Lý thuyết nói B nhận $1 cũng được. Thực tế B thường từ chối phần quá bất công.'),
      warn('Cú hích cũng có thể bị dùng để hại: nút huỷ gói giấu kỹ gọi là **dark pattern**.'),
    ] },
  ],
  quiz: [
    mcq('Bạn không chịu bán cổ phiếu lỗ dù biết còn xuống. Thiên lệch nào?', 'Sợ mất mát', ['Mỏ neo xã hội', 'Kẻ đi nhờ', 'Phát tín hiệu'], 'Bán là "chốt lỗ", đau hơn việc giữ rồi hi vọng.'),
    mcq('Người ta đòi $7 để bán chiếc cốc vừa được tặng, nhưng chỉ chịu trả $3 để mua cốc y hệt. Đây là?', 'Hiệu ứng sở hữu', ['Hiệu ứng thu nhập', 'Hàng Giffen', 'Thiên vị hiện tại'], 'Có rồi thì thấy quý hơn.'),
    num('β = ½. Dọn nhà tốn 8 hôm nay, lợi 12 trong tương lai. Giá trị nhìn từ hôm nay? (ghi cả dấu)', -8 + 0.5 * 12, '', '−8 + 6. Âm nên trì hoãn.'),
    num('Cũng việc đó, nếu lên lịch cho tháng sau thì giá trị nhìn từ hôm nay?', 0.5 * (12 - 8), '', '½ × (−8 + 12). Dương nên bạn hứa sẽ làm.'),
    mcq('Đâu là cú hích?', 'Đặt trái cây ngang tầm mắt ở căng tin', ['Cấm bán nước ngọt', 'Đánh thuế đường', 'Phạt tiền người chọn món nhiều chất béo'], 'Vẫn chọn được mọi thứ, giá không đổi, chỉ đổi cách bày.'),
    mcq('Trong trò tối hậu thư, B từ chối $1 trên $100. Điều này cho thấy?', 'B coi trọng công bằng, không chỉ tiền', ['B không hiểu luật chơi nên chọn nhầm', 'B ghét rủi ro', 'B có chi phí chìm'], 'B chịu mất $1 để phạt cách chia bất công.'),
    multi('Đâu là công cụ cam kết trước?', ['Gửi tiết kiệm bị phạt nếu rút sớm', 'Đưa bạn giữ $100, bỏ tập thì mất'], ['Mua vé số mỗi tuần', 'Bật thông báo giảm giá'], 'Cả hai cách đều làm bản thân ngày mai khó đổi ý.'),
    mcq('Hai cách nói: "phí quẹt thẻ 3%" và "giảm 3% khi trả tiền mặt". Tiền như nhau nhưng phản ứng khác nhau vì?', 'Một bên nghe như mất, một bên như được', ['Người dùng thẻ thường giàu hơn người khác', 'Tiền mặt không có lạm phát', 'Chi phí biên khác nhau'], 'Đóng khung quanh mốc so sánh khác nhau.'),
    mcq('Áo ghi giá gốc $200, giảm còn $90. Bạn thấy hời dù chưa so với tiệm khác. Con số $200 đóng vai trò gì?', 'Mỏ neo kéo cảm giác về giá', ['Chi phí chìm của cửa hàng', 'Công cụ cam kết trước', 'Mốc giá trần của thị trường'], 'Con số thấy đầu tiên thành mốc so sánh, dù nó có thể chẳng nói lên điều gì.'),
  ],
  study: { title: 'Thiết kế quỹ hưu cho nhân viên', story: 'Công ty có 1.000 nhân viên. Khi phải tự đăng ký, 40% tham gia quỹ hưu. Khi mặc định tham gia (được rút ra), 85% tham gia. Đây là số giả định để luyện tập.', steps: [
    num('Thêm bao nhiêu người tham gia nhờ đổi mặc định?', 1000 * (0.85 - 0.4), 'người', '850 − 400.'),
    mcq('Vì sao đổi mặc định có tác dụng dù quyền chọn không đổi?', 'Người ta ngại thao tác và hay trì hoãn', ['Lãi suất của quỹ cao hơn khi là mặc định', 'Nhân viên bị ép', 'Lương tăng lên'], 'Quán tính và thiên vị hiện tại giữ người ta ở lại phương án có sẵn.'),
    mcq('Nhân viên vẫn tiết kiệm quá ít vì thấy lương giảm ngay. Cách nào hợp tâm lý nhất?', 'Tự tăng mức đóng mỗi khi được tăng lương', ['Bắt mọi người đóng gấp đôi ngay từ hôm nay', 'Gửi thêm tờ rơi giải thích', 'Phạt người đóng ít'], 'Lương nhận về không bao giờ giảm nên không kích hoạt nỗi sợ mất mát. Đây là ý tưởng "Save More Tomorrow" của Thaler và Benartzi.'),
    mcq('Khi nào cú hích này đáng lo về đạo đức?', 'Khi mặc định có lợi cho công ty, hại nhân viên', ['Khi có người chọn rút ra', 'Khi nó tốn ít tiền', 'Khi nhân viên biết về nó'], 'Cú hích tốt phải minh bạch, dễ từ chối và vì lợi ích người chọn.'),
  ] },
  terms: [
    ['Sợ mất mát', 'Loss aversion', 'Mất đau hơn được sướng, cùng một số tiền.'],
    ['Đóng khung', 'Framing', 'Cách trình bày làm đổi lựa chọn.'],
    ['Thiên vị hiện tại', 'Present bias', 'Coi trọng quá mức lợi ích ngay lúc này.'],
    ['Cam kết trước', 'Commitment device', 'Tự trói tay mình để giữ kế hoạch.'],
    ['Cú hích', 'Nudge', 'Đổi cách bày lựa chọn mà không cấm hay đổi giá đáng kể.'],
  ],
});
