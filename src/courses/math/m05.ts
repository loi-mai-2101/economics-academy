import { defineModule, dir, ex, flow, lab, m, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { ben, cubic } from './model';

export default defineModule({
  id: 5, title: 'Tối ưu một biến', refs: 'MIT 18.01 (2006): buổi 10–11 · LSE MA108: điểm dừng và tối ưu',
  goal: 'Tìm được mức làm tốt nhất và chứng minh được nó là tốt nhất.',
  lessons: [
    { title: 'Ở đỉnh thì đường nằm ngang', idea: 'Còn dốc lên thì cứ đi tiếp. Hết dốc thì bạn đang ở đỉnh.', blocks: [
      p('Mỗi tuần Ben nên đóng mấy cái bàn? Làm thêm thì thu thêm (MR) và tốn thêm (MC). Còn thu nhiều hơn tốn thì làm tiếp. Lãi lớn nhất ở chỗ hai bên vừa bằng nhau.'),
      lab('profit'),
      steps('Tính tay', 'Lãi π(Q) = doanh thu − chi phí = (200Q − 10Q²) − (100 + 40Q + 10Q²).', 'Gọn lại: π(Q) = 160Q − 20Q² − 100.', "Đạo hàm: `π'(Q) = 160 - 40Q`.", 'Cho bằng 0: 160 = 40Q, được **Q = 4**.', 'Lãi: 640 − 320 − 100 = **$220** mỗi tuần.'),
      m("π'(Q) = 0 \\iff MR = MC", 'Đây là **điều kiện bậc nhất**. Điểm thoả nó gọi là **điểm dừng**.'),
      p('Để ý số 100 tiền thuê đã biến mất khi lấy đạo hàm. Tiền thuê không ảnh hưởng tới việc **làm bao nhiêu**, chỉ ảnh hưởng tới việc có lãi hay không.'),
    ] },
    { title: 'Đáy cũng nằm ngang', idea: 'Độ dốc bằng 0 chưa đủ. Phải xem độ dốc đang giảm hay đang tăng.', blocks: [
      p('Đứng ở đáy thung lũng, đất dưới chân cũng phẳng. Muốn phân biệt đỉnh với đáy, xem độ dốc **trước và sau** điểm đó. Đi qua đỉnh: dốc từ dương sang âm, tức là độ dốc **giảm**. Đi qua đáy thì ngược lại.'),
      pic('concave'),
      p("Độ dốc đang tăng hay giảm? Đó là đạo hàm của đạo hàm, gọi là **đạo hàm bậc hai**, viết `f''(x)`."),
      table(["Tại điểm có `f'(x) = 0`", 'Kết luận'], ["`f''(x) < 0`", 'Đỉnh (cực đại)'], ["`f''(x) > 0`", 'Đáy (cực tiểu)'], ["`f''(x) = 0`", 'Chưa biết, phải xem thêm hai bên']),
      ex("Lãi của Ben: `π'(Q) = 160 - 40Q`, nên `π''(Q) = -40`. Âm, vậy Q = 4 đúng là **đỉnh**."),
      warn("`f'' < 0` không có nghĩa là hàm đang đi xuống. Nó nghĩa là **độ dốc** đang giảm: hàm có thể vẫn đi lên, chỉ là lên chậm dần."),
    ] },
    { title: 'Hàm lõm và hàm lồi', idea: 'Nếu đường cong lõm ở mọi nơi, điểm dừng duy nhất chắc chắn là đỉnh cao nhất.', blocks: [
      p("**Hàm lõm** có hình vòm: `f'' \\le 0` ở mọi nơi. **Hàm lồi** có hình bát: `f'' \\ge 0` ở mọi nơi. Với hàm vòm, một khi đã đi xuống thì không bao giờ lên lại. Vì vậy hết dốc là tới đỉnh thật."),
      table(['Trong kinh tế', 'Hình', 'Nghĩa'], ['Hữu dụng `U = \\sqrt{x}`', 'Lõm', 'Món sau vui ít hơn món trước'], ['Sản lượng theo số thợ', 'Lõm', 'Thợ sau làm thêm được ít hơn'], ['Chi phí 40Q + 10Q²', 'Lồi', 'Đơn vị sau tốn hơn đơn vị trước']),
      p('Doanh thu lõm trừ đi chi phí lồi thì ra lãi lõm. Nhà kinh tế hay giả định như vậy chính vì nó bảo đảm bài toán có một đỉnh rõ ràng.'),
      steps("Kiểm tra U = √x có lõm không", "`U' = \\frac{1}{2}x^{-1/2}`, luôn dương: có thêm thì vui thêm.", "`U'' = -\\frac{1}{4}x^{-3/2}`, luôn âm: vui thêm mỗi lúc một ít.", 'Vậy hàm **tăng và lõm**.'),
      warn('Chữ "lồi" và "lõm" trong tiếng Việt chưa thống nhất: có tài liệu gọi hình vòm là lồi. Khoá này luôn dùng **lõm** cho hình vòm (concave) và **lồi** cho hình bát (convex). Gặp tài liệu khác, hãy nhìn hình hoặc dấu của đạo hàm bậc hai.'),
    ] },
    { title: 'Nhiều điểm dừng và điểm ở mép', idea: 'Đỉnh cao nhất có thể là một trong nhiều đỉnh, hoặc nằm ngay ở mép.', blocks: [
      p('Một xưởng bán với giá $15, chi phí biến đổi `Q^3 - 9Q^2 + 30Q`. Ban đầu làm càng nhiều càng rẻ, sau đó quá tải nên đắt dần. Cho độ dốc bằng 0 thì được **hai** đáp số.'),
      steps('Tìm chỗ độ dốc của lãi bằng 0', 'Giá trừ chi phí biên: `15 - (3Q^2 - 18Q + 30) = 0`.', 'Gọn lại: `3Q^2 - 18Q + 15 = 0`. Chia cho 3: `Q^2 - 6Q + 5 = 0`.', 'Tách: (Q − 1)(Q − 5) = 0, nên Q = 1 hoặc Q = 5.', 'Đạo hàm bậc hai của lãi: 18 − 6Q. Tại Q = 1 là +12: **đáy**. Tại Q = 5 là −12: **đỉnh**.', 'Lãi trước chi phí cố định: tại Q = 1 là −$7, tại Q = 5 là +$25.'),
      lab('cubic'),
      p('Còn một ứng viên nữa: **mép** Q = 0, tức là không làm. Sản lượng không thể âm, nên ở mép đường cong không cần nằm ngang. Giá $9 thì đỉnh bên trong vẫn lỗ, nên Q = 0 mới là tốt nhất.'),
      warn('So đủ mọi ứng viên: các điểm dừng **và** hai mép. Đỉnh chỉ cao hơn các điểm sát quanh nó là cực đại **địa phương**. Điểm cao hơn tất cả là cực đại **toàn cục**.'),
    ] },
    { title: 'Bốn bước cho mọi bài tối ưu', idea: 'Viết mục tiêu theo một biến, cho độ dốc bằng 0, thử bậc hai, rồi so với mép.', blocks: [
      flow(['doc', 'Viết mục tiêu', 'theo một biến'], ['target', 'Cho đạo hàm = 0', 'tìm điểm dừng'], ['check', 'Xem bậc hai', 'đỉnh hay đáy'], ['scale', 'So với mép', 'chọn tốt nhất']),
      steps('Quán của Anna dùng 1.200 bao cà phê mỗi năm. Mỗi lần đặt nên mua mấy bao?', 'Mỗi lần đặt tốn $12 tiền giao. Đặt x bao một lần thì phải đặt 1.200/x lần, tốn 12 × 1.200/x = 14.400/x.', 'Giữ một bao trong kho cả năm tốn $2. Trong kho trung bình có x/2 bao, tốn 2 × x/2 = x.', '**Bước 1.** Mục tiêu: `T(x) = \\frac{14400}{x} + x`, càng nhỏ càng tốt.', "**Bước 2.** `T'(x) = -\\frac{14400}{x^2} + 1 = 0`, nên `x^2 = 14400`, x = **120**.", "**Bước 3.** `T''(x) = \\frac{28800}{x^3} > 0`: hình bát, đây là đáy.", '**Bước 4.** x gần 0 hay x rất lớn thì chi phí đều vọt lên. Vậy 120 bao, tốn 120 + 120 = **$240** mỗi năm.'),
      p('Ở mức tốt nhất, tiền giao đúng bằng tiền kho. Đặt nhiều lần hơn thì tốn giao, đặt ít lần hơn thì tốn kho.'),
    ] },
    { title: 'Hoàn cảnh đổi, lựa chọn tốt nhất đổi theo', idea: 'Để hoàn cảnh ở dạng chữ, bạn giải một lần và dùng cho mọi trường hợp.', blocks: [
      p('Nhà nước thu T đô trên mỗi bàn Ben bán. Ben sẽ đóng mấy bàn? Thay vì giải riêng cho từng mức thuế, cứ để T là chữ.'),
      steps('Giải với T', 'Lãi: 160Q − 20Q² − 100 − TQ.', "Đạo hàm bằng 0: `160 - 40Q - T = 0`.", 'Vậy `Q^*(T) = \\frac{160 - T}{40}`. Dấu sao nghĩa là "mức tốt nhất".', 'Đạo hàm theo T: −1/40. Thuế thêm $40 thì Ben bớt một bàn.'),
      steps('Nhà nước nên thu bao nhiêu để được nhiều tiền nhất?', 'Tiền thuế = T × Q* = `\\frac{160T - T^2}{40}`.', 'Đạo hàm bằng 0: 160 − 2T = 0, nên T = **$80**.', 'Khi đó Ben đóng 2 bàn, nhà nước thu $160. Thu cao hơn $80 thì tiền thuế lại **giảm**.', 'Nhớ so với mép: ở mức thuế này Ben lỗ $20 sau khi trả tiền thuê. Tuần này đã lỡ thuê thì vẫn làm, nhưng kéo dài thì anh sẽ đóng xưởng.'),
      p('Cách làm này gọi là **tĩnh so sánh**: so lựa chọn tốt nhất trước và sau khi hoàn cảnh đổi. Phần lớn dự đoán của kinh tế học được làm như vậy.'),
    ] },
  ],
  quiz: [
    num('Lãi π(Q) = 80Q − 2Q² − 300. Sản lượng nào lãi nhất?', 80 / 4, 'đơn vị', "π' = 80 − 4Q = 0."),
    num('Lãi π(Q) = 80Q − 2Q² − 300 lớn nhất tại Q = 20. Lãi lớn nhất là bao nhiêu?', 80 * 20 - 2 * 400 - 300, '$', '1.600 − 800 − 300.'),
    mcq('Tiền thuê của Ben tăng $50/tuần nhưng anh vẫn có lãi. Số bàn tốt nhất thay đổi thế nào?', 'Không đổi, vì MR và MC đều không đổi', ['Tăng, để bù lại phần tiền thuê', 'Giảm, vì chi phí bình quân đã tăng', 'Tăng đúng bằng 50 chia cho giá bán'], 'Hằng số biến mất khi lấy đạo hàm. Ben lãi ít đi $50, nhưng 4 bàn vẫn là tốt nhất.'),
    mcq("Tại x = 3 có `f'(3) = 0` và `f''(3) = 5`. Đây là gì?", 'Một đáy địa phương', ['Một đỉnh địa phương', 'Một điểm mà hàm có giá trị 5', 'Chưa thể kết luận gì'], 'Đạo hàm bậc hai dương: dốc đang tăng, từ âm sang dương, nên là đáy.'),
    multi('Hàm nào lõm với mọi x > 0?', ['`\\ln x`', '`\\sqrt{x}`'], ['`x^2`', '`e^x`'], 'Hai hàm đầu tăng chậm dần. Hai hàm sau tăng nhanh dần nên lồi.'),
    num("`f(x) = x^3 - 12x`. Điểm dừng dương nằm ở x bằng bao nhiêu?", 2, '', "3x² − 12 = 0, x² = 4. Có f'' = 6x > 0 nên đó là đáy."),
    num('Xưởng ở bài "Nhiều điểm dừng" có chi phí `Q^3 - 9Q^2 + 30Q`, bán giá $15. Lãi trước chi phí cố định tại Q = 4?', cubic.profit(15, 4), '$', '60 − (64 − 144 + 120) = 60 − 40.'),
    mcq('Đạo hàm của lãi âm tại mọi Q > 0. Nên làm gì?', 'Chọn mép Q = 0, không sản xuất', ['Tìm chỗ đạo hàm bằng 0', 'Sản xuất càng nhiều càng tốt', 'Chọn mức mà đạo hàm bậc hai bằng 0'], 'Càng làm càng kém đi, nên dừng ngay từ đầu. Ở mép, đường cong không cần nằm ngang.'),
    dir('Giá gỗ tăng làm MC của Ben tăng đều ở mọi mức sản lượng. Mức tốt nhất đổi thế nào?', [['Số bàn', 'down'], ['Giá bán mỗi bàn', 'up'], ['Lãi', 'down']], 'MC cắt MR sớm hơn nên làm ít bàn hơn. Ít bàn thì bán được giá cao hơn, nhưng lãi vẫn giảm.'),
    num('Ben chịu thuế $40 mỗi bàn. Anh đóng mấy bàn? (nhớ rằng `Q^* = (160 - T)/40`)', ben.best(80), 'bàn', '(160 − 40)/40.'),
    num('Quán mua hàng với tổng chi phí `T(x) = \\frac{2500}{x} + 4x`. Lượng đặt x nào rẻ nhất?', Math.sqrt(2500 / 4), 'bao', '−2500/x² + 4 = 0, nên x² = 625.'),
    mcq('Vì sao hàm lãi lõm làm bài toán dễ hơn?', 'Vì điểm dừng tìm được chắc chắn là đỉnh cao nhất', ['Vì đạo hàm của hàm lõm luôn dương', 'Vì hàm lõm không bao giờ có lãi âm', 'Vì khi đó không cần tính đạo hàm nữa'], 'Hàm vòm đã đi xuống thì không lên lại, nên không có đỉnh nào khác để lo.'),
  ],
  study: { title: 'Đặt giá vé hoà nhạc', story: 'Bán Q trăm vé thì giá vé là P = 90 − 3Q ($). Doanh thu 90Q − 3Q² (trăm $). Mỗi trăm vé tốn thêm 18 trăm $ phục vụ. Thuê sân khấu tốn 200 trăm $.', steps: [
    num('Viết lãi π(Q) = 90Q − 3Q² − 18Q − 200. Bán mấy trăm vé thì lãi nhất?', 72 / 6, 'trăm vé', "π' = 72 − 6Q = 0."),
    num("Đạo hàm bậc hai của lãi bằng bao nhiêu?", -6, '', 'Âm ở mọi nơi: hàm lõm, nên đây là đỉnh cao nhất.'),
    num('Giá vé khi đó?', 90 - 36, '$', '90 − 3 × 12.'),
    num('Lãi?', 72 * 12 - 3 * 144 - 200, 'trăm $', '864 − 432 − 200.'),
    mcq('Nhà hát chỉ có 1.000 chỗ, tức Q tối đa là 10. Nên bán bao nhiêu?', '1.000 vé, vì lãi vẫn đang tăng khi chạm trần', ['1.200 vé, vì đó là điểm dừng', 'Không bán, vì không tới được điểm dừng', '1.000 vé, vì ở đó doanh thu lớn nhất'], 'Doanh thu lớn nhất ở Q = 15, không phải 10. Tại Q = 10, đạo hàm của lãi là 72 − 60 = 12 > 0. Đỉnh nằm ngoài trần nên mép là tốt nhất.'),
  ] },
  terms: [
    ['Điểm dừng', 'Stationary (critical) point', 'Điểm có đạo hàm bằng 0.'],
    ['Điều kiện bậc nhất', 'First-order condition (FOC)', 'Cho đạo hàm bằng 0 để tìm ứng viên.'],
    ['Đạo hàm bậc hai', 'Second derivative', 'Đạo hàm của đạo hàm: độ dốc đang tăng hay giảm.'],
    ['Hàm lõm', 'Concave function', 'Hình vòm, độ dốc giảm dần.'],
    ['Hàm lồi', 'Convex function', 'Hình bát, độ dốc tăng dần.'],
    ['Tĩnh so sánh', 'Comparative statics', 'So lựa chọn tốt nhất trước và sau khi hoàn cảnh đổi.'],
  ],
});
