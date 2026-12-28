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
  id: 'basics', title: 'Toán nền tảng', en: 'Maths Refresher',
  tagline: 'Từ bốn phép tính tới logarit, bằng những câu chuyện tiền bạc.',
  needs: 'Không cần nhớ gì về toán, bắt đầu từ bốn phép tính.',
  sources: [
    { name: 'Refresher Mathematics for Economics, University of Warwick', use: 'Khung chủ đề: số học, đại số, hệ phương trình, bậc hai, mũ và logarit, hàm số. Có bài giảng ngắn và bài tập miễn phí.', url: 'https://economicsnetwork.ac.uk/maths_refresher/' },
    { name: 'The Open University (OpenLearn), Succeed with maths: part 1', use: 'Số, phân số, phần trăm, số âm. Trình tự cho người lớn học lại từ đầu.', url: 'https://www.open.edu/openlearn/science-maths-technology/succeed-maths-part-1/content-section-overview' },
    { name: 'The Open University (OpenLearn), Succeed with maths: part 2', use: 'Công thức, luỹ thừa, ký hiệu khoa học, đọc đồ thị.', url: 'https://www.open.edu/openlearn/science-maths-technology/succeed-maths-part-2/content-section-overview' },
  ],
  parts: [
    { name: 'Con số', note: 'Tính đúng, so sánh đúng, không bị phần trăm đánh lừa', modules: [1, 2, 3] },
    { name: 'Chữ và phương trình', note: 'Tìm con số chưa biết', modules: [4, 5, 6] },
    { name: 'Đường thẳng', note: 'Biến công thức thành hình vẽ', modules: [7, 8] },
    { name: 'Đường cong và hàm số', note: 'Luỹ thừa, parabol, lãi kép, logarit', modules: [9, 10, 11, 12] },
    { name: 'Tiếng Toán', note: 'Sẵn sàng cho Toán cho kinh tế', modules: [13] },
  ],
  modules: [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12, m13],
  labs: { numline: A.NumLineLab, fraction: A.FractionLab, pctchain: A.ChainLab, square2: A.Square2Lab, scale: A.ScaleLab, distance: A.DistanceLab, rise: A.RiseLab, gym: A.GymLab, square: B.SquareLab, parabola: B.ParabolaLab, shift: B.ShiftLab, machine: B.MachineLab, logruler: B.LogRulerLab, growth: B.GrowthLab, sigma: B.SigmaLab },
  pics: PICS, covers: COVERS, face: 7,
  symbols: [
    ['≤', 'nhỏ hơn hoặc bằng'], ['≥', 'lớn hơn hoặc bằng'], ['≠', 'khác'], ['≈', 'gần bằng'], ['±', 'làm hai lần: một lần cộng, một lần trừ'],
    ['∈', 'thuộc, nằm trong'], ['⇒', 'suy ra'], ['⇔', 'khi và chỉ khi'],
    ['P', 'giá'], ['Q', 'lượng'], ['f(x)', 'đầu ra của máy f khi bỏ x vào'], ['g(f(x))', 'chạy máy f trước, rồi máy g'], ['f⁻¹', 'hàm ngược: từ đầu ra tìm về đầu vào'],
    ['Δx', 'phần x thay đổi'], ['Δy', 'phần y thay đổi'], ['ΔP', 'phần giá thay đổi'], ['ΔQ', 'phần lượng thay đổi'], ['Σ', 'cộng tất cả lại'], ['`\\bar{x}`', 'trung bình của các x'],
    ['`A_0`', 'số tiền lúc đầu'], ['e', 'số ≈ 2,718'], ['ln', 'logarit cơ số e'], ['log', 'logarit: số mũ là mấy? Không ghi cơ số thì là 10'], ['D', 'b² − 4ac, phần nằm trong căn'],
  ],
  symbolsIn: { rise: 'Δx Δy', growth: 'log', logruler: 'log', mirror: 'f⁻¹', shift: 'f(x)', distance: '≤' },
});
