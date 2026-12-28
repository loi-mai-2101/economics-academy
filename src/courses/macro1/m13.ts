import { bars, defineModule, dir, ex, f, flow, lab, list, m, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { bondPrice, crisisY } from './model';

export default defineModule({
  id: 13, title: 'Giá tài sản và khủng hoảng', refs: 'MIT 14.02: bài 7, 22–24 · CORE Econ Macro: mục 5.12, 6.10–6.11, 8.1–8.10',
  goal: 'Hiểu bong bóng vỡ kéo cả nền kinh tế xuống ra sao, và làm gì khi lãi suất đã bằng 0.',
  lessons: [
    { title: 'Giá hôm nay của tiền mai sau', idea: 'Tài sản đáng giá bằng số tiền nó sẽ mang lại, quy về hôm nay.', blocks: [
      ex('Có $100 gửi lãi 5% thì năm sau thành $105. Vậy $105 của năm sau chỉ đáng **$100** hôm nay. Tiền càng xa, lãi suất càng cao thì giá hôm nay càng thấp.'),
      m('\\text{Giá} = \\frac{\\text{năm 1}}{1+r} + \\frac{\\text{năm 2}}{(1+r)^2} + \\dots', 'tử số là tiền nhận được trong năm đó; r là lãi suất, viết dạng số thập phân: 5% là 0,05'),
      steps('Một tờ giấy trả $1.000 sau hai năm. Lãi suất 5% thì đáng bao nhiêu?', 'Chia cho 1,05 lần đầu: $952,4.', 'Chia lần nữa: **$907**.', 'Nếu lãi suất lên 8%, cũng tờ giấy đó chỉ còn $857.'),
      p('Cổ phiếu cũng vậy: đó là quyền nhận phần lãi của hãng trong nhiều năm tới. Nên giá cổ phiếu tăng khi người ta đoán hãng lãi nhiều hơn, **hoặc** khi lãi suất giảm.'),
      warn('Tin tốt mà ai cũng đoán trước thì giá không nhảy nữa, vì đã tính vào giá rồi. Chỉ tin **bất ngờ** mới làm giá nhảy.'),
    ] },
    { title: 'Đường lãi suất kể gì', idea: 'Lãi suất vay dài hạn là lời đoán của thị trường về lãi suất những năm tới.', blocks: [
      ex('Lãi một năm hôm nay là 4%, ai cũng đoán năm sau còn 2%. Gửi hai năm một lần hay gửi từng năm phải lời ngang nhau, nên lãi hai năm vào khoảng (4 + 2) ÷ 2 = **3%** mỗi năm.'),
      f('Lãi suất dài hạn ≈ trung bình lãi suất ngắn hạn dự đoán + phần bù rủi ro'),
      pic('curve3'),
      p('Bình thường đường này dốc lên. Khi nó **dốc xuống**, thị trường đang đoán ngân hàng trung ương sẽ hạ lãi suất, thường là vì kinh tế sắp xấu. Ở Mỹ, đường dốc xuống đã báo trước hầu hết các cuộc suy thoái từ thập niên 1960, nhưng cũng có lần báo nhầm.'),
      p('Vì vậy lời nói của ngân hàng trung ương cũng là công cụ. Hứa giữ lãi suất thấp lâu dài thì lãi vay mua nhà giảm ngay hôm nay. Cách này gọi là **định hướng trước**.'),
    ] },
    { title: 'Bong bóng và đòn bẩy', idea: 'Giá tăng làm người ta vay để mua, vay để mua làm giá tăng. Rồi mọi thứ chạy ngược.', blocks: [
      p('**Bong bóng** là khi người ta mua chỉ vì tin sẽ bán lại được giá cao hơn, dù giá đã vượt xa số tiền tài sản mang lại. Rất khó biết chắc lúc nó đang phồng.'),
      ex('Ben có $20.000, vay $180.000 mua nhà $200.000. Giá nhà tăng 10%: Ben lời $20.000, tức 100% vốn. Giá giảm 10%: Ben **mất sạch** vốn.'),
      flow(['down', 'Giá nhà giảm'], ['alert', 'Người vay', 'và ngân hàng lỗ'], ['cash', 'Bán tháo tài sản', 'để trả nợ'], ['loop', 'Giá giảm tiếp', 'quay lại đầu']),
      p('Mỹ, 2006–2012: giá nhà giảm khoảng 27%. Các khoản vay mua nhà đã được gộp lại, bán khắp thế giới, nên không ai biết ngân hàng nào đang ôm lỗ. Ngày 15/9/2008 Lehman Brothers phá sản, các ngân hàng ngừng cho nhau vay.'),
      p('Tiền không chảy thì hãng tốt cũng không vay được để trả lương. Chuyện của ngân hàng thành chuyện của mọi người.'),
    ] },
    { title: 'Khi lãi suất đã bằng 0', idea: 'Lãi suất khó xuống dưới 0, vì người ta giữ tiền mặt cho xong.', blocks: [
      p('Cú sốc lớn có thể đòi lãi suất âm 4% mới đủ kích. Nhưng không ai chịu gửi $100 để nhận lại $96. Đây là **chặn dưới bằng 0**. Fed kẹt ở khoảng 0–0,25% từ cuối 2008 tới cuối 2015, rồi một lần nữa từ tháng 3/2020 tới đầu 2022.'),
      lab('zlb'),
      list('**Nới lỏng định lượng (QE)**: mua trái phiếu dài hạn để kéo lãi suất dài hạn xuống', '**Định hướng trước**: hứa giữ lãi suất thấp lâu', '**Chính sách tài khoá**: chi công mạnh hơn lúc này, vì ngân hàng trung ương không tăng lãi suất để chặn lại'),
      bars('Tài sản Fed đang giữ', 'nghìn tỷ $', [['8/2007', 0.87], ['12/2014', 4.5], ['4/2022', 8.97], ['12/2026', 6.75]]),
      p('Một vài nước châu Âu và Nhật từng để lãi suất chính sách hơi âm, khoảng −0,1% tới −0,75%. Vậy sàn thật thấp hơn 0 một chút, nhưng vẫn có sàn.'),
      warn('Giảm phát làm chuyện tệ hơn. Lãi suất 0% mà giá giảm 3% thì lãi suất **thực** là 3%: rất cao, đúng lúc cần thấp nhất. Đó là **bẫy giảm phát**.'),
    ] },
    { title: '1929 và 2008', idea: 'Hai cú sốc tài chính đều rất lớn, nhưng cách phản ứng khác nhau nên kết cục khác nhau.', blocks: [
      table(['Ở Mỹ', 'Đại khủng hoảng 1929–1933', 'Đại suy thoái 2007–2009'], ['Sản lượng thực', 'Giảm hơn 1/4', 'Giảm khoảng 4%'], ['Thất nghiệp cao nhất', 'Khoảng 25%', '10%'], ['Giá cả', 'Giảm khoảng 1/4', 'Gần như đứng yên'], ['Ngân hàng', 'Hàng nghìn ngân hàng sập', 'Phần lớn ngân hàng lớn được cứu, tiền gửi có bảo hiểm'], ['Tiền tệ', 'Để tiền co lại', 'Lãi về 0, QE']),
      p('Ben Bernanke, người dành sự nghiệp nghiên cứu Đại khủng hoảng, lại là chủ tịch Fed năm 2008. Ông nhận Nobel 2022 cùng Douglas Diamond và Philip Dybvig, nhờ nghiên cứu về ngân hàng và khủng hoảng.'),
      p('Cứu ngân hàng tránh được sụp đổ, nhưng để lại hai vết: dân giận vì người gây hoạ được cứu, và **rủi ro đạo đức**: biết sẽ được cứu thì lần sau liều hơn.'),
    ] },
    { title: 'Phòng cháy', idea: 'Dập khủng hoảng rất đắt, nên phải bắt ngân hàng chuẩn bị từ lúc còn vui.', blocks: [
      table(['Công cụ', 'Để làm gì'], ['Bắt ngân hàng có nhiều vốn chủ hơn', 'Lỗ vài phần trăm chưa chết'], ['Bắt giữ đủ tài sản dễ bán', 'Chịu được vài tuần bị rút tiền'], ['Giới hạn tiền vay so với giá nhà', 'Người mua còn vốn khi giá giảm'], ['Thử sức chịu đựng hằng năm', 'Phát hiện chỗ yếu trước']),
      p('Những luật này nhìn cả hệ thống thay vì từng ngân hàng, gọi là **chính sách an toàn vĩ mô**. Mỗi ngân hàng tự lo thân thì chưa đủ: ai cũng bán tháo để tự cứu là cả chợ sập.'),
      p('Cái giá: ngân hàng cho vay ít hơn hoặc lấy lãi cao hơn một chút. Siết bao nhiêu là vừa thì vẫn đang tranh luận. Rủi ro cũng hay chuyển sang những nơi giống ngân hàng mà ít bị quản hơn.'),
    ] },
  ],
  quiz: [
    num('Một tờ giấy trả $1.210 sau hai năm. Lãi suất 10%. Đáng giá bao nhiêu hôm nay?', bondPrice(1210, 10, 2), '$', '1.210 ÷ 1,1 ÷ 1,1.', 0.5),
    num('Lãi một năm hôm nay 3%, dự đoán năm sau 5%. Lãi suất hai năm khoảng bao nhiêu mỗi năm? (chưa kể phần bù rủi ro)', (3 + 5) / 2, '%', 'Trung bình của 3 và 5.', 0.05),
    dir('Ngân hàng trung ương bất ngờ tăng lãi suất, thị trường không đoán trước.', [['Giá trái phiếu dài hạn', 'down'], ['Giá cổ phiếu', 'down'], ['Lãi vay mua nhà', 'up']], 'Tiền mai sau bị chia cho số lớn hơn. Hãng cũng bán được ít hàng hơn.'),
    mcq('Hãng báo lãi tăng 20%, đúng như mọi người đã đoán. Giá cổ phiếu sẽ:', 'Gần như không đổi', ['Tăng khoảng 20%', 'Giảm khoảng 20%', 'Tăng mãi theo số lãi mới'], 'Tin đã nằm trong giá. Chỉ phần khác với dự đoán mới làm giá nhảy.'),
    num('Ben bỏ $50.000, vay $200.000 mua nhà $250.000. Giá nhà giảm 10%. Ben mất bao nhiêu phần trăm vốn?', 0.1 * 250000 / 50000 * 100, '%', 'Mất 25.000 trên 50.000. Đòn bẩy 5 lần biến 10% thành 50%.'),
    mcq('Vì sao lãi suất chính sách khó xuống sâu dưới 0?', 'Người ta rút tiền mặt ra giữ thay vì gửi', ['Luật mọi nước đều cấm lãi suất âm', 'Lãi suất âm làm lạm phát tăng vọt', 'Ngân hàng trung ương hết tiền để cho vay'], 'Tờ tiền có lãi suất 0%. Gửi mà mất tiền thì giữ tiền giấy hơn.'),
    dir('Lãi suất kẹt ở 0%, dân bắt đầu tin giá sẽ giảm 2% một năm.', [['Lãi suất thực', 'up'], ['Đầu tư', 'down'], ['Sản lượng', 'down']], 'r = 0 − (−2) = 2%. Vay thật ra đắt lên dù con số trên giấy vẫn là 0.'),
    multi('Khi lãi suất chính sách đã bằng 0, cách nào còn kích được kinh tế?', ['Mua trái phiếu dài hạn', 'Tăng chi tiêu công'], ['Hứa sẽ sớm tăng lãi suất', 'Bắt ngân hàng thu nợ cũ nhanh hơn'], 'Kéo lãi dài hạn xuống và đẩy IS sang phải đều được. Hai cách còn lại hãm thêm.'),
    mcq('Đường lãi suất Mỹ chuyển sang dốc xuống. Cách hiểu hợp lý nhất?', 'Thị trường đoán lãi suất sẽ hạ, có thể vì kinh tế yếu đi', ['Thị trường chắc chắn rằng suy thoái đã bắt đầu', 'Thị trường đoán lạm phát và lãi suất sẽ tăng mạnh', 'Chính phủ đã ngừng bán các trái phiếu dài hạn'], 'Nó là dấu hiệu, không phải bằng chứng. Vài lần nó đã báo nhầm.'),
    mcq('Nhà nước luôn cứu ngân hàng lớn. Các ngân hàng vì thế liều hơn. Đây là:', 'Rủi ro đạo đức', ['Lựa chọn ngược', 'Bẫy giảm phát', 'Định hướng trước'], 'Hành vi đổi vì có người khác chịu hậu quả, như ở chương bảo hiểm của Vi mô 1.'),
    mcq('Vì sao mỗi ngân hàng bán tài sản để tự cứu lại làm cả hệ thống nguy hiểm hơn?', 'Ai cũng bán thì giá sụt, mọi ngân hàng cùng lỗ thêm', ['Vì luật bắt ngân hàng phải trả thuế trên tài sản bán', 'Vì bán tài sản làm vốn chủ của họ tăng quá nhanh', 'Vì người mua đều là ngân hàng trung ương nước ngoài'], 'Đúng cho một người, sai khi cả đám cùng làm. Giống nghịch lý tiết kiệm.'),
  ],
  study: { title: 'Norland gặp khủng hoảng', story: 'Norland đang ở Y = 1.000, lãi suất chính sách 4%, dân đoán lạm phát 2%. Bong bóng nhà vỡ, chi tiêu tự định giảm 80 tỷ. Số nhân 2,5. Lãi suất tăng hoặc giảm 1 điểm làm Y đổi 25 tỷ ngược chiều.', steps: [
    num('Nếu không ai làm gì, Y còn bao nhiêu?', crisisY(4, 0, 0), 'tỷ $', '1.000 − 80 × 2,5.'),
    num('Để Y về 1.000 chỉ bằng lãi suất thì lãi suất phải là bao nhiêu? (âm thì gõ dấu trừ)', 4 - 200 / 25, '%', 'Cần hạ 200 ÷ 25 = 8 điểm: 4 − 8.'),
    num('Hạ được tới 0% thôi. Y khi đó là bao nhiêu?', crisisY(0, 0, 0), 'tỷ $', '800 + 4 × 25.'),
    num('QE kéo lãi dài hạn xuống, tác dụng như hạ thêm 1 điểm. Y giờ là bao nhiêu?', crisisY(0, 1, 0), 'tỷ $', '900 + 25.'),
    num('Phần hụt còn lại chính phủ phải chi thêm bao nhiêu mới bù đủ?', (1000 - crisisY(0, 1, 0)) / 2.5, 'tỷ $', 'Hụt 75, số nhân 2,5.'),
  ] },
  terms: [
    ['Giá trị hiện tại', 'Present value', 'Tiền tương lai quy về hôm nay bằng cách chia cho lãi suất.'],
    ['Đường lãi suất', 'Yield curve', 'Lãi suất trái phiếu theo kỳ hạn, từ ngắn tới dài.'],
    ['Bong bóng', 'Asset price bubble', 'Giá vượt xa số tiền tài sản mang lại, vì ai cũng mong bán lại đắt hơn.'],
    ['Chặn dưới bằng 0', 'Zero lower bound (ZLB)', 'Lãi suất chính sách khó xuống thấp hơn 0 bao nhiêu.'],
    ['Nới lỏng định lượng', 'Quantitative easing (QE)', 'Ngân hàng trung ương mua nhiều trái phiếu dài hạn để kéo lãi suất dài hạn xuống.'],
    ['Định hướng trước', 'Forward guidance', 'Nói trước đường đi của lãi suất để ảnh hưởng kỳ vọng.'],
    ['Chính sách an toàn vĩ mô', 'Macroprudential policy', 'Luật giữ cho cả hệ thống tài chính khó sập.'],
  ],
});
