// Lộ trình cử nhân theo khung Anh – Mỹ. Mã môn lấy từ trang chính thức của LSE và MIT (tra 28/12/2026).
export interface Course { title: string; en: string; why: string; map: string; open?: true }
export interface Stage { name: string; note: string; courses: Course[] }

export const ROADMAP: Stage[] = [
  { name: 'Năm 1 · Nền tảng', note: 'Học Vi mô 1 và Toán trước, rồi tới Vĩ mô 1 và Thống kê.', courses: [
    { title: 'Vi mô 1', en: 'Principles of Microeconomics', why: 'Người mua, người bán, giá cả và chính sách.', map: 'MIT 14.01 · LSE EC1A1', open: true },
    { title: 'Vĩ mô 1', en: 'Principles of Macroeconomics', why: 'Tăng trưởng, thất nghiệp, lạm phát, lãi suất.', map: 'MIT 14.02 · LSE EC1B1' },
    { title: 'Toán: giải tích và đại số tuyến tính', en: 'Calculus and Linear Algebra', why: 'Ngôn ngữ của mọi mô hình từ năm 2.', map: 'MIT 18.01 · LSE MA108' },
    { title: 'Thống kê cơ bản', en: 'Elementary Statistical Theory', why: 'Xác suất, ước lượng, kiểm định.', map: 'MIT 14.30 · LSE ST109' },
    { title: 'Tư duy và lập luận kinh tế', en: 'Economic Reasoning', why: 'Đọc và viết lập luận kinh tế có bằng chứng.', map: 'LSE EC1P1' },
    { title: 'Kinh tế lượng 1', en: 'Econometrics I', why: 'Hồi quy đầu tiên với dữ liệu thật, bằng Python hoặc R.', map: 'LSE EC1C1' },
  ] },
  { name: 'Năm 2 · Lõi của ngành', note: 'Ba môn đầu là bắt buộc ở LSE. Cần xong toán và thống kê.', courses: [
    { title: 'Vi mô 2', en: 'Intermediate Microeconomics', why: 'Làm lại vi mô bằng toán: tối ưu, cân bằng tổng thể, bất định.', map: 'MIT 14.04 · LSE EC2A1' },
    { title: 'Vĩ mô 2', en: 'Intermediate Macroeconomics', why: 'Mô hình tăng trưởng, chu kỳ và chính sách tiền tệ.', map: 'MIT 14.05 · LSE EC2B1' },
    { title: 'Kinh tế lượng 2', en: 'Econometric Data Science', why: 'Tách nhân quả khỏi tương quan.', map: 'MIT 14.32 · LSE EC2C1' },
    { title: 'Nguyên lý tài chính', en: 'Principles of Finance', why: 'Định giá tài sản, rủi ro, doanh nghiệp.', map: 'LSE FM214, FM215' },
    { title: 'Lịch sử tăng trưởng', en: 'The Origins of Growth', why: 'Vì sao có nước giàu, nước nghèo.', map: 'LSE EH238' },
  ] },
  { name: 'Năm 3 · Chọn 4 môn và viết nghiên cứu', note: 'LSE yêu cầu 4 môn tự chọn. MIT có 4 môn tự chọn và một luận văn.', courses: [
    { title: 'Lý thuyết trò chơi', en: 'Economic Applications of Game Theory', why: 'Chiến lược, đấu giá, thương lượng.', map: 'MIT 14.12' },
    { title: 'Tâm lý và kinh tế', en: 'Psychology and Economics', why: 'Hành vi thật và thiết kế chính sách.', map: 'MIT 14.13' },
    { title: 'Tổ chức ngành', en: 'Industrial Organization', why: 'Cạnh tranh, sáp nhập, luật chống độc quyền.', map: 'MIT 14.20' },
    { title: 'Kinh tế công', en: 'Public Economics', why: 'Thuế, an sinh, y tế, giáo dục.', map: 'MIT 14.41' },
    { title: 'Thương mại quốc tế', en: 'International Trade', why: 'Ai lợi, ai thiệt từ toàn cầu hoá.', map: 'MIT 14.54' },
    { title: 'Kinh tế lao động', en: 'Labor Economics and Public Policy', why: 'Lương, việc làm, bất bình đẳng.', map: 'MIT 14.64' },
    { title: 'Kinh tế phát triển', en: 'Foundations of Development Economics', why: 'Nghèo đói và cách thoát nghèo có bằng chứng.', map: 'MIT 14.74' },
    { title: 'Bài nghiên cứu cuối khoá', en: 'Research & Thesis', why: 'Tự đặt câu hỏi, tìm dữ liệu, viết kết luận.', map: 'MIT 14.33 và Thesis' },
  ] },
];

export const SOURCES: { name: string; use: string; url: string }[] = [
  { name: 'MIT OpenCourseWare 14.01, Fall 2023 (Prof. Jonathan Gruber)', use: 'Trình tự và phạm vi của môn Vi mô 1. Có video, đề bài và lời giải miễn phí.', url: 'https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/' },
  { name: 'CORE Econ, The Economy 2.0: Microeconomics', use: 'Giáo trình mở, đọc song song từng chương.', url: 'https://books.core-econ.org/the-economy/microeconomics/0-3-contents.html' },
  { name: 'LSE BSc Economics', use: 'Khung ba năm của chương trình Anh.', url: 'https://www.lse.ac.uk/study-at-lse/undergraduate/bsc-economics' },
  { name: 'MIT Economics, Major 14-1', use: 'Môn bắt buộc và tự chọn của chương trình Mỹ.', url: 'https://economics.mit.edu/under/majors/14-1' },
];
