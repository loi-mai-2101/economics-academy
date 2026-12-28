import { defineModule, dir, ex, f, flow, lab, list, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { isY } from './model';

export default defineModule({
  id: 6, title: 'Mô hình IS–LM', refs: 'MIT 14.02: bài 5–7 · CORE Econ Macro: mục 3.11–3.12, 5.2–5.4, 5.13',
  goal: 'Đoán được lãi suất và ngân sách đẩy sản lượng đi đâu, và phối hợp chúng.',
  lessons: [
    { title: 'Lãi suất chạm vào đầu tư', idea: 'Vay càng đắt, càng ít dự án còn đáng làm.', blocks: [
      ex('Quán của Ben có thể mua lò nướng $10.000, mỗi năm lời thêm $500. Vay lãi 3% tốn $300: mua. Vay lãi 7% tốn $700: thôi.'),
      p('Cả nước có vô số dự án như vậy. Lãi suất lên thì những dự án lời ít bị bỏ. Dân cũng thế: vay mua nhà, mua xe đắt hơn thì nhiều người hoãn.'),
      f('I = 180 − 10 × i', 'Norland: lãi suất i tăng 1 điểm thì đầu tư giảm 10 tỷ $'),
      p('Ở chương 4, đầu tư của Norland là 160. Giờ ta biết vì sao: lãi suất đang là 2%, nên I = 180 − 20.'),
    ] },
    { title: 'Đường IS', idea: 'Mỗi mức lãi suất cho một mức sản lượng. Nối lại được đường IS dốc xuống.', blocks: [
      steps('Lãi suất tăng từ 2% lên 4%. Sản lượng Norland ra sao?', 'Đầu tư giảm 2 × 10 = 20.', 'Số nhân là 2,5, nên sản lượng giảm 20 × 2,5 = 50.', 'Y từ 1.000 xuống **950**. Nói gọn: lãi suất tăng 1 điểm, Y giảm 25.'),
      table(['Lãi suất', 'Đầu tư', 'Sản lượng'], ['0%', '180', '1.050'], ['2%', '160', '1.000'], ['4%', '140', '950'], ['6%', '120', '900']),
      p('Bốn cặp số đó nằm trên một đường thẳng: **đường IS**. Lãi suất đổi thì đi dọc theo đường. Chi tiêu đổi vì lý do khác (chính phủ mua thêm, hãng lạc quan, giảm thuế) thì **cả đường dịch**.'),
      warn('IS viết tắt của Investment–Saving, đầu tư bằng tiết kiệm. Bạn chỉ cần nhớ: IS là chỗ hàng làm ra vừa khớp với chi tiêu.'),
    ] },
    { title: 'Đường LM nằm ngang', idea: 'Ngân hàng trung ương chọn lãi suất, nên LM chỉ là một đường ngang ở mức đó.', blocks: [
      p('Theo chương 5, ngân hàng trung ương chọn lãi suất rồi cấp đủ tiền. Dù sản lượng cao hay thấp, lãi suất vẫn ở mức họ chọn. Vẽ ra là một đường ngang, gọi là **LM**.'),
      p('Chỗ IS cắt LM cho ta sản lượng của nền kinh tế. Một đường nói về hàng hoá, một đường nói về tiền, và cả hai phải đúng cùng lúc.'),
      lab('islm'),
      warn('Sách cũ vẽ LM dốc lên, vì giả sử ngân hàng trung ương giữ cố định lượng tiền. Các ngân hàng trung ương lớn ngày nay đều chọn lãi suất, nên ta dùng đường ngang. Tên LM là viết tắt của Liquidity–Money, tức nhu cầu giữ tiền và lượng tiền.'),
    ] },
    { title: 'Hai bàn tay lái', idea: 'Tiền tệ và tài khoá cùng đẩy được sản lượng, nhưng để lại dấu vết khác nhau.', blocks: [
      table(['', 'Chính sách tiền tệ', 'Chính sách tài khoá'], ['Ai làm', 'Ngân hàng trung ương', 'Chính phủ và quốc hội'], ['Công cụ', 'Lãi suất', 'Chi tiêu công, thuế'], ['Trên đồ thị', 'LM lên hoặc xuống', 'IS sang phải hoặc trái'], ['Đầu tư', 'Hạ lãi: tăng', 'Lãi giữ nguyên: như cũ'], ['Nợ công', 'Ít ảnh hưởng', 'Chi thêm: tăng'], ['Quyết định', 'Nhanh, vài tuần', 'Chậm, qua quốc hội']),
      ex('Norland muốn giảm thâm hụt mà không gây suy thoái: chính phủ cắt chi 20 tỷ, IS dịch trái, Y hụt 50. Cùng lúc hạ lãi suất 2 điểm, Y tăng 50. Kết quả: Y đứng yên, chính phủ nhỏ đi, đầu tư tăng 20.'),
      p('Nếu ngân hàng trung ương lại **tăng** lãi suất khi chính phủ chi nhiều, đầu tư sẽ giảm. Chi công đẩy bớt đầu tư tư nhân ra ngoài: đó là **chèn lấn**.'),
    ] },
    { title: 'Lãi suất mà hãng thật sự trả', idea: 'Ngân hàng trung ương đặt một lãi suất, hãng lại trả một lãi suất khác.', blocks: [
      p('Hãng quan tâm **lãi suất thực**: vay 6% mà giá hàng của mình tăng 2% thì thật ra chỉ trả khoảng 4%. Hãng còn trả thêm vì có thể vỡ nợ. Phần cộng thêm đó là **phần bù rủi ro**, viết x.'),
      p('Bốn bài trước tạm coi lạm phát dự đoán và phần bù rủi ro đều bằng 0, nên chỉ cần viết một chữ i. Từ đây, chỗ của i trong công thức đầu tư là lãi hãng thật sự trả.'),
      f('Lãi hãng thật sự trả ≈ i − πᵉ + x', 'πᵉ là lạm phát mọi người dự đoán'),
      ex('Lãi suất chính sách 4%, dự đoán lạm phát 2%, phần bù rủi ro 1%: hãng chịu 4 − 2 + 1 = **3%**.'),
      flow(['alert', 'Khủng hoảng'], ['up', 'Phần bù rủi ro x tăng'], ['factory', 'Hãng bớt đầu tư'], ['down', 'IS dịch trái']),
      p('Vì vậy sản lượng có thể tụt mạnh dù ngân hàng trung ương không động gì tới lãi suất. Năm 2008 là ví dụ rõ nhất.'),
      list('Quyết định lãi suất thường mất **khoảng một tới hai năm** mới tác động hết lên lạm phát', 'Nên ngân hàng trung ương phải nhắm vào **dự báo**, không chỉ nhìn số hôm nay'),
    ] },
  ],
  quiz: [
    dir('Ngân hàng trung ương hạ lãi suất.', [['Đầu tư', 'up'], ['Sản lượng', 'up'], ['Đường IS', 'same']], 'LM hạ xuống, ta trượt dọc IS. Bản thân IS không dịch.'),
    dir('Chính phủ tăng chi tiêu, ngân hàng trung ương giữ nguyên lãi suất.', [['Sản lượng', 'up'], ['Lãi suất', 'same'], ['Tiêu dùng của dân', 'up']], 'IS dịch phải dọc theo đường LM ngang. Thu nhập tăng nên dân tiêu nhiều hơn.'),
    num('Đầu tư I = 300 − 20 × i, số nhân bằng 2. Lãi suất tăng từ 3% lên 5%. Sản lượng giảm bao nhiêu?', 2 * 20 * 2, 'tỷ $', 'Đầu tư giảm 40, nhân 2.'),
    num('Norland: lãi suất tăng 1 điểm làm Y giảm 25 tỷ. Muốn Y tăng 75 tỷ thì hạ lãi suất mấy điểm?', 75 / 25, 'điểm', '75 ÷ 25.'),
    mcq('Điều nào làm đường IS dịch sang trái?', 'Dân lo lắng nên để dành nhiều hơn', ['Ngân hàng trung ương tăng lãi suất', 'Chính phủ giảm thuế cho hộ gia đình', 'Hãng đón tin tốt nên xây thêm xưởng'], 'Lãi suất tăng chỉ làm trượt dọc IS. Hai điều còn lại dịch IS sang phải.'),
    mcq('Vì sao LM ở đây nằm ngang?', 'Ngân hàng trung ương giữ lãi suất, lượng tiền chạy theo', ['Lượng tiền luôn cố định dù kinh tế thay đổi ra sao', 'Người dân không quan tâm lãi suất khi giữ tiền', 'Sản lượng không ảnh hưởng tới nhu cầu dùng tiền'], 'Thu nhập tăng làm dân cần nhiều tiền hơn, và ngân hàng trung ương cấp thêm để lãi suất đứng yên.'),
    num('Lãi suất chính sách 5%, lạm phát dự đoán 3%, phần bù rủi ro 2%. Lãi suất thực hãng chịu?', 5 - 3 + 2, '%', '5 − 3 + 2.'),
    dir('Ngân hàng lo ngại, đòi phần bù rủi ro cao hơn. Lãi suất chính sách giữ nguyên.', [['Lãi hãng phải trả', 'up'], ['Đầu tư', 'down'], ['Sản lượng', 'down']], 'Với lãi suất chính sách trên trục đứng, IS dịch trái.'),
    mcq('Chính phủ muốn giảm nợ, vẫn giữ sản lượng. Phối hợp nào hợp lý?', 'Cắt chi tiêu công và hạ lãi suất', ['Cắt chi tiêu công và tăng lãi suất', 'Tăng chi tiêu công và tăng lãi suất', 'Giảm thuế và hạ lãi suất cùng lúc'], 'Tài khoá kéo Y xuống, tiền tệ đẩy Y lên. Đầu tư tăng thay cho chi tiêu công.'),
    multi('So với tăng chi tiêu công, hạ lãi suất có gì khác?', ['Làm đầu tư tăng', 'Quyết định nhanh hơn'], ['Làm nợ công tăng nhiều hơn', 'Phải chờ quốc hội biểu quyết'], 'Lãi suất do ngân hàng trung ương tự quyết. Chi tiêu công mới phải qua quốc hội và vay thêm.'),
    num('Norland chi công thêm 40 tỷ (số nhân 2,5). Ngân hàng trung ương muốn Y đứng yên, phải tăng lãi suất mấy điểm? (1 điểm làm Y giảm 25)', 40 * 2.5 / 25, 'điểm', 'Y sẽ tăng 100, cần lãi suất kéo xuống 100.'),
  ],
  study: { title: 'Norland xoá thâm hụt', story: 'Norland có Y = 1.000, lãi suất 2%, đầu tư I = 180 − 10 × i, số nhân 2,5 (tỷ $). Chính phủ quyết định cắt chi 30 tỷ để giảm nợ.', steps: [
    num('Nếu lãi suất giữ ở 2%, Y mới là bao nhiêu?', isY(2, -30), 'tỷ $', '1.000 − 30 × 2,5.'),
    num('Muốn Y về 1.000 bằng lãi suất thì cần đầu tư tăng bao nhiêu?', 30, 'tỷ $', 'Đúng bằng phần chi công đã cắt.'),
    num('Lãi suất phải là bao nhiêu? (âm thì gõ dấu trừ)', 2 - 30 / 10, '%', 'Tăng đầu tư 30 cần hạ 3 điểm: 2 − 3.'),
    mcq('Mức lãi suất đó gặp vấn đề gì?', 'Dưới 0, mà lãi suất khó xuống thấp hơn 0', ['Quá cao, hãng không vay nổi', 'Không ảnh hưởng vì LM nằm ngang', 'Làm lượng tiền trong xã hội giảm mạnh'], 'Lãi suất âm thì người ta giữ tiền mặt cho xong. Đó là chặn dưới bằng 0, học kỹ ở chương 13.'),
    num('Dừng ở lãi suất 0% thì Y là bao nhiêu?', isY(0, -30), 'tỷ $', 'Hạ 2 điểm kéo Y từ 925 lên 975. Còn hụt 25.'),
  ] },
  terms: [
    ['Đường IS', 'IS curve', 'Các cặp lãi suất và sản lượng mà ở đó hàng làm ra khớp với chi tiêu.'],
    ['Đường LM', 'LM curve', 'Lãi suất do ngân hàng trung ương chọn; ở đây là đường ngang.'],
    ['Chính sách tiền tệ', 'Monetary policy', 'Điều khiển kinh tế bằng lãi suất và lượng tiền.'],
    ['Chính sách tài khoá', 'Fiscal policy', 'Điều khiển kinh tế bằng chi tiêu công và thuế.'],
    ['Chèn lấn', 'Crowding out', 'Chi công tăng làm lãi suất lên, đầu tư tư nhân giảm.'],
    ['Phần bù rủi ro', 'Risk premium (x)', 'Phần lãi cộng thêm vì người vay có thể không trả.'],
  ],
});
