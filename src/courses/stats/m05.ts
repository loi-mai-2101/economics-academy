import { bars, defineModule, dir, ex, f, flow, lab, list, m, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { binomPmf, poisCdf, poisPmf } from './model';

export default defineModule({
  id: 5, title: 'Các phân phối rời rạc hay gặp', refs: 'MIT 14.30 (2009): bài 5, 14 (biến rời rạc, các phân phối đặc biệt) · MIT 18.05 (2022): buổi 4–5a · LSE ST109: các phân phối thông dụng',
  goal: 'Nhận ra một tình huống thuộc khuôn nào, rồi dùng đúng công thức có sẵn.',
  lessons: [
    { title: 'Có hoặc không: Bernoulli', idea: 'Gán số 1 cho "có" và số 0 cho "không", thì trung bình chính là tỉ lệ "có".', blocks: [
      p('Khách bước vào: mua hay không mua? Khoản vay: trả được hay vỡ nợ? Ta ghi 1 nếu có, 0 nếu không. Biến chỉ nhận 0 hoặc 1 như vậy gọi là biến **Bernoulli**. Gọi p là xác suất được 1.'),
      f('E(X) = 1 × p + 0 × (1 − p) = p'),
      f('Var(X) = p × (1 − p)', 'Vì X² = X khi X chỉ là 0 hoặc 1, nên E(X²) − E(X)² = p − p².'),
      bars('Phương sai theo p', '', [['p = 0,1', 0.09], ['p = 0,3', 0.21], ['p = 0,5', 0.25], ['p = 0,9', 0.09]]),
      p('Khó đoán nhất là khi p = 0,5. Khi p gần 0 hoặc gần 1, ta gần như biết trước kết quả nên phương sai nhỏ.'),
      p('Mẹo 0–1 này theo bạn tới tận kinh tế lượng: một **tỉ lệ** chỉ là trung bình của những số 0 và 1.'),
    ] },
    { title: 'Đếm số lần "có": nhị thức', idea: 'Lặp lại một việc có–không n lần độc lập, số lần "có" theo phân phối nhị thức.', blocks: [
      p('Mỗi khách bước vào có 20% khả năng mua bánh, không ai ảnh hưởng ai. Trong 3 khách, xác suất **đúng 1** người mua là bao nhiêu?'),
      steps('Đếm các trường hợp', 'Người thứ nhất mua, hai người kia không: 0,2 × 0,8 × 0,8 = 0,128.', 'Người mua cũng có thể là người thứ hai hoặc thứ ba. Tổng cộng có C(3, 1) = 3 trường hợp, xác suất đều bằng nhau.', '3 × 0,128 = **0,384**.'),
      m('P(X = k) = C(n, k)\\; p^k (1-p)^{n-k}', 'Số cách xếp k lần "có" vào n lần, nhân với xác suất của mỗi cách xếp.'),
      f('E(X) = n × p      Var(X) = n × p × (1 − p)', 'X là tổng của n biến 0–1. Các lần độc lập nên phương sai cũng cộng được.'),
      ex('100 khách, mỗi người mua với xác suất 20%: trung bình 20 người mua, SD = √(100 × 0,2 × 0,8) = **4 người**.'),
      list('Bốn điều kiện: số lần n cố định, mỗi lần chỉ có–không, xác suất p không đổi, các lần độc lập.'),
    ] },
    { title: 'Bán quá số ghế', idea: 'Có khách không tới, nên bán đúng 100 vé cho 100 ghế thì máy bay gần như luôn còn chỗ trống.', blocks: [
      p('Máy bay có 100 ghế. Mỗi khách đã mua vé tới sân bay với xác suất 90%. Bán bao nhiêu vé thì hợp lý? Số khách tới theo phân phối nhị thức.'),
      lab('overbook'),
      p('Với mức 90%, bán 106 vé thì khả năng thừa khách chỉ khoảng 4%. Bán thêm 6 vé nữa, con số đó vọt lên 55%. Phần đuôi của phân phối phình ra **rất nhanh**, không theo đường thẳng.'),
      warn('Mô hình coi các khách độc lập. Một đoàn 20 người cùng đi hay cùng huỷ thì dao động lớn hơn nhiều so với nhị thức tính ra.'),
    ] },
    { title: 'Đếm chuyện hiếm: Poisson', idea: 'Khi rất nhiều người có thể làm một việc, nhưng mỗi người ít khi làm, số lần xảy ra theo Poisson.', blocks: [
      p('Tổng đài nhận trung bình 3 cuộc gọi mỗi giờ. Có hàng nghìn khách, ai cũng có thể gọi, nhưng mỗi người ít khi gọi. Ta không biết n và p riêng, chỉ biết trung bình λ = 3 (đọc là "lam-đa").'),
      table(['Số cuộc gọi', 'Nhị thức n = 10, p = 0,3', 'Nhị thức n = 100, p = 0,03', 'Poisson λ = 3'], ['0', '2,8%', '4,8%', '5,0%'], ['2', '23,3%', '22,5%', '22,4%'], ['4', '20,0%', '17,1%', '16,8%']),
      p('Cả ba cột đều có trung bình 3. Khi n lớn lên và p nhỏ đi, nhị thức tiến sát tới Poisson.'),
      m('P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}', 'e ≈ 2,718 là con số quen từ môn Toán. Trung bình và phương sai đều bằng λ.'),
      ex('Xác suất một giờ không có cuộc nào: k = 0 thì công thức còn `e^{-3}` ≈ **5%**.'),
      p('Đổi độ dài thời gian thì đổi λ theo: nửa giờ thì λ = 1,5, tám giờ thì λ = 24.'),
    ] },
    { title: 'Chọn khuôn nào?', idea: 'Hãy hỏi: tôi đang đếm cái gì, và có giới hạn trên hay không?', blocks: [
      table(['Đang đếm', 'Khuôn', 'Trung bình', 'Phương sai'], ['Một lần có–không', 'Bernoulli', 'p', 'p(1 − p)'], ['Số lần "có" trong n lần', 'Nhị thức', 'np', 'np(1 − p)'], ['Số sự kiện trong một khoảng thời gian', 'Poisson', 'λ', 'λ'], ['Thử tới lần thứ mấy thì "có" lần đầu', 'Hình học', '1/p', '(1 − p)/p²']),
      ex('Mỗi đơn xin việc có 5% khả năng được gọi phỏng vấn. Trung bình phải gửi 1 ÷ 0,05 = **20 đơn** mới có cuộc gọi đầu tiên.'),
      p('Vì sao là 1/p? Trong 100 đơn có trung bình 5 cuộc gọi, vậy cách khoảng 20 đơn mới có một cuộc.'),
      p('Dữ liệu thật có thể không vừa khuôn. Cách thử nhanh với Poisson: xem phương sai có gần bằng trung bình không. Nếu phương sai lớn hơn hẳn, các sự kiện hay **kéo nhau** thành cụm.'),
      flow(['ask', 'Đếm cái gì?'], ['shuffle', 'Các lần có độc lập không?'], ['data', 'Lấy số trung bình', 'từ dữ liệu'], ['check', 'So hình', 'với dữ liệu thật']),
    ] },
  ],
  quiz: [
    num('Xác suất khách mua hàng là 0,4. Ghi 1 nếu mua, 0 nếu không. Phương sai là bao nhiêu?', 0.4 * 0.6, '', 'p(1 − p) = 0,4 × 0,6.'),
    num('Một cầu thủ sút phạt đền vào 80%, các lần độc lập. Xác suất vào cả 3 lần là bao nhiêu %?', 51.2, '%', '0,8 × 0,8 × 0,8 = 0,512.', 0.1),
    num('Vẫn cầu thủ sút vào 80%. Trong 5 lần, xác suất vào đúng 4 lần là bao nhiêu %? (làm tròn 1 chữ số)', 100 * binomPmf(5, 0.8, 4), '%', 'C(5, 4) = 5 cách, mỗi cách 0,8⁴ × 0,2 = 0,0819.', 0.1),
    num('Một nhà máy làm 400 sản phẩm, mỗi cái lỗi với xác suất 10%, độc lập. Độ lệch chuẩn của số sản phẩm lỗi là bao nhiêu?', Math.sqrt(400 * 0.1 * 0.9), 'cái', '√(400 × 0,1 × 0,9) = √36.'),
    num('Một cửa hàng có trung bình 2 khiếu nại mỗi ngày, theo Poisson. Xác suất một ngày không có khiếu nại là bao nhiêu %? (e mũ −2 ≈ 0,135)', 100 * poisPmf(2, 0), '%', 'k = 0 thì công thức còn e mũ −λ.', 0.1),
    num('Trung bình có 2 khiếu nại mỗi ngày, theo Poisson. Phương sai của số khiếu nại trong một tuần 7 ngày là bao nhiêu?', 14, '', 'λ của tuần là 2 × 7 = 14, và với Poisson phương sai bằng trung bình.'),
    mcq('Tình huống nào hợp với phân phối nhị thức?', 'Số người mua hàng trong 50 người nhận email', ['Số email tới trong một giờ', 'Số lần gọi điện cho tới khi có người nghe máy', 'Số điểm trung bình của 50 học sinh'], 'Có n = 50 cố định, mỗi người có–không. Email tới mỗi giờ không có giới hạn trên (Poisson). Gọi tới khi được là hình học.'),
    mcq('Số vụ tai nạn mỗi ngày trên một đoạn đường: trung bình 2, phương sai 9. Điều này gợi ý gì?', 'Tai nạn hay xảy ra thành cụm, như vào ngày mưa', ['Poisson rất hợp vì trung bình là một số nhỏ', 'Có lỗi đo, vì phương sai không được lớn hơn trung bình', 'Các vụ tai nạn hoàn toàn độc lập với nhau'], 'Poisson đòi phương sai bằng trung bình. Phương sai lớn hơn nhiều cho thấy có ngày nguy hiểm hơn hẳn. Phương sai lớn hơn trung bình là chuyện bình thường.'),
    dir('Hãng bay bán thêm vé cho cùng một chuyến. Điều gì xảy ra?', [['Số khách trung bình tới sân bay', 'up'], ['Khả năng thừa khách', 'up'], ['Số ghế trống trung bình', 'down']], 'Trung bình là n × p nên tăng theo n. Phân phối dịch sang phải, phần vượt số ghế to ra.'),
    num('Mỗi lần gọi có 25% khả năng gặp được khách. Trung bình phải gọi mấy lần mới gặp lần đầu?', 1 / 0.25, 'lần', 'Phân phối hình học: 1 ÷ p.'),
    multi('Điều nào làm mô hình nhị thức **sai** khi đếm số khoản vay vỡ nợ?', ['Các khoản vay cùng chịu một cuộc suy thoái', 'Người vay có mức rủi ro rất khác nhau'], ['Số khoản vay đã biết trước', 'Mỗi khoản chỉ có hai kết quả: vỡ nợ hoặc không'], 'Nhị thức cần các lần độc lập và cùng một p. Hai điều còn lại đúng là điều kiện nhị thức cần.'),
  ],
  study: { title: 'Bao nhiêu người trực tổng đài?', story: 'Phòng khám nhận trung bình 4 cuộc gọi khẩn mỗi giờ, theo Poisson. Mỗi nhân viên xử lý được 2 cuộc mỗi giờ. (Số liệu giả định.)', steps: [
    num('Xác suất một giờ không có cuộc nào là bao nhiêu %? (e mũ −4 ≈ 0,0183)', 100 * poisPmf(4, 0), '%', 'e mũ −4 = 0,0183.', 0.05),
    num('Độ lệch chuẩn của số cuộc gọi mỗi giờ là bao nhiêu?', 2, 'cuộc', 'Phương sai bằng λ = 4, căn là 2.'),
    num('Có 2 nhân viên, xử lý được 4 cuộc. Xác suất có từ 0 tới 4 cuộc là 62,9%. Vậy bao nhiêu % số giờ bị quá tải?', 100 * (1 - poisCdf(4, 4)), '%', '100 − 62,9.', 0.1),
    num('Có 4 nhân viên, xử lý được 8 cuộc. Xác suất có từ 0 tới 8 cuộc là 97,9%. Bao nhiêu % số giờ bị quá tải?', 100 * (1 - poisCdf(4, 8)), '%', '100 − 97,9.', 0.1),
    mcq('Quản lý nói: "Trung bình 4 cuộc, 2 người là vừa đủ". Sai ở đâu?', 'Đủ cho giờ trung bình, thiếu cho hơn một phần ba số giờ', ['Trung bình tính sai, đáng lẽ phải là 8 cuộc mỗi giờ', 'Hai người là quá nhiều, vì hầu hết các giờ không có ai gọi', 'Không thể biết gì vì số cuộc gọi là ngẫu nhiên'], 'Sắp người theo trung bình thì bỏ quên dao động. Hãy chọn mức quá tải chấp nhận được, rồi tính ngược ra số người.'),
  ] },
  terms: [
    ['Phân phối Bernoulli', 'Bernoulli distribution', 'Một lần có–không, ghi thành 1 hoặc 0.'],
    ['Phân phối nhị thức', 'Binomial distribution', 'Số lần "có" trong n lần độc lập, cùng xác suất p.'],
    ['Phân phối Poisson', 'Poisson distribution', 'Số sự kiện hiếm trong một khoảng thời gian hay không gian.'],
    ['Phân phối hình học', 'Geometric distribution', 'Phải thử tới lần thứ mấy mới "có" lần đầu.'],
    ['Bán quá chỗ', 'Overbooking', 'Bán nhiều vé hơn số ghế vì biết sẽ có khách không tới.'],
  ],
});
