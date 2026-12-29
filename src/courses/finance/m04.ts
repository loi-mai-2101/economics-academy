import { bars, defineModule, dir, ex, f, flow, lab, list, m, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { gordon, npv } from './model';

const two = npv([0, 1, 1.2, 1.44 + (1.44 * 1.04) / 0.06], 0.1);
export default defineModule({
  id: 4, title: 'Cổ phiếu', refs: 'MIT 15.401: bài 8 (Equities) · LSE FM214: thị trường cổ phiếu',
  goal: 'Định giá cổ phiếu từ cổ tức, biết khi nào tăng trưởng tạo ra giá trị, và đọc đúng tỉ số P/E.',
  lessons: [
    { title: 'Giá hôm nay đến từ đâu', idea: 'Dù bạn chỉ giữ một năm, giá vẫn bằng giá trị của mọi cổ tức về sau.', blocks: [
      p('Bạn định giữ cổ phiếu đúng một năm. Năm tới có $2 cổ tức và bán được chừng $52. Thứ rủi ro cỡ này, bạn đòi lợi suất 8% (con số r). Bạn trả tối đa (2 + 52) ÷ 1,08 = **$50**.'),
      p('Nhưng vì sao người mua năm sau chịu trả $52? Vì họ cũng tính y như bạn: cổ tức năm 2 cộng giá năm 2. Rồi người mua năm 2 cũng vậy.'),
      steps('Thay dần giá tương lai', 'Hôm nay: P₀ = (D₁ + P₁) ÷ (1 + r).', 'Năm sau: P₁ = (D₂ + P₂) ÷ (1 + r). Thay vào dòng trên: P₀ = D₁/(1 + r) + D₂/(1 + r)² + P₂/(1 + r)².', 'Thay tiếp P₂, P₃… Mỗi lần thay, giá bán lùi ra xa thêm một năm và bị chia thêm một lần (1 + r).', 'Đi đủ xa, khoản giá bán chỉ còn gần 0 (nếu giá không phình nhanh bằng r). Còn lại toàn cổ tức.'),
      m('P_0 = \\frac{D_1}{1+r} + \\frac{D_2}{(1+r)^2} + \\frac{D_3}{(1+r)^3} + \\dots'),
      warn('"Công ty này chưa trả cổ tức thì đáng 0 đồng" là sai. Giá phản ánh tiền cổ đông **sẽ** nhận: cổ tức sau này, tiền công ty mua lại cổ phiếu, hoặc tiền khi bị mua đứt.'),
    ] },
    { title: 'Cổ tức tăng đều', idea: 'Cổ tức tăng đều thì giá = cổ tức năm tới ÷ (lợi suất đòi hỏi − tốc độ tăng).', blocks: [
      p('Đoán cổ tức từng năm tới vô hạn thì chịu. Giả sử nó tăng đều g mỗi năm, thì đây đúng là dòng tiền tăng dần vĩnh viễn ở chương 2.'),
      ex('Cổ tức năm tới $2, lợi suất đòi hỏi 8%, cổ tức tăng 4%: giá là 2 ÷ (0,08 − 0,04) = **$50**. Đoán tăng 5% thì giá là **$66,7**. Lệch một điểm % mà giá đổi một phần ba.'),
      f('P₀ = D₁ ÷ (r − g)', 'Gọi là mô hình Gordon. Cần r lớn hơn g.'),
      lab('gordon'),
      p('Vì thế giá cổ phiếu dao động mạnh mà không cần ai điên: chỉ cần đổi ý một chút về tốc độ tăng rất lâu dài. Và vì thế cũng nên nghi ngờ mọi "giá trị hợp lý" chính xác tới từng xu.'),
      p('Đảo công thức: r = D₁ ÷ P₀ + g. Lợi suất kỳ vọng bằng **tỉ suất cổ tức cộng tốc độ tăng**. Dùng cách này để đoán thị trường đang đòi lợi suất bao nhiêu.'),
      warn('Không công ty nào tăng nhanh hơn cả nền kinh tế mãi mãi, vì tới lúc nào đó nó sẽ to hơn cả nền kinh tế. g dài hạn phải khiêm tốn.'),
    ] },
    { title: 'Tăng trưởng đến từ đâu, và có luôn tốt không', idea: 'Lớn lên chỉ làm cổ đông giàu hơn khi tiền giữ lại sinh lời nhiều hơn mức họ đòi.', blocks: [
      p('Công ty lời $10 mỗi cổ phiếu và chia hết: giá là 10 ÷ 0,10 = **$100** (cổ đông đòi r = 10%). Giờ công ty **giữ lại** 40% để mở rộng. Tiền giữ lại sinh lời theo **ROE** (lợi nhuận chia vốn chủ) của phần đầu tư mới.'),
      f('g = b × ROE', 'b là phần lợi nhuận giữ lại. Giữ 40%, sinh lời 12% thì năm sau lợi nhuận tăng 4,8%.'),
      table(['', 'Chia hết', 'Giữ 40%, ROE 12%', 'Giữ 40%, ROE 8%'], ['Cổ tức năm tới', '10', '6', '6'], ['g', '0%', '4,8%', '3,2%'], ['Giá', '**$100**', '6 ÷ 5,2% = **$115,4**', '6 ÷ 6,8% = **$88,2**']),
      p('Cột cuối: lợi nhuận tăng đều mỗi năm mà cổ đông **nghèo đi**. Vì mỗi $1 giữ lại chỉ sinh 8%, trong khi cổ đông tự đem đi chỗ khác cùng rủi ro được 10%.'),
      bars('Giá cổ phiếu theo ROE của phần đầu tư mới', '$', [['ROE 8%', 88.2], ['ROE 10%', 100], ['ROE 12%', 115.4]], ['chia hết', 100]),
      p('Khoản chênh 115,4 − 100 = $15,4 là **giá trị của cơ hội tăng trưởng**. Giá cổ phiếu = giá trị nếu đứng yên + giá trị cơ hội tăng trưởng.'),
    ] },
    { title: 'Lúc đầu nhanh, về sau chậm', idea: 'Tính từng năm cho giai đoạn tăng nhanh, rồi dùng công thức tăng đều cho phần còn lại.', blocks: [
      p('Một hãng sẽ trả cổ tức $1 năm tới, tăng 20% mỗi năm trong hai năm kế, rồi 4% mãi mãi. Cổ đông đòi 10%. Không dùng thẳng công thức Gordon được, vì 20% lớn hơn 10%.'),
      steps('Cắt làm hai đoạn', 'Cổ tức: năm 1 là 1; năm 2 là 1,2; năm 3 là 1,44.', 'Từ năm 4 tăng đều 4%. Đứng ở năm 3 nhìn tới, giá là D₄ ÷ (r − g) = 1,44 × 1,04 ÷ 0,06 = **24,96**.', 'Quy về hôm nay: 1/1,1 + 1,2/1,21 + (1,44 + 24,96)/1,331.', '= 0,91 + 0,99 + 19,83 = **$21,74**.'),
      flow(['grow', 'Tăng nhanh', 'tính từng năm'], ['clock', 'Năm 3', 'chốt một giá cuối'], ['scale', 'Tăng đều', 'D ÷ (r − g)'], ['calendar', 'Kéo hết về hôm nay']),
      p('Trong $21,74 có 24,96 ÷ 1,331 = $18,75, tức **86%**, đến từ giá cuối. Phần lớn giá trị nằm ở những năm xa, đúng chỗ ta biết ít nhất. Đọc bản định giá nào cũng nên hỏi con số này trước.'),
    ] },
    { title: 'P/E: đi đường tắt bằng cách so sánh', idea: 'P/E cao không có nghĩa là đắt. Nó thường nói rằng người ta chờ tăng trưởng, hoặc thấy ít rủi ro.', blocks: [
      p('**P/E** là giá chia lợi nhuận mỗi cổ phiếu: trả bao nhiêu đô cho $1 lợi nhuận một năm. Công ty giống công ty của bạn có P/E là 15, bạn lời $4 mỗi cổ phiếu, vậy ước giá chừng 15 × 4 = $60.'),
      p('Nhưng P/E lấy từ đâu ra? Quay lại công ty ở bài 3: năm tới lời $10, chia 60%, r = 10%, g = 4,8%. Giá là 6 ÷ 0,052 = $115,4, nên P/E = 115,4 ÷ 10 = **11,5**. Số 10 tự triệt tiêu: 11,5 chính là 0,6 ÷ 0,052. Viết chung, với D₁ = (1 − b) × EPS:'),
      m('\\frac{P}{E} = \\frac{1-b}{r-g}', 'EPS là lợi nhuận năm tới trên mỗi cổ phiếu, b là phần giữ lại.'),
      table(['Công ty', 'r', 'g', 'Phần chia', 'P/E'], ['Điện nước', '7%', '2%', '80%', '16'], ['Phần mềm', '11%', '8%', '60%', '20'], ['Thép', '12%', '2%', '80%', '8']),
      p('Cả ba đang được định giá **đúng** theo mô hình. P/E khác nhau vì tăng trưởng và rủi ro khác nhau. So P/E chỉ có nghĩa giữa các công ty giống nhau ở cả hai điểm đó.'),
      list('Lợi nhuận kế toán có thể bị tô vẽ hoặc tụt tạm thời: lợi nhuận gần 0 thì P/E vọt lên vô nghĩa.', 'So với nhóm mà cả nhóm đang bị thổi giá thì kết quả cũng bị thổi giá theo.', 'Vay nhiều hay ít cũng làm rủi ro của cổ phiếu và P/E khác đi (chương 13), nên đừng so thẳng hai công ty vay khác nhau.'),
    ] },
  ],
  quiz: [
    num('Cổ tức năm tới $3, giá bán dự kiến sau một năm $63. Bạn đòi 10%. Trả tối đa bao nhiêu?', 66 / 1.1, '$', '(3 + 63) ÷ 1,1.'),
    num('Cổ tức năm tới $1,5, tăng 3% mỗi năm mãi mãi, cổ đông đòi 9%. Giá?', gordon(1.5, 0.09, 0.03), '$', '1,5 ÷ (0,09 − 0,03).'),
    num('Hôm nay công ty **vừa trả** cổ tức $2. Cổ tức tăng 5% mỗi năm, cổ đông đòi 10%. Giá ngay sau khi trả?', gordon(2.1, 0.1, 0.05), '$', 'Phải dùng cổ tức **năm tới**: 2 × 1,05 = 2,1. Rồi 2,1 ÷ 0,05.'),
    num('Cổ phiếu $40, cổ tức năm tới $1,6, cổ tức dự kiến tăng 5% mỗi năm. Lợi suất kỳ vọng là bao nhiêu phần trăm?', (1.6 / 40 + 0.05) * 100, '%', 'Tỉ suất cổ tức 4% cộng tốc độ tăng 5%.'),
    num('Công ty giữ lại 30% lợi nhuận, phần đầu tư mới sinh lời ROE 15%. Lợi nhuận tăng bao nhiêu phần trăm mỗi năm?', 0.3 * 15, '%', 'g = b × ROE = 0,3 × 15%.'),
    mcq('Cổ đông đòi 10%. Công ty giữ lại nửa lợi nhuận để đầu tư vào dự án sinh lời 7% một năm. Điều gì xảy ra?', 'Lợi nhuận tăng mà giá cổ phiếu giảm', ['Lợi nhuận tăng nên giá cổ phiếu tăng', 'Lợi nhuận giảm và giá cổ phiếu giảm', 'Giá không đổi vì tiền vẫn nằm trong công ty'], '7% dương nên lợi nhuận tăng 3,5% mỗi năm. Nhưng thấp hơn 10% cổ đông tự kiếm được, nên mỗi đồng giữ lại làm họ thiệt.'),
    num('Công ty lời $5 mỗi cổ phiếu, chia hết, không tăng trưởng, cổ đông đòi 8%. Cổ phiếu đang bán $75. Giá trị cơ hội tăng trưởng mà thị trường đang trả là bao nhiêu?', 75 - 5 / 0.08, '$', 'Đứng yên thì đáng 5 ÷ 0,08 = 62,5. Phần còn lại là cơ hội.'),
    dir('Theo mô hình cổ tức tăng đều, điều gì xảy ra với **giá** khi…', [['Lợi suất đòi hỏi r tăng', 'down'], ['Tốc độ tăng dự kiến g tăng, cổ tức năm tới giữ nguyên', 'up'], ['Cổ tức mọi năm cùng tăng 10%', 'up']], 'r tăng làm mẫu số lớn lên. g tăng làm mẫu số nhỏ lại. Mọi cổ tức nhân 1,1 thì giá cũng nhân 1,1.'),
    num('Công ty chia 50% lợi nhuận, r = 10%, g = 6%. P/E (theo lợi nhuận năm tới) là bao nhiêu?', 0.5 / 0.04, '', '(1 − b) ÷ (r − g) = 0,5 ÷ 0,04.'),
    mcq('Hai công ty cùng ngành, cùng rủi ro. X có P/E 25, Y có P/E 12. Kết luận nào an toàn nhất?', 'Có thể X được chờ đợi tăng trưởng nhanh hơn', ['X đang bị định giá quá cao còn Y thì đang rẻ', 'Y kiếm được nhiều tiền hơn X', 'X chia nhiều cổ tức hơn Y'], 'P/E khác nhau có thể chỉ vì g khác nhau. Muốn nói đắt hay rẻ phải kiểm xem mức tăng được chờ đợi có hợp lý không.'),
    num('Cổ tức năm 1 là $2, năm 2 là $3, sau đó tăng 5% mãi mãi. Cổ đông đòi 10%. Giá hôm nay? (làm tròn 2 chữ số)', npv([0, 2, 3 + (3 * 1.05) / 0.05], 0.1), '$', 'Giá ở năm 2 là 3,15 ÷ 0,05 = 63. Hôm nay: 2 ÷ 1,1 + (3 + 63) ÷ 1,21.', 0.02),
    multi('Vì sao một công ty chưa từng trả cổ tức vẫn có giá dương?', ['Sau này nó có thể trả cổ tức', 'Nó có thể mua lại cổ phiếu hoặc bị mua đứt bằng tiền'], ['Vì cổ đông luôn bán lại được cho người khác với giá cao hơn', 'Vì công ty nào cũng có quyền in thêm cổ phiếu'], 'Bán lại cho người khác chỉ đẩy câu hỏi sang người sau. Cuối cùng phải có tiền thật đi từ công ty tới cổ đông.'),
  ],
  study: { title: 'Định giá một chuỗi phòng gym', story: 'Chuỗi phòng gym (giả định) sẽ trả cổ tức $1 năm tới. Hai năm sau đó cổ tức tăng 20% mỗi năm, rồi từ năm 4 trở đi tăng 4% mãi mãi. Cổ đông đòi 10%.', steps: [
    num('Cổ tức năm 3 là bao nhiêu?', 1.44, '$', '1 × 1,2 × 1,2.'),
    num('Giá cổ phiếu ở cuối năm 3, ngay sau khi trả cổ tức?', (1.44 * 1.04) / 0.06, '$', 'Cổ tức năm 4 là 1,4976, chia cho 0,10 − 0,04.', 0.02),
    num('Giá hôm nay? (làm tròn 2 chữ số)', two, '$', '1 ÷ 1,1 + 1,2 ÷ 1,21 + 26,4 ÷ 1,331.', 0.02),
    num('Nếu tốc độ tăng dài hạn chỉ là 3% thay vì 4%, giá hôm nay là bao nhiêu? (làm tròn 2 chữ số)', npv([0, 1, 1.2, 1.44 + (1.44 * 1.03) / 0.07], 0.1), '$', 'Giá năm 3 còn 1,4832 ÷ 0,07 = 21,19. Một điểm % về tương lai xa làm mất khoảng 13% giá trị.', 0.02),
    mcq('Bạn nên nói kết quả định giá này với khách thế nào?', 'Đưa một khoảng giá, kèm giả định về tăng trưởng dài hạn', ['Đưa một con số chính xác tới xu để tỏ ra chuyên nghiệp', 'Bỏ hẳn cách này và chỉ dùng P/E vì P/E không cần giả định', 'Chỉ báo phần giá trị của ba năm đầu vì phần đó chắc chắn'], 'P/E cũng chứa giả định, chỉ là giấu đi. Nói rõ giả định thì người nghe biết con số lung lay ở đâu.'),
  ] },
  terms: [
    ['Cổ tức', 'Dividend', 'Tiền lời công ty chia cho cổ đông.'],
    ['Mô hình chiết khấu cổ tức', 'Dividend discount model', 'Giá bằng tổng giá trị hiện tại của mọi cổ tức về sau.'],
    ['Mô hình Gordon', 'Gordon growth model', 'Trường hợp cổ tức tăng đều: D₁ ÷ (r − g).'],
    ['Tỉ lệ giữ lại', 'Retention ratio, plowback', 'Phần lợi nhuận không chia mà đem đầu tư.'],
    ['Giá trị cơ hội tăng trưởng', 'Present value of growth opportunities', 'Phần giá đến từ các khoản đầu tư tương lai có lời hơn mức đòi hỏi.'],
    ['Tỉ số giá trên lợi nhuận', 'Price–earnings ratio (P/E)', 'Giá chia cho lợi nhuận mỗi cổ phiếu.'],
  ],
});
