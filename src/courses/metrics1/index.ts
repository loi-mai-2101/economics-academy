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
import * as A from './labsA';
import * as B from './labsB';
import { COVERS, PICS } from './visuals';

export default defineCourse({
  id: 'metrics1', title: 'Kinh tế lượng 1', en: 'Econometrics I',
  tagline: 'Từ "hai thứ đi cùng nhau" tới "thứ này gây ra thứ kia".',
  needs: 'Nên học xong Thống kê.',
  sources: [
    { name: 'LSE EC1C1, Econometrics I (2026/27)', use: 'Khung chủ đề của môn: thí nghiệm ngẫu nhiên, OLS, bỏ sót biến, suy luận, sai số chuẩn, lập trình cơ bản.', url: 'https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EC/2026_EC1C1.htm' },
    { name: 'MIT 14.32, Econometric Data Science, Spring 2022 (Prof. Joshua Angrist)', use: 'Trình tự: kết quả tiềm năng trước, hồi quy sau. Đề cương có danh sách ghi chú bài giảng và bài báo nên đọc.', url: 'https://economics.mit.edu/sites/default/files/inline-files/Syl32SP22r3_0.pdf' },
    { name: 'MIT OpenCourseWare 14.32, Econometrics, Spring 2007', use: 'Danh sách chủ đề chi tiết: tính chất của OLS, biến giả, kiểm định F, phương sai thay đổi.', url: 'https://ocw.mit.edu/courses/14-32-econometrics-spring-2007/pages/readings/' },
    { name: 'Nick Huntington-Klein, The Effect', use: 'Sách mở, lời văn dễ đọc. Chương 13 về hồi quy đọc song song rất hợp.', url: 'https://theeffectbook.net/ch-StatisticalAdjustment.html' },
    { name: 'Hanck, Arnold, Gerber và Schmelzer, Introduction to Econometrics with R', use: 'Sách mở, bám theo giáo trình Stock và Watson. Để luyện thêm bằng R.', url: 'https://www.econometrics-with-r.org/' },
    { name: 'Card và Krueger (1994), Minimum Wages and Employment', use: 'Số liệu lương tối thiểu ở chương 13.', url: 'https://fairmodel.econ.yale.edu/ec438/card1.pdf' },
    { name: 'Carter, Greenberg và Walker (2017), thí nghiệm laptop ở West Point', use: 'Bảng cân bằng ở chương 2 và bảng kết quả ở chương 13.', url: 'https://blueprintlabs.mit.edu/research/the-impact-of-computer-usage-on-academic-performance-evidence-from-a-randomized-trial-at-the-united-states-military-academy' },
  ],
  parts: [
    { name: 'Câu hỏi nhân quả', note: 'Điều ta muốn biết, và cách trả lời sạch nhất', modules: [1, 2] },
    { name: 'Hồi quy một biến', note: 'Kẻ đường, đo độ chắc, đọc bảng', modules: [3, 4, 5] },
    { name: 'Giữ thứ khác cố định', note: 'So người giống nhau, và biết mình còn thiếu gì', modules: [6, 7] },
    { name: 'Mô hình linh hoạt và sai số đúng', note: 'Nhóm, đường cong, phần trăm, nhiều kiểm định', modules: [8, 9, 10, 11] },
    { name: 'Làm thật', note: 'Tự chạy bằng Python, rồi đọc một bài báo', modules: [12, 13] },
  ],
  modules: [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12, m13],
  labs: { select: A.SelectLab, balance: A.BalanceLab, fit: A.FitLab, drag: A.DragLab, slopes: A.SlopesLab, sig: A.SigLab, partial: A.PartialLab, ovb: A.OvbLab, collider: A.ColliderLab, interact: B.InteractLab, quad: B.QuadLab, log: B.LogLab, fan: B.FanLab, cluster: B.ClusterLab, collin: B.CollinLab, atten: B.AttenLab, did: B.DidLab },
  pics: PICS, covers: COVERS, face: 3,
  symbols: [
    ['Y(1)', 'kết quả của một người nếu được can thiệp'], ['Y(0)', 'kết quả của chính người đó nếu không được can thiệp'],
    ['D', 'biến 0/1: 1 là có, 0 là không'], ['X', 'biến giải thích, đứng bên phải phương trình'], ['X₁', 'biến giải thích thứ nhất, thường là biến ta quan tâm'], ['X₂', 'biến giải thích thứ hai'], ['Y', 'kết quả ta muốn giải thích'], ['W', 'biến có thể bị bỏ quên'], ['Z', 'cú hích từ bên ngoài, như lá thăm'],
    ['β₀', 'điểm cắt thật'], ['β₁', 'độ dốc thật của X, không ai thấy được'], ['β₂', 'hệ số thật của biến thứ hai'], ['β₃', 'hệ số thật của biến thứ ba'], ['`\\hat\\beta_1`', 'độ dốc tính được từ mẫu'], ['`\\hat\\beta_0`', 'điểm cắt tính được từ mẫu'],
    ['u', 'nhiễu: mọi thứ khác ảnh hưởng tới Y'], ['`\\hat u`', 'phần dư: Y thật trừ Y dự đoán'], ['E(u | X)', 'trung bình của nhiễu ở từng mức X'], ['`\\bar{X}`', 'trung bình của X trong mẫu'], ['δ', 'biến bị quên đi cùng X bao nhiêu'],
    ['OLS', 'bình phương nhỏ nhất: cách chọn đường'], ['SSR', 'tổng bình phương phần dư'], ['R²', 'phần dao động của Y mà đường đoán được'], ['R₁²', 'phần X₁ mà các biến khác đoán được'],
    ['SE', 'sai số chuẩn: hệ số dao động cỡ nào từ mẫu này sang mẫu khác'], ['t', 'hệ số cách giả thuyết mấy sai số chuẩn'], ['F', 'thử nhiều hệ số cùng lúc, quanh 1 là chẳng có gì'], ['P-value', 'khả năng thấy dữ liệu lạ cỡ này trở lên, nếu H₀ đúng'], ['H₀', 'giả thuyết đem ra thử, thường là "hệ số bằng 0"'],
    ['n', 'số quan sát'], ['k', 'số biến giải thích, hoặc số nhóm'], ['q', 'số hệ số bị ép cùng lúc'], ['m', 'số người trong mỗi cụm'], ['ρ', 'tương quan giữa hai người cùng cụm'],
  ],
  symbolsIn: { fit: 'SSR', drag: 'X Y R²', slopes: 'SE X u', sig: 'SE t P-value', partial: '', ovb: 'X Y W β₂ δ', collin: 'X₁ X₂ t F', fan: 'SE', cluster: 'SE', atten: 'X Y', anatomy: 'R² Y', parts: '', spread: 'X', dags: 'X Y W', resid: 'SE X', designs: 'X Y Z', quad: 'X' },
});
