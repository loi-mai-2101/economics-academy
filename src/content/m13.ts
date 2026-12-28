import { defineModule, bars, dir, f, lab, list, mcq, num, p, table, warn } from './dsl';
import { gini, tax } from '../engine/econ';
const t = tax({ a: 100, b: 1, c: 20, d: 1 }, 20);

export default defineModule({
  id: 13, title: 'Thuế và công bằng', refs: 'MIT 14.01: bài 22–23 · CORE Econ: chương 5',
  goal: 'Biết ai thật sự trả thuế và cái giá của việc chia lại chiếc bánh.',
  lessons: [
    { title: 'Ai gánh thuế', idea: 'Luật ghi ai nộp không quan trọng. Bên nào ít co giãn hơn thì gánh nhiều hơn.', blocks: [
      lab('tax'),
      list('Cầu ít co giãn (thuốc lá) → người mua gánh nhiều', 'Cung ít co giãn (đất) → người bán gánh nhiều'),
      warn('Đánh vào người mua hay người bán, với cùng mức thuế, kết quả cuối cùng **y như nhau**.'),
    ] },
    { title: 'Cái giá của thuế', idea: 'Thuế làm mất những giao dịch có lợi. Thuế gấp đôi thì tổn thất gấp bốn.', blocks: [
      f('DWL = ½ × thuế × lượng giao dịch bị mất'),
      p('Với cung cầu thẳng, lượng mất cũng tỉ lệ với thuế, nên DWL tăng theo **bình phương** mức thuế.'),
      bars('Tổn thất khi tăng thuế (thị trường giày)', 'nghìn $', [['Thuế $10', 25], ['Thuế $20', 100], ['Thuế $30', 225]]),
      p('**Đường Laffer**: thuế suất quá cao làm nền thuế teo lại, tiền thu có thể giảm. Mức thuế hiện tại nằm bên nào của đỉnh thì phải đo bằng dữ liệu.'),
      list('Muốn ít tổn thất: đánh vào thứ **ít co giãn**, nền **rộng**, thuế suất **thấp**'),
    ] },
    { title: 'Đo bất bình đẳng', idea: 'Gini bằng 0 là đều tuyệt đối, gần 1 là một người ôm hết.', blocks: [
      p('Xếp dân từ nghèo tới giàu, rồi hỏi: 20% nghèo nhất giữ bao nhiêu % thu nhập? 40% thì sao? Nối các điểm đó thành **đường Lorenz**. Càng võng càng bất bình đẳng, và **Gini** đo độ võng đó.'),
      lab('lorenz'),
      p('**Nghèo tuyệt đối**: không đủ sống theo một mức cố định. **Nghèo tương đối**: thua xa mức giữa của xã hội.'),
    ] },
    { title: 'Chia lại chiếc bánh', idea: 'Chia đều hơn thường làm bánh nhỏ đi chút. Chọn mức nào là chuyện giá trị.', blocks: [
      table(['Quan điểm', 'Xã hội tốt là'], ['Vị lợi (Bentham)', 'Tổng hữu dụng lớn nhất'], ['Rawls', 'Người khổ nhất được khá nhất'], ['Tự do (Nozick)', 'Quá trình công bằng, không xét kết quả']),
      p('Arthur Okun ví việc phân phối lại như múc nước bằng **chiếc xô thủng**: chuyển từ người giàu sang người nghèo thì rơi rớt dọc đường.'),
      list('**Tiền mặt**: người nhận tự chọn thứ mình cần', '**Hiện vật** (thực phẩm, nhà ở): đúng mục đích hơn nhưng kém linh hoạt', '**Trợ cấp cho người đi làm**, như EITC ở Mỹ: có làm mới có nhận, để giữ động lực'),
      warn('Trợ cấp bị cắt dần khi thu nhập tăng thì giống một khoản **thuế ngầm**. Làm thêm $100 mà bị cắt $60 trợ cấp là chỉ còn được $40.'),
      table(['Thuế', 'Người thu nhập cao trả tỉ lệ'], ['Luỹ tiến', 'Cao hơn'], ['Tỉ lệ', 'Như nhau'], ['Luỹ thoái', 'Thấp hơn']),
    ] },
  ],
  quiz: [
    mcq('Cầu thuốc lá rất ít co giãn. Thuế thuốc lá chủ yếu do ai gánh?', 'Người hút', ['Hãng thuốc', 'Cửa hàng bán lẻ', 'Chia đều'], 'Bên khó né hơn thì gánh nhiều hơn.'),
    num('Trước thuế giá $60. Sau thuế $20, người mua trả $75. Người bán nhận bao nhiêu mỗi đôi?', 55, '$', '75 − 20.'),
    num('Trong câu trên, người mua gánh bao nhiêu % thuế?', 75, '%', '(75 − 60) ÷ 20.'),
    dir('Luật đổi: thay vì cửa hàng, giờ khách hàng nộp cùng mức thuế. So với trước:', [['Tổng tiền người mua chi mỗi món', 'same'], ['Tiền người bán giữ lại', 'same']], 'Chỉ đổi người cầm tiền đi nộp.'),
    num('Cung cầu thẳng. Thuế $10 gây tổn thất 25. Thuế $30 gây tổn thất bao nhiêu?', 25 * 9, '', 'Thuế gấp 3, tổn thất gấp 3² = 9.'),
    mcq('Đánh thuế vào đâu gây ít tổn thất nhất (với cùng số tiền thu)?', 'Đất, vì không ai làm bớt đất được', ['Vé du lịch, vì là hàng xa xỉ', 'Một nhãn nước ngọt cụ thể', 'Kỳ nghỉ cuối tuần, vì ai cũng dễ hoãn'], 'Cung đất gần như không co giãn nên lượng không đổi.'),
    num('Thuế thu nhập: 10% cho $20.000 đầu, 30% cho phần vượt. Thu nhập $50.000 thì nộp bao nhiêu?', 20000 * 0.1 + 30000 * 0.3, '$', '2.000 + 9.000.'),
    num('Thuế suất trung bình của người trên?', (11000 / 50000) * 100, '%', '11.000 ÷ 50.000. Thấp hơn thuế suất biên 30%.'),
    dir('Chuyển tiền từ nhóm giàu nhất sang nhóm nghèo nhất (thứ hạng giữ nguyên). Hệ số Gini và độ võng đường Lorenz:', [['Gini', 'down'], ['Độ võng', 'down']], 'Đường Lorenz tiến gần đường đều tuyệt đối.'),
    mcq('Theo tiêu chí của Rawls, chính sách nào tốt hơn?', 'Người nghèo nhất từ 10 lên 12, trung bình giảm', ['Trung bình tăng mạnh, người nghèo nhất vẫn 10', 'Tổng tăng, người nghèo nhất còn 9', 'Người giàu nhất tăng gấp đôi'], 'Rawls chỉ nhìn vào người khổ nhất.'),
    mcq('Ai cũng nộp $1.000 mỗi năm, giàu nghèo như nhau. Đây là thuế gì?', 'Luỹ thoái: người nghèo mất tỉ lệ lớn hơn', ['Tỉ lệ: ai cũng nộp số tiền bằng nhau', 'Luỹ tiến: tổng tiền thu tăng theo dân số', 'Không xếp loại được vì thiếu thuế suất'], '$1.000 là 10% của người kiếm $10.000 nhưng chỉ 1% của người kiếm $100.000.'),
    mcq('Nước X hạ thuế suất mà tiền thuế thu được lại tăng. Theo đường Laffer, trước đó thuế suất ở đâu?', 'Quá đỉnh, cao tới mức nền thuế teo lại', ['Dưới đỉnh, còn có thể tăng tiếp', 'Đúng đỉnh, nơi thu được nhiều nhất', 'Bằng 0, nên hạ thêm không được'], 'Chỉ bên kia đỉnh thì hạ thuế mới thu thêm tiền. Phần lớn trường hợp phải xem dữ liệu mới biết.'),
    num('Bạn làm thêm được $200, vì vậy bị cắt $90 trợ cấp và nộp $30 thuế. Thực nhận thêm bao nhiêu?', 200 - 90 - 30, '$', '200 − 90 − 30. Thuế ngầm cộng thuế thật lấy mất 60%.'),
  ],
  study: { title: 'Thuế $20 lên giày', story: 'Qd = 100 − P, Qs = P − 20. Ban đầu P = 60, Q = 40. Đánh thuế $20 mỗi đôi.', steps: [
    num('Lượng bán sau thuế?', t.q, 'nghìn đôi', '100 − Q − 20 = 20 + Q → Q = 30.'),
    num('Người mua trả bao nhiêu?', t.pb, '$', '100 − 30.'),
    num('Nhà nước thu bao nhiêu?', t.revenue, 'nghìn $', '20 × 30.'),
    num('Tổn thất vô ích?', t.dwl, 'nghìn $', '½ × 20 × 10.'),
    num('Một nước chỉ có 2 nhóm dân bằng nhau, thu nhập 25% và 75%. Gini?', gini([25, 75]).gini, '', 'Đường Lorenz đi qua (50%; 25%). Diện tích dưới đường là 0,375. Gini = 1 − 2 × 0,375.'),
  ] },
  terms: [
    ['Phân bổ gánh nặng thuế', 'Tax incidence', 'Ai thật sự chịu thuế sau khi giá thay đổi.'],
    ['Thuế suất biên', 'Marginal tax rate', 'Thuế trên đồng thu nhập kế tiếp.'],
    ['Đường Lorenz', 'Lorenz curve', 'Tỉ lệ thu nhập cộng dồn theo dân số từ nghèo tới giàu.'],
    ['Hệ số Gini', 'Gini coefficient', 'Thước đo bất bình đẳng từ 0 tới 1.'],
    ['Thuế luỹ tiến', 'Progressive tax', 'Thu nhập càng cao, tỉ lệ thuế càng cao.'],
  ],
});
