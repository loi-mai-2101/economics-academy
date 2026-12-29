// Lộ trình cử nhân theo khung Anh – Mỹ. Mã môn lấy từ trang chính thức của LSE và MIT (tra 28/12/2026).
export interface Planned { id: string; title: string; en: string; why: string; map: string }
export interface Stage { name: string; note: string; courses: Planned[] }

/** Trang riêng từng năm (build với VITE_YEAR=1, 2…). Bản đủ mọi môn: 0. */
export const YEAR = Number(import.meta.env?.VITE_YEAR) || 0;
/** Các năm đã đưa lên web: năm 1 là trang chính, năm N ở thư mục nam-N bên cạnh. */
export const PUBLISHED = [1, 2];
/** Đường dẫn từ trang đang mở sang trang của năm khác. Không có hoặc đang ở đó thì undefined. */
export const pageOf = (year: number) => (!YEAR || year === YEAR || !PUBLISHED.includes(year) ? undefined : `${YEAR > 1 ? '../' : ''}${year > 1 ? `nam-${year}/` : ''}index.html`);

export const ROADMAP: Stage[] = [
  { name: 'Năm 1', note: 'Nền tảng. Học lần lượt từ trái sang phải.', courses: [
    { id: 'micro1', title: 'Vi mô 1', en: 'Principles of Microeconomics', why: 'Người mua, người bán, giá cả và chính sách.', map: 'MIT 14.01 · LSE EC1A1' },
    { id: 'macro1', title: 'Vĩ mô 1', en: 'Principles of Macroeconomics', why: 'Tăng trưởng, thất nghiệp, lạm phát, lãi suất.', map: 'MIT 14.02 · LSE EC1B1' },
    { id: 'basics', title: 'Toán nền tảng', en: 'Maths Refresher', why: 'Ôn lại toán phổ thông từ đầu, dành cho người đã lâu không động tới.', map: 'Học trước Toán cho kinh tế' },
    { id: 'math', title: 'Toán cho kinh tế', en: 'Calculus and Linear Algebra', why: 'Ngôn ngữ của mọi mô hình từ năm 2.', map: 'MIT 18.01, 18.06 · LSE MA108' },
    { id: 'stats', title: 'Thống kê', en: 'Elementary Statistical Theory', why: 'Xác suất, ước lượng, kiểm định.', map: 'MIT 14.30 · LSE ST109, ST110' },
    { id: 'reasoning', title: 'Tư duy và lập luận kinh tế', en: 'Economic Reasoning', why: 'Đọc và viết lập luận có bằng chứng.', map: 'LSE EC1P1' },
    { id: 'metrics1', title: 'Kinh tế lượng 1', en: 'Econometrics I', why: 'Hồi quy đầu tiên, đọc được bảng kết quả.', map: 'LSE EC1C1' },
  ] },
  { name: 'Năm 2', note: 'Lõi của ngành. Cần xong Toán và Thống kê.', courses: [
    { id: 'micro2', title: 'Vi mô 2', en: 'Intermediate Microeconomics', why: 'Làm lại vi mô bằng toán: tối ưu, cân bằng tổng thể, bất định.', map: 'MIT 14.04 · LSE EC2A1' },
    { id: 'macro2', title: 'Vĩ mô 2', en: 'Intermediate Macroeconomics', why: 'Mô hình tăng trưởng, chu kỳ và chính sách.', map: 'MIT 14.05 · LSE EC2B1' },
    { id: 'metrics2', title: 'Kinh tế lượng 2', en: 'Econometric Data Science', why: 'Tách nhân quả khỏi tương quan.', map: 'MIT 14.32 · LSE EC2C1' },
    { id: 'finance', title: 'Nguyên lý tài chính', en: 'Principles of Finance', why: 'Định giá tài sản, rủi ro, doanh nghiệp.', map: 'LSE FM214, FM215' },
    { id: 'growth', title: 'Lịch sử tăng trưởng', en: 'The Origins of Growth', why: 'Vì sao có nước giàu, nước nghèo.', map: 'LSE EH238' },
  ] },
  { name: 'Năm 3', note: 'LSE yêu cầu chọn 4 môn. Bạn chọn môn mình thích, rồi viết bài nghiên cứu.', courses: [
    { id: 'games', title: 'Lý thuyết trò chơi', en: 'Economic Applications of Game Theory', why: 'Chiến lược, đấu giá, thương lượng.', map: 'MIT 14.12' },
    { id: 'behavior', title: 'Tâm lý và kinh tế', en: 'Psychology and Economics', why: 'Hành vi thật và thiết kế chính sách.', map: 'MIT 14.13' },
    { id: 'io', title: 'Tổ chức ngành', en: 'Industrial Organization', why: 'Cạnh tranh, sáp nhập, luật chống độc quyền.', map: 'MIT 14.20' },
    { id: 'public', title: 'Kinh tế công', en: 'Public Economics', why: 'Thuế, an sinh, y tế, giáo dục.', map: 'MIT 14.41' },
    { id: 'trade', title: 'Thương mại quốc tế', en: 'International Trade', why: 'Ai lợi, ai thiệt từ toàn cầu hoá.', map: 'MIT 14.54' },
    { id: 'labour', title: 'Kinh tế lao động', en: 'Labor Economics and Public Policy', why: 'Lương, việc làm, bất bình đẳng.', map: 'MIT 14.64' },
    { id: 'develop', title: 'Kinh tế phát triển', en: 'Foundations of Development Economics', why: 'Nghèo đói và cách thoát nghèo có bằng chứng.', map: 'MIT 14.74' },
    { id: 'research', title: 'Bài nghiên cứu cuối khoá', en: 'Research and Thesis', why: 'Tự đặt câu hỏi, tìm dữ liệu, viết kết luận.', map: 'MIT 14.33 và Thesis' },
  ] },
];
export const FRAME = [
  { name: 'LSE BSc Economics', use: 'Khung ba năm của chương trình Anh.', url: 'https://www.lse.ac.uk/study-at-lse/undergraduate/bsc-economics' },
  { name: 'MIT Economics, Major 14-1', use: 'Môn bắt buộc và tự chọn của chương trình Mỹ.', url: 'https://economics.mit.edu/under/majors/14-1' },
];
