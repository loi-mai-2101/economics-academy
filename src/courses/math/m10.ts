import { bars, defineModule, dir, ex, lab, m, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { PTS, sse, twoShops } from './model';

export default defineModule({
  id: 10, title: 'Tối ưu hai biến', refs: 'MIT 18.02 (2007): bài 9–10 · LSE MA108: phân loại điểm dừng',
  goal: 'Chọn hai con số cùng lúc cho tốt nhất, và phân biệt được đỉnh với yên ngựa.',
  lessons: [
    { title: 'Hết dốc theo mọi hướng', idea: 'Ở đỉnh núi, đi theo hướng nào cũng không lên thêm được.', blocks: [
      p('Anna mở x quán cà phê ở trung tâm và y quán ở ngoại ô. Mỗi quán mới làm các quán cùng khu bớt khách, và cũng lấy bớt khách của khu kia.'),
      m('π(x, y) = 14x + 16y - x^2 - y^2 - xy', 'Lãi, nghìn đô mỗi tháng. Phần −xy là hai khu giành khách của nhau.'),
      p('Nếu thêm một quán trung tâm còn lãi thêm thì chưa phải tốt nhất. Ngoại ô cũng vậy. Vậy ở mức tốt nhất, **cả hai** đạo hàm riêng phải bằng 0.'),
      steps('Giải', '`π_x = 14 - 2x - y = 0`, tức 2x + y = 14.', '`π_y = 16 - 2y - x = 0`, tức x + 2y = 16.', 'Từ dòng đầu: y = 14 − 2x. Thay vào dòng sau: x + 28 − 4x = 16, nên x = **4**.', 'y = 14 − 8 = **6**. Lãi: 56 + 96 − 16 − 36 − 24 = **76**.'),
      warn('Không được tối ưu từng khu riêng rẽ. Bỏ qua −xy thì ra x = 7, y = 8, lãi chỉ còn 57.'),
    ] },
    { title: 'Yên ngựa: phẳng mà không phải đỉnh', idea: 'Có chỗ là đỉnh nếu đi ngang, nhưng lại là đáy nếu đi dọc.', blocks: [
      p('Ngồi trên yên ngựa: trước và sau cao hơn, hai bên hông thấp hơn. Ngay chỗ ngồi thì phẳng. Mọi đạo hàm riêng bằng 0 mà chẳng phải đỉnh cũng chẳng phải đáy.'),
      p('Dưới đây là hàm `f = -x^2 - y^2 + c\\,xy`, bạn đứng ở tâm. Đi riêng theo x hay riêng theo y đều xuống dốc. Nhưng đi **chéo** thì sao? Tuỳ c.'),
      lab('hessian'),
      p('Khi c lớn, tăng cả x lẫn y cùng lúc lại đi lên. Hai thứ bổ trợ nhau mạnh tới mức thử từng cái một thì thấy kém, làm cả hai thì hơn.'),
      ex('Cửa hàng thử riêng quảng cáo: lỗ. Thử riêng giao hàng: lỗ. Nhưng làm cả hai thì có lãi. Người chỉ thử từng thứ một sẽ kẹt mãi ở yên ngựa.'),
    ] },
    { title: 'Phép thử bậc hai', idea: 'So độ cong theo từng trục với tác động chéo: bên nào mạnh hơn thì quyết định.', blocks: [
      p('Không thể thử hết mọi hướng đi. May là chỉ cần ba con số tại điểm dừng: `f_{xx}` là đạo hàm bậc hai khi chỉ x đổi, `f_{yy}` khi chỉ y đổi, còn `f_{xy}` cho biết tăng y thì độ dốc theo x đổi ra sao.'),
      p('Ở đồ thị bài trước: `f_{xx} = f_{yy} = -2`, `f_{xy} = c`. Bạn đã thấy đỉnh mất đi khi c vượt quá 2, tức là khi c² lớn hơn (−2) × (−2) = 4. Phép thử tổng quát so đúng hai thứ đó.'),
      m('D = f_{xx}\\,f_{yy} - (f_{xy})^2', 'Xếp các đạo hàm bậc hai này thành bảng 2 × 2 thì gọi là **ma trận Hesse**.'),
      table(['D', '`f_{xx}`', 'Kết luận'], ['Dương', 'Âm', 'Đỉnh'], ['Dương', 'Dương', 'Đáy'], ['Âm', 'Gì cũng được', 'Yên ngựa'], ['Bằng 0', 'Gì cũng được', 'Chưa kết luận được']),
      p('Vì sao? Tích `f_{xx}f_{yy}` đo sức cong dọc hai trục, `f_{xy}` đo sức kéo chéo. Nếu sức kéo chéo thắng, sẽ có một hướng chéo đi ngược lại các trục, và đó là yên ngựa.'),
      steps('Kiểm tra bài hai khu quán của Anna', '`π_{xx} = -2`, `π_{yy} = -2`, `π_{xy} = -1`.', 'D = (−2)(−2) − (−1)² = 4 − 1 = **3**, dương.', '`π_{xx}` âm, vậy (4, 6) là **đỉnh**.', 'Các số này không phụ thuộc x, y, nên hàm lõm ở mọi nơi. Đây là đỉnh cao nhất.'),
      steps('Một trường hợp khác: f = x² + y² + 3xy', 'Điểm dừng là (0, 0). `f_{xx} = 2`, `f_{yy} = 2`, `f_{xy} = 3`.', 'D = 4 − 9 = −5: **yên ngựa**, dù cả hai trục đều cong lên.', 'Thử: đi tới (1, −1) thì f = 1 + 1 − 3 = −1, thấp hơn 0.'),
    ] },
    { title: 'Một rạp phim, hai mức giá', idea: 'Bán cho hai nhóm khác nhau thì mỗi nhóm nên có giá riêng.', blocks: [
      p('Rạp bán vé cho người lớn và sinh viên. Cầu người lớn: P = 20 − x. Cầu sinh viên: P = 12 − y. x, y tính bằng trăm vé. Mỗi vé tốn thêm $4.'),
      steps('Chọn x và y', 'Lãi: (20 − x)x + (12 − y)y − 4x − 4y.', 'Theo x: 20 − 2x − 4 = 0, nên x = 8, giá **$12**.', 'Theo y: 12 − 2y − 4 = 0, nên y = 4, giá **$8**.', 'Lãi: (12 − 4) × 8 + (8 − 4) × 4 = 64 + 16 = **80** trăm đô.'),
      bars('Lãi của rạp', 'trăm $', [['Hai mức giá', 80], ['Một giá chung $10', 72]]),
      p('Doanh thu biên ở hai nhóm bằng nhau, đều bằng $4. Nếu lệch, rạp chỉ cần dời một vé từ nhóm thu thấp sang nhóm thu cao là lãi thêm.'),
      p('Sinh viên nhạy với giá hơn nên được giá thấp hơn. Đây là cách toán học giải thích vé giảm cho sinh viên.'),
    ] },
    { title: 'Kẻ đường thẳng khớp nhất với dữ liệu', idea: 'Đường khớp nhất là đáp số của một bài tối ưu hai biến.', blocks: [
      p('Ba tháng, tiền quảng cáo là 1, 2, 3 nghìn đô, bán được 2, 4, 3 nghìn món. Kẻ đường y = a + bx nào cho sát nhất? Chọn a và b sao cho tổng **bình phương** các khoảng lệch nhỏ nhất.'),
      lab('ols'),
      steps('Tính bằng đạo hàm', 'S(a, b) = (2 − a − b)² + (4 − a − 2b)² + (3 − a − 3b)².', 'Đạo hàm theo a bằng 0 (chia cả hai vế cho −2 cho gọn): 9 − 3a − 6b = 0, tức a = 3 − 2b. Đường đi qua điểm trung bình (2, 3).', 'Đạo hàm theo b bằng 0 (cũng chia cho −2): 19 − 6a − 14b = 0.', 'Thay a vào: 19 − 18 + 12b − 14b = 0, nên b = **0,5** và a = **2**.'),
      p('Vì sao bình phương? Để lệch trên và lệch dưới không triệt tiêu nhau, và để hàm mục tiêu trơn, lấy đạo hàm được. Lệch xa bị phạt nặng hơn hẳn lệch gần.'),
      p('Đây là **hồi quy tuyến tính**, công cụ trung tâm của kinh tế lượng.'),
    ] },
  ],
  quiz: [
    num('Lãi `π = 10x + 8y - x^2 - 2y^2`. x tốt nhất?', 5, '', 'π_x = 10 − 2x = 0. Không có phần xy nên hai biến giải riêng được.'),
    num('Lãi `π = 10x + 8y - x^2 - 2y^2`. y tốt nhất?', 2, '', 'π_y = 8 − 4y = 0.'),
    num('Lãi của Anna `14x + 16y - x^2 - y^2 - xy` tại x = 7, y = 8 là bao nhiêu?', twoShops(7, 8), 'nghìn $', '98 + 128 − 49 − 64 − 56.'),
    num('Tại điểm dừng có `f_{xx} = -3`, `f_{yy} = -4`, `f_{xy} = 2`. Tính D.', 12 - 4, '', '(−3)(−4) − 2².'),
    mcq('Với D = 8 và `f_{xx} = -3`, điểm dừng đó là gì?', 'Đỉnh', ['Đáy', 'Yên ngựa', 'Chưa kết luận được'], 'D dương nên không phải yên ngựa. f_xx âm nên cong xuống.'),
    mcq('Tại điểm dừng có `f_{xx} = 5`, `f_{yy} = -2`, `f_{xy} = 0`. Đó là gì?', 'Yên ngựa', ['Đáy, vì có số dương lớn hơn', 'Đỉnh, vì có một số âm', 'Chưa kết luận được'], 'D = −10. Theo x thì cong lên, theo y thì cong xuống: đúng hình yên ngựa.'),
    dir('Hãng bán ở hai nhóm khách, chi phí biên như nhau. Doanh thu biên ở nhóm A đang cao hơn nhóm B. Muốn lãi hơn thì nên đổi thế nào?', [['Lượng bán cho A', 'up'], ['Lượng bán cho B', 'down'], ['Giá ở nhóm A', 'down']], 'Dời hàng sang chỗ thu thêm nhiều hơn. Bán nhiều hơn cho A thì phải hạ giá ở A.'),
    num('Cầu nhóm 1: P = 30 − x. Mỗi vé tốn $6. Giá tốt nhất cho nhóm 1?', 18, '$', '30 − 2x = 6 nên x = 12, giá 30 − 12.'),
    mcq('Vì sao hồi quy lấy bình phương khoảng lệch, không cộng thẳng?', 'Vì lệch lên và lệch xuống sẽ triệt tiêu nhau', ['Vì bình phương làm mọi khoảng lệch nhỏ đi', 'Vì dữ liệu kinh tế luôn là số dương', 'Vì khi đó đường sẽ đi qua mọi điểm'], 'Lệch +5 và −5 cộng lại bằng 0, trông như khớp hoàn hảo.'),
    num('Ba điểm (1; 2), (2; 4), (3; 3) và đường y = 3 (a = 3, b = 0). Tổng bình phương lệch?', sse(PTS, 3, 0), '', '1 + 1 + 0.'),
    multi('Tại một đỉnh trơn của f(x, y), điều gì chắc chắn đúng?', ['`f_x = 0`', '`f_y = 0`'], ['`f_{xy} = 0`', '`f_{xx} > 0`'], 'Hết dốc theo cả hai trục. Tác động chéo có thể khác 0, miễn là không quá mạnh.'),
  ],
  study: { title: 'Hai món cùng một bếp', story: 'Quán bán x trăm pizza và y trăm mì mỗi tuần. Lãi `π = 20x + 20y - 2x^2 - 2y^2 + 2xy` (trăm $). Người mua pizza hay gọi thêm mì, nên có phần +2xy.', steps: [
    num('Hai món đối xứng nên x = y. Điều kiện 20 − 4x + 2y = 0 cho x bằng bao nhiêu?', 10, 'trăm phần', 'Thay y = x: 20 − 2x = 0.'),
    num('Tính D tại đó.', 16 - 4, '', '(−4)(−4) − 2² = 12. Dương, π_xx âm: đỉnh.'),
    num('Lãi lớn nhất?', 200, 'trăm $', '200 + 200 − 200 − 200 + 200.'),
    num('Nếu bỏ qua phần +2xy khi tính, chủ quán sẽ chọn x = y = 5. Lãi thật lúc đó?', 100 + 100 - 50 - 50 + 50, 'trăm $', '200 − 100 + 50.'),
    mcq('Nếu phần chéo là +5xy thay vì +2xy, chuyện gì xảy ra với phép thử?', 'D = 16 − 25 < 0, điểm dừng thành yên ngựa', ['D vẫn dương vì π_xx vẫn âm', 'Đỉnh vẫn ở x = 10 nhưng lãi cao hơn', 'Lãi không đổi vì hai món vẫn đối xứng'], 'Bổ trợ quá mạnh: càng làm nhiều cả hai càng lãi mãi. Mô hình đó thiếu một giới hạn nào đó, như công suất bếp.'),
  ] },
  terms: [
    ['Điểm dừng', 'Stationary point', 'Điểm mà mọi đạo hàm riêng bằng 0.'],
    ['Yên ngựa', 'Saddle point', 'Phẳng tại chỗ, nhưng lên theo hướng này và xuống theo hướng khác.'],
    ['Ma trận Hesse', 'Hessian matrix', 'Bảng các đạo hàm riêng bậc hai.'],
    ['Phân biệt giá', 'Price discrimination', 'Đặt giá khác nhau cho các nhóm khách khác nhau.'],
    ['Bình phương nhỏ nhất', 'Least squares', 'Chọn đường làm tổng bình phương khoảng lệch nhỏ nhất.'],
  ],
});
