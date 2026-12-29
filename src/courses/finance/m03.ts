import { bars, defineModule, dir, ex, f, lab, list, m, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { bond, duration, forwardRate } from './model';

const D3 = duration(1000, 0.1, 0.1, 3);
export default defineModule({
  id: 3, title: 'Trái phiếu', refs: 'MIT 15.401: bài 4–7 (Fixed-Income Securities) · LSE FM214: thị trường trái phiếu',
  goal: 'Định giá trái phiếu, hiểu vì sao lãi suất lên thì giá xuống, và đo xem giá nhạy tới đâu.',
  lessons: [
    { title: 'Giá của một tờ giấy nợ', idea: 'Trái phiếu là một gói tiền đã hẹn trước. Giá của nó là tổng giá trị hiện tại của gói đó.', blocks: [
      p('Một trái phiếu **mệnh giá** $1.000, **lãi định kỳ** 5%, 10 năm. Người giữ nhận $50 mỗi năm trong 10 năm, và năm cuối nhận thêm $1.000. Hai mẩu quen thuộc: một niên kim và một khoản tiền xa. (Trái phiếu Mỹ thường chia lãi làm hai lần mỗi năm; cả chương coi như trả một lần cho gọn.)'),
      m('\\text{Giá} = 50 \\times \\frac{1-(1+r)^{-10}}{r} + \\frac{1000}{(1+r)^{10}}'),
      table(['Lãi suất thị trường', 'Giá', 'Gọi là'], ['4%', '$1.081,1', 'Cao hơn mệnh giá'], ['5%', '$1.000', 'Bằng mệnh giá'], ['6%', '$926,4', 'Thấp hơn mệnh giá']),
      p('Vì sao thị trường 6% thì giá chỉ còn 926? Nơi khác trả $60 mỗi năm cho $1.000, tờ này chỉ trả $50. Không ai mua ở $1.000. Giá phải hạ tới khi người mua cũng kiếm được đúng 6%.'),
      f('Lãi suất thị trường tăng → giá trái phiếu đang có giảm'),
    ] },
    { title: 'Lợi suất đáo hạn', idea: 'Nói giá hay nói lợi suất là một: biết cái này thì suy ra cái kia.', blocks: [
      p('Bạn thấy trái phiếu trên bán $926,4. Mua rồi giữ tới cùng thì mỗi năm lời bao nhiêu? Tìm lãi suất y làm tổng giá trị hiện tại đúng bằng giá đang bán. Ở đây y = 6%. Đó là **lợi suất đáo hạn**.'),
      steps('Vì sao 6% chứ không phải 5% hay 5,4%?', 'Tiền lãi $50 trên giá 926,4 là 5,4% mỗi năm.', 'Nhưng bạn trả 926,4 mà cuối cùng nhận 1.000, tức lời thêm 73,6 trong 10 năm.', 'Rải phần lời đó ra (có tính lãi kép) thêm khoảng 0,6% mỗi năm. Cộng lại 6%.'),
      p('Kéo thử ba thanh. Để ý hai điều: đường giá **cong**, và trái phiếu càng **dài** thì đường càng dốc.'),
      lab('bond'),
      warn('Lợi suất đáo hạn là thứ bạn nhận **nếu** giữ tới cùng, được trả đủ, và tiền lãi nhận dọc đường cũng tái đầu tư được ở mức y. Bán giữa chừng thì lời lỗ theo giá lúc đó.'),
    ] },
    { title: 'Lãi suất ngắn và lãi suất dài', idea: 'Cho vay 1 năm và 2 năm có lãi suất khác nhau. Từ hai số đó suy ra được lãi suất chốt trước cho năm sau.', blocks: [
      p('Bạn cho chính phủ vay 1 năm thì được 3%, cho vay 2 năm thì được 4% **mỗi năm**. Đây là **lãi suất giao ngay**, viết là s₁ và s₂. Vẽ chúng theo số năm được **đường lãi suất**.'),
      pic('curves'),
      steps('Năm thứ hai đang được trả bao nhiêu?', 'Gửi $100 thẳng 2 năm: 100 × 1,04² = $108,16.', 'Gửi 1 năm: $103. Muốn cũng thành 108,16 thì năm sau phải gửi tiếp với lãi f₂ sao cho 103 × (1 + f₂) = 108,16.', 'f₂ = 1,04² ÷ 1,03 − 1 = **5,01%**. Đó là **lãi suất kỳ hạn** của năm thứ hai.', 'Bạn khoá được mức này ngay hôm nay: đi vay 1 năm rồi cho vay 2 năm. Hôm nay tiền vào bằng tiền ra, chỉ còn trả $103 năm 1 và nhận $108,16 năm 2.'),
      p('Đường dốc lên có nghĩa lãi suất **sẽ** tăng không? Có hai cách giải thích, và thực tế có lẽ là cả hai:'),
      list('**Kỳ vọng**: người ta nghĩ lãi ngắn hạn năm sau sẽ cao hơn.', '**Phần bù kỳ hạn**: cho vay dài thì giá bấp bênh hơn, nên người cho vay đòi thêm, dù không nghĩ lãi sẽ tăng.'),
      p('Các nhà kinh tế còn tranh luận mỗi phần chiếm bao nhiêu. Ở Mỹ, đường dốc xuống hay xuất hiện trước suy thoái, nhưng không phải lần nào cũng đúng.'),
    ] },
    { title: 'Kỳ hạn bình quân: giá nhạy tới đâu', idea: 'Tiền càng về muộn, giá càng giật mạnh khi lãi suất đổi. Kỳ hạn bình quân đo độ muộn đó.', blocks: [
      p('Trái phiếu 3 năm, lãi định kỳ 10%, lãi suất thị trường 10%, giá đúng $1.000. Trung bình thì bạn phải chờ bao lâu để nhận tiền? Lấy phần đóng góp của mỗi năm vào giá làm trọng số.'),
      table(['Năm', 'Nhận', 'Giá trị hôm nay', 'Phần của giá', 'Năm × phần'], ['1', '100', '90,9', '9,09%', '0,091'], ['2', '100', '82,6', '8,26%', '0,165'], ['3', '1.100', '826,4', '82,64%', '2,479'], ['', '', '**1.000**', '**100%**', '**2,74 năm**']),
      p('2,74 năm là **kỳ hạn bình quân** D. Ngắn hơn 3 năm vì có tiền lãi về sớm. Trái phiếu không trả lãi dọc đường thì D bằng đúng số năm.'),
      steps('Vì sao D cũng đo độ nhạy của giá?', 'Mỗi khoản quy về hôm nay là C ÷ (1 + y)ᵗ. Lấy đạo hàm theo y: nó giảm một phần bằng t ÷ (1 + y) của chính nó.', 'Vậy khoản nhận sau t năm có độ nhạy tỉ lệ với t.', 'Cả trái phiếu là tổng các khoản, nên độ nhạy là **trung bình có trọng số** của t, tức D, chia cho (1 + y).'),
      m('\\frac{\\Delta P}{P} \\approx -\\frac{D}{1+y}\\,\\Delta y'),
      ex('Lãi suất tăng từ 10% lên 11%: ước lượng −2,74 ÷ 1,1 × 1% = **−2,49%**. Tính chính xác: giá còn 975,56, tức −2,44%. Lệch chút vì đường giá cong chứ không thẳng; độ cong đó gọi là **độ lồi**.'),
    ] },
    { title: 'An toàn mà vẫn mất tiền: Silicon Valley Bank', idea: 'Trái phiếu chính phủ chắc chắn trả đủ, nhưng giá trước ngày đáo hạn vẫn rơi được.', blocks: [
      p('Ngân hàng này nhận nhiều tiền gửi lúc lãi suất gần 0 và đem mua nhiều chứng khoán dài hạn. Rồi lãi suất ở Mỹ tăng nhanh trong năm 2022.'),
      bars('Trái phiếu 10 năm, lãi 2%, mua ở giá 1.000 (ví dụ giả định)', '$', [['Lãi suất còn 2%', 1000], ['Lên 3%', 914.7], ['Lên 4%', 837.8], ['Lên 5%', 768.3]]),
      p('Giữ tới cùng thì vẫn nhận đủ. Nhưng khách rút tiền thì ngân hàng phải bán **ngay**, và khoản lỗ trên giấy thành lỗ thật. Tháng 3/2023, sau khi ngân hàng báo bán lỗ và cần thêm vốn, khách rút hơn **$40 tỉ** chỉ trong ngày 9/3 (theo báo cáo của Fed).'),
      list('Tài sản: tiền về muộn, D lớn, giá giật mạnh khi lãi suất đổi.', 'Tiền gửi: khách rút lúc nào cũng được, D gần 0.', 'Hai bên lệch nhau, nên lãi suất tăng ăn thẳng vào vốn của ngân hàng.'),
      p('Cách phòng: làm cho tài sản và nợ có độ nhạy bằng nhau, tính bằng đô la. Quỹ hưu trí và hãng bảo hiểm làm việc này hằng ngày.'),
    ] },
    { title: 'Khi người vay có thể vỡ nợ', idea: 'Lãi suất ghi trên trái phiếu công ty là lãi được hứa, không phải lãi trung bình bạn sẽ nhận.', blocks: [
      p('Trái phiếu công ty hứa trả $1.000 sau một năm. Xác suất vỡ nợ 5%, khi đó thu hồi được $400. Trung bình bạn nhận 0,95 × 1.000 + 0,05 × 400 = **$970**.'),
      steps('Từ rủi ro ra lãi suất', 'Trái phiếu chính phủ đang trả 4%. Vì tiền này bấp bênh, giả sử người mua đòi lợi suất **kỳ vọng** 5%.', 'Giá = 970 ÷ 1,05 = $923,8.', 'Lợi suất **hứa hẹn** = 1.000 ÷ 923,8 − 1 = **8,25%**.', 'Hơn trái phiếu chính phủ 4,25 điểm %. Đó là **chênh lệch tín dụng**.'),
      p('Trong 4,25 điểm đó, chỉ 1 điểm là phần thưởng vì chịu rủi ro. Còn 3,25 điểm chỉ để **bù cho phần có thể mất**, trung bình không làm bạn giàu thêm.'),
      p('Các hãng xếp hạng (S&P, Moody\'s, Fitch) chấm điểm khả năng trả nợ, từ AAA xuống D theo cách của S&P. Dưới BBB− gọi là trái phiếu lợi suất cao, hay "rác". Hạng chỉ là ý kiến: nhiều gói vay mua nhà hạng AAA đã sụp trong khủng hoảng 2007–2009.'),
    ] },
  ],
  quiz: [
    num('Trái phiếu mệnh giá $1.000, lãi định kỳ 6% trả hằng năm, còn 5 năm, lợi suất đáo hạn 8%. Giá? (làm tròn 1 chữ số)', bond(1000, 0.06, 0.08, 5), '$', '60 × 3,9927 + 1.000 ÷ 1,08⁵ = 239,56 + 680,58.', 0.2),
    num('Trái phiếu không trả lãi dọc đường, trả $1.000 sau 10 năm, lợi suất đáo hạn 4%. Giá? (làm tròn 1 chữ số)', bond(1000, 0, 0.04, 10), '$', '1.000 ÷ 1,04¹⁰.', 0.2),
    mcq('Trái phiếu lãi định kỳ 7% đang bán thấp hơn mệnh giá. Lợi suất đáo hạn của nó thế nào?', 'Lớn hơn 7%', ['Bằng 7%', 'Nhỏ hơn 7%', 'Chưa đủ dữ kiện để biết'], 'Người mua nhận 7% trên mệnh giá, cộng thêm phần lời khi giá quay về mệnh giá.'),
    num('Lãi suất giao ngay 1 năm là 2%, 2 năm là 3% mỗi năm. Lãi suất kỳ hạn của năm thứ hai là bao nhiêu phần trăm? (làm tròn 2 chữ số)', forwardRate(0.02, 0.03) * 100, '%', '1,03² ÷ 1,02 − 1. Muốn trung bình hai năm là 3 mà năm đầu chỉ 2, năm sau phải khoảng 4.', 0.02),
    num('Trái phiếu có kỳ hạn bình quân 8 năm, lợi suất đáo hạn 5%. Lãi suất tăng 1 điểm %, giá đổi khoảng bao nhiêu phần trăm? (giảm thì ghi số âm, làm tròn 1 chữ số)', (-8 / 1.05), '%', '−8 ÷ 1,05 × 1%.', 0.06),
    mcq('Trái phiếu nào mất giá nhiều nhất khi mọi lãi suất tăng thêm 1 điểm %?', '20 năm, không trả lãi dọc đường', ['20 năm, lãi định kỳ 8%', '5 năm, không trả lãi dọc đường', '5 năm, lãi định kỳ 8% trả đều mỗi năm'], 'Dài hơn và không có tiền về sớm thì kỳ hạn bình quân dài nhất.'),
    dir('Lãi suất thị trường tăng. Với một trái phiếu chính phủ lãi cố định bạn đang giữ:', [['Giá bán ra ngay bây giờ', 'down'], ['Tiền lãi nhận mỗi năm', 'same'], ['Lợi suất đáo hạn cho người mua mới', 'up']], 'Tiền hẹn trước không đổi. Giá phải hạ để người mua mới kiếm được lãi suất mới.'),
    num('Trái phiếu 1 năm hứa trả $1.000. Xác suất vỡ nợ 10%, khi đó thu hồi $500. Người mua đòi lợi suất kỳ vọng 6%. Giá? (làm tròn 1 chữ số)', 950 / 1.06, '$', 'Trung bình nhận 0,9 × 1.000 + 0,1 × 500 = 950, chia 1,06.', 0.2),
    num('Trái phiếu 1 năm hứa trả $1.000 đang bán $896,2. Lợi suất hứa hẹn là bao nhiêu phần trăm? (làm tròn 1 chữ số)', (1000 / 896.2 - 1) * 100, '%', '1.000 ÷ 896,2 − 1. Đây là lợi suất nếu không vỡ nợ, không phải lợi suất trung bình.', 0.06),
    mcq('Trái phiếu công ty hứa 12%, trái phiếu chính phủ trả 4%. Kết luận nào đúng?', 'Trung bình người mua thường nhận ít hơn 12%', ['Người mua chắc chắn hơn trái phiếu chính phủ 8 điểm %', 'Trái phiếu công ty đang được bán rẻ hơn giá trị thật', 'Xác suất vỡ nợ của công ty này đúng bằng 8% mỗi năm'], '12% chỉ có khi không vỡ nợ. Chênh lệch 8 điểm gồm phần bù tổn thất dự kiến và phần bù rủi ro, tỉ lệ bao nhiêu thì chưa biết.'),
    multi('Đường lãi suất dốc lên có thể vì lý do nào?', ['Người ta kỳ vọng lãi ngắn hạn sẽ tăng', 'Cho vay dài hạn được đòi thêm phần bù'], ['Trái phiếu dài hạn luôn trả nhiều lãi định kỳ hơn', 'Chính phủ dễ vỡ nợ trong năm đầu hơn'], 'Lãi định kỳ cao hay thấp không quyết định lợi suất. Hai lý do kia có thể cùng tồn tại.'),
    num('Một ngân hàng có tài sản $100 tỉ, vốn chủ $8 tỉ. Kỳ hạn bình quân của tài sản là 5 năm, lãi suất đang 0%. Lãi suất tăng 1 điểm %, tài sản mất khoảng bao nhiêu tỉ?', 5, 'tỉ $', '5 ÷ (1 + 0) × 1% × 100 tỉ. Gần hai phần ba số vốn, nếu giá trị tiền gửi không đổi.', 0.05),
  ],
  study: { title: 'Quỹ của trường học', story: 'Trường của Ben giữ trái phiếu mệnh giá $1.000, lãi định kỳ 10% trả hằng năm, còn 3 năm. Lợi suất đáo hạn đang là 10%, nên giá đúng $1.000.', steps: [
    num('Khoản tiền cuối cùng ($1.100 ở năm 3) đáng bao nhiêu hôm nay? (làm tròn 1 chữ số)', 1100 / 1.1 ** 3, '$', '1.100 ÷ 1,331.', 0.1),
    num('Kỳ hạn bình quân là bao nhiêu năm? (làm tròn 2 chữ số)', D3, 'năm', '(1 × 90,9 + 2 × 82,6 + 3 × 826,4) ÷ 1.000.', 0.011),
    num('Lãi suất rơi từ 10% xuống 9%. Theo kỳ hạn bình quân, giá tăng khoảng bao nhiêu phần trăm? (làm tròn 2 chữ số)', D3 / 1.1, '%', '2,7355 ÷ 1,1 × 1%.', 0.02),
    num('Tính giá chính xác ở lãi suất 9%. (làm tròn 1 chữ số)', bond(1000, 0.1, 0.09, 3), '$', '100 × 2,5313 + 1.000 ÷ 1,295.', 0.2),
    mcq('Giá thật tăng 2,53%, hơn mức ước lượng 2,49%. Vì sao?', 'Đường giá theo lãi suất cong, ước lượng dùng đường thẳng', ['Kỳ hạn bình quân đã bỏ quên khoản tiền gốc ở năm thứ ba', 'Vì tiền lãi hằng năm cũng tăng khi lãi suất thị trường giảm', 'Vì lãi suất rơi thì rủi ro vỡ nợ tăng'], 'Đường giá lồi nằm trên tiếp tuyến: giá tăng nhiều hơn dự tính khi lãi giảm, và giảm ít hơn dự tính khi lãi tăng.'),
  ] },
  terms: [
    ['Mệnh giá', 'Face value, par', 'Số tiền gốc được trả lúc đáo hạn.'],
    ['Lãi định kỳ', 'Coupon', 'Tiền lãi cố định trả mỗi kỳ, tính trên mệnh giá.'],
    ['Lợi suất đáo hạn', 'Yield to maturity', 'Lãi suất chung làm giá trị hiện tại của trái phiếu bằng giá đang bán.'],
    ['Đường lãi suất', 'Yield curve', 'Lãi suất vẽ theo số năm cho vay.'],
    ['Lãi suất kỳ hạn', 'Forward rate', 'Lãi suất cho một quãng trong tương lai, chốt từ hôm nay.'],
    ['Kỳ hạn bình quân', 'Duration', 'Thời gian chờ tiền trung bình, cũng là thước đo độ nhạy của giá.'],
    ['Độ lồi', 'Convexity', 'Độ cong của đường giá theo lãi suất, phần mà kỳ hạn bình quân bỏ sót.'],
    ['Chênh lệch tín dụng', 'Credit spread', 'Lợi suất trái phiếu công ty trừ trái phiếu chính phủ cùng thời hạn.'],
  ],
});
