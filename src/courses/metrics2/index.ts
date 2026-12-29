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
  id: 'metrics2', title: 'Kinh tế lượng 2', en: 'Econometric Data Science',
  tagline: 'Khi không được bốc thăm, làm sao vẫn tìm ra nguyên nhân.',
  needs: 'Nên học xong Kinh tế lượng 1 và Toán cho kinh tế.',
  sources: [
    { name: 'LSE EC2C1, Econometrics II (2026/27)', use: 'Khung chủ đề: OLS, biến công cụ, hợp lý cực đại, tính chất mẫu lớn, chuỗi thời gian; rồi khác biệt kép, ngắt quãng, dữ liệu bảng và dự án.', url: 'https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EC/2026_EC2C1.htm' },
    { name: 'MIT 14.32, Econometric Data Science, Spring 2022 (Prof. Joshua Angrist)', use: 'Trình tự ghi chú bài giảng và danh sách bài báo cho biến công cụ, khác biệt kép, ngắt quãng.', url: 'https://economics.mit.edu/sites/default/files/inline-files/Syl32SP22r3_0.pdf' },
    { name: 'MIT OpenCourseWare 14.32, Econometrics, Spring 2007', use: 'Chủ đề về phương trình đồng thời, tương quan chuỗi, mô hình xác suất tuyến tính.', url: 'https://ocw.mit.edu/courses/14-32-econometrics-spring-2007/pages/readings/' },
    { name: 'Nick Huntington-Klein, The Effect', use: 'Sách mở, lời văn dễ đọc. Đọc song song chương 5–10 và 14–20.', url: 'https://theeffectbook.net/' },
    { name: 'Scott Cunningham, Causal Inference: The Mixtape', use: 'Sách mở, có mã chạy được cho từng phương pháp và nhiều nghiên cứu thật.', url: 'https://mixtape.scunning.com/' },
    { name: 'Abadie, Diamond và Hainmueller (2010)', use: 'Trọng số và kết quả của California ở chương 9.', url: 'https://www.mit.edu/~jhainm/Paper/ccs.pdf' },
  ],
  parts: [
    { name: 'Nền tảng', note: 'Khi nào được nói "gây ra", và bộ máy OLS viết lại bằng ma trận', modules: [1, 2] },
    { name: 'So người giống nhau', note: 'Khi đo được hết những gì gây nhiễu', modules: [3] },
    { name: 'Mượn cú hích từ ngoài', note: 'Biến công cụ, đo ai, hỏng khi nào', modules: [4, 5] },
    { name: 'Dùng thời gian và ngưỡng', note: 'Dữ liệu bảng, khác biệt kép, ngắt quãng, đối chứng tổng hợp', modules: [6, 7, 8, 9] },
    { name: 'Khi dữ liệu có hình dạng khác', note: 'Kết quả có–không, chuỗi thời gian, dự đoán', modules: [10, 11, 12] },
    { name: 'Tự làm', note: 'Một dự án từ câu hỏi tới bài viết', modules: [13] },
  ],
  modules: [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12, m13],
  labs: { dag: A.DagLab, plim: A.PlimLab, weights: A.WeightLab, supply: A.SupplyLab, late: A.LateLab, weak: A.WeakLab, fe: A.FeLab, event: A.EventLab, stagger: A.StaggerLab, rd: B.RdLab, synth: B.SynthLab, logit: B.LogitLab, mle: B.MleLab, walk: B.WalkLab, overfit: B.OverfitLab, lasso: B.LassoLab, power: B.PowerLab },
  pics: PICS, covers: COVERS, face: 8,
  symbols: [
    ['Y(1)', 'kết quả của một người nếu được can thiệp'], ['Y(0)', 'kết quả của chính người đó nếu không được can thiệp'],
    ['D', 'biến 0/1: có nhận can thiệp hay không'], ['X', 'biến giải thích ta quan tâm', [1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]], ['X', 'ma trận mọi biến giải thích, mỗi cột một biến', [2]], ['Y', 'kết quả ta muốn giải thích'], ['W', 'các biến đo được, dùng để kiểm soát', [1, 2, 3, 4, 5, 6, 12]], ['W', 'biến có thể bị quên', [13]], ['Z', 'công cụ: cú hích từ bên ngoài'], ['M', 'biến trung gian, do X gây ra', [1]], ['C', 'hậu quả chung của X và Y', [1]],
    ['ATE', 'tác dụng trung bình lên mọi người'], ['ATT', 'tác dụng trung bình lên những người đã nhận'], ['ATU', 'tác dụng trung bình lên những người chưa nhận'], ['LATE', 'tác dụng trung bình lên những người nghe theo công cụ'], ['IV', 'cách ước lượng bằng biến công cụ'], ['2SLS', 'bình phương nhỏ nhất hai giai đoạn, cách tính IV'], ['TWFE', 'hồi quy có điểm cắt riêng cho từng nơi và từng kỳ'], ['LPM', 'mô hình xác suất tuyến tính'],
    ['OLS', 'bình phương nhỏ nhất'], ['SE', 'sai số chuẩn: con số dao động cỡ nào giữa các mẫu'], ['R²', 'phần dao động của Y mà mô hình đoán được'], ['F', 'thử nhiều hệ số cùng lúc; ở bước một, đo công cụ mạnh cỡ nào', [4, 5]], ['J', 'thống kê so các công cụ với nhau', [5]], ['P-value', 'khả năng thấy kết quả lạ cỡ này trở lên nếu không có gì xảy ra'],
    ['u', 'nhiễu: mọi thứ khác ảnh hưởng tới Y'], ['Cov', 'hiệp phương sai: hai thứ dao động cùng nhau cỡ nào'], ['β', 'hệ số thật'], ['`\\hat\\beta`', 'hệ số tính từ mẫu'], ['Ω', 'bảng ghi nhiễu của từng người lớn cỡ nào và dính nhau ra sao', [2]], ['`X^{\\top}`', 'ma trận X xoay ngang: cột thành dòng'], ['P', 'ma trận chiếu: giữ phần X nói được', [2]], ['M₂', 'ma trận lọc bỏ phần các biến khác nói được', [2]],
    ['αᵢ', 'phần riêng, không đổi, của đối tượng i'], ['λₜ', 'phần chung của mọi đối tượng ở kỳ t'], ['θ', 'phần trung bình bị trừ đi, từ 0 tới 1', [6]], ['`\\tau`', 'bước nhảy ở ngưỡng', [8]],
    ['Λ', 'hàm đổi điểm số thành xác suất'], ['φ', 'phần của kỳ trước được giữ lại'], ['λ', 'mức phạt độ lớn của hệ số', [12]], ['σ²', 'phương sai của nhiễu'], ['σ', 'độ lệch chuẩn', [13]], ['δ', 'tác dụng muốn tìm ra', [13]], ['ρ', 'mức giống nhau giữa hai người cùng cụm', [13]], ['MDE', 'tác dụng nhỏ nhất mà thiết kế dễ tìm ra'], ['RMSE', 'cỡ sai số trung bình của dự báo'],
    ['e(W)', 'xác suất nhận can thiệp, tính từ W'], ['n', 'số quan sát'],
  ],
  symbolsIn: { dag: 'X Y W M C', plim: '', weights: '', supply: 'F', late: 'IV', weak: 'IV F SE', stagger: '', event: 'SE', rd: 'SE', logit: '', walk: 'φ R²', overfit: '', lasso: 'λ OLS', power: 'MDE', backdoor: 'X Y W M C', ivdag: 'X Y Z' },
});
