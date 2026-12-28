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
  id: 'math', title: 'Toán cho kinh tế', en: 'Calculus and Linear Algebra',
  tagline: 'Đạo hàm, tối ưu, ma trận: ngôn ngữ của mọi mô hình.',
  needs: 'Nên học xong Toán nền tảng và Vi mô 1.',
  sources: [
    { name: 'LSE MA108, Methods in Calculus and Linear Algebra', use: 'Khung chủ đề và độ sâu của môn. Danh sách sách tham khảo của trường.', url: 'https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/MA/2026_MA108.htm' },
    { name: 'LSE MA107, Quantitative Methods (Mathematics)', use: 'Các chủ đề gắn với kinh tế: dãy số, phương trình sai phân, vi phân.', url: 'https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/MA/2026_MA107.htm' },
    { name: 'MIT OpenCourseWare 18.01, Fall 2006', use: 'Giải tích một biến: chương 1–7. Có video, đề bài và lời giải miễn phí.', url: 'https://ocw.mit.edu/courses/18-01-single-variable-calculus-fall-2006/' },
    { name: 'MIT OpenCourseWare 18.02, Fall 2007', use: 'Giải tích nhiều biến: chương 8–11.', url: 'https://ocw.mit.edu/courses/18-02-multivariable-calculus-fall-2007/' },
    { name: 'MIT OpenCourseWare 18.06, Spring 2010 (Prof. Gilbert Strang)', use: 'Đại số tuyến tính: chương 12–14.', url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/' },
  ],
  parts: [
    { name: 'Đạo hàm', note: 'Đo sự thay đổi, từ con số tới phần trăm', modules: [1, 2, 3, 4] },
    { name: 'Tối ưu và cộng dồn', note: 'Chọn mức tốt nhất, cộng tiền theo thời gian', modules: [5, 6, 7] },
    { name: 'Nhiều biến', note: 'Đánh đổi, ràng buộc và giá bóng', modules: [8, 9, 10, 11] },
    { name: 'Ma trận và thời gian', note: 'Giải cả hệ, đoán đường đi dài hạn', modules: [12, 13, 14] },
  ],
  modules: [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12, m13, m14],
  labs: { line: A.LineLab, growth: A.GrowthLab, secant: A.SecantLab, exp: A.ExpLab, profit: A.ProfitLab, cubic: A.CubicLab, series: A.SeriesLab, riemann: A.RiemannLab, cs: A.CsLab, contour: B.ContourLab, hessian: B.HessianLab, ols: B.OlsLab, tangency: B.TangencyLab, transform: B.TransformLab, islm: B.IsLmLab, path: B.PathLab, cobweb: B.CobwebLab, eigen: B.EigenLab },
  pics: PICS, covers: COVERS, face: 5,
  symbols: [
    ['C(Q)', 'tổng chi phí khi làm Q đơn vị'], ['R(Q)', 'doanh thu khi bán Q đơn vị'], ['π(Q)', 'tiền lãi khi làm Q đơn vị'], ["f'(x)", 'đạo hàm: độ dốc của f tại x'], ["f''(x)", 'đạo hàm bậc hai: độ dốc đang tăng hay giảm'], ["C'(Q)", 'chi phí biên'], ["R'(Q)", 'doanh thu biên'],
    ['P', 'giá'], ['Q', 'lượng'], ['MR', 'doanh thu biên: thu thêm từ đơn vị kế tiếp'], ['MC', 'chi phí biên: tốn thêm cho đơn vị kế tiếp'], ['AC', 'chi phí bình quân mỗi đơn vị'], ['E', 'độ co giãn'], ['CS', 'thặng dư: phần lời của người mua'],
    ['Δx', 'phần x thay đổi'], ['dy/dx', 'y đổi bao nhiêu trên mỗi chút x đổi'], ['ln', 'logarit tự nhiên: e mũ mấy thì ra số này'], ['r', 'lãi suất'], ['PV', 'giá trị quy về hôm nay'],
    ['L', 'lao động'], ['K', 'vốn: máy, lò'], ['MPL', 'phần một thợ nữa làm thêm được'], ['MPK', 'phần một máy nữa làm thêm được'], ['U', 'hữu dụng, mức hài lòng'], ['MRS', 'tỉ lệ thay thế biên: chịu bớt mấy y để thêm một x'],
    ['∂f/∂x', 'đạo hàm riêng: chỉ x đổi, biến khác đứng yên'], ['∇f', 'gradient: mũi tên chỉ hướng tăng nhanh nhất'], ['i', 'lãi suất (%)'], ['Y', 'sản lượng của cả nước (GDP)'],
  ],
  symbolsIn: { line: 'C(Q)', secant: 'R(Q)', profit: 'MR MC', riemann: 'MC', cs: 'CS', contour: 'L K', tangency: 'U', islm: 'Y i' },
});
