import { defineModule, dir, ex, f, flow, lab, list, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { taylor } from './model';

export default defineModule({
  id: 8, title: 'Giữ kinh tế thăng bằng', refs: 'MIT 14.02: bài 11–12 · CORE Econ Macro: mục 4.7–4.8, 5.3–5.5, 5.9–5.11',
  goal: 'Theo được cách ngân hàng trung ương phản ứng khi có cú sốc, từng bước một.',
  lessons: [
    { title: 'Khoảng cách sản lượng', idea: 'Kinh tế có tốc độ chạy vừa sức. Chạy quá thì giá nóng, chạy chậm thì giá nguội.', blocks: [
      p('**Sản lượng tiềm năng** (Yₙ) là mức làm ra khi thất nghiệp ở đúng mức tự nhiên. Của Norland là 1.000. **Khoảng cách sản lượng** cho biết đang lệch bao nhiêu phần trăm so với mức đó.'),
      steps('Norland đang làm ra 1.040. Lạm phát sẽ ra sao, nếu dân đoán 2%?', 'Vượt 40 trên 1.000, tức **+4%**.', 'Định luật Okun: vượt 2% thì thất nghiệp thấp hơn 1 điểm. Vượt 4% thì thấp hơn 2 điểm: còn 3%.', 'Đường Phillips: thất nghiệp thấp hơn mức tự nhiên 2 điểm thì lạm phát thêm 2 điểm: **4%**.'),
      f('π = πᵉ + ½ × khoảng cách sản lượng (%)', 'gộp định luật Okun với đường Phillips của Norland'),
      warn('Không ai nhìn thấy Yₙ. Người ta phải ước tính, và hay sai. Thập niên 1970, Fed tưởng còn nhiều chỗ trống hơn thực tế nên giữ lãi suất quá thấp.'),
    ] },
    { title: 'Mức lãi suất trung lập', idea: 'Có một lãi suất thực không đẩy cũng không hãm nền kinh tế.', blocks: [
      p('Ở Norland, lãi suất thực 2% thì sản lượng đúng bằng 1.000. Mức đó là **lãi suất trung lập**, viết rₙ. Thấp hơn thì kinh tế nóng dần, cao hơn thì nguội dần.'),
      ex('Lạm phát dự đoán 2%, muốn lãi suất thực là 2% thì phải đặt lãi suất danh nghĩa **4%**. Nếu lạm phát dự đoán lên 5% mà vẫn đặt 4%, lãi suất thực là −1%: tưởng là đứng yên, thật ra đang đạp ga.'),
      flow(['rate', 'Đặt lãi suất i'], ['scale', 'Lãi suất thực r = i − πᵉ'], ['factory', 'Đầu tư, sản lượng', 'đường IS'], ['job', 'Thất nghiệp', 'Okun'], ['coins', 'Lạm phát', 'đường Phillips']),
      p('Chuỗi năm khâu này là **mô hình IS–LM–PC**. Từ giờ đọc tin gì về ngân hàng trung ương, bạn cứ đi lần lượt từ trái sang phải.'),
    ] },
    { title: 'Quy tắc Taylor', idea: 'Lạm phát tăng 1 điểm thì phải tăng lãi suất nhiều hơn 1 điểm mới hãm được.', blocks: [
      p('Vì sao phải nhiều hơn? Lạm phát lên 1 điểm mà lãi suất chỉ lên 0,8 điểm thì lãi suất **thực** lại giảm 0,2. Vay hoá ra rẻ hơn, dân chi thêm, lạm phát càng cao.'),
      p('Năm 1993, John Taylor đề xuất một công thức ngắn, và nó khá giống những gì Fed đã làm trong mấy năm trước đó:'),
      f('i = π + 2 + ½ × (π − 2) + ½ × khoảng cách sản lượng'),
      ex('Lạm phát 4%, sản lượng vượt 1%: i = 4 + 2 + ½ × 2 + ½ × 1 = **7,5%**. Mọi thứ đúng mục tiêu, tức lạm phát 2% và khoảng cách 0: i = **4%**.'),
      lab('loop'),
      p('Ngân hàng trung ương không làm theo công thức như máy. Họ dùng nó để tự hỏi: mình có đang quá lỏng hay quá chặt không?'),
    ] },
    { title: 'Hai loại cú sốc, hai độ khó', idea: 'Cú sốc cầu có một cách chữa cho cả hai bệnh. Cú sốc cung bắt phải chọn.', blocks: [
      table(['', 'Chi tiêu sụp', 'Giá dầu tăng vọt'], ['Sản lượng', '▼', 'Chưa đổi ngay'], ['Lạm phát', '▼', '▲'], ['Hạ lãi suất thì', 'Cả hai về chỗ cũ', 'Lạm phát tệ hơn'], ['Tăng lãi suất thì', 'Tệ hơn', 'Lạm phát dịu, mất việc']),
      p('Với cú sốc chi tiêu, đưa sản lượng về mức tiềm năng cũng là đưa lạm phát về mục tiêu. Một mũi tên trúng hai đích.'),
      p('Với cú sốc cung, phải đánh đổi. Nếu dân vẫn tin mục tiêu 2%, ngân hàng trung ương có thể **bỏ qua** cú nhảy một lần và chờ nó tan. Nếu lương và giá bắt đầu chạy theo, họ phải siết, chấp nhận mất việc.'),
      p('Nhiều sách vẽ chuyện này bằng hai đường **tổng cầu – tổng cung (AD–AS)**, trục đứng là giá, trục ngang là sản lượng. Cú sốc cầu dịch AD: giá và sản lượng đi cùng chiều. Cú sốc cung dịch AS: hai thứ đi ngược chiều. Kết luận giống hệt bảng trên.'),
      list('Thất nghiệp thấp hơn hay cao hơn mức tự nhiên?', 'Lạm phát trên hay dưới mục tiêu?', 'Nếu hai câu trả lời **cùng đòi** một hướng lãi suất: cú sốc cầu. Nếu **ngược nhau**: cú sốc cung'),
    ] },
    { title: 'Vì sao để ngân hàng trung ương độc lập', idea: 'Lời hứa chống lạm phát chỉ đáng tin khi người hứa không cần phiếu bầu.', blocks: [
      p('Trước bầu cử, chính trị gia dễ muốn hạ lãi suất: việc làm tăng ngay, lạm phát tới sau. Dân biết trước điều đó nên đoán lạm phát cao và đòi lương cao. Cuối cùng chỉ còn lạm phát, không thêm việc làm.'),
      p('Đó là vấn đề **không nhất quán theo thời gian**: hôm nay hứa, mai có lý do để nuốt lời. Cách chữa là giao lãi suất cho một cơ quan có nhiệm kỳ dài và mục tiêu rõ ràng.'),
      table(['', 'Mục tiêu'], ['**Fed** (Mỹ)', 'Việc làm tối đa và giá ổn định, nhắm lạm phát 2%'], ['**Ngân hàng Anh**', 'Lạm phát 2% do chính phủ đặt; lệch quá 1 điểm phải viết thư giải trình'], ['**ECB** (khu vực euro)', 'Giá ổn định trước hết, nhắm 2%']),
      p('Độc lập cũng có mặt trái: những người không ai bầu lại quyết định chuyện ảnh hưởng tới việc làm của hàng triệu người. Vì vậy họ phải công bố biên bản, dự báo, và ra điều trần.'),
    ] },
  ],
  quiz: [
    num('Quy tắc Taylor: i = π + 2 + ½(π − 2) + ½ × khoảng cách. Lạm phát 6%, khoảng cách −1%. Lãi suất?', taylor(6, -1), '%', '6 + 2 + 2 − 0,5.'),
    num('Cùng quy tắc i = π + 2 + ½(π − 2) + ½ × khoảng cách. Lạm phát 1%, khoảng cách −3%. Lãi suất?', taylor(1, -3), '%', '1 + 2 − 0,5 − 1,5.'),
    num('Lạm phát dự đoán 3%, lãi suất trung lập thực là 1%. Lãi suất danh nghĩa trung lập?', 3 + 1, '%', 'i = rₙ + πᵉ.'),
    num('Sản lượng tiềm năng 800, đang làm ra 776. Khoảng cách sản lượng? (âm thì gõ dấu trừ)', (776 / 800 - 1) * 100, '%', '776 ÷ 800 − 1 = −0,03.', 0.05),
    mcq('Lạm phát tăng 2 điểm, ngân hàng trung ương tăng lãi suất 1 điểm. Chính sách thật ra đang:', 'Lỏng hơn, vì lãi suất thực giảm', ['Chặt hơn, vì lãi suất đã tăng', 'Trung lập, vì cả hai cùng tăng', 'Không rõ, vì còn tuỳ vào lượng tiền'], 'Lãi suất thực giảm 1 điểm. Phải tăng nhiều hơn 2 điểm mới thật sự hãm.'),
    dir('Lòng tin sụp, dân bớt chi tiêu. Ngân hàng trung ương chưa phản ứng.', [['Sản lượng', 'down'], ['Thất nghiệp', 'up'], ['Lạm phát', 'down']], 'Cú sốc cầu: sản lượng và lạm phát đi cùng chiều.'),
    dir('Lạm phát 6%, mục tiêu 2%. Ngân hàng trung ương siết mạnh và giữ lâu. Trong một, hai năm tới:', [['Lãi suất thực', 'up'], ['Thất nghiệp', 'up'], ['Lạm phát', 'down']], 'Đi theo chuỗi: lãi thực lên, đầu tư giảm, thất nghiệp tăng, lạm phát hạ.'),
    mcq('Lạm phát 5% và thất nghiệp 8%, mức tự nhiên là 5%. Vì sao đây là tình huống khó?', 'Hạ lạm phát sẽ làm thất nghiệp cao hơn nữa', ['Lãi suất nào cũng làm lạm phát tăng', 'Đường Phillips không tồn tại nữa', 'Sản lượng đang vượt mức tiềm năng'], 'Lạm phát đòi tăng lãi suất, thất nghiệp đòi hạ. Đây là dấu của cú sốc cung.'),
    mcq('Khi nào ngân hàng trung ương có thể bỏ qua một cú nhảy giá dầu?', 'Khi dân vẫn tin lạm phát sẽ về mục tiêu', ['Khi lương đã bắt đầu tăng theo giá dầu', 'Khi thất nghiệp thấp hơn hẳn mức tự nhiên', 'Khi lạm phát dự đoán đang tăng dần'], 'Kỳ vọng còn neo thì cú nhảy chỉ đẩy lạm phát lên một lần rồi tan.'),
    multi('Điều nào giúp lời hứa chống lạm phát đáng tin hơn?', ['Mục tiêu lạm phát công bố bằng con số', 'Thống đốc có nhiệm kỳ dài, khó bị sa thải'], ['Lãi suất do bộ trưởng tài chính quyết trước bầu cử', 'Không giải thích vì sao đổi lãi suất'], 'Rõ ràng và tách khỏi bầu cử làm người dân khó nghi ngờ.'),
    mcq('Fed tưởng sản lượng tiềm năng là 1.050 nhưng thật ra là 1.000. Fed cố đưa sản lượng lên 1.050. Kết quả?', 'Lạm phát cao hơn mục tiêu', ['Lạm phát thấp hơn mục tiêu', 'Thất nghiệp cao hơn mức tự nhiên', 'Mọi thứ đúng như Fed muốn'], 'Kinh tế chạy quá sức 5% mà Fed cứ nghĩ là vừa.'),
  ],
  study: { title: 'Một năm làm thống đốc Norland', story: 'Norland: lãi suất thực tăng 1 điểm làm sản lượng giảm 2,5%. Lãi suất trung lập thực là 2%. π = πᵉ + ½ × khoảng cách. Dân đoán theo năm ngoái. Lạm phát năm ngoái là 6%, mục tiêu 2%.', steps: [
    num('Muốn giữ lạm phát ở 6% thì phải đặt lãi suất danh nghĩa bao nhiêu?', 6 + 2, '%', 'Lãi thực trung lập 2% cộng lạm phát dự đoán 6%.'),
    num('Bạn muốn lạm phát năm nay còn 5%. Khoảng cách sản lượng phải là bao nhiêu? (âm thì gõ dấu trừ)', -2, '%', '5 = 6 + ½ × khoảng cách → khoảng cách = −2.', 0.05),
    num('Lãi suất thực phải là bao nhiêu?', 2 + 2 / 2.5, '%', 'Cần hụt 2%, mỗi điểm hụt 2,5%: 2 ÷ 2,5 = 0,8. Cộng vào mức trung lập 2.'),
    num('Lãi suất danh nghĩa phải đặt?', 6 + 2.8, '%', '2,8 + 6.'),
    num('Thất nghiệp sẽ là bao nhiêu, nếu mức tự nhiên là 5%?', 5 + 1, '%', 'Hụt 2% sản lượng thì thêm 1 điểm.'),
  ] },
  terms: [
    ['Sản lượng tiềm năng', 'Potential output (Yₙ)', 'Mức làm ra khi thất nghiệp ở mức tự nhiên.'],
    ['Khoảng cách sản lượng', 'Output gap', 'Sản lượng thật cao hay thấp hơn mức tiềm năng bao nhiêu phần trăm.'],
    ['Lãi suất trung lập', 'Neutral / natural rate of interest (rₙ)', 'Lãi suất thực giữ sản lượng ở mức tiềm năng.'],
    ['Quy tắc Taylor', 'Taylor rule', 'Công thức gợi ý lãi suất theo lạm phát và khoảng cách sản lượng.'],
    ['Nhắm mục tiêu lạm phát', 'Inflation targeting', 'Công bố một con số lạm phát và điều hành để đạt nó.'],
    ['Không nhất quán theo thời gian', 'Time inconsistency', 'Lời hứa hôm nay sẽ không còn có lợi để giữ vào ngày mai.'],
  ],
});
