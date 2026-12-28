import { bars, defineModule, dir, ex, f, flow, lab, list, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { BASE, crossY, multiplier, round } from './model';

export default defineModule({
  id: 4, title: 'Chi tiêu và số nhân', refs: 'MIT 14.02: bài 3 · CORE Econ Macro: mục 3.6–3.12, 5.8',
  goal: 'Tính được một đồng chi thêm làm cả nền kinh tế lớn thêm bao nhiêu.',
  lessons: [
    { title: 'Trong ngắn hạn, chi tiêu quyết định', idea: 'Quán có đủ bàn, đủ bếp mà vắng khách thì vẫn làm ít đi.', blocks: [
      p('Trong vài tháng tới một, hai năm, phần lớn hãng ngại đổi giá: in lại bảng giá tốn công, tăng giá sợ mất khách. Khách mua nhiều hơn thì hãng **làm nhiều hơn**, khách mua ít thì làm ít đi.'),
      flow(['cart', 'Khách mua ít đi'], ['box', 'Hàng tồn kho'], ['factory', 'Hãng giảm sản xuất'], ['job', 'Cắt giờ, cắt người']),
      p('Vì vậy trong ngắn hạn, **tổng chi tiêu** của cả nước (tổng cầu) quyết định sản lượng. Giả định này hợp lý khi còn máy và người đang rảnh. Khi mọi thứ đã chạy hết công suất, chi thêm chỉ làm giá tăng: chuyện đó ở chương 7.'),
    ] },
    { title: 'Hàm tiêu dùng', idea: 'Có thêm $1 thu nhập, người ta tiêu một phần và để dành phần còn lại.', blocks: [
      ex('Anna được tăng lương $100 mỗi tháng sau thuế. Cô tiêu thêm $60, để dành $40. Phần tiêu trên mỗi $1 thêm là **0,6**.'),
      p('Con số 0,6 đó là **xu hướng tiêu dùng biên**, viết c₁. Ngay cả khi không có thu nhập, người ta vẫn phải tiêu, nhờ tiền để dành hoặc đi vay. Phần đó gọi là chi tiêu tự định.'),
      f('C = 160 + 0,6 × (Y − T)', 'Norland, một nước giả định dùng suốt môn này. Đơn vị tỷ $. T là thuế, nên Y − T là tiền còn trong túi dân'),
      ex('Thu nhập cả nước 1.000, thuế 200. Dân tiêu 160 + 0,6 × 800 = **640**.'),
    ] },
    { title: 'Điểm cân bằng', idea: 'Kinh tế dừng ở mức mà mọi người muốn chi đúng bằng những gì đã làm ra.', blocks: [
      p('Ở Norland, hãng đầu tư I = 160, chính phủ mua G = 200, thu thuế T = 200, chưa buôn bán với nước ngoài.'),
      steps('Sản lượng của Norland là bao nhiêu?', 'Tổng chi tiêu = C + I + G = 160 + 0,6 × (Y − 200) + 160 + 200.', 'Gom lại: 400 + 0,6 × Y.', 'Làm ra phải bằng chi tiêu: Y = 400 + 0,6 × Y.', 'Chuyển vế: 0,4 × Y = 400, vậy **Y = 1.000**.'),
      p('Nếu hãng lỡ làm 1.200, chi tiêu chỉ là 400 + 720 = 1.120. Hàng ế 80, hãng giảm sản xuất. Cứ thế cho tới khi về 1.000.'),
      lab('cross'),
    ] },
    { title: 'Số nhân', idea: 'Tiền bạn chi là thu nhập của người khác, và họ lại đem chi tiếp.', blocks: [
      ex('Chính phủ thuê thợ xây cầu, chi thêm $100. Thợ nhận $100, tiêu $60 ở quán ăn. Chủ quán nhận $60, tiêu $36. Người nhận $36 lại tiêu $21,6…'),
      bars('Mỗi vòng tạo thêm bao nhiêu thu nhập', '$', [['Vòng 1', 100], ['Vòng 2', 60], ['Vòng 3', 36], ['Vòng 4', 21.6], ['Mọi vòng sau', 32.4]]),
      p('Cộng hết lại được $250. Chi thêm $1 làm thu nhập tăng $2,5. Con số 2,5 gọi là **số nhân**.'),
      f('Số nhân = 1 ÷ (1 − c₁)', 'với c₁ = 0,6: 1 ÷ 0,4 = 2,5'),
      p('Vì sao chia cho 1 − c₁? Đó là phần **rò ra** mỗi vòng do để dành. Rò càng ít thì tiền chạy càng nhiều vòng.'),
      warn('Ngoài đời số nhân nhỏ hơn nhiều, vì còn rò sang thuế và hàng nhập, và vì lãi suất có thể tăng. Phần lớn ước tính cho chi tiêu chính phủ ở nước giàu nằm quanh 0,6–1. Khi suy thoái hoặc lãi suất kẹt ở 0 thì có lớn hơn không, các nghiên cứu chưa thống nhất.'),
    ] },
    { title: 'Thuế và chi tiêu công', idea: 'Giảm thuế $1 yếu hơn chi $1, vì dân để dành một phần ngay từ đầu.', blocks: [
      table(['Norland làm gì', 'Vòng đầu chi thêm', 'Y tăng'], ['Chính phủ mua thêm 100', '100', '100 × 2,5 = **250**'], ['Giảm thuế 100', '60, vì dân để dành 40', '60 × 2,5 = **150**'], ['Mua thêm 100, thu thuế thêm 100', '100 − 60 = 40', '40 × 2,5 = **100**']),
      p('Dòng cuối khá lạ: ngân sách không thâm hụt thêm mà sản lượng vẫn tăng. Lý do: chính phủ tiêu hết $100, còn dân nếu giữ $100 đó sẽ chỉ tiêu $60.'),
      warn('Đó là kết quả của mô hình đơn giản này. Đo ngoài đời, nhiều nghiên cứu lại thấy đổi thuế tác động mạnh hơn, vì thuế còn làm người ta đổi cách làm việc và đầu tư. Chuyện này vẫn đang tranh luận.'),
      p('**Nghịch lý tiết kiệm**: khi suy thoái, ai cũng để dành thêm cho chắc. Nhưng tôi bớt tiêu thì bạn mất thu nhập, và bạn cũng không còn gì để để dành. Khôn ngoan cho một nhà, tai hại khi cả nước cùng làm.'),
    ] },
    { title: 'Phần nào của chi tiêu hay lung lay', idea: 'Dân cố giữ mức tiêu đều đặn, còn hãng thì đầu tư theo tâm trạng.', blocks: [
      p('Anna biết tháng này lương cao nhờ thưởng, tháng sau về như cũ. Cô để dành phần lớn tiền thưởng. Người ta nhìn thu nhập **lâu dài** để quyết định tiêu bao nhiêu, nên tiêu dùng khá êm. Đó là **làm phẳng tiêu dùng**.'),
      p('Muốn làm phẳng thì phải có tiền để dành hoặc vay được. Ai sống nhờ từng kỳ lương thì có đồng nào tiêu đồng đó. Vì vậy phát tiền cho người nghèo thường có số nhân cao hơn.'),
      p('Đầu tư thì hoãn được: máy cũ chạy thêm một năm cũng không sao. Nên khi hãng lo lắng, đầu tư rơi rất mạnh.'),
      list('Hãng đầu tư khi tin là sẽ bán được hàng', 'Hãng này đầu tư làm hãng kia có khách, nên lạc quan và bi quan đều **lây**', 'Vay rẻ thì nhiều dự án có lời hơn: đó là cửa vào của lãi suất, ở chương 6'),
    ] },
  ],
  quiz: [
    num('c₁ = 0,75. Số nhân (chưa kể thuế theo thu nhập, nhập khẩu) là bao nhiêu?', multiplier(0.75), '', '1 ÷ (1 − 0,75) = 1 ÷ 0,25.'),
    num('C = 100 + 0,8 × (Y − T), I = 150, G = 200, T = 200. Sản lượng cân bằng?', (100 - 0.8 * 200 + 150 + 200) / 0.2, '', 'Y = 100 − 160 + 150 + 200 + 0,8Y → 0,2Y = 290.'),
    num('c₁ = 0,5. Chính phủ mua thêm 40 tỷ $. Sản lượng tăng bao nhiêu?', 40 * multiplier(0.5), 'tỷ $', 'Số nhân là 2.'),
    num('c₁ = 0,5. Chính phủ giảm thuế 40 tỷ $. Sản lượng tăng bao nhiêu?', 0.5 * 40 * multiplier(0.5), 'tỷ $', 'Vòng đầu dân chỉ tiêu 20, rồi nhân 2.'),
    mcq('Vì sao giảm thuế $1 kích thích yếu hơn chi tiêu công $1?', 'Vì dân để dành một phần trước khi chi', ['Vì giảm thuế làm thâm hụt lớn hơn', 'Vì chính phủ mua hàng rẻ hơn dân', 'Vì dân không biết là thuế đã giảm'], 'Chính phủ mua $1 thì có ngay $1 chi tiêu. Dân nhận $1 chỉ tiêu c₁ đồng ở vòng đầu.'),
    dir('Dân cả nước sợ mất việc, quyết định để dành nhiều hơn ở mọi mức thu nhập (đầu tư không đổi).', [['Tổng chi tiêu', 'down'], ['Sản lượng', 'down'], ['Tổng tiền cả nước để dành được', 'same']], 'Thu nhập tụt đúng tới lúc phần để dành quay về mức đủ cho đầu tư như cũ. Đây là nghịch lý tiết kiệm.'),
    mcq('Hãng làm ra 1.200 nhưng cả nước chỉ muốn chi 1.120. Điều gì xảy ra tiếp?', 'Hàng tồn tăng, hãng giảm sản xuất', ['Giá tự giảm ngay cho tới khi bán hết', 'Dân tự chi thêm 80 cho đủ', 'Sản lượng giữ ở 1.200 vì đã làm rồi'], 'Trong ngắn hạn hãng chỉnh lượng trước khi chỉnh giá.'),
    multi('Điều nào làm số nhân nhỏ lại?', ['Người ta để dành nhiều hơn từ mỗi đồng thêm', 'Người ta mua nhiều hàng nhập hơn'], ['Người ta tiêu gần hết mỗi đồng thêm', 'Chính phủ chi khoản đầu tiên lớn hơn'], 'Để dành và hàng nhập là hai chỗ rò. Khoản chi đầu lớn hơn thì tổng tác động lớn hơn, nhưng số nhân không đổi.'),
    mcq('Ben trúng thưởng một lần $10.000. Lương lâu dài không đổi. Theo ý tưởng làm phẳng tiêu dùng, Ben sẽ:', 'Tiêu một phần nhỏ, để dành phần lớn', ['Tiêu hết trong tháng này', 'Tiêu đúng một nửa vì số nhân bằng 2', 'Tiêu ít hơn trước khi trúng thưởng'], 'Thu nhập lâu dài chỉ tăng chút ít nên mức tiêu mỗi tháng chỉ nhích chút ít.'),
    num('Tiêu dùng của Norland: C = 160 + 0,6 × (Y − T). Khi Y = 1.200 và T = 200, C bằng bao nhiêu?', 160 + 0.6 * 1000, 'tỷ $', '160 + 0,6 × 1.000.'),
    dir('Nước đang ở đáy suy thoái, máy móc và người còn rảnh nhiều. Chính phủ xây thêm đường, không tăng thuế.', [['Sản lượng', 'up'], ['Tiêu dùng của dân', 'up'], ['Thâm hụt ngân sách', 'up']], 'Thợ có lương thì tiêu thêm, nên cả C cũng tăng. Đổi lại chính phủ phải vay nhiều hơn.'),
  ],
  study: { title: 'Norland mất lòng tin', story: 'Norland đang ở Y = 1.000 với C = 160 + 0,6 × (Y − T), I = 160, G = 200, T = 200 (tỷ $). Tin xấu làm các hãng cắt đầu tư từ 160 xuống 120.', steps: [
    num('Số nhân của Norland?', multiplier(0.6), '', '1 ÷ (1 − 0,6).'),
    num('Sản lượng mới?', crossY({ ...BASE, I: 120 }), 'tỷ $', 'Đầu tư hụt 40, sản lượng hụt 40 × 2,5 = 100.'),
    num('Tiêu dùng giảm bao nhiêu, dù dân không hề đổi tính?', 0.6 * 100, 'tỷ $', 'Thu nhập giảm 100, dân bớt tiêu 0,6 × 100.'),
    num('Muốn đưa Y về 1.000 chỉ bằng G, chính phủ phải mua thêm bao nhiêu?', 100 / 2.5, 'tỷ $', '100 ÷ 2,5. Vừa đúng phần đầu tư đã mất.'),
    num('Nếu chỉ dùng giảm thuế thì phải giảm bao nhiêu? (làm tròn 1 chữ số)', round(100 / 1.5), 'tỷ $', 'Mỗi $1 giảm thuế làm Y tăng 0,6 × 2,5 = 1,5. Vậy 100 ÷ 1,5.', 0.1),
  ] },
  terms: [
    ['Tổng cầu', 'Aggregate demand', 'Tổng số tiền mọi người muốn chi cho hàng làm trong nước.'],
    ['Xu hướng tiêu dùng biên', 'Marginal propensity to consume (c₁)', 'Có thêm $1 thu nhập thì tiêu thêm bao nhiêu.'],
    ['Số nhân', 'Multiplier', 'Chi thêm $1 thì sản lượng tăng bao nhiêu đô la.'],
    ['Nghịch lý tiết kiệm', 'Paradox of thrift', 'Ai cũng cố để dành thêm thì thu nhập tụt, tổng để dành không tăng.'],
    ['Làm phẳng tiêu dùng', 'Consumption smoothing', 'Tiêu đều theo thu nhập lâu dài, thay vì theo từng tháng.'],
  ],
});
