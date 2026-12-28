import { defineModule, dir, ex, f, lab, list, mcq, multi, num, p, pic, table, warn } from './dsl';
import { midpoint } from '../engine/econ';

export default defineModule({
  id: 3, title: 'Độ co giãn', refs: 'MIT 14.01: bài 1, 4 · CORE Econ: chương 7',
  goal: 'Biết tăng giá thì thu thêm hay mất bớt tiền.',
  lessons: [
    { title: 'Co giãn của cầu theo giá', idea: 'Đo xem người mua nhạy với giá tới mức nào.', blocks: [
      f('E = % thay đổi lượng ÷ % thay đổi giá', 'Giá tăng thì lượng giảm nên E luôn âm. Cho gọn, ta bỏ dấu trừ và viết |E|.'),
      ex('Giá tăng 10%, lượng mua giảm 20% → |E| = 20 ÷ 10 = **2**.'),
      pic('slopes'),
      table(['|E|', 'Tên', 'Ví dụ thường gặp'], ['Vô cùng', 'Co giãn hoàn toàn, cầu nằm ngang', 'Lúa mì của một nông dân: đắt hơn một xu là không ai mua'], ['> 1', 'Co giãn', 'Một hãng bánh quy cụ thể'], ['= 1', 'Co giãn đơn vị', '—'], ['< 1', 'Ít co giãn', 'Insulin, xăng trong ngắn hạn'], ['= 0', 'Hoàn toàn không co giãn, cầu thẳng đứng', 'Hiếm khi có thật']),
    ] },
    { title: 'Cách tính trung điểm', idea: 'Lấy mốc ở giữa thì tính xuôi hay ngược đều ra một số.', blocks: [
      p('Từ 4 lên 6 là tăng 50%, nhưng từ 6 về 4 chỉ là giảm 33%. Cùng một quãng mà hai con số. Lấy mốc ở giữa (5) thì hết lệch.'),
      f('E = [ΔQ ÷ Q trung bình] ÷ [ΔP ÷ P trung bình]'),
      ex('Giá từ 4 lên 6, lượng từ 120 xuống 80. ΔQ/Q = −40/100, ΔP/P = 2/5. E = −0,4 ÷ 0,4 = **−1**.'),
      warn('Độ co giãn **không phải** độ dốc. Trên một đường cầu thẳng, độ dốc không đổi nhưng độ co giãn đổi ở từng điểm.'),
    ] },
    { title: 'Co giãn và doanh thu', idea: 'Tăng giá có lợi hay không là do khách dễ bỏ bạn hay khó bỏ bạn.', blocks: [
      p('Tăng giá thì mỗi món thu nhiều hơn, nhưng bán được ít đi. Khách khó bỏ: bạn thu thêm. Khách dễ bỏ: bạn hụt tiền.'),
      lab('elasticity'),
      table(['Cầu', 'Tăng giá', 'Giảm giá'], ['Co giãn |E| > 1', 'Doanh thu ▼', 'Doanh thu ▲'], ['Ít co giãn |E| < 1', 'Doanh thu ▲', 'Doanh thu ▼']),
    ] },
    { title: 'Điều gì quyết định độ co giãn', idea: 'Càng dễ thay thế, cầu càng co giãn.', blocks: [
      list('**Nhiều món thay thế** → co giãn hơn', '**Xa xỉ** co giãn hơn **thiết yếu**', '**Chiếm phần lớn thu nhập** → co giãn hơn', '**Thời gian dài** → co giãn hơn: xăng đắt lâu thì người ta đổi xe'),
      table(['Loại co giãn', 'Công thức', 'Dấu cho biết'], ['Theo thu nhập', '%ΔQ ÷ %Δthu nhập', 'Dương: hàng thông thường. Âm: hàng thứ cấp'], ['Chéo', '%ΔQ của A ÷ %ΔP của B', 'Dương: thay thế. Âm: bổ sung'], ['Của cung', '%ΔQs ÷ %ΔP', 'Lớn: người bán tăng sản lượng dễ']),
    ] },
  ],
  quiz: [
    num('Giá vé tăng 5%, lượng khách giảm 15%. |E| bằng?', 15 / 5, '', '15 ÷ 5.'),
    num('Dùng trung điểm: giá từ 8 lên 12, lượng từ 110 xuống 90. |E| bằng?', Math.abs(midpoint(110, 90, 8, 12)), '', 'ΔQ/Q = 20/100 = 0,2; ΔP/P = 4/10 = 0,4; 0,2 ÷ 0,4.'),
    dir('Cầu ít co giãn. Hãng tăng giá thì sao?', [['Lượng bán', 'down'], ['Doanh thu', 'up']], 'Lượng giảm ít hơn mức tăng giá, nên doanh thu tăng.'),
    dir('Cầu co giãn. Cửa hàng giảm giá thì sao?', [['Lượng bán', 'up'], ['Doanh thu', 'up']], 'Lượng tăng nhiều hơn mức giảm giá.'),
    mcq('Cầu của mặt hàng nào co giãn nhất?', 'Một thương hiệu nước suối', ['Nước uống nói chung', 'Đồ uống nói chung', 'Insulin cho người tiểu đường'], 'Định nghĩa càng hẹp, càng nhiều món thay thế.'),
    mcq('Giá xăng tăng mạnh. So với tháng đầu, sau 5 năm cầu xăng sẽ thế nào?', 'Co giãn hơn', ['Ít co giãn hơn', 'Co giãn y như cũ', 'Không còn dốc xuống'], 'Có thời gian đổi xe, chuyển nhà, dùng phương tiện khác.'),
    num('Thu nhập tăng 10%, lượng mua đồ cũ giảm 4%. Co giãn theo thu nhập bằng? (ghi cả dấu)', -4 / 10, '', '−4 ÷ 10. Âm nghĩa là hàng thứ cấp.'),
    mcq('Giá bơ tăng 10% làm lượng mua bơ thực vật tăng 8%. Hai món này là gì?', 'Hàng thay thế, co giãn chéo 0,8', ['Hàng bổ sung, co giãn chéo 0,8', 'Hàng thay thế, co giãn chéo −0,8', 'Hàng thứ cấp, co giãn chéo 1,25'], '8 ÷ 10 = +0,8. Dấu dương là thay thế.'),
    multi('Điều nào làm cầu ít co giãn hơn?', ['Ít món thay thế', 'Là hàng thiết yếu'], ['Chiếm phần lớn thu nhập', 'Người mua có nhiều thời gian xoay xở'], 'Khó thay, khó bỏ thì người mua ít nhạy với giá.'),
    mcq('Đi xuống dọc một đường cầu thẳng (giá giảm dần), |E| thay đổi ra sao?', 'Giảm dần từ rất lớn về 0', ['Tăng dần từ 0 lên rất lớn', 'Luôn bằng độ dốc', 'Luôn bằng 1'], 'Phía trên: giá cao, lượng ít nên |E| lớn. Phía dưới ngược lại. Ở chính giữa |E| = 1.'),
    mcq('Giá thuê phòng khách sạn tăng gấp đôi trong tuần lễ hội, số phòng gần như không tăng. Vì sao?', 'Cung ngắn hạn ít co giãn', ['Cầu ngắn hạn co giãn hoàn toàn', 'Khách sạn không muốn kiếm lời', 'Phòng khách sạn là hàng thứ cấp'], 'Không xây kịp phòng mới trong một tuần. Sau vài năm thì cung co giãn hơn.'),
  ],
  study: { title: 'Tàu điện có nên tăng vé?', story: 'Thành phố định tăng vé tàu điện từ $2 lên $3. Hiện có 90 nghìn lượt/ngày. Dự báo sau khi tăng còn 70 nghìn lượt.', steps: [
    num('Doanh thu mỗi ngày hiện tại (nghìn $)?', 2 * 90, 'nghìn $', '2 × 90.'),
    num('Doanh thu sau khi tăng (nghìn $)?', 3 * 70, 'nghìn $', '3 × 70.'),
    num('|E| theo trung điểm?', Math.abs(midpoint(90, 70, 2, 3)), '', 'ΔQ/Q = 20/80 = 0,25; ΔP/P = 1/2,5 = 0,4; 0,25 ÷ 0,4 = 0,625.', 0.01),
    mcq('Sau vài năm, nhiều người mua xe đạp điện. Doanh thu từ vé cao có thể ra sao?', 'Giảm, vì cầu co giãn hơn theo thời gian', ['Tăng thêm, vì giá vẫn cao', 'Không đổi, vì giá không đổi', 'Tăng, vì cầu ít co giãn hơn theo thời gian'], 'Dài hạn có thêm lựa chọn thay thế, khách bỏ đi nhiều hơn.'),
  ] },
  terms: [
    ['Độ co giãn của cầu theo giá', 'Price elasticity of demand', '% thay đổi lượng cầu khi giá đổi 1%.'],
    ['Phương pháp trung điểm', 'Midpoint method', 'Tính % so với giá trị trung bình của hai điểm.'],
    ['Co giãn theo thu nhập', 'Income elasticity', '% thay đổi lượng cầu khi thu nhập đổi 1%.'],
    ['Co giãn chéo', 'Cross-price elasticity', '% thay đổi lượng cầu món này khi giá món kia đổi 1%.'],
    ['Doanh thu', 'Total revenue (TR)', 'Giá nhân lượng bán.'],
  ],
});
