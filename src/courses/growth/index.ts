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
import * as C from './labsC';
import { COVERS, PICS } from './visuals';

export default defineCourse({
  id: 'growth', title: 'Lịch sử tăng trưởng', en: 'The Origins of Growth',
  tagline: 'Vì sao có nước giàu, nước nghèo, và chuyện đó bắt đầu từ khi nào.',
  needs: 'Nên học xong Vĩ mô 1. Có Kinh tế lượng 1 thì đọc nghiên cứu dễ hơn.',
  sources: [
    { name: 'LSE EH238 The Origins of Growth, 2026/27', use: 'Phạm vi môn: sống, yêu, chết, nơi chốn, thừa kế, và cách mạng công nghiệp Anh.', url: 'https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EH/2026_EH238.htm' },
    { name: 'Maddison Project Database 2023, bản của Our World in Data', use: 'GDP mỗi người qua một nghìn năm. Mọi con số “Maddison” trong môn lấy từ đây.', url: 'https://ourworldindata.org/grapher/gdp-per-capita-maddison-project-database' },
    { name: 'CORE Econ, The Economy 2.0: Microeconomics, chương 1–2', use: 'Sách mở, có phần kể về cây gậy khúc côn cầu, Malthus, than, bông và thuộc địa.', url: 'https://books.core-econ.org/the-economy/microeconomics/0-3-contents.html' },
    { name: 'Robert C. Allen, The High Wage Economy and the Industrial Revolution: A Restatement', use: 'Đọc thử một nhà nghiên cứu tự bảo vệ luận điểm của mình trước lời phê bình.', url: 'https://www.nuff.ox.ac.uk/Economics/History/Paper115/allen115.pdf' },
    { name: 'Jedwab, Johnson và Koyama, The Economic Impact of the Black Death', use: 'Bản nháp mở, tổng kết hàng trăm nghiên cứu về dịch hạch.', url: 'https://assets.aeaweb.org/asset-server/files/12804.pdf' },
  ],
  parts: [
    { name: 'Thế giới cũ', note: 'Đo quá khứ, và vì sao nghìn năm đi ngang', modules: [1, 2, 3, 4] },
    { name: 'Bước ngoặt nước Anh', note: 'Chuyện gì xảy ra, vì sao ở đó, ai được ai mất', modules: [5, 6, 7, 8] },
    { name: 'Lan ra và tách ra', note: 'Người đuổi kịp, người bị bỏ lại, và quá khứ còn dấu', modules: [9, 10, 11] },
    { name: 'Từ thế kỷ 20 tới nay', note: 'Phép màu, đường cụt, và bài học', modules: [12, 13] },
  ],
  modules: [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12, m13],
  labs: { maddison: A.MaddisonLab, backward: A.BackwardLab, malthus: A.MalthusLab, shock: A.ShockLab, yangzi: A.YangziLab, sectors: A.SectorsLab, technique: A.TechniqueLab, pause: B.PauseLab, northsouth: B.NorthSouthLab, transition: B.TransitionLab, kids: B.KidsLab, catchup: B.CatchupLab, williams: B.WilliamsLab, iv: C.IvLab, mita: C.MitaLab, accum: C.AccumLab, converge: C.ConvergeLab, unequal: C.UnequalLab, learn: C.LearnLab },
  pics: PICS, covers: COVERS, face: 1,
  symbols: [
    ['y', 'số bao lúa mỗi người mỗi năm', [2, 3]], ['N', 'dân số, tính bằng triệu người', [2, 3]], ['A', 'đất đai và kỹ thuật làm ruộng gộp lại', [2]],
    ['TFP', 'phần làm giỏi hơn với cùng số máy và số người'], ['PPP', 'đổi tiền theo sức mua của cùng một giỏ hàng'], ['OLS', 'hồi quy thường: kẻ đường thẳng hợp nhất qua các chấm'],
    ['AJR', 'ba tác giả Acemoglu, Johnson, Robinson'],
  ],
  symbolsIn: { malthus: 'A', iv: 'OLS', accum: 'TFP' },
});
