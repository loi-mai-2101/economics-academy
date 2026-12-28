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
import * as A from './labs';
import * as B from './labs2';
import { COVERS, PICS } from './visuals';

export default defineCourse({
  id: 'reasoning', title: 'Tư duy và lập luận kinh tế', en: 'Economic Reasoning',
  tagline: 'Đọc, cãi và viết có bằng chứng.',
  needs: 'Nên học xong Vi mô 1. Có Vĩ mô 1 và Thống kê thì càng tốt.',
  sources: [
    { name: 'LSE EC1P1 Economic Reasoning, course guide 2026/27', use: 'Khung của môn: đo lường, mô hình, bằng chứng, chính sách, áp vào chuyện thời sự.', url: 'https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EC/2026_EC1P1.htm' },
    { name: 'CORE Econ, Economy, Society, and Public Policy', use: 'Giáo trình mở về cách nhà kinh tế nghĩ và đánh giá chính sách.', url: 'https://books.core-econ.org/espp/book/text/0-3-contents.html' },
    { name: 'CORE Econ, Doing Economics', use: 'Dự án thực hành với dữ liệu thật, gồm cả dự án thuế đường.', url: 'https://books.core-econ.org/doing-economics/book/text/0-3-contents.html' },
    { name: 'Harvard, Writing Economics (Neugeboren và Jacobson)', use: 'Cách viết và trích nguồn cho sinh viên kinh tế. Bản PDF miễn phí.', url: 'https://sites.asit.columbia.edu/wp-content/uploads/sites/18/2018/03/writingec_f2014_0.pdf' },
  ],
  parts: [
    { name: 'Nghĩ cho rõ', note: 'Câu hỏi, mô hình, lập luận', modules: [1, 2, 3] },
    { name: 'Nghĩ cho xa', note: 'Bẫy hay gặp, phản ứng của con người', modules: [4, 5] },
    { name: 'Đọc bằng chứng', note: 'Nhân quả, con số, biểu đồ', modules: [6, 7] },
    { name: 'Cân và cãi', note: 'Chính sách và các trường phái', modules: [8, 9] },
    { name: 'Đọc, viết, làm trọn', note: 'Từ bài nghiên cứu tới bài của bạn', modules: [10, 11, 12] },
  ],
  modules: [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12],
  labs: { disagree: A.DisagreeLab, assume: A.AssumeLab, regress: A.RegressLab, rent: A.RentLab, road: A.RoadLab, did: A.DidLab, chart: B.ChartLab, base: B.BaseLab, npv: B.NpvLab, weights: B.WeightsLab, schools: B.SchoolsLab, ci: B.CiLab, soda: B.SodaLab },
  pics: PICS, covers: COVERS, face: 6,
  symbols: [
    ['GDP', 'tổng giá trị hàng hoá và dịch vụ cuối cùng làm ra trong một năm'], ['CPI', 'chỉ số giá tiêu dùng, đo mức giá chung'], ['PV', 'giá trị quy về hôm nay'], ['r', 'lãi suất chiết khấu mỗi năm'],
  ],
  symbolsIn: { chart: 'GDP' },
});
