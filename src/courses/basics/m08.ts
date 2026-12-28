import { defineModule, dir, f, lab, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { solve2 } from './model';

export default defineModule({
  id: 8, title: 'Hai phương trình, hai ẩn', refs: 'Warwick Refresher 1.3: hệ phương trình bậc nhất, phép thế, phép khử',
  goal: 'Tìm hai con số chưa biết cùng lúc, như giá và lượng cân bằng.',
  lessons: [
    { title: 'Một manh mối chưa đủ', idea: 'Hai số chưa biết thì cần hai thông tin khác nhau.', blocks: [
      p('2 cà phê và 1 bánh hết $11. Cà phê bao nhiêu? Chưa biết được: có thể cà phê $4, bánh $3, cũng có thể cà phê $3, bánh $5. Mỗi khả năng là một điểm trên một đường thẳng.'),
      p('Thêm hoá đơn thứ hai: 1 cà phê và 1 bánh hết $7. Giờ chỉ còn một cặp giá khớp cả hai hoá đơn. Trên đồ thị, đó là **chỗ hai đường cắt nhau**.'),
      p('Hai phương trình phải đúng cùng lúc gọi là **hệ phương trình**. Mỗi số chưa biết gọi là một **ẩn**.'),
      lab('gym'),
    ] },
    { title: 'Cách thế: thay chữ này bằng chữ kia', idea: 'Viết một ẩn theo ẩn kia, rồi thay vào phương trình còn lại.', blocks: [
      p('Hoá đơn 1: 2c + b = 11. Hoá đơn 2: c + b = 7. Chữ c là giá cà phê, b là giá bánh.'),
      steps('Giải bằng phép thế', 'Từ hoá đơn 2: b = 7 − c.', 'Thay vào hoá đơn 1: 2c + (7 − c) = 11. Giờ chỉ còn một ẩn.', 'Gom: c + 7 = 11, nên **c = 4**.', 'Quay lại b = 7 − c: **b = 3**.', 'Thử vào **cả hai**: 2 × 4 + 3 = 11 và 4 + 3 = 7. Đúng.'),
      p('Hãy thế khi có một chữ đứng trơ một mình, không có số đi kèm. Khi đó không sinh ra phân số.'),
      warn('Phải bọc phần thay vào trong ngoặc. Với 5x − 2y = 4 và y = x − 1, viết 5x − 2(x − 1) = 4, không phải 5x − 2x − 1 = 4.'),
    ] },
    { title: 'Cách khử: trừ hai phương trình', idea: 'Trừ hai hoá đơn cho nhau để một món biến mất.', blocks: [
      p('Hoá đơn 1 hơn hoá đơn 2 đúng một ly cà phê, và hơn đúng 11 − 7 = $4. Vậy cà phê giá $4. Bạn vừa trừ hai phương trình, và chữ b biến mất.'),
      p('Khi chưa có chữ nào khớp số lượng thì nhân cả một phương trình lên trước. Mua gấp đôi mọi thứ thì trả gấp đôi, nên phương trình vẫn đúng.'),
      steps('Giải 3x + 2y = 19 và 2x + 5y = 20', 'Muốn x khớp nhau: nhân phương trình đầu với 2, phương trình sau với 3.', 'Được 6x + 4y = 38 và 6x + 15y = 60.', 'Lấy dưới trừ trên: 11y = 22, nên **y = 2**.', 'Thay vào phương trình đầu: 3x + 4 = 19, nên **x = 5**.', 'Thử vào phương trình sau: 10 + 10 = 20. Đúng.'),
      warn('Nhân thì nhân **cả** vế phải. Trừ thì trừ **từng** hạng tử, coi chừng dấu: 4y − (−3y) = 7y.'),
      p('Hai hạng tử ngược dấu thì **cộng** hai phương trình cho gọn. Với x + y = 9 và x − y = 1, cộng lại thì y và −y triệt tiêu, còn 2x = 10. Vậy x = 5 và y = 4.'),
    ] },
    { title: 'Khi không có đáp án, hoặc quá nhiều', idea: 'Hai đường song song thì không gặp nhau. Hai đường trùng nhau thì gặp ở mọi điểm.', blocks: [
      pic('systems'),
      table(['Hệ', 'Khi giải thì ra', 'Kết luận'], ['x + y = 5 và x − y = 1', 'x = 3, y = 2', 'Một nghiệm'], ['x + y = 5 và x + y = 8', '0 = 3, vô lý', 'Không có nghiệm'], ['x + y = 5 và 2x + 2y = 10', '0 = 0, luôn đúng', 'Vô số nghiệm']),
      p('Trường hợp thứ ba xảy ra vì phương trình sau chỉ là phương trình đầu nhân đôi. Hoá đơn nhân đôi không cho thêm thông tin nào.'),
      p('Vậy "hai ẩn cần hai phương trình" phải hiểu là hai phương trình **thật sự khác nhau** và không mâu thuẫn.'),
    ] },
    { title: 'Giá cân bằng là một hệ phương trình', idea: 'Người mua cho một phương trình, người bán cho phương trình kia.', blocks: [
      p('Ở giá P, người mua muốn Q = 90 − 2P cái ghế, người bán muốn bán Q = P + 15 cái. Giá nào làm hai bên vừa khớp? Hai công thức cùng cho Q, nên cho chúng bằng nhau.'),
      steps('Tìm giá và lượng cân bằng', '90 − 2P = P + 15.', 'Cộng 2P hai bên, bớt 15 hai bên: 75 = 3P.', '**P = 25**.', 'Thay vào một trong hai công thức: Q = 25 + 15 = **40**.', 'Thử công thức kia: 90 − 50 = 40. Khớp.'),
      f('Lượng muốn mua = lượng muốn bán', 'Câu này biến một câu chuyện về chợ thành hệ hai phương trình.'),
      warn('Tìm ra P chưa phải là xong. Hệ có hai ẩn nên câu trả lời là **hai** con số.'),
    ] },
  ],
  quiz: [
    num('x + y = 12 và x − y = 4. x bằng mấy?', solve2(1, 1, 12, 1, -1, 4)[0], '', 'Cộng hai phương trình: 2x = 16.'),
    num('y = 2x và x + y = 21. x bằng mấy?', 21 / 3, '', 'Thay y: x + 2x = 21.'),
    num('y = x − 3 và 2x + y = 18. y bằng mấy?', solve2(-1, 1, -3, 2, 1, 18)[1], '', '2x + (x − 3) = 18 → x = 7 → y = 4. Câu hỏi là y, đừng dừng ở x.'),
    num('3x + y = 17 và x + y = 7. x bằng mấy?', solve2(3, 1, 17, 1, 1, 7)[0], '', 'Trừ hai phương trình: 2x = 10.'),
    num('2x + 3y = 16 và 4x − y = 4. y bằng mấy?', solve2(2, 3, 16, 4, -1, 4)[1], '', 'Nhân phương trình đầu với 2: 4x + 6y = 32. Trừ: 7y = 28. Coi chừng 6y − (−y) = 7y.'),
    num('5x + 2y = 24 và 3x + 4y = 20. x bằng mấy?', solve2(5, 2, 24, 3, 4, 20)[0], '', 'Nhân phương trình đầu với 2: 10x + 4y = 48. Trừ phương trình sau: 7x = 28.'),
    num('3 bút và 2 vở hết $13. 1 bút và 2 vở hết $7. Một cuốn vở giá bao nhiêu?', solve2(3, 2, 13, 1, 2, 7)[1], '$', 'Trừ: 2 bút hết $6, bút $3. Rồi 2 vở hết $4.'),
    num('Rạp bán 100 vé thu $860. Vé người lớn $10, vé trẻ em $6. Có mấy vé người lớn?', solve2(1, 1, 100, 10, 6, 860)[0], 'vé', 'Gọi a là số vé người lớn, t là số vé trẻ em: a + t = 100 và 10a + 6t = 860. Thay t = 100 − a: 4a = 260.'),
    num('Cầu Q = 60 − P, cung Q = 2P − 30. Giá cân bằng?', 30, '$', '60 − P = 2P − 30 → 90 = 3P.'),
    num('Cầu Q = 140 − 3P, cung Q = P + 20. Lượng cân bằng?', 30 + 20, 'đơn vị', '140 − 3P = P + 20 → P = 30, rồi Q = 30 + 20. Đừng trả lời 30, đó là giá.'),
    mcq('Hệ 2x + y = 6 và 4x + 2y = 15 có mấy nghiệm?', 'Không có nghiệm nào', ['Đúng một nghiệm', 'Vô số nghiệm', 'Đúng hai nghiệm'], 'Nhân đôi phương trình đầu: 4x + 2y = 12, không thể vừa bằng 12 vừa bằng 15. Hai đường song song.'),
    mcq('Trên đồ thị, nghiệm của hệ hai phương trình là gì?', 'Điểm hai đường cắt nhau', ['Chỗ mỗi đường cắt trục đứng', 'Vùng nằm giữa hai đường', 'Điểm cao nhất của hai đường'], 'Điểm nằm trên cả hai đường mới thoả cả hai phương trình.'),
    mcq('Thay y = x − 4 vào 7x − 3y = 20. Dòng nào đúng?', '7x − 3x + 12 = 20', ['7x − 3x − 4 = 20', '7x − 3x − 12 = 20', '7x − x − 4 = 20'], '−3(x − 4) = −3x + 12. Quên ngoặc hoặc quên đổi dấu là hai lỗi hay gặp nhất.'),
    multi('Cặp (x, y) = (2, 3) là nghiệm của hệ nào?', ['x + y = 5 và 3x − y = 3', 'y = x + 1 và 2x + y = 7'], ['x + y = 5 và x − y = 1', '2x + y = 7 và x + 2y = 7'], 'Phải thử cả hai phương trình. (2, 3) thoả x + y = 5 nhưng 2 − 3 = −1, và 2 + 6 = 8.'),
    num('Gộp hai loại cà phê: loại $8/kg và loại $14/kg, được 30 kg có giá $10/kg. Cần mấy kg loại $14?', solve2(1, 1, 30, 8, 14, 300)[1], 'kg', 'Gọi a, b là số kg loại $8 và $14: a + b = 30 và 8a + 14b = 30 × 10 = 300. Thay a = 30 − b: 240 + 6b = 300.'),
    dir('Quán A lấy phí vào cửa rẻ nhưng nước đắt. Quán B phí vào đắt nhưng nước rẻ. Hiện hai quán tốn bằng nhau ở 5 ly. Nếu quán B tăng phí vào cửa thì sao?', [['Số ly để hai quán bằng nhau', 'up'], ['Độ dốc đường chi phí của quán B', 'same']], 'Đường của B nhích lên, nên cắt đường A muộn hơn. Giá mỗi ly không đổi nên độ dốc giữ nguyên.'),
  ],
  study: { title: 'Xưởng gỗ xếp lịch', story: 'Xưởng có 60 giờ thợ và 38 tấm gỗ mỗi tuần. Một cái bàn cần 6 giờ và 3 tấm gỗ. Một cái ghế cần 2 giờ và 2 tấm gỗ. Chủ xưởng muốn dùng hết cả hai. Gọi x là số bàn, y là số ghế.', steps: [
    mcq('Phương trình nào nói về giờ thợ?', '6x + 2y = 60', ['6x + 3y = 60', '3x + 2y = 60', '8(x + y) = 60'], 'Mỗi bàn 6 giờ, mỗi ghế 2 giờ, tổng 60 giờ. 3x + 2y = 38 là phương trình về gỗ.'),
    num('Trừ phương trình gỗ 3x + 2y = 38 khỏi phương trình giờ. Làm mấy cái bàn? (2 chữ số lẻ)', solve2(6, 2, 60, 3, 2, 38)[0], 'bàn', '3x = 22, được 7,33. Dùng hết cả hai thì số bàn không tròn.', 0.05),
    num('Chủ xưởng mua thêm gỗ để có 42 tấm. Giờ làm được mấy cái bàn?', solve2(6, 2, 60, 3, 2, 42)[0], 'bàn', '3x = 60 − 42 = 18.'),
    num('Và mấy cái ghế?', solve2(6, 2, 60, 3, 2, 42)[1], 'ghế', '6 × 6 + 2y = 60 → 2y = 24.'),
    mcq('Có thêm gỗ mà số bàn giảm từ khoảng 7 xuống 6. Vì sao?', 'Gỗ thừa thì dồn sang ghế, thứ tốn gỗ hơn so với giờ thợ', ['Gỗ mới không đủ tốt để đóng bàn', 'Số giờ thợ cũng bị giảm đi', 'Tính sai, vì có thêm gỗ thì thứ gì cũng phải tăng'], 'Ghế dùng 1 tấm gỗ mỗi giờ thợ, bàn chỉ dùng nửa tấm. Muốn dùng hết gỗ thêm mà giờ thợ như cũ thì phải bớt bàn, làm ghế.'),
  ] },
  terms: [
    ['Hệ phương trình', 'System of equations', 'Nhiều phương trình phải đúng cùng lúc.'],
    ['Ẩn', 'Unknown', 'Con số đang đi tìm.'],
    ['Phép thế', 'Substitution', 'Thay một ẩn bằng biểu thức của ẩn kia.'],
    ['Phép khử', 'Elimination', 'Cộng hoặc trừ hai phương trình để một ẩn biến mất.'],
    ['Giao điểm', 'Intersection', 'Điểm nằm trên cả hai đường.'],
  ],
});
