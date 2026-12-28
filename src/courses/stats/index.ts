import { defineCourse } from '../../dsl';
import m01 from './m01';
import m02 from './m02';
import m03 from './m03';
import m04 from './m04';
import m05 from './m05';
import m06 from './m06';
import m07 from './m07';
import m08 from './m08';
import m09 from './m09';
import m10 from './m10';
import m11 from './m11';
import m12 from './m12';
import m13 from './m13';
import m14 from './m14';
import * as A from './labsA';
import * as B from './labsB';
import { COVERS, PICS } from './visuals';

export default defineCourse({
  id: 'stats', title: 'Thống kê', en: 'Elementary Statistical Theory',
  tagline: 'Từ một mẫu nhỏ, nói được gì về cả thế giới, và chắc tới đâu.',
  needs: 'Nên học xong Toán cho kinh tế.',
  sources: [
    { name: 'LSE ST109, Elementary Statistical Theory I', use: 'Khung chủ đề nửa đầu: mô tả dữ liệu, xác suất, biến ngẫu nhiên, phân phối (chương 1–7).', url: 'https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/ST/2026_ST109.htm' },
    { name: 'LSE ST110, Elementary Statistical Theory II', use: 'Khung chủ đề nửa sau: phân phối mẫu, ước lượng, kiểm định, ANOVA, hồi quy (chương 8–14).', url: 'https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/ST/2026_ST110.htm' },
    { name: 'MIT OpenCourseWare 14.30, Spring 2009 (Prof. Konrad Menzel)', use: 'Môn thống kê dành cho kinh tế: trình tự và độ sâu. Có ghi chép bài giảng miễn phí.', url: 'https://ocw.mit.edu/courses/14-30-introduction-to-statistical-methods-in-economics-spring-2009/' },
    { name: 'MIT OpenCourseWare 18.05, Spring 2022 (Jeremy Orloff, Jennifer French Kamrin)', use: 'Cách dạy bằng mô phỏng, ví dụ Bayes và kiểm định.', url: 'https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/' },
    { name: 'Cục Dự trữ Liên bang Mỹ, Survey of Consumer Finances 2022', use: 'Số liệu tài sản hộ gia đình ở chương 1.', url: 'https://www.federalreserve.gov/publications/october-2023-changes-in-us-family-finances-from-2019-to-2022.htm' },
  ],
  parts: [
    { name: 'Dữ liệu và xác suất', note: 'Tóm tắt số liệu, đếm khả năng, cập nhật niềm tin', modules: [1, 2, 3] },
    { name: 'Các mô hình của may rủi', note: 'Kỳ vọng, dao động, và những phân phối hay gặp', modules: [4, 5, 6, 7] },
    { name: 'Từ mẫu tới sự thật', note: 'Vì sao một nhóm nhỏ nói được về cả đám đông', modules: [8, 9, 10, 11] },
    { name: 'Kết luận cho đúng', note: 'Kiểm định, thí nghiệm và những cái bẫy', modules: [12, 13, 14] },
  ],
  modules: [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12, m13, m14],
  labs: { centre: A.CentreLab, hist: A.HistLab, birthday: A.BirthdayLab, bayes: A.BayesLab, balance: A.BalanceLab, overbook: A.OverbookLab, normal: A.NormalLab, cloud: A.CloudLab, portfolio: A.PortfolioLab, poll: A.PollLab, lln: B.LlnLab, clt: B.CltLab, like: B.LikeLab, ci: B.CiLab, pval: B.PvalLab, power: B.PowerLab, shuffle: B.ShuffleLab, hack: B.HackLab, regress: B.RegressLab },
  pics: PICS, covers: COVERS, face: 6,
  symbols: [
    ['P(A)', 'xác suất để A xảy ra'], ['P(A | B)', 'xác suất của A, biết rằng B đã xảy ra'], ['C(n, k)', 'số cách chọn k trong n, không kể thứ tự'],
    ['X', 'con số chưa biết trước, do may rủi quyết định'], ['E(X)', 'kỳ vọng: trung bình về lâu dài của X'], ['Var(X)', 'phương sai: trung bình của bình phương độ lệch'], ['SD', 'độ lệch chuẩn: thường lệch khỏi trung bình bao xa'], ['E(Y | X)', 'trung bình của Y khi đã biết X'],
    ['Cov(X, Y)', 'hiệp phương sai: dương là cùng chiều, âm là ngược chiều'], ['ρ', 'hệ số tương quan, từ −1 tới 1'], ['r', 'tương quan tính từ mẫu'], ['w', 'phần tiền bỏ vào quỹ A'],
    ['`\\bar{x}`', 'trung bình tính từ mẫu'], ['`\\bar{y}`', 'trung bình của Y trong mẫu'], ['`\\bar{X}`', 'trung bình của mẫu khi chưa rút, nên còn may rủi'], ['`\\hat{p}`', 'tỉ lệ tính từ mẫu'], ['`\\hat{y}`', 'giá trị Y mà đường thẳng dự đoán'], ['`f(x)`', 'độ cao của đường mật độ tại x'],
    ['n', 'số quan sát, hoặc số lần thử'], ['s', 'độ lệch chuẩn tính từ mẫu'], ['μ', 'trung bình thật, của cả tổng thể'], ['σ', 'độ lệch chuẩn thật, của cả tổng thể'], ['σ²', 'phương sai thật'],
    ['p', 'xác suất "có" trong một lần, hoặc tỉ lệ thật'], ['λ', 'số sự kiện trung bình trong một khoảng thời gian'], ['z', 'cách trung bình mấy độ lệch chuẩn'],
    ['SE', 'sai số chuẩn: mẫu này khác mẫu kia cỡ nào'], ['θ', 'con số thật mà ta muốn đoán'], ['`\\hat\\theta`', 'con số đoán được cho θ'], ['`L(p)`', 'dữ liệu đang có dễ xảy ra tới đâu, nếu tỉ lệ thật là p'], ['μ₀', 'giá trị của trung bình mà H₀ nêu ra'], ['MSE', 'sai số bình phương trung bình của một cách đoán'], ['MLE', 'cách đoán làm cho dữ liệu dễ xảy ra nhất'], ['t', 'dữ liệu cách giả thuyết mấy sai số chuẩn'],
    ['H₀', 'giả thuyết "không có gì đặc biệt"'], ['H₁', 'điều ngược lại với H₀'], ['α', 'mức báo động giả ta chấp nhận'], ['β', 'xác suất bỏ sót một điều có thật'], ['P-value', 'khả năng thấy dữ liệu lạ cỡ này trở lên, nếu H₀ đúng'], ['χ²', 'tổng độ lệch giữa số đếm thật và số lẽ ra phải có'], ['F', 'khác biệt giữa các nhóm chia khác biệt trong nhóm'],
  ],
  symbolsIn: { normal: 'μ σ z', bell: 'μ σ', portfolio: 'w', clt: 'n μ σ SE', like: 'p', ci: 'μ n', pval: 'P-value', power: 'n α β', hack: 'P-value' },
});
