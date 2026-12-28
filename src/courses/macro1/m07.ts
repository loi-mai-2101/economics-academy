import { defineModule, dir, ex, f, flow, lab, list, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { phillipsPath } from './model';

export default defineModule({
  id: 7, title: 'Lạm phát và thất nghiệp', refs: 'MIT 14.02: bài 9 · CORE Econ Macro: mục 4.4–4.6, 4.9–4.10',
  goal: 'Giải thích vì sao kinh tế nóng thì giá tăng, và vì sao kỳ vọng quan trọng.',
  lessons: [
    { title: 'Đường Phillips', idea: 'Thất nghiệp thấp thì lương bị đẩy lên, rồi giá bị đẩy lên theo.', blocks: [
      flow(['cart', 'Dân chi nhiều'], ['job', 'Thất nghiệp thấp'], ['coins', 'Hãng giành người', 'tăng lương'], ['up', 'Hãng tăng giá']),
      p('Chuỗi này chạy ngược cũng đúng: thất nghiệp cao thì lương ít tăng, giá ít tăng. Năm 1958, A. W. Phillips thấy quan hệ ngược chiều đó trong gần một thế kỷ số liệu lương ở Anh. Đường dốc xuống mang tên ông.'),
      ex('Ở Norland, mọi người đoán lạm phát 2% và thất nghiệp tự nhiên là 5%. Nếu thất nghiệp là 4%, lạm phát lên 3%. Nếu là 7%, lạm phát còn 0%.'),
      p('Nghĩa là thất nghiệp thấp hơn mức tự nhiên 1 điểm thì lạm phát cao hơn mức người ta đoán 1 điểm.'),
    ] },
    { title: 'Kỳ vọng dịch cả đường', idea: 'Nếu ai cũng đoán giá tăng 4% thì họ đòi thêm 4%, và giá tăng 4% thật.', blocks: [
      ex('Anna đoán giá năm tới tăng 4%. Cô đòi lương tăng 4% chỉ để giữ nguyên mức sống. Hãng trả thêm 4% nên tăng giá 4%. Lời đoán tự thành sự thật, dù kinh tế không hề nóng.'),
      pic('pcshift'),
      f('π = πᵉ − (u − uₙ)', 'Norland. Lạm phát = lạm phát dự đoán, trừ phần thất nghiệp vượt mức tự nhiên'),
      p('Ở mức thất nghiệp tự nhiên, lạm phát **đúng bằng** mức mọi người dự đoán, dù mức đó là 2% hay 20%. Độ dốc ngoài đời thường thoải hơn: thất nghiệp đổi 1 điểm, lạm phát đổi ít hơn 1 điểm.'),
    ] },
    { title: 'Có đổi mãi được không?', idea: 'Muốn giữ thất nghiệp dưới mức tự nhiên, bạn phải chịu lạm phát mỗi năm một cao hơn.', blocks: [
      p('Giả sử người dân đoán: năm nay giá sẽ tăng như năm ngoái. Thử giữ thất nghiệp ở 4%, thấp hơn mức tự nhiên 1 điểm.'),
      steps('Lạm phát từng năm, bắt đầu từ 2%', 'Năm 1: dân đoán 2%, kinh tế nóng cộng 1. Lạm phát 3%.', 'Năm 2: dân đoán 3%, cộng 1. Lạm phát 4%.', 'Năm 3: dân đoán 4%, cộng 1. Lạm phát **5%**. Cứ thế leo thang.'),
      lab('phillips'),
      p('Vì vậy uₙ còn gọi là mức thất nghiệp **không làm lạm phát tăng tốc** (NAIRU). Milton Friedman và Edmund Phelps cảnh báo điều này cuối thập niên 1960, trước khi nó xảy ra.'),
    ] },
    { title: 'Cú sốc cung', idea: 'Có lúc giá tăng không phải vì kinh tế nóng mà vì làm hàng đắt hơn.', blocks: [
      p('Giá dầu tăng vọt thì chở hàng, sưởi ấm, làm phân bón đều đắt lên. Hãng tăng giá dù thất nghiệp không thấp. Đường Phillips dịch lên.'),
      f('π = πᵉ − (u − uₙ) + z', 'z là phần giá bị đẩy lên bởi cú sốc cung, như dầu'),
      table(['', 'Cú sốc cầu', 'Cú sốc cung'], ['Ví dụ', 'Dân chi mạnh sau đại dịch', 'Giá dầu tăng 1973–1974'], ['Lạm phát', 'Tăng', 'Tăng'], ['Thất nghiệp', 'Giảm', 'Thường tăng, vì tiền đổ vào xăng dầu và ngân hàng trung ương siết lại'], ['Xử lý', 'Dễ: hãm chi tiêu là chữa cả hai', 'Khó: hãm lạm phát thì mất thêm việc']),
      p('Vừa lạm phát cao vừa thất nghiệp cao gọi là **đình lạm**. Mỹ và Anh trải qua nó trong thập niên 1970.'),
      p('Lạm phát 2021–2022 đến từ cả hai: chuỗi cung ứng tắc và giá năng lượng, cộng với chi tiêu mạnh. Phần nào nặng hơn thì các nhà kinh tế chưa thống nhất.'),
    ] },
    { title: 'Hạ lạm phát tốn bao nhiêu', idea: 'Người dân càng tin ngân hàng trung ương thì hạ lạm phát càng ít đau.', blocks: [
      pic('uspi'),
      p('Đầu năm 1980, lạm phát Mỹ vượt 14%. Chủ tịch Fed Paul Volcker siết mạnh: lãi suất Fed lên khoảng 19% giữa năm 1981. Lạm phát xuống dưới 4% năm 1983, nhưng thất nghiệp lên tới **10,8%** cuối năm 1982.'),
      f('Tỉ lệ hy sinh = số điểm-năm thất nghiệp dư ÷ số điểm lạm phát hạ được', 'một điểm-năm: thất nghiệp cao hơn mức tự nhiên 1 điểm, kéo dài một năm'),
      ex('Hạ lạm phát 6 điểm bằng cách chịu thất nghiệp cao hơn mức tự nhiên 2 điểm trong 3 năm. Tổng là 6 điểm-năm, tỉ lệ hy sinh 6 ÷ 6 = **1**.'),
      p('Lần 2022–2024 nhẹ hơn hẳn. Lạm phát Mỹ từ 9,1% xuống khoảng 3%, thất nghiệp chỉ nhích lên quanh 4%. Hai lý do hay được nêu: cú sốc cung tự hết, và người dân vẫn tin lạm phát sẽ về 2%, nên kỳ vọng được **neo**.'),
      list('Kỳ vọng được neo: dân luôn đoán gần mục tiêu, dù năm nay giá có nhảy', 'Kỳ vọng trôi: dân nhìn năm ngoái mà đoán, lạm phát cao thì tự kéo dài'),
      warn('Nhìn hình trên, bạn khó thấy một đường dốc xuống gọn gàng. Đúng vậy: kỳ vọng và cú sốc cung làm đường Phillips dịch liên tục.'),
    ] },
  ],
  quiz: [
    num('π = πᵉ − (u − uₙ). Dân đoán 3%, u = 4%, uₙ = 5%. Lạm phát?', 3 - (4 - 5), '%', '3 + 1: kinh tế nóng cộng thêm 1 điểm.'),
    num('π = πᵉ − (u − uₙ). Dân đoán 5%, uₙ = 5%. Muốn lạm phát năm nay là 2% thì thất nghiệp phải là bao nhiêu?', 5 + 3, '%', 'Cần kéo xuống 3 điểm nên u phải cao hơn uₙ 3 điểm.'),
    num('Dân đoán bằng năm ngoái, uₙ = 5%, π = πᵉ − (u − uₙ). Lạm phát đang 2%, chính phủ giữ thất nghiệp 3,5%. Lạm phát sau 4 năm?', phillipsPath(3.5, true, 4)[4], '%', 'Mỗi năm cộng 1,5 điểm: 2 + 4 × 1,5.'),
    mcq('Thất nghiệp đang ở mức tự nhiên, dân đoán lạm phát 6%. Lạm phát sẽ là?', '6%', ['0%', '2%', '5%'], 'Ở mức tự nhiên, lạm phát bằng đúng mức mọi người dự đoán. Nó không tự về 0 hay về mục tiêu.'),
    dir('Dân bỗng tin rằng giá năm tới sẽ tăng nhanh hơn. Thất nghiệp không đổi.', [['Lương được đòi', 'up'], ['Lạm phát', 'up'], ['Thất nghiệp tự nhiên', 'same']], 'Cả đường Phillips dịch lên. Mức tự nhiên do cạnh tranh và luật lệ quyết định, không do lời đoán.'),
    dir('Giá dầu tăng gấp đôi, ngân hàng trung ương chưa làm gì. So với trước:', [['Lạm phát', 'up'], ['Chi phí của hãng', 'up'], ['Lương thực của người lao động', 'down']], 'Cú sốc cung làm giá tăng mà lương chưa kịp theo, nên lương mua được ít hơn.'),
    mcq('Lạm phát tăng, thất nghiệp cũng tăng. Lời giải thích hợp lý nhất?', 'Một cú sốc cung, như giá năng lượng tăng', ['Chi tiêu của dân tăng mạnh', 'Chính phủ giảm thuế thu nhập', 'Ngân hàng trung ương hạ lãi suất'], 'Ba điều sau làm kinh tế nóng: lạm phát tăng nhưng thất nghiệp giảm.'),
    num('Hạ lạm phát từ 8% xuống 3% tốn 10 điểm-năm thất nghiệp dư. Tỉ lệ hy sinh?', 10 / (8 - 3), '', '10 ÷ 5.'),
    mcq('Vì sao kỳ vọng được neo giúp hạ lạm phát ít đau hơn?', 'Lương và giá không chạy theo cú nhảy tạm thời', ['Dân sẽ chấp nhận thất nghiệp cao hơn', 'Hãng bị cấm tăng giá quá mục tiêu', 'Giá dầu sẽ tự giảm khi dân tin tưởng'], 'Không ai đòi tăng lương 9% khi tin rằng giá sắp về 2%, nên cú sốc tan nhanh.'),
    multi('Điều nào làm cả đường Phillips dịch lên?', ['Dân đoán lạm phát cao hơn', 'Giá năng lượng nhập khẩu tăng mạnh'], ['Dân chi tiêu nhiều hơn', 'Ngân hàng trung ương hạ lãi suất'], 'Hai điều sau làm thất nghiệp giảm, tức là trượt dọc theo đường, không dịch đường.'),
    mcq('Chính trị gia hứa giữ thất nghiệp 3% mãi mãi, trong khi mức tự nhiên là 5%. Dân đoán giá theo năm ngoái. Kết quả?', 'Lạm phát mỗi năm một cao hơn', ['Lạm phát cao hơn một chút rồi đứng yên', 'Lạm phát tự giảm vì có nhiều người làm hơn', 'Mức tự nhiên tự giảm còn 3%'], 'Mỗi năm dân nâng lời đoán, nên phải thêm 2 điểm nữa trên lời đoán mới.'),
  ],
  study: { title: 'Cuộc hạ nhiệt của Norland', story: 'Norland: π = πᵉ − (u − uₙ), uₙ = 5%, dân đoán lạm phát bằng năm ngoái. Lạm phát đang là 8%. Ngân hàng trung ương muốn đưa về 2%.', steps: [
    num('Lạm phát phải giảm tổng cộng mấy điểm?', 8 - 2, 'điểm', '8 − 2.'),
    num('Nếu chịu thất nghiệp 7% liên tục thì mất mấy năm?', 6 / 2, 'năm', 'Cao hơn mức tự nhiên 2 điểm, mỗi năm giảm được 2 điểm.'),
    num('Nếu làm một phát trong 1 năm thì thất nghiệp phải lên bao nhiêu?', 5 + 6, '%', '5 + 6. Rất đau.'),
    num('Hai cách trên đều tốn bao nhiêu điểm-năm thất nghiệp dư?', 2 * 3, 'điểm-năm', '2 × 3 = 6 × 1. Trong mô hình này nhanh hay chậm cũng cùng tổng.'),
    mcq('Nếu dân tin ngay lời hứa 2% và đoán 2% từ năm nay thì sao?', 'Lạm phát về 2% mà thất nghiệp vẫn 5%', ['Lạm phát vẫn 8% vì giá năm ngoái đã tăng', 'Thất nghiệp phải lên 11% trong năm đầu', 'Lạm phát xuống dưới 0% trong năm đầu'], 'Với πᵉ = 2 và u = uₙ thì π = 2. Vì vậy lời nói đáng tin của ngân hàng trung ương đáng giá bằng nhiều việc làm.'),
  ] },
  terms: [
    ['Đường Phillips', 'Phillips curve', 'Quan hệ ngược chiều giữa thất nghiệp và lạm phát trong ngắn hạn.'],
    ['Lạm phát kỳ vọng', 'Expected inflation (πᵉ)', 'Mức tăng giá mọi người dự đoán khi đòi lương và đặt giá.'],
    ['Kỳ vọng được neo', 'Anchored expectations', 'Dân luôn đoán gần mục tiêu, dù lạm phát năm nay có lệch.'],
    ['Cú sốc cung', 'Supply shock', 'Chi phí sản xuất đột ngột đổi, như giá dầu.'],
    ['Đình lạm', 'Stagflation', 'Lạm phát cao đi cùng thất nghiệp cao.'],
    ['Tỉ lệ hy sinh', 'Sacrifice ratio', 'Phải chịu bao nhiêu điểm-năm thất nghiệp để hạ lạm phát 1 điểm.'],
  ],
});
