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
  id: 'macro2', title: 'Vĩ mô 2', en: 'Intermediate Macroeconomics',
  tagline: 'Tự suy ra tăng trưởng, chu kỳ và chính sách bằng toán.',
  needs: 'Nên học xong Vĩ mô 1 và Toán cho kinh tế.',
  sources: [
    { name: 'Garin, Lester và Sims, Intermediate Macroeconomics (University of Notre Dame)', use: 'Giáo trình tặng miễn phí của tác giả. Trang này có bài giảng và liên kết tải sách, đọc song song từng chương.', url: 'https://sites.nd.edu/esims/textbook/' },
    { name: 'Pablo Kurlat, A Course in Modern Macroeconomics', use: 'Sách đọc của LSE EC2B1. Mục lục và hai chương mẫu mở miễn phí (tiêu dùng, chu kỳ kinh doanh thực).', url: 'https://sites.google.com/view/pkurlat/a-course-in-modern-macroeconomics' },
    { name: 'LSE EC2B1 Macroeconomics II, 2026/27', use: 'Đối chiếu phạm vi: tăng trưởng, khủng hoảng, và vĩ mô có nền tảng vi mô.', url: 'https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EC/2026_EC2B1.htm' },
    { name: 'MIT 14.05 Intermediate Macroeconomics, Spring 2013 (Prof. George-Marios Angeletos)', use: 'Đối chiếu trình tự và bài đọc kinh điển. Đây là bản sao của MIT OpenCourseWare.', url: 'https://ocw.iti.hr/courses/economics/14-05-intermediate-macroeconomics-spring-2013/calendar-and-readings/' },
    { name: 'FRED, Ngân hàng Dự trữ Liên bang St. Louis', use: 'Số liệu nước Mỹ trong bài, tải tháng 12/2026.', url: 'https://fred.stlouisfed.org/' },
  ],
  parts: [
    { name: 'Dài hạn', note: 'Máy móc, con người, ý tưởng, và vì sao có nước giàu', modules: [1, 2, 3, 4] },
    { name: 'Nền tảng vi mô', note: 'Người dân tiêu, để dành, đầu tư và tìm việc ra sao', modules: [5, 6, 7, 8] },
    { name: 'Chu kỳ', note: 'Hai cách giải thích kinh tế lên xuống', modules: [9, 10] },
    { name: 'Chính sách và khủng hoảng', note: 'Lãi suất, nợ công, tỷ giá, ngân hàng', modules: [11, 12, 13, 14] },
  ],
  modules: [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12, m13, m14],
  labs: { cobb: A.CobbLab, solow: A.SolowLab, golden: A.GoldenLab, converge: A.ConvergeLab, ideas: A.IdeasLab, euler: A.EulerLab, windfall: A.WindfallLab, ramsey: A.RamseyLab, pension: A.PensionLab, usercost: A.UserCostLab, beveridge: B.BeveridgeLab, rbc: B.RbcLab, nk: B.NkLab, bias: B.BiasLab, trap: B.TrapLab, snow: B.SnowLab, current: B.CurrentLab, overshoot: B.OvershootLab, attack: B.AttackLab, run: B.RunLab, fire: B.FireLab },
  pics: PICS, covers: COVERS, face: 2,
  symbols: [
    ['Y', 'sản lượng, cũng là thu nhập cả nước'], ['K', 'vốn: máy móc, nhà xưởng của cả nước', [1, 2, 3, 4, 9]], ['K', 'vốn của một hãng', [7]], ['L', 'số người làm', [1, 2, 3, 4]], ['A', 'công nghệ: cùng máy cùng người mà làm ra nhiều hay ít', [1, 2, 3, 4, 9]], ['α', 'số mũ của vốn, cũng là phần bánh trả cho vốn'],
    ['y', 'sản lượng mỗi người', [1, 2, 3, 4, 6]], ['y', 'thu nhập của một người', [5]], ['k', 'vốn mỗi người'], ['k*', 'vốn mỗi người lúc đứng yên'], ['c', 'tiêu dùng mỗi người', [2, 5, 6, 8, 9, 10]], ['w', 'lương thực'], ['H', 'tay nghề mỗi người', [3]], ['`\\hat k`', 'vốn trên mỗi công nhân hiệu quả'], ['`\\hat y`', 'sản lượng trên mỗi công nhân hiệu quả'], ['MPK', 'phần một máy nữa làm thêm được'], ['MPL', 'phần một người nữa làm thêm được'],
    ['s', 'tỉ lệ để dành', [2, 3, 4, 6, 9]], ['s', 'số tiền để dành', [5]], ['δ', 'phần máy hỏng mỗi năm'], ['n', 'tốc độ tăng dân số', [3, 4, 6]], ['g', 'tốc độ tăng của công nghệ', [3, 4]], ['g', 'tốc độ tăng của lương mỗi người', [6]], ['g', 'tốc độ tăng của GDP', [12]], ['λ', 'tốc độ hội tụ: mỗi năm khép lại mấy phần khoảng cách'],
    ['N', 'số dân', [4]], ['N', 'số giờ làm mỗi ngày', [8, 9]], ['ℓ', 'tỉ lệ người làm nghiên cứu'], ['z', 'phần A tăng thêm nhờ một người nghiên cứu', [4]], ['γ', 'ý tưởng cũ giúp tìm ý tưởng mới tới đâu'],
    ['r', 'lãi suất thực'], ['i', 'lãi suất ghi trên giấy', [10, 11, 13]], ['β', 'mức coi trọng tương lai, từ 0 tới 1'], ['ρ', 'mức sốt ruột: càng cao càng coi nhẹ tương lai'], ['σ', 'ghét tiêu không đều tới đâu'], ['W', 'của cải cả đời quy về hôm nay', [5]],
    ['q', 'giá thị trường của $1 máy nằm trong hãng', [7]], ['ψ', 'độ khó của việc lắp máy nhanh'], ['I', 'đầu tư', [7, 13]],
    ['u', 'độ vui', [5, 6, 9]], ['u', 'tỉ lệ thất nghiệp', [8]], ['a', 'thu nhập không do làm mà có', [8, 9]], ['d', 'tỉ lệ người có việc bị mất việc mỗi tháng', [8]], ['h', 'tỉ lệ người thất nghiệp tìm được việc mỗi tháng', [8]], ['U', 'số người đang tìm việc', [8]], ['V', 'số việc trống', [8]], ['m', 'độ khớp: người và việc hợp nhau, tìm nhau dễ tới đâu', [8]], ['θ', 'số việc trống trên mỗi người thất nghiệp'],
    ['π', 'lạm phát'], ['`\\pi^e`', 'lạm phát dân dự đoán'], ['ȳ', 'phần sản lượng nhà nước muốn vượt mức bình thường'], ['ỹ', 'khoảng cách sản lượng: lệch mấy % khỏi mức bình thường'], ['`r_n`', 'lãi suất trung lập: không đẩy cũng không hãm'],
    ['κ', 'giá dễ đổi tới đâu'], ['`\\varepsilon`', 'cú sốc chi phí, như giá dầu'], ['φ', 'lạm phát tăng 1 điểm thì tăng lãi suất mấy điểm'], ['ω', 'mức coi trọng sản lượng so với lạm phát'],
    ['G', 'chính phủ mua hàng', [12, 13]], ['T', 'thuế', [12]], ['B', 'số tiền chính phủ vay', [12]], ['b', 'nợ công so với GDP', [12]], ['sp', 'thặng dư ngân sách chưa kể tiền lãi, so với GDP'], ['C', 'tiêu dùng cả nước', [13]], ['CA', 'cán cân vãng lai: dư hay hụt với nước ngoài'], ['S', 'tiết kiệm cả nước', [13]], ['NX', 'xuất khẩu trừ nhập khẩu'], ['E', 'tỷ giá: số ngoại tệ đổi được một đồng nội tệ', [13]],
  ],
  symbolsIn: { cobb: 'y k α', solow: 's δ k*', golden: 's', converge: 'α δ n g', euler: 'r', ramsey: 'k c', usercost: 'r', beveridge: 'θ', nk: 'κ', bias: 'ω', snow: 'r g' },
});
