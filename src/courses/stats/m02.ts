import { bars, defineModule, ex, f, flow, lab, m, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { comb } from './model';

export default defineModule({
  id: 2, title: 'Xác suất và cách đếm', refs: 'MIT 14.30 (2009): bài 1–2 (tập hợp, xác suất, quy tắc đếm) · MIT 18.05 (2022): buổi 1–2 · LSE ST109: lý thuyết xác suất',
  goal: 'Tính được khả năng xảy ra của một việc bằng cách đếm, cộng, và nhìn ngược lại.',
  lessons: [
    { title: 'Con số 30% nói gì?', idea: 'Xác suất nói về nhiều lần lặp lại, không đoán chắc cho một lần.', blocks: [
      p('Dự báo nói "30% có mưa". Hôm đó mưa, vậy dự báo sai à? Chưa chắc. 30% nghĩa là trong 100 ngày có dự báo như thế, khoảng 30 ngày sẽ mưa.'),
      f('Xác suất nằm từ 0 (không thể xảy ra) tới 1 (chắc chắn xảy ra)', '30% và 0,3 là cùng một con số.'),
      p('Vậy muốn chấm một người dự báo, phải gom nhiều lần đoán lại. Trong những ngày họ nói 30%, nếu mưa khoảng 30% số ngày thì họ giỏi.'),
      bars('Một người dự báo tốt (giả định): số ngày mưa thật', 'trên 100 ngày', [['Khi nói 10%', 9], ['Khi nói 30%', 31], ['Khi nói 70%', 68]]),
      p('Có những việc không lặp lại được, như "nước Anh suy thoái năm tới". Khi đó xác suất là **mức độ tin** dựa trên bằng chứng. Cách tính toán vẫn y như nhau.'),
    ] },
    { title: 'Đếm các khả năng', idea: 'Nếu mọi khả năng dễ xảy ra như nhau, xác suất là số ô bạn cần chia cho tổng số ô.', blocks: [
      p('Tung hai xúc xắc, tổng bằng 7 có dễ ra không? Viết hết các khả năng: xúc xắc thứ nhất có 6 mặt, mỗi mặt ghép với 6 mặt của xúc xắc thứ hai, nên có 36 cặp.'),
      table(['Tổng', 'Các cặp', 'Xác suất'], ['2', '1-1', '1/36'], ['7', '1-6 · 2-5 · 3-4 · 4-3 · 5-2 · 6-1', '6/36'], ['12', '6-6', '1/36']),
      p('Tập hợp mọi khả năng gọi là **không gian mẫu**. Điều ta quan tâm, như "tổng bằng 7", gọi là một **biến cố**, thường đặt tên bằng chữ hoa như A.'),
      f('P(A) = số khả năng thuộc A ÷ tổng số khả năng', 'Chỉ đúng khi các khả năng dễ xảy ra như nhau.'),
      warn('Có 11 tổng khác nhau, từ 2 tới 12, nhưng xác suất ra 7 **không** phải 1/11. Các tổng không dễ ra như nhau, các **cặp** mới dễ ra như nhau.'),
    ] },
    { title: 'Hoặc cái này, hoặc cái kia', idea: 'Cộng hai nhóm lại thì phần chung bị đếm hai lần, nên phải trừ đi một lần.', blocks: [
      p('Trong 100 khách của Anna, 60 người mua cà phê, 30 người mua bánh, 20 người mua cả hai. Bao nhiêu người mua **ít nhất một** món?'),
      pic('venn'),
      p('60 + 30 = 90 là quá nhiều, vì 20 người mua cả hai đã được đếm hai lần. Trừ một lần: 90 − 20 = **70 người**.'),
      f('P(A hoặc B) = P(A) + P(B) − P(A và B)'),
      p('Nếu A và B không thể cùng xảy ra, như ra mặt 1 và ra mặt 6 trong một lần tung, thì phần chung bằng 0 và ta chỉ việc cộng. Hai biến cố như vậy gọi là **xung khắc**.'),
      f('P(không A) = 1 − P(A)', 'Hoặc có A, hoặc không có A, nên hai phần cộng lại phải bằng 1.'),
    ] },
    { title: 'Đếm nhanh mà không liệt kê', idea: 'Chọn nhiều bước thì nhân số lựa chọn. Thứ tự không quan trọng thì chia bớt phần đếm trùng.', blocks: [
      p('Quán có 3 loại cà phê và 4 loại bánh. Số cách chọn một cà phê kèm một bánh: mỗi loại cà phê đi với 4 loại bánh, vậy có 3 × 4 = 12.'),
      steps('Chọn 2 người trong 5 nhân viên để trực cuối tuần', 'Người thứ nhất có 5 cách chọn, người thứ hai còn 4 cách. 5 × 4 = 20.', 'Nhưng "Anna rồi Ben" và "Ben rồi Anna" là cùng một cặp trực, nên mỗi cặp bị đếm 2 lần.', '20 ÷ 2 = **10 cách**.'),
      p('Chọn 3 người thì mỗi nhóm bị đếm 3 × 2 × 1 = 6 lần, vì 3 người xếp được 6 thứ tự. Phép nhân lùi dần như vậy viết là 3! (đọc là "3 giai thừa").'),
      m('C(n, k) = \\frac{n!}{k!\\,(n-k)!}', 'Số cách chọn k người trong n người, không kể thứ tự. Ví dụ 5! ÷ (2! × 3!) = 120 ÷ 12 = 10.'),
      ex('Xổ số chọn 6 số trong 49 số có C(49, 6) = 13.983.816 cách. Mỗi tuần mua một vé thì trung bình khoảng 269.000 năm mới trúng một lần.'),
    ] },
    { title: 'Ít nhất một lần', idea: 'Khi câu hỏi có chữ "ít nhất một", hãy tính khả năng không có lần nào rồi lấy 1 trừ đi.', blocks: [
      p('Trong phòng 23 người, khả năng có hai người trùng ngày sinh là bao nhiêu? Phần lớn mọi người đoán rất thấp. Để dễ tính, coi 365 ngày đều dễ là ngày sinh như nhau.'),
      lab('birthday'),
      steps('Tính ngược: cả nhóm không ai trùng ai', 'Người thứ hai phải tránh 1 ngày: 364/365. Người thứ ba phải tránh 2 ngày: 363/365.', 'Cứ thế tới người thứ 23, phải tránh 22 ngày: 343/365.', 'Muốn cả chuỗi cùng xảy ra thì nhân lại, giống như hai lần tung đều ngửa là một nửa của một nửa. Được khoảng 0,493.', 'Vậy khả năng **có trùng** là 1 − 0,493 ≈ **50,7%**.'),
      p('Vì sao cao thế? Vì ta không hỏi "có ai trùng với **tôi**" mà hỏi về mọi cặp. 23 người tạo ra C(23, 2) = 253 cặp, tức 253 cơ hội để trùng.'),
      p('Bài học cho cuộc sống: trong một đám đông đủ lớn, sự trùng hợp "khó tin" gần như chắc chắn xảy ra ở **đâu đó**.'),
      flow(['ask', 'Gặp chữ "ít nhất một"'], ['zero', 'Tính khả năng không lần nào'], ['check', 'Lấy 1 trừ đi']),
    ] },
  ],
  quiz: [
    num('Tung một xúc xắc. Xác suất ra số lớn hơn 4 là bao nhiêu %? (làm tròn 1 chữ số)', 200 / 6, '%', 'Có 2 mặt là 5 và 6 trong 6 mặt: 33,3%.', 0.1),
    num('Tung hai xúc xắc. Có bao nhiêu cặp cho tổng bằng 5?', 4, 'cặp', '1-4, 2-3, 3-2, 4-1. Cặp 1-4 và 4-1 là hai khả năng khác nhau vì hai xúc xắc khác nhau.'),
    num('Trong một lớp, 40% học tiếng Pháp, 25% học tiếng Đức, 10% học cả hai. Bao nhiêu % học ít nhất một thứ tiếng?', 40 + 25 - 10, '%', '40 + 25 − 10. Phải trừ 10 vì người học cả hai đã bị đếm hai lần.'),
    num('Vẫn lớp có 40% học Pháp, 25% học Đức, 10% học cả hai. Bao nhiêu % không học thứ tiếng nào trong hai thứ?', 100 - 55, '%', 'Lấy 100 trừ 55% học ít nhất một.'),
    mcq('Dự báo nói 80% trời nắng, nhưng hôm đó mưa. Kết luận nào đúng?', 'Một ngày chưa đủ để nói dự báo sai', ['Dự báo sai, vì 80% nghĩa là chắc chắn sẽ nắng', 'Dự báo sai, đáng lẽ phải nói là 0%', 'Dự báo đúng, vì họ có nói tới khả năng mưa'], 'Trong 100 ngày như thế, khoảng 20 ngày vẫn mưa. Phải gom nhiều ngày mới chấm được, cả khen lẫn chê.'),
    num('Một menu có 4 món khai vị, 5 món chính, 3 món tráng miệng. Có bao nhiêu bữa ăn ba món khác nhau?', 4 * 5 * 3, 'bữa', 'Mỗi bước chọn độc lập nên nhân: 4 × 5 × 3.'),
    num('Chọn 3 người trong 6 người để lập nhóm, không phân vai. Có bao nhiêu cách?', comb(6, 3), 'cách', '6 × 5 × 4 = 120, chia cho 3! = 6 vì mỗi nhóm bị đếm 6 lần.'),
    mcq('Chọn 1 trưởng nhóm và 1 phó nhóm trong 5 người. Vì sao có 20 cách chứ không phải 10?', 'Đổi vai cho nhau thì ra một cách khác', ['Mỗi người có thể giữ cả hai vai cùng lúc', 'Phải cộng số cách chọn trưởng với chọn phó', 'Vì còn 3 người không được chọn vai nào'], 'Anna trưởng, Ben phó khác với Ben trưởng, Anna phó. Thứ tự có ý nghĩa nên không chia đôi.'),
    num('Một máy có xác suất hỏng trong mỗi ngày là 10%, các ngày không ảnh hưởng nhau. Xác suất hỏng ít nhất một lần trong 3 ngày là bao nhiêu %?', 100 * (1 - 0.9 ** 3), '%', 'Không hỏng ngày nào: 0,9 × 0,9 × 0,9 = 72,9%. Lấy 100 trừ đi. Cộng 10 + 10 + 10 = 30 là sai vì đếm trùng những lần hỏng hơn một ngày.', 0.05),
    multi('Cặp biến cố nào xung khắc (không thể cùng xảy ra)?', ['Một lần tung xúc xắc: ra số 2 và ra số 5', 'Cùng một quý: kinh tế tăng trưởng và kinh tế co lại'], ['Một khách: mua cà phê và mua bánh', 'Cùng một năm: lạm phát tăng và thất nghiệp tăng'], 'Một khách mua được cả hai món. Lạm phát và thất nghiệp có lúc cùng tăng, như ở Mỹ những năm 1970.'),
    mcq('Tung hai đồng xu. Xác suất được đúng một mặt ngửa là bao nhiêu?', '1/2', ['1/3', '1/4', '3/4'], 'Bốn khả năng: NN, NS, SN, SS. Hai trong bốn có đúng một ngửa. Đáp án 1/3 sai vì coi "một ngửa một sấp" dễ ra ngang với "hai ngửa".'),
  ],
  study: { title: 'Thang máy trong toà nhà', story: 'Toà nhà của Ben có 2 thang máy. Vào một ngày bất kỳ, thang 1 hỏng với xác suất 10%, thang 2 hỏng với xác suất 5%, cả hai cùng hỏng với xác suất 2%. (Số liệu giả định.)', steps: [
    num('Xác suất có ít nhất một thang hỏng là bao nhiêu %?', 10 + 5 - 2, '%', '10 + 5 − 2: trừ phần cả hai cùng hỏng đã bị đếm hai lần.'),
    num('Xác suất cả hai thang đều chạy tốt là bao nhiêu %?', 100 - 13, '%', 'Lấy 100 trừ xác suất có ít nhất một thang hỏng.'),
    num('Xác suất **đúng một** thang hỏng là bao nhiêu %?', 13 - 2, '%', '"Ít nhất một" gồm "đúng một" và "cả hai". 13 − 2.'),
    num('Một năm 365 ngày thì trung bình có khoảng bao nhiêu ngày phải đi thang bộ vì cả hai thang hỏng?', 365 * 0.02, 'ngày', '365 × 0,02.', 0.31),
    mcq('Ben cộng 10% + 5% rồi nói: "15% số ngày có ít nhất một thang hỏng". Sai ở đâu?', 'Những ngày cả hai cùng hỏng bị đếm hai lần', ['Phải nhân 10% với 5% chứ không được cộng', 'Phải lấy số lớn hơn trong hai số', 'Không cộng được vì hai thang khác nhau'], 'Cộng chỉ đúng khi hai việc xung khắc. Ở đây chúng có thể cùng xảy ra.'),
  ] },
  terms: [
    ['Xác suất', 'Probability', 'Con số từ 0 tới 1 đo khả năng một việc xảy ra.'],
    ['Không gian mẫu', 'Sample space', 'Danh sách mọi khả năng có thể xảy ra.'],
    ['Biến cố', 'Event', 'Một nhóm khả năng mà ta quan tâm.'],
    ['Xung khắc', 'Mutually exclusive', 'Hai biến cố không thể cùng xảy ra.'],
    ['Phần bù', 'Complement', 'Biến cố "điều đó không xảy ra".'],
    ['Tổ hợp', 'Combination', 'Số cách chọn một nhóm, không kể thứ tự.'],
  ],
});
