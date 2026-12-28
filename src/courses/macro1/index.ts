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
import * as A from './labs';
import * as B from './labs2';
import { COVERS, PICS } from './visuals';

export default defineCourse({
  id: 'macro1', title: 'Vĩ mô 1', en: 'Principles of Macroeconomics',
  tagline: 'Tăng trưởng, việc làm, lạm phát, lãi suất: cả nền kinh tế chạy ra sao.',
  needs: 'Nên học xong Vi mô 1.',
  sources: [
    { name: 'MIT OpenCourseWare 14.02, Spring 2023 (Prof. Ricardo Caballero)', use: 'Phạm vi và trình tự. Có video, đề bài và lời giải miễn phí.', url: 'https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2023/' },
    { name: 'CORE Econ, The Economy 2.0: Macroeconomics', use: 'Giáo trình mở, đọc song song từng chương.', url: 'https://books.core-econ.org/the-economy/macroeconomics/0-3-contents.html' },
    { name: 'LSE EC1B1 Macroeconomics I, 2026/27', use: 'Đối chiếu phạm vi: chu kỳ kinh tế, chính sách, khủng hoảng.', url: 'https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EC/2026_EC1B1.htm' },
    { name: 'FRED, Ngân hàng Dự trữ Liên bang St. Louis', use: 'Số liệu nước Mỹ trong bài, tải tháng 12/2026.', url: 'https://fred.stlouisfed.org/' },
  ],
  parts: [
    { name: 'Đo lường', note: 'Sản lượng, giá cả, việc làm', modules: [1, 2, 3] },
    { name: 'Ngắn hạn', note: 'Chi tiêu, tiền và lãi suất đẩy kinh tế lên xuống', modules: [4, 5, 6] },
    { name: 'Lạm phát và chính sách', note: 'Giữ thăng bằng, và cái giá phải trả', modules: [7, 8, 9] },
    { name: 'Dài hạn', note: 'Vì sao có nước giàu, có nước nghèo', modules: [10, 11] },
    { name: 'Thế giới thật', note: 'Mở cửa, khủng hoảng, tranh luận', modules: [12, 13, 14] },
  ],
  modules: [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12, m13, m14],
  labs: { gdp: A.GdpLab, basket: A.BasketLab, wsps: A.WspsLab, cross: A.CrossLab, bank: A.BankLab, money: A.MoneyLab, islm: A.IslmLab, phillips: A.PhillipsLab, loop: B.LoopLab, debt: B.DebtLab, solow: B.SolowLab, catchup: B.CatchLab, uip: B.UipLab, mundell: B.MundellLab, zlb: B.ZlbLab, room: B.RoomLab },
  pics: PICS, covers: COVERS, face: 6,
  symbols: [
    ['Y', 'sản lượng, cũng là thu nhập cả nước'], ['C', 'tiêu dùng của dân'], ['I', 'đầu tư của hãng'], ['G', 'chính phủ mua hàng'], ['T', 'thuế'], ['NX', 'xuất khẩu trừ nhập khẩu'],
    ['c₁', 'thêm $1 thu nhập thì tiêu thêm bao nhiêu'], ['i', 'lãi suất ghi trên giấy'], ['r', 'lãi suất, thường là lãi suất thực (đã trừ lạm phát)'], ['rₙ', 'lãi suất thực không đẩy cũng không hãm kinh tế'], ['x', 'phần lãi cộng thêm vì rủi ro'],
    ['π', 'lạm phát'], ['πᵉ', 'lạm phát mọi người dự đoán'], ['z', 'cú sốc đẩy giá lên, như giá dầu'], ['u', 'tỉ lệ thất nghiệp'], ['uₙ', 'thất nghiệp tự nhiên'], ['Yₙ', 'sản lượng khi thất nghiệp ở mức tự nhiên'],
    ['IS', 'chỗ hàng làm ra khớp với chi tiêu'], ['LM', 'lãi suất ngân hàng trung ương chọn'], ['g', 'tốc độ tăng của GDP'], ['k', 'vốn (máy móc) mỗi người'], ['k*', 'vốn mỗi người lúc đã đứng yên'], ['y', 'sản lượng mỗi người'], ['s', 'tỉ lệ để dành'], ['δ', 'phần máy hỏng mỗi năm'], ['n', 'tốc độ tăng dân số'], ['E', 'tỷ giá'],
  ],
  symbolsIn: { wsps: 'uₙ', pcshift: 'uₙ', cross: 'Y c₁ G T', islm: 'IS LM Y', solow: 's n k*', debt: 'r g', uip: 'E', mundell: 'IS LM Y', zlb: 'IS LM Y' },
});
