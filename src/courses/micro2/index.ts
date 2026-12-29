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
  id: 'micro2', title: 'Vi mô 2', en: 'Intermediate Microeconomics',
  tagline: 'Tự tay suy ra đường cầu, giá, hợp đồng và luật chơi, thay vì chỉ nhìn đồ thị.',
  needs: 'Nên học xong Vi mô 1 và Toán cho kinh tế.',
  sources: [
    { name: 'MIT OpenCourseWare 14.04, Fall 2020 (Prof. Robert Townsend)', use: 'Khung chính: sở thích, sản xuất, rủi ro, cân bằng tổng thể, thiết kế hợp đồng. Có video và đề bài.', url: 'https://ocw.mit.edu/courses/14-04-intermediate-microeconomic-theory-fall-2020/pages/calendar/' },
    { name: 'LSE EC2A1 Microeconomics II, đề cương 2026–2027', use: 'Đối chiếu phạm vi: cân bằng tổng thể, thất bại thị trường, lý thuyết trò chơi.', url: 'https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EC/2026_EC2A1.htm' },
    { name: 'MIT OpenCourseWare 14.03, Fall 2025 (Prof. David Autor)', use: 'Lý thuyết người tiêu dùng gắn với chính sách và dữ liệu thật.', url: 'https://ocw.mit.edu/courses/14-03-microeconomic-theory-and-public-policy-fall-2025/' },
  ],
  parts: [
    { name: 'Người tiêu dùng', note: 'Từ sở thích tới đường cầu và tiền bù', modules: [1, 2, 3, 4] },
    { name: 'Dùng lại công cụ đó', note: 'Giờ làm, tiết kiệm, rủi ro', modules: [5, 6] },
    { name: 'Hãng và cả nền kinh tế', note: 'Chi phí, ngành, cân bằng tổng thể', modules: [7, 8, 9] },
    { name: 'Quyền lực và chiến lược', note: 'Đặt giá, trò chơi, độc quyền nhóm', modules: [10, 11, 12] },
    { name: 'Khi thị trường không đủ', note: 'Thông tin lệch, ngoại ứng, luật chơi', modules: [13, 14] },
  ],
  modules: [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12, m13, m14],
  labs: {
    prefs: A.PrefsLab, corner: A.CornerLab, dual: A.DualLab, slutsky: A.SlutskyLab, welfare: A.WelfareLab, work: A.WorkLab, saving: A.SavingLab, risk: A.RiskLab, insure: A.InsureLab,
    isocost: B.IsocostLab, envelope: B.EnvelopeLab, entry: B.EntryLab, edgeworth: B.EdgeworthLab, walras: B.WalrasLab, menu: B.MenuLab, mixed: B.MixedLab, repeat: B.RepeatLab, cournot: B.CournotLab, pricing: B.PricingLab, signal: B.SignalLab, contract: B.ContractLab, publicgood: B.PublicLab, auction: B.AuctionLab,
  },
  pics: PICS, covers: COVERS, face: 9,
  symbols: [
    ['U', 'hữu dụng, mức hài lòng'], ['MRS', 'tỉ lệ thay thế biên: chịu bớt mấy y để thêm một chút x'], ['`U_x`', 'hữu dụng biên của x: vui thêm trên mỗi chút x'], ['`P_x`', 'giá của x (`P_y` là giá của y)'], ['M', 'ngân sách, số tiền có để tiêu'],
    ['`λ`', 'giá bóng: nới ràng buộc thêm một chút thì mục tiêu đổi bao nhiêu'], ['`\\mathcal{L}`', 'hàm Lagrange: mục tiêu ghép với ràng buộc'],
    ['V(P, M)', 'mức vui cao nhất với giá P và ngân sách M'], ['e(P, u)', 'số tiền ít nhất để vui mức u'], ['h', 'lượng mua khi được bù để vui như cũ (cầu Hicks)'],
    ['CV', 'tiền rút đi ở giá mới để vui như trước'], ['EV', 'tiền cho thêm ở giá cũ để vui như sau khi giá đổi', [4]], ['EV', 'giá trị kỳ vọng: trung bình của số tiền', [6]], ['CS', 'thặng dư tiêu dùng'],
    ['w', 'lương mỗi giờ', [5, 7, 8, 10]], ['w', 'số tiền có trong tay', [6, 13]], ['V', 'thu nhập không do đi làm', [5]], ['r', 'lãi suất', [5]], ['r', 'giá thuê một máy', [7]], ['β', 'mức coi trọng ngày mai so với hôm nay'], ['δ', 'giá trị hôm nay của 1 đơn vị nhận ở kỳ sau'],
    ['EU', 'hữu dụng kỳ vọng: trung bình của độ vui'], ['CE', 'số tiền chắc chắn vui ngang ván may rủi'], ['σ', 'độ lệch chuẩn. Bình phương lên là phương sai'], ['γ', 'mức ghét rủi ro'], ['`u\'`', 'độ dốc của hàm hữu dụng: vui thêm trên mỗi đô thêm'],
    ['L', 'số thợ hoặc số giờ công', [7, 8, 10]], ['K', 'số máy', [7]], ['K', 'mức đền: bảo hiểm trả bao nhiêu khi gặp nạn', [6]], ['MPL', 'hàng làm thêm trên mỗi chút thợ thêm'], ['MPK', 'hàng làm thêm trên mỗi chút máy thêm'], ['MRTS', 'thêm một chút thợ thì bớt được bao nhiêu máy'],
    ['MC', 'chi phí biên'], ['MR', 'doanh thu biên'], ['AC', 'chi phí bình quân'], ['ATC', 'chi phí bình quân mỗi đơn vị'], ['AVC', 'chi phí biến đổi bình quân'], ['SC', 'chi phí khi số máy đã cố định'], ['SMC', 'chi phí biên khi số máy đã cố định'], ['π', 'lợi nhuận', [8]], ['π', 'phần bù rủi ro', [6]],
    ['MRT', 'tỉ lệ chuyển đổi biên: làm thêm một x thì mất bao nhiêu y'], ['E', 'độ co giãn', [4, 10, 12]], ['E', 'lấy trung bình theo xác suất', [6]], ['|E|', 'độ lớn của độ co giãn, bỏ dấu trừ'], ['HHI', 'chỉ số tập trung: tổng bình phương thị phần'], ['θ', 'chất lượng, chỉ người bán biết'], ['W', 'phúc lợi xã hội: niềm vui của mọi người gộp thành một con số', [9]],
  ],
  symbolsIn: { work: 'V', prefs: 'MRS U', corner: 'MRS U', saving: 'β', risk: 'CE γ', insure: 'CE K', isocost: 'MRTS L K', edgeworth: 'MRS', envelope: 'K', entry: 'ATC', repeat: 'δ', dualmap: 'V(P, M) e(P, u) h' },
});
