import { bars, defineModule, dir, ex, lab, list, m, mcq, multi, note, num, p, pic, steps, table, warn } from '../../dsl';
import { nkOnce } from './model';

const D = nkOnce(-3, 0, 2, 0.5), S = nkOnce(0, 2, 2, 0.5);
export default defineModule({
  id: 10, title: 'Mô hình New Keynes', refs: 'Garin–Lester–Sims: chương 16 (cạnh tranh độc quyền), phần New Keynes và phụ lục E · Kurlat: phần New Keynes · MIT 14.05 (2013): bài 10',
  goal: 'Ghép giá dính với phương trình Euler để có bộ ba phương trình mà ngân hàng trung ương dùng hằng ngày.',
  lessons: [
    { title: 'Vì sao giá dính', idea: 'Giữ giá cũ làm hãng lỗ rất ít, nhưng làm cả nền kinh tế lệch rất nhiều.', blocks: [
      p('Ở chương 9, giá đổi tức thì nên tiền chỉ là đơn vị đo. Ngoài đời, thực đơn đã in, hợp đồng đã ký, khách hay giận khi bị tăng giá. Nhưng hãng có dại không, khi giữ giá sai?'),
      steps('Một tiệm bánh có quyền đặt giá', 'Bán được Q = 20 − P cái, mỗi cái tốn $4. Lời = (P − 4)(20 − P), cao nhất ở **P = 12**, lời 64.', 'Bột tăng giá, mỗi cái tốn $5. Giá tốt nhất mới là 12,5, lời 7,5 × 7,5 = **56,25**.', 'Nếu cứ để giá 12: lời 7 × 8 = **56**.', 'Giữ giá cũ chỉ mất 0,25, chưa tới nửa phần trăm. In thực đơn mới tốn hơn thế thì thôi khỏi đổi.'),
      pic('menu'),
      p('Đỉnh đồi thì phẳng: đứng lệch một chút hầu như không thấp hơn. Nhưng hàng triệu hãng cùng giữ giá thì khi cầu đổi, **lượng** phải đổi thay cho giá.'),
      p('Số liệu Mỹ: tính cả đợt giảm giá thì một mức giá sống khoảng 4,3 tháng (Bils và Klenow, 2004). Bỏ các đợt giảm giá ra thì khoảng 8–11 tháng (Nakamura và Steinsson, 2008).'),
      warn('Phải có **quyền đặt giá** thì mới có chuyện giá dính. Hãng cạnh tranh hoàn hảo không giữ giá sai được: đắt hơn một xu là mất hết khách.'),
    ] },
    { title: 'Đường IS mới', idea: 'Chi tiêu hôm nay tuỳ lãi suất hôm nay và tuỳ người ta trông đợi gì ở ngày mai.', blocks: [
      ex('Anna định tiêu 100 mỗi năm. Năm nay lãi suất thực cao hơn bình thường 1 điểm, sang năm hết. Hoãn một ít sang năm được lời hơn, nên năm nay cô tiêu 99, sang năm lại 100. Cả nước làm vậy thì năm nay hàng bán ít đi **1%**.'),
      p('Vĩ mô 1 vẽ IS từ hàm tiêu dùng và đầu tư. Giờ ta suy nó từ phương trình Euler. Để gọn, bỏ đầu tư đi: làm ra bao nhiêu tiêu bấy nhiêu. Gọi **khoảng cách sản lượng** `ỹ` là phần trăm sản lượng lệch khỏi mức có được khi giá linh hoạt.'),
      steps('Từ Euler tới IS', 'Euler: `c_2/c_1 = (\\beta(1+r))^{1/\\sigma}`. Ở đây σ là độ ghét tiêu không đều, β và ρ là mức coi trọng tương lai và mức sốt ruột (chương 5, 6). Lấy ln: tiêu dùng tăng thêm khoảng `\\frac{1}{\\sigma}(r - \\rho)` phần trăm.', 'Lãi suất thực là `r = i - \\pi^e`. Khi giá linh hoạt, lãi suất thực đúng bằng **mức trung lập** `r_n`.', 'Trừ hai trường hợp cho nhau, chỉ còn phần lệch: `ỹ^{e} - ỹ = \\frac{1}{\\sigma}(i - \\pi^e - r_n)`.', 'Chuyển vế để `ỹ` hôm nay đứng một mình:'),
      m('ỹ = ỹ^{e} - \\frac{1}{\\sigma}\\,(i - \\pi^e - r_n)', 'Chữ e nhỏ nghĩa là "mức dự đoán cho kỳ sau".'),
      ex('Anna là trường hợp σ = 1: `ỹ = 0 - 1` = **−1%**. Nếu dân tin nó kéo dài ba năm thì cộng dồn: hôm nay đã **−3%**.'),
      p('Điểm mới so với Vĩ mô 1: **lời hứa về tương lai có sức mạnh hôm nay**. Ngân hàng trung ương không chỉ đặt một con số, họ đặt cả một đường lãi suất trong đầu người dân.'),
    ] },
    { title: 'Đường Phillips nhìn về trước', idea: 'Hãng biết mình sẽ kẹt giá một thời gian nên đặt giá cho cả tương lai.', blocks: [
      ex('Mỗi quý chỉ một phần số hãng được đổi giá. Tới lượt mình, chủ tiệm nghĩ: "Một năm nữa mới đổi được tiếp. Sang năm chi phí chắc cao hơn, vậy tăng luôn bây giờ."'),
      m('\\pi = \\beta\\,\\pi^e + \\kappa\\,ỹ + \\varepsilon', 'π là lạm phát, β là mức coi trọng tương lai (gần 1), κ (đọc là kappa) là độ dễ đổi giá, ε (epsilon) là cú sốc chi phí như giá dầu.'),
      ex('β gần bằng 1, κ = 0,5, không có cú sốc. Dân đoán lạm phát 2%, sản lượng vượt 1%: π = 2 + 0,5 × 1 = **2,5%**.'),
      list('`\\pi^e` lớn: ai cũng đoán giá sẽ tăng nên tăng trước', '`ỹ` lớn: hãng phải trả thêm giờ, chi phí biên cao nên đặt giá cao', '`\\kappa` nhỏ: giá rất dính, sản lượng lệch nhiều mà lạm phát ít nhúc nhích'),
      steps('Thay π dự đoán bằng chính công thức đó, lặp mãi', 'Kỳ sau: `\\pi_1 = \\beta\\pi_2 + \\kappa\\,ỹ_1`. Thay vào kỳ này.', 'Được `\\pi_0 = \\kappa(ỹ_0 + \\beta\\,ỹ_1 + \\beta^2ỹ_2 + \\dots)`.', 'Lạm phát hôm nay là **tổng các khoảng cách sản lượng từ nay về sau**, có giảm dần.'),
      table(['', 'Vĩ mô 1', 'New Keynes'], ['Kỳ vọng', 'Thường nhìn năm ngoái', 'Nhìn về trước'], ['Hạ lạm phát', 'Phải chịu suy thoái', 'Có thể nhẹ, **nếu** dân tin'], ['Điểm yếu', 'Dân cứ đoán sai mãi', 'Lạm phát thật dai hơn mô hình nói']),
      p('Số liệu thường nằm giữa: một phần hãng nhìn về trước, một phần cứ theo giá năm ngoái. Vì vậy các mô hình ở ngân hàng trung ương hay trộn cả hai.'),
    ] },
    { title: 'Ghép ba phương trình', idea: 'IS cho sản lượng, Phillips cho lạm phát, quy tắc Taylor cho lãi suất. Ba ẩn, ba phương trình.', blocks: [
      p('Đo mọi thứ bằng phần **lệch** khỏi mức bình thường: π = 1 nghĩa là lạm phát cao hơn mục tiêu 1 điểm, i = 1 là lãi suất cao hơn mức thường 1 điểm. Quy tắc Taylor bản gọn: lạm phát lệch 1 điểm thì lãi suất đổi φ (phi) điểm.'),
      steps('Dân sợ, chi tiêu tụt: lãi suất trung lập giảm 3 điểm. σ = 1, κ = 0,5, φ = 2. Ai cũng tin kỳ sau trở lại bình thường', 'Kỳ sau bình thường nên các mức dự đoán đều bằng 0. IS: `ỹ = -(i + 3)`.', 'Phillips: `\\pi = 0{,}5\\,ỹ`. Taylor: `i = 2\\pi = ỹ`.', 'Thay i vào IS: `ỹ = -ỹ - 3`, nên `2ỹ = -3`.', '`ỹ` = **−1,5%**, `\\pi` = **−0,75** điểm, i = **−1,5** điểm.', 'Nếu ngân hàng trung ương ngồi yên (i = 0) thì sản lượng hụt cả 3%. Quy tắc đã đỡ được một nửa.'),
      lab('nk'),
      p('**Nguyên tắc Taylor**: φ phải lớn hơn 1. Nếu lạm phát tăng 1 điểm mà lãi suất chỉ tăng 0,8 thì lãi suất **thực** giảm. Dân tiêu thêm, lạm phát tăng tiếp, và niềm tin "lạm phát sẽ cao" tự nó thành sự thật.'),
      note('Trong đồ thị, cú sốc kéo dài nhiều quý nên con số khác bài giải tay. Hướng đi thì giống nhau.'),
    ] },
    { title: 'Ba cú sốc, một lần may mắn', idea: 'Cú sốc cầu thì cứu cả hai cùng lúc được. Cú sốc chi phí thì phải chọn.', blocks: [
      table(['Cú sốc', 'Sản lượng', 'Lạm phát', 'Nên làm'], ['Cầu giảm', 'Giảm', 'Giảm', 'Hạ lãi suất: chữa cả hai'], ['Chi phí tăng', 'Giảm', 'Tăng', 'Đánh đổi, không có cách trọn vẹn'], ['Siết tiền', 'Giảm', 'Giảm ít nếu giá dính', 'Đây là công cụ, không phải bệnh']),
      p('Nhìn đường Phillips: nếu không có `\\varepsilon`, giữ lạm phát đúng mục tiêu **tự động** giữ `ỹ = 0`. Trùng hợp dễ chịu này được gọi là **sự trùng hợp thần kỳ** (divine coincidence).'),
      steps('Cú sốc chi phí 2 điểm. Vẫn σ = 1, κ = 0,5, φ = 2, kỳ sau bình thường, π đo phần lệch', 'IS: `ỹ = -i`. Taylor: `i = 2\\pi`. Vậy `ỹ = -2\\pi`.', 'Phillips: `\\pi = 0{,}5(-2\\pi) + 2 = -\\pi + 2`.', '`\\pi` = **+1** điểm, `ỹ` = **−2%**, i = +2 điểm.', 'Ngân hàng trung ương chặn được một nửa cú tăng giá, và trả bằng 2% sản lượng.'),
      bars('Cú sốc chi phí 2 điểm: lạm phát tăng', 'điểm', [['Không phản ứng', 2], ['Quy tắc Taylor, φ = 2', 1]]),
    ] },
    { title: 'Mô hình này đáng tin tới đâu?', idea: 'Nó là ngôn ngữ chung của các ngân hàng trung ương, nhưng còn nhiều chỗ vá.', blocks: [
      table(['Câu hỏi', 'RBC', 'New Keynes'], ['Giá', 'Linh hoạt', 'Dính'], ['Suy thoái là', 'Phản ứng tốt nhất với tin xấu', 'Phần nào là lãng phí, nên chữa'], ['Tiền tệ', 'Hầu như trung lập', 'Có tác động thật vài năm'], ['Điểm chung', 'Euler, tối ưu theo thời gian', 'Euler, tối ưu theo thời gian']),
      list('**Câu đố lời hứa**: trong mô hình, hứa hạ lãi suất vào năm năm sau có tác động mạnh khó tin. Người thật kẹt tiền hoặc không nhìn xa thế', '**Ai cũng như ai**: bản cơ bản chỉ có một kiểu gia đình. Bản mới (HANK) cho nhiều kiểu, có người kẹt tiền như ở chương 5, nên chính sách đi qua việc làm và thu nhập nhiều hơn qua lãi suất', '**Không có ngân hàng**: bản trước 2008 bỏ sót khủng hoảng tài chính. Chương 14 lấp chỗ này'),
      p('Người theo RBC còn hỏi: có thật giá dính ở từng cửa hàng tạo ra dính ở cả nước không, khi hãng nào lệch nhiều nhất sẽ đổi giá trước? Câu trả lời tuỳ cách mô hình hoá, và vẫn là đề tài nghiên cứu.'),
    ] },
  ],
  quiz: [
    num('Tiệm bán được Q = 30 − P cái, mỗi cái tốn $10. Giá cho lời cao nhất?', 20, '$', 'Lời (P − 10)(30 − P) là parabol, đỉnh ở giữa 10 và 30.'),
    num('Tiệm bán được Q = 30 − P cái, đang để giá $20. Chi phí mỗi cái lên $12, giá tốt nhất mới là $21. Cứ giữ $20 thì mất bao nhiêu $ lời so với đổi giá?', 9 * 9 - 8 * 10, '$', 'Đổi giá: (21 − 12)(30 − 21) = 81. Giữ giá: 8 × 10 = 80.'),
    mcq('Vì sao hãng cạnh tranh hoàn hảo không thể có giá dính?', 'Giá lệch lên một chút là mất hết khách', ['Vì hãng này không tốn gì để in bảng giá', 'Vì chi phí của hãng này không bao giờ đổi', 'Vì nhà nước quy định giá cho hãng'], 'Giá dính cần quyền đặt giá: lệch giá một chút vẫn còn khách, chỉ lời ít hơn đôi chút.'),
    num('Đường IS mới: ỹ = ỹᵉ − (1/σ)(i − πᵉ − rₙ), với σ = 1. Dân tin lãi suất thực sẽ cao hơn mức trung lập 0,5 điểm trong 4 năm, rồi trở lại bình thường. Khoảng cách sản lượng hôm nay? (giảm thì gõ dấu trừ)', -2, '%', 'Cộng dồn: 4 × 0,5 = 2, dấu trừ.', 0.02),
    num('Đường IS mới: ỹ = ỹᵉ − (1/σ)(i − πᵉ − rₙ), với σ = 2 và dự đoán kỳ sau bình thường. Lãi suất thực cao hơn mức trung lập 3 điểm. Khoảng cách sản lượng? (gõ cả dấu trừ)', -1.5, '%', '−(1/2) × 3.', 0.02),
    num('Đường Phillips: π = πᵉ + 0,2ỹ + ε. Dân đoán lạm phát kỳ sau 2%, sản lượng vượt 3%, không có cú sốc chi phí. Lạm phát kỳ này?', 2 + 0.2 * 3, '%', '2 + 0,6.'),
    dir('Ngân hàng trung ương hứa giữ lãi suất thấp thêm hai năm **sau khi** kinh tế hồi phục, và dân tin. Hôm nay, lãi suất chưa đổi:', [['Chi tiêu', 'up'], ['Lạm phát', 'up']], 'IS và Phillips đều nhìn về trước. Kinh tế nóng mai sau làm người ta tiêu và tăng giá từ bây giờ.'),
    num('Mọi số là phần lệch khỏi mức bình thường. IS: ỹ = −(i − rₙ). Phillips: π = 0,5ỹ. Quy tắc: i = 2π. Lãi suất trung lập rₙ giảm 4 điểm. Khoảng cách sản lượng? (gõ cả dấu trừ)', nkOnce(-4, 0, 2, 0.5).y, '%', 'ỹ = −(i + 4), i = 2 × 0,5ỹ = ỹ. Vậy 2ỹ = −4.', 0.02),
    dir('Giá dầu tăng vọt (cú sốc chi phí). Ngân hàng trung ương theo quy tắc Taylor với φ lớn hơn 1. So với mức bình thường:', [['Lạm phát', 'up'], ['Khoảng cách sản lượng', 'down'], ['Lãi suất thực', 'up']], 'Lãi suất tăng nhiều hơn lạm phát nên lãi suất thực tăng, đè sản lượng xuống.'),
    mcq('Lạm phát tăng 2 điểm và dân tin nó sẽ ở mức đó. Ngân hàng trung ương chỉ tăng lãi suất 1 điểm. Điều gì xảy ra?', 'Lãi suất thực giảm, kích thêm chi tiêu, lạm phát dễ tăng tiếp', ['Lãi suất thực tăng 1 điểm, lạm phát hạ dần', 'Không có gì đổi vì hai bên đều tăng', 'Lãi suất thực tăng 3 điểm, chi tiêu sụt mạnh và gây ra suy thoái'], 'r = i − πᵉ: tăng 1 trừ 2 thành −1. Đây là vi phạm nguyên tắc Taylor.'),
    mcq('"Sự trùng hợp thần kỳ" nói rằng:', 'Nếu không có cú sốc chi phí, giữ lạm phát đúng mục tiêu cũng giữ sản lượng đúng mức', ['Mọi cú sốc đều tự hết sau vài quý', 'Lạm phát và thất nghiệp luôn cùng tăng', 'RBC và New Keynes luôn cho cùng dự đoán'], 'Suy từ đường Phillips: π và πᵉ đứng yên, ε = 0 thì ỹ phải bằng 0.'),
    multi('Trong mô hình New Keynes cơ bản, giá càng dính (κ càng nhỏ) thì:', ['Thay đổi lãi suất tác động tới lạm phát yếu hơn', 'Đường Phillips thoải hơn'], ['Tiền tệ càng trung lập', 'Hãng đổi giá thường xuyên hơn'], 'κ nhỏ nghĩa là sản lượng lệch nhiều mà lạm phát ít đổi. κ rất lớn thì về gần thế giới RBC.'),
  ],
  study: { title: 'Bàn họp lãi suất ở Norland', story: 'Mọi số là phần lệch khỏi mức bình thường. IS: ỹ = −(i − rₙ). Phillips: π = 0,5ỹ + ε. Quy tắc: i = φπ. Dân tin kỳ sau mọi thứ bình thường. Bình thường lạm phát 2%, lãi suất 4%.', steps: [
    num('Cầu nóng lên: rₙ tăng 3 điểm, φ = 2, không có cú sốc chi phí. Khoảng cách sản lượng?', -D.y, '%', 'ỹ = −(2 × 0,5ỹ − 3) = −ỹ + 3, nên ỹ = 1,5.'),
    num('Khi đó lãi suất trên giấy là bao nhiêu? (mức bình thường 4% cộng phần lệch)', 4 - D.i, '%', 'π lệch 0,75, i lệch 1,5. 4 + 1,5.'),
    num('Cú sốc khác: giá dầu, ε = 2, rₙ như cũ, φ = 2. Lạm phát thực tế là bao nhiêu? (2% cộng phần lệch)', 2 + S.pi, '%', 'π = −π + 2 nên lệch 1.'),
    num('Khoảng cách sản lượng khi đó? (gõ cả dấu trừ)', S.y, '%', 'ỹ = −i = −2 × 1.'),
    dir('Vẫn cú sốc dầu, nếu thống đốc cứng hơn, φ = 6 thay vì 2:', [['Lạm phát', 'down'], ['Độ hụt của sản lượng', 'up']], 'π = 2/(1 + 0,5 × 6) = 0,5 và ỹ = −3. Bớt được lạm phát thì mất thêm sản lượng.'),
  ] },
  terms: [
    ['Giá dính', 'Sticky prices', 'Giá không đổi ngay khi chi phí hoặc cầu đổi.'],
    ['Chi phí thực đơn', 'Menu costs', 'Mọi phiền phức nhỏ của việc đổi giá: in lại, tính lại, làm khách giận.'],
    ['Khoảng cách sản lượng', 'Output gap', 'Phần trăm sản lượng lệch khỏi mức có được khi giá linh hoạt.'],
    ['Đường IS động', 'Dynamic IS curve', 'Quan hệ giữa chi tiêu hôm nay, lãi suất thực và chi tiêu dự đoán ngày mai.'],
    ['Đường Phillips New Keynes', 'New Keynesian Phillips curve', 'Lạm phát hôm nay tuỳ lạm phát dự đoán, khoảng cách sản lượng và cú sốc chi phí.'],
    ['Nguyên tắc Taylor', 'Taylor principle', 'Lãi suất phải tăng nhiều hơn mức tăng của lạm phát.'],
    ['Lãi suất trung lập', 'Natural rate of interest (rₙ)', 'Lãi suất thực giữ sản lượng đúng mức, không nóng không nguội.'],
  ],
});
