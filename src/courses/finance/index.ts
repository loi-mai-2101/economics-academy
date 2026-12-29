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
  id: 'finance', title: 'Nguyên lý tài chính', en: 'Principles of Finance',
  tagline: 'Một khoản tiền tương lai, có rủi ro, đáng giá bao nhiêu hôm nay?',
  needs: 'Nên học xong Vi mô 1, Toán cho kinh tế và Thống kê. Chương 8 và 9 có nhắc tới hồi quy ở Kinh tế lượng 1.',
  sources: [
    { name: 'LSE FM214 Principles of Finance I (đề cương 2026/27)', use: 'Phạm vi phần thị trường: cổ phiếu, trái phiếu, danh mục, CAPM, thị trường hiệu quả, phái sinh.', url: 'https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/FM/2026_FM214.htm' },
    { name: 'LSE FM215 Principles of Finance II (đề cương 2026/27)', use: 'Phạm vi phần doanh nghiệp: chọn dự án, cơ cấu vốn, trả tiền cho cổ đông.', url: 'https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/FM/2026_FM215.htm' },
    { name: 'MIT OpenCourseWare 15.401 Finance Theory I, Fall 2008 (Prof. Andrew Lo)', use: 'Trình tự bài giảng. Có video và slide miễn phí. Đây là lớp cao học nhưng bắt đầu từ đầu.', url: 'https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/' },
    { name: 'MIT OpenCourseWare 15.402 Finance Theory II, Spring 2003', use: 'Cơ cấu vốn, WACC, quyền chọn thực.', url: 'https://ocw.mit.edu/courses/15-402-finance-theory-ii-spring-2003/pages/lecture-notes/' },
    { name: 'Aswath Damodaran, NYU Stern: lợi suất từng năm ở Mỹ, 1928–2025', use: 'Mọi con số lịch sử về cổ phiếu, trái phiếu và tín phiếu.', url: 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html' },
  ],
  parts: [
    { name: 'Tiền và thời gian', note: 'Đem tiền tương lai về hôm nay', modules: [1, 2] },
    { name: 'Định giá', note: 'Trái phiếu, cổ phiếu, dự án', modules: [3, 4, 5] },
    { name: 'Rủi ro', note: 'Đo rủi ro, chia nhỏ rủi ro, tính giá cho rủi ro', modules: [6, 7, 8, 9] },
    { name: 'Thị trường và phái sinh', note: 'Giá có đúng không, và mua bán chính rủi ro', modules: [10, 11, 12] },
    { name: 'Tài chính doanh nghiệp', note: 'Vay hay góp vốn, trả cổ đông, ai trông ai', modules: [13, 14] },
  ],
  modules: [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12, m13, m14],
  labs: { claims: A.ClaimsLab, loan: A.LoanLab, bond: A.BondLab, gordon: A.GordonLab, irr: A.IrrLab, horizon: A.HorizonLab, diversify: A.DiversifyLab, tangent: A.TangentLab, sml: B.SmlLab, apt: B.AptLab, walk: B.WalkLab, forward: B.ForwardLab, payoff: B.PayoffLab, binom: B.BinomLab, bs: B.BsLab, leverage: B.LeverageLab, tradeoff: B.TradeoffLab, bank: B.BankLab },
  pics: PICS, covers: COVERS, face: 7,
  symbols: [
    ['PV', 'giá trị quy về hôm nay'], ['NPV', 'giá trị hôm nay của tiền thu về, trừ vốn bỏ ra'], ['IRR', 'lãi suất chiết khấu làm NPV bằng 0'], ['EAR', 'lãi suất cả năm sau khi ghép lãi'], ['APR', 'lãi suất niêm yết cả năm, chưa ghép lãi'],
    ['C', 'tiền nhận mỗi kỳ', [2]], ['r', 'lãi suất, hay lợi suất đòi hỏi', [2, 3, 4, 5, 11, 12]], ['g', 'tốc độ tăng mỗi năm'], ['n', 'số kỳ', [2, 3]], ['m', 'số lần ghép lãi trong năm', [2]],
    ['y', 'lợi suất đáo hạn: một lãi suất chung cho mọi khoản tiền của trái phiếu', [3]], ['s₁', 'lãi suất năm cho khoản tiền nhận sau 1 năm'], ['s₂', 'lãi suất năm cho khoản tiền nhận sau 2 năm'], ['f₂', 'lãi suất của riêng năm thứ hai, khoá từ hôm nay'], ['D', 'kỳ hạn bình quân (năm)', [3]],
    ['P₀', 'giá hôm nay'], ['P₁', 'giá sau 1 năm'], ['D₁', 'cổ tức năm tới'], ['EPS', 'lợi nhuận trên mỗi cổ phiếu'], ['ROE', 'lợi nhuận chia vốn chủ'], ['P/E', 'giá chia lợi nhuận trên mỗi cổ phiếu'], ['b', 'phần lợi nhuận giữ lại, không chia', [4]],
    ['μ', 'lợi suất kỳ vọng', [6, 7, 8, 9]], ['σ', 'độ lệch chuẩn của lợi suất', [6, 7, 8, 9, 12]], ['σ²', 'phương sai của lợi suất', [6, 7, 8, 9]], ['ρ', 'tương quan, từ −1 tới 1', [7, 8]], ['w', 'phần tiền bỏ vào A', [7]], ['N', 'số cổ phiếu trong giỏ', [7]], ['cov', 'hiệp phương sai', [7, 8]], ['rf', 'lãi suất an toàn', [6, 7, 8, 9]], ['μM', 'lợi suất kỳ vọng của cả thị trường', [8]], ['σM', 'độ lệch chuẩn của cả thị trường', [8]],
    ['T', 'số năm giữ', [6]], ['Sharpe', 'phần lãi vượt lãi an toàn, chia cho độ lệch chuẩn'], ['γ', 'mức ghét rủi ro của nhà đầu tư', [7]], ['β', 'beta: thị trường nhích 1 thì tài sản này thường nhích bấy nhiêu'], ['α', 'phần lợi suất hơn mức CAPM đòi hỏi'],
    ['CAPM', 'mô hình nói lợi suất đòi hỏi chỉ phụ thuộc beta'], ['APT', 'mô hình tính lợi suất từ nhiều nhân tố, dựa trên không chênh lệch giá'], ['SMB', 'lợi suất nhóm công ty nhỏ trừ nhóm lớn'], ['HML', 'lợi suất nhóm "giá trị" trừ nhóm "tăng trưởng"'], ['ε', 'phần riêng của tài sản, trung bình bằng 0', [9]], ['F', 'phần bất ngờ của nhân tố chung', [9]],
    ['S₀', 'giá tài sản hôm nay'], ['F₀', 'giá kỳ hạn chốt hôm nay'], ['S', 'giá tài sản gốc', [12]], ['K', 'giá thực hiện ghi trong quyền'], ['T', 'số năm còn lại tới lúc đáo hạn', [12]], ['C', 'giá quyền mua', [12]], ['P', 'giá quyền bán', [12]], ['Δ', 'số cổ phiếu cần giữ để chép lại một quyền', [12]], ['q', 'xác suất dùng để định giá, không phải xác suất thật', [12]],
    ['V', 'tổng giá trị công ty', [13]], ['D', 'giá trị nợ', [13]], ['E', 'giá trị vốn chủ', [13]], ['rA', 'lợi suất của tài sản, tức công ty không vay'], ['rD', 'lãi suất nợ'], ['rE', 'lợi suất cổ đông đòi hỏi'], ['t', 'thuế suất', [13]], ['WACC', 'chi phí vốn bình quân, tính theo tỉ trọng nợ và vốn chủ'],
    ['IPO', 'lần đầu bán cổ phiếu ra công chúng'],
  ],
  symbolsIn: { bond: 'y', gordon: 'r g', irr: 'NPV IRR', diversify: 'ρ', tangent: 'ρ Sharpe', sml: 'β CAPM', apt: 'β', bs: 'Δ', leverage: 'WACC' },
});
