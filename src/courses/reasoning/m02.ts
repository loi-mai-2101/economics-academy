import { defineModule, dir, ex, flow, lab, list, mcq, multi, num, p, pic, table } from '../../dsl';
import { hiring } from './model';

export default defineModule({
  id: 2, title: 'Mô hình và giả định', refs: 'LSE EC1P1: phần mô hình · CORE ESPP: mục 4.2 (mô hình kinh tế)',
  goal: 'Biết một giả định đang gánh việc gì trong mô hình, và phê mô hình cho công bằng.',
  lessons: [
    { title: 'Mô hình là tấm bản đồ', idea: 'Mô hình có ích nhờ những thứ nó bỏ đi.', blocks: [
      pic('map'),
      p('Bản đồ tàu điện ngầm vẽ sai khoảng cách, bỏ hết nhà cửa, và vì thế bạn tìm được đường. Bản đồ to bằng thành phố thì đúng tuyệt đối mà vô dụng. Mô hình kinh tế cũng vậy: bỏ bớt để thấy **một** cơ chế.'),
      p('Nên đừng hỏi “mô hình này có giống thật không?”. Không mô hình nào giống thật. Hãy hỏi: “Thứ nó bỏ đi có quan trọng với **câu hỏi của tôi** không?”'),
      ex('Muốn biết giá xăng tăng thì người ta lái ít đi không: bỏ qua màu xe được. Muốn biết giá xăng tăng thì ai khổ nhất: không được bỏ qua thu nhập.'),
    ] },
    { title: 'Nếu… thì…', idea: 'Mô hình không nói “sẽ xảy ra”. Nó nói “nếu đúng thế này thì sẽ thế kia”.', blocks: [
      flow(['doc', 'Giả định', 'nhiều người thuê, nhiều chủ nhà'], ['brain', 'Suy luận', 'ai cũng tìm chỗ lợi hơn'], ['chart', 'Kết luận', 'trần giá gây thiếu nhà'], ['search', 'Kiểm', 'đem so với dữ liệu']),
      p('Kết luận sai thì chỉ có hai chỗ hỏng: suy luận sai, hoặc có giả định không đúng ở nơi ta đang xét. Biết vậy thì ta không cần tin hay ghét mô hình. Ta chỉ cần lần ngược lại.'),
      p('Mô hình thường kèm câu **“các thứ khác giữ nguyên”** (tiếng Latin: ceteris paribus). Ví dụ: cà phê đắt lên thì bán ít đi, nếu thu nhập, giá trà, thời tiết không đổi. Nếu cùng lúc thu nhập tăng mạnh, lượng bán vẫn có thể tăng, mà mô hình không sai.'),
    ] },
    { title: 'Giả định nào gánh kết luận?', idea: 'Đổi một giả định. Kết luận đổi theo thì đó là giả định phải soi kỹ.', blocks: [
      p('Mức lương tối thiểu cao hơn làm mất việc hay thêm việc? Vi mô 1 có hai câu trả lời, tuỳ một giả định: có **nhiều hãng** giành người làm, hay cả vùng chỉ có **một hãng** tuyển.'),
      lab('assume'),
      p('Vì sao một hãng lại khác? Khi lương do hãng tự định, muốn tuyển thêm một người thì phải tăng lương cho **tất cả**. Nên hãng cố tình tuyển ít. Có mức tối thiểu rồi, thuê thêm người không còn làm lương chung nhích lên, nên hãng tuyển thêm, miễn là mức đó không quá cao.'),
      p('Vậy hai người cùng giỏi, cùng lô-gic, vẫn ra hai kết luận ngược nhau. Việc cần làm là đi xem vùng đó giống trường hợp nào hơn.'),
    ] },
    { title: 'Phê mô hình cho công bằng', idea: 'Chê “giả định không thực tế” chưa phải là phê. Phải chỉ ra nó làm hỏng kết luận nào.', blocks: [
      table(['Lời phê', 'Có đáng nghe?', 'Vì sao'], ['“Con người đâu có tính toán như máy.”', 'Chưa', 'Đúng, nhưng chưa nói kết luận nào sai theo'], ['“Người ta hay chần chừ, nên giảm thuế cho tiết kiệm sẽ ít tác dụng hơn mô hình nói.”', 'Có', 'Chỉ rõ giả định, rồi chỉ rõ kết luận đổi ra sao'], ['“Mô hình bỏ qua nhiều thứ.”', 'Chưa', 'Mô hình nào cũng bỏ qua nhiều thứ']),
      p('Milton Friedman (1953) cho rằng nên chấm mô hình bằng **dự đoán**, không phải bằng giả định trông có thật hay không. Nhiều người phản đối: giả định sai thì hôm nay đoán trúng, mai hoàn cảnh đổi là trật, và ta không biết vì sao. Cuộc tranh luận này vẫn còn.'),
      p('Cách dùng được cho cả hai phe: hỏi mô hình đoán trúng **chuyện gì** và giả định nào **có thể gãy** nếu hoàn cảnh đổi.'),
    ] },
    { title: 'Chọn giữa hai mô hình', idea: 'Tìm một chỗ mà hai mô hình đoán khác nhau, rồi đi nhìn chỗ đó.', blocks: [
      p('Người học cao lương cao hơn. **Mô hình A**: trường dạy kỹ năng. **Mô hình B**: tấm bằng chỉ là tín hiệu rằng bạn vốn giỏi. Cả hai đều giải thích được lương cao. Vậy nhìn vào lương của người có bằng thì không phân xử được.'),
      table(['Nhìn vào đâu?', 'A: dạy kỹ năng', 'B: phát tín hiệu'], ['Học đủ bốn năm nhưng thiếu một môn nên không có bằng', 'Lương gần như người có bằng', 'Lương thấp hơn hẳn'], ['Cả nước cùng học thêm một năm', 'Cả nước giàu hơn', 'Cả nước gần như cũ']),
      p('Thực tế nhiều khả năng có phần của cả hai. Khi đó câu hỏi đúng là “mỗi phần bao nhiêu?”, và các nhà kinh tế vẫn đang tranh luận con số.'),
      list('Hai mô hình đoán **giống nhau** thì dữ liệu ở đó không giúp chọn', 'Mô hình đoán được **mọi** kết quả thì không nói lên điều gì', 'Cùng đoán trúng thì chọn mô hình đơn giản hơn'),
    ] },
  ],
  quiz: [
    mcq('Bạn cần biết tăng giá vé làm lượng khách xem phim đổi thế nào. Mô hình bỏ qua màu ghế trong rạp. Nên nghĩ gì?', 'Bỏ được, vì nó gần như không liên quan tới câu hỏi', ['Phải thêm vào, vì ngoài đời ghế nào cũng có màu', 'Phải thêm vào, vì mô hình càng nhiều chi tiết càng đúng', 'Bỏ mô hình đi, vì nó không mô tả đúng rạp thật'], 'Mô hình tốt bỏ những thứ không ảnh hưởng tới câu hỏi đang xét.'),
    mcq('Lời phê nào mạnh nhất?', 'Mô hình cho rằng ai cũng biết giá mọi nơi. Người già ít tra giá, nên họ sẽ trả cao hơn mô hình nói', ['Mô hình này do người giàu nghĩ ra, nên chắc chắn nó chỉ bảo vệ quyền lợi của người giàu', 'Mô hình dùng đường thẳng, trong khi cuộc sống không bao giờ là đường thẳng cả', 'Mô hình bỏ qua văn hoá, lịch sử, tâm lý và rất nhiều thứ quan trọng khác nữa'], 'Chỉ lời phê này nêu một giả định cụ thể (ai cũng biết giá) và nói kết luận sẽ lệch ra sao.'),
    num('Lương hãng phải trả để có L trăm người là 6 + L, người thứ L trăm làm ra 30 − L ($/giờ). Có nhiều hãng giành nhau, không có lương tối thiểu. Lương là bao nhiêu?', hiring('many', 0).w, '$', '6 + L = 30 − L → L = 12, lương 6 + 12 = 18.'),
    num('Một vùng có nhiều hãng giành người làm. Để có L trăm người, lương phải trả là 6 + L; người thứ L trăm làm ra 30 − L ($/giờ). Đặt lương tối thiểu $22. Bao nhiêu trăm người còn việc?', hiring('many', 22).l, 'trăm người', '30 − L = 22 → L = 8. Trước đó là 12.'),
    dir('Cả vùng chỉ có một hãng tuyển người và đang trả lương thấp. Nhà nước đặt lương tối thiểu cao hơn một chút. Điều gì xảy ra?', [['Lương', 'up'], ['Số người có việc', 'up']], 'Thuê thêm người không còn làm lương chung nhích lên, nên hãng tuyển thêm. Đặt cao quá thì việc làm mới giảm.'),
    mcq('Giá trứng tăng mà lượng trứng bán ra cũng tăng. Ben nói quy luật cầu đã sai. Trả lời sao cho đúng?', 'Quy luật đó giữ các thứ khác nguyên, mà ở đây có thể cầu đã tăng', ['Ben nói đúng, chỉ một ví dụ trái ngược là đủ bỏ quy luật cầu', 'Quy luật cầu chỉ đúng với hàng xa xỉ, không đúng với trứng', 'Số liệu chắc bị ghi sai, vì giá và lượng không bao giờ có thể cùng tăng'], 'Khi thứ khác cùng đổi, ví dụ cả nước chuộng ăn trứng, giá và lượng có thể cùng lên.'),
    mcq('Hai mô hình cùng đoán giá nhà sẽ tăng. Giá nhà tăng thật. Ta biết thêm gì về chuyện mô hình nào đúng hơn?', 'Chưa biết gì, vì hai bên đoán giống nhau', ['Cả hai mô hình đều đã được chứng minh', 'Mô hình phức tạp hơn chắc chắn đúng hơn', 'Cả hai đều sai, vì chỉ một cái được phép đúng'], 'Muốn phân xử phải tìm chỗ hai mô hình đoán khác nhau.'),
    mcq('Một nhà bình luận nói: “Giá cổ phiếu lên là vì lạc quan, xuống là vì chốt lời, đứng yên là vì chờ tin.” Lời giải thích này yếu ở đâu?', 'Chuyện gì xảy ra nó cũng giải thích được nên không kiểm được', ['Nó dùng quá nhiều giả định phức tạp', 'Nó không có công thức toán nào đi kèm', 'Nó chỉ nói về cổ phiếu mà không nói về trái phiếu'], 'Mô hình có ích phải loại trừ một số kết quả. Không loại gì thì không nói gì.'),
    multi('Thầy giáo nói: “Trần giá thuê làm thiếu nhà, nếu cung nhà co lại khi giá giảm.” Dữ liệu nào giúp kiểm giả định trong câu này?', ['Số căn cho thuê ở nơi có trần giá, trước và sau', 'Số chủ nhà bán nhà hoặc đổi công năng sau khi có trần'], ['Ý kiến của người thuê về việc trần giá có công bằng không', 'Số bài báo viết về trần giá thuê trong năm'], 'Giả định nói về nguồn cung, nên phải nhìn số căn và cách chủ nhà cư xử.'),
    mcq('Hai mô hình về bằng cấp: “dạy kỹ năng” và “chỉ phát tín hiệu”. Kết quả nào ủng hộ mô hình tín hiệu hơn?', 'Học gần xong mà không có bằng thì lương thấp hơn hẳn người có bằng', ['Người có bằng đại học kiếm được nhiều hơn người chỉ có bằng phổ thông', 'Người học lâu hơn làm được những việc khó hơn trong nhà máy', 'Học phí đại học tăng nhanh hơn lương trong nhiều năm'], 'Kiến thức gần như nhau mà lương khác hẳn thì phần chênh đến từ tấm bằng. Bằng đại học lương cao thì cả hai mô hình đều giải thích được.'),
    mcq('“Mô hình cung cầu giả định ai cũng tính toán hoàn hảo. Không ai như vậy. Nên mọi dự đoán của nó đều sai.” Lỗi ở đâu?', 'Giả định không chính xác vẫn có thể cho dự đoán đủ đúng', ['Người ta thật ra đều tính toán hoàn hảo khi đi mua hàng', 'Mô hình cung cầu không có giả định nào về con người cả', 'Dự đoán của mô hình thì không bao giờ kiểm được'], 'Muốn bác dự đoán thì phải chỉ ra dự đoán đó trật, hoặc giả định này làm nó lệch ra sao.'),
  ],
  study: { title: 'Thị trấn một nhà máy', story: 'Một thị trấn giả định chỉ có một nhà máy tuyển người. Muốn có L trăm người thì lương phải là 6 + L ($/giờ). Người thứ L trăm làm ra 30 − L. Nhà máy đang thuê 800 người.', steps: [
    num('Nhà máy đang trả lương bao nhiêu mỗi giờ?', 6 + 8, '$', '6 + 8 = 14.'),
    num('Người thứ 800 làm ra bao nhiêu mỗi giờ?', 30 - 8, '$', '30 − 8 = 22, cao hơn lương 14 khá nhiều.'),
    num('Nếu nhà nước đặt lương tối thiểu $18, bao nhiêu trăm người có việc?', hiring('one', 18).l, 'trăm người', 'Ở mức 18 có 18 − 6 = 12 trăm người muốn làm, và người thứ 12 trăm làm ra đúng 18, nên hãng nhận hết.'),
    mcq('Một nhà báo lấy kết quả này để nói: “Tăng lương tối thiểu luôn tạo thêm việc.” Phê thế nào cho công bằng?', 'Kết quả dựa vào việc chỉ có một hãng, nơi nhiều hãng thì có thể ngược lại', ['Kết quả vô giá trị, vì thị trấn này không có thật', 'Kết quả sai, vì tăng lương thì hãng nào cũng cắt người', 'Kết quả đúng ở mọi nơi, vì phép tính không có lỗi'], 'Nói rõ giả định nào gánh kết luận, và kết luận đổi ra sao khi nó không đúng.'),
    mcq('Muốn biết một thị trấn thật giống mô hình nào, nên đi xem điều gì trước?', 'Có bao nhiêu nơi tuyển người mà dân ở đó đi làm được', ['Người dân trong thị trấn có thích nhà máy này hay không', 'Thợ ở đó có bao nhiêu năm kinh nghiệm', 'Nhà máy bán hàng cho những nước nào'], 'Đó đúng là giả định làm hai mô hình khác nhau.'),
  ] },
  terms: [
    ['Mô hình', 'Model', 'Bức tranh đơn giản hoá, giữ lại một cơ chế để suy luận.'],
    ['Giả định', 'Assumption', 'Điều mô hình coi là đúng để bắt đầu suy luận.'],
    ['Các thứ khác giữ nguyên', 'Ceteris paribus', 'Chỉ cho một thứ đổi để thấy riêng tác động của nó.'],
    ['Dự đoán kiểm được', 'Testable prediction', 'Kết quả mà nếu không xảy ra thì mô hình có vấn đề.'],
    ['Độc quyền mua', 'Monopsony', 'Chỉ có một người mua, ví dụ cả vùng một hãng tuyển người.'],
  ],
});
