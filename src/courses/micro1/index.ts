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
import m15 from './m15';
import * as F from './firm';
import * as M from './market';
import { COVERS, PICS } from './visuals';

export default defineCourse({
  id: 'micro1', title: 'Vi mô 1', en: 'Principles of Microeconomics',
  tagline: 'Người mua, người bán, giá cả và chính sách.',
  needs: 'Không cần biết gì trước.',
  sources: [
    { name: 'MIT OpenCourseWare 14.01, Fall 2023 (Prof. Jonathan Gruber)', use: 'Phạm vi và trình tự. Có video, đề bài và lời giải miễn phí.', url: 'https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/' },
    { name: 'CORE Econ, The Economy 2.0: Microeconomics', use: 'Giáo trình mở, đọc song song từng chương.', url: 'https://books.core-econ.org/the-economy/microeconomics/0-3-contents.html' },
  ],
  parts: [
    { name: 'Nhập môn', note: 'Cách nghĩ và công cụ dùng suốt khoá', modules: [1, 2, 3] },
    { name: 'Người mua và hãng', note: 'Phía sau đường cầu và đường cung', modules: [4, 5, 6] },
    { name: 'Thị trường và quyền lực', note: 'Khi nào thị trường tốt, khi nào bị thao túng', modules: [7, 8, 9] },
    { name: 'Mở rộng', note: 'Việc làm, thương mại, rủi ro', modules: [10, 11, 12] },
    { name: 'Chính sách và con người', note: 'Nhà nước làm gì, người thật cư xử ra sao', modules: [13, 14, 15] },
  ],
  modules: [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12, m13, m14, m15],
  labs: { ppf: F.PpfLab, trade: F.TradeLab, market: M.MarketLab, elasticity: M.ElasticityLab, surplus: M.SurplusLab, control: M.ControlLab, tax: M.TaxLab, tariff: M.TariffLab, externality: M.ExternalityLab, budget: F.BudgetLab, cost: F.CostLab, firm: F.FirmLab, monopoly: F.MonopolyLab, game: F.GameLab, labour: F.LabourLab, lorenz: F.LorenzLab, lemons: F.LemonsLab },
  pics: PICS, covers: COVERS, face: 2,
  symbols: [
  ['P', 'giá'], ['Q', 'lượng'], ['Qd', 'lượng muốn mua'], ['Qs', 'lượng muốn bán'], ['ΔQ', 'phần Q thay đổi (Δ là “thay đổi”)'], ['E', 'độ co giãn'],
  ['U', 'hữu dụng, mức hài lòng'], ['MU', 'vui thêm từ một món nữa'], ['MRS', 'tỉ lệ thay thế biên'], ['MB', 'lợi ích biên'], ['MC', 'chi phí biên, của đơn vị kế tiếp'], ['MR', 'doanh thu biên, thu thêm từ đơn vị kế tiếp'],
  ['FC', 'chi phí cố định'], ['VC', 'chi phí biến đổi'], ['TC', 'tổng chi phí'], ['ATC', 'chi phí bình quân mỗi đơn vị'], ['AVC', 'chi phí biến đổi bình quân'],
  ['MPL', 'phần một thợ nữa làm thêm được'], ['MPK', 'phần một máy nữa làm thêm được'], ['VMPL', 'số tiền một thợ nữa làm ra'], ['CS', 'phần lời của người mua'], ['PS', 'phần lời của người bán'], ['DWL', 'phần lợi mất trắng'],
  ['PV', 'giá trị quy về hôm nay'], ['FV', 'số tiền trong tương lai'], ['NPV', 'lời lỗ quy về hôm nay'], ['EV', 'trung bình của ván may rủi'], ['EU', 'hữu dụng trung bình'], ['β', 'mức coi trọng tương lai'],
],
  symbolsIn: { cost: 'MC ATC AVC', firm: 'P MC MR ATC AVC', monopoly: 'P MC MR', labour: 'VMPL', elasticity: 'E', zones: 'AVC ATC' },
});
