import { bars, defineModule, dir, ex, f, flow, lab, list, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { debtPath, round } from './model';

export default defineModule({
  id: 9, title: 'Ngân sách và nợ công', refs: 'MIT 14.02: chủ đề Fiscal Policy (sách Blanchard, chương 22) · CORE Econ Macro: mục 5.6–5.8',
  goal: 'Biết khi nào nợ công tự co lại, khi nào nó lăn như quả cầu tuyết.',
  lessons: [
    { title: 'Thâm hụt và nợ', idea: 'Thâm hụt là nước chảy vào bồn năm nay. Nợ là mực nước trong bồn.', blocks: [
      ex('Chính phủ thu 500, chi 540 (tỷ $): **thâm hụt** 40. Nợ cũ là 800, nên nợ mới là **840**. Năm sau thâm hụt chỉ còn 10, nợ vẫn tăng, lên 850.'),
      f('Thâm hụt = chi mua hàng và trợ cấp − thuế + tiền lãi trên nợ cũ'),
      p('Bỏ tiền lãi ra, phần còn lại là **thâm hụt sơ cấp**. Con số này cho biết riêng quyết định của năm nay là chi quá tay hay không, không tính gánh nặng do người trước để lại.'),
      bars('Ngân sách liên bang Mỹ 2025', '% GDP', [['Thâm hụt', 5.9], ['Trong đó tiền lãi', 3.2], ['Thâm hụt sơ cấp', 2.7]]),
      warn('"Thâm hụt giảm" không có nghĩa là nợ giảm. Muốn nợ giảm tính bằng đô la thì phải **thặng dư**.'),
    ] },
    { title: 'So nợ với GDP', idea: 'Người có thu nhập lớn gánh được nợ lớn. Quốc gia cũng vậy.', blocks: [
      p('Nợ $100.000 là nặng với sinh viên, nhẹ với bác sĩ. Vì vậy người ta đo **nợ trên GDP**, không đo số nợ trần trụi.'),
      pic('debtus'),
      p('Sau Thế chiến II, tỉ lệ này của Mỹ giảm nhiều thập niên. Chính phủ không trả hết nợ. Chủ yếu là GDP lớn nhanh hơn nợ, có thêm lạm phát giúp sức.'),
      p('Quý 3/2026, nợ công liên bang Mỹ khoảng **121% GDP**. Một phần trong đó là các cơ quan chính phủ nợ lẫn nhau, nên đọc tin phải xem họ dùng con số nào.'),
    ] },
    { title: 'Cuộc đua giữa r và g', idea: 'Lãi suất làm nợ phình ra, tăng trưởng làm GDP phình ra. Bên nào nhanh hơn thì thắng.', blocks: [
      steps('Nợ 100, GDP 100. Lãi suất 2%, GDP tăng 4%, không thâm hụt sơ cấp. Năm sau nợ/GDP là bao nhiêu?', 'Nợ thành 102, vì phải vay để trả lãi.', 'GDP thành 104.', '102 ÷ 104 = **98%**. Nợ tính bằng đô la tăng, mà tỉ lệ lại giảm.'),
      f('Nợ/GDP thay đổi mỗi năm ≈ (r − g) × nợ/GDP + thâm hụt sơ cấp', 'r là lãi suất nợ, g là tăng trưởng GDP; hoặc cả hai tính danh nghĩa, hoặc cả hai tính thực'),
      lab('debt'),
      p('Muốn nợ/GDP đứng yên thì phải có thặng dư sơ cấp bằng (r − g) × nợ/GDP. Nợ 100% GDP, r hơn g 2 điểm thì mỗi năm phải để ra 2% GDP.'),
      warn('Đừng tin r sẽ luôn thấp hơn g. Lãi suất có thể nhảy lên đúng lúc người ta bắt đầu lo bạn không trả nổi.'),
    ] },
    { title: 'Ngân sách tự chống sốc', idea: 'Suy thoái thì thuế tự giảm, trợ cấp tự tăng, không cần ai ký gì cả.', blocks: [
      flow(['down', 'Kinh tế xấu đi'], ['cash', 'Thu nhập giảm', 'nên thuế giảm'], ['heal', 'Người mất việc', 'nhận trợ cấp'], ['shield', 'Chi tiêu', 'bớt rơi']),
      p('Cơ chế này gọi là **bình ổn tự động**. Nó làm số nhân nhỏ lại, nên cả cú sốc xấu lẫn cú sốc tốt đều nhẹ bớt.'),
      p('Vì vậy thâm hụt tăng trong suy thoái là chuyện bình thường. Muốn biết chính phủ có thật sự nới tay không thì nhìn **thâm hụt điều chỉnh theo chu kỳ**: thâm hụt sẽ là bao nhiêu nếu kinh tế đang ở mức tiềm năng.'),
      p('Nếu cố cân bằng ngân sách ngay giữa suy thoái, chính phủ phải cắt chi hoặc tăng thuế, và kinh tế rơi sâu hơn. Chính sách này gọi là **thắt lưng buộc bụng**.'),
    ] },
    { title: 'Nợ có đáng sợ không?', idea: 'Nợ không xấu tự thân. Câu hỏi là vay để làm gì, bằng tiền gì, và ai trả.', blocks: [
      table(['Ít lo', 'Lo nhiều'], ['Vay bằng đồng tiền mình in được', 'Vay bằng tiền nước khác'], ['Nợ dài hạn, trả rải rác', 'Nợ ngắn hạn, sắp phải vay lại'], ['Vay xây cầu, dạy học', 'Vay để chi hằng ngày mãi mãi'], ['r thấp hơn g', 'r cao hơn g']),
      p('Người cho vay lo sợ thì đòi lãi cao. Lãi cao làm nợ khó trả hơn, nên họ càng sợ. Vòng xoáy này có thể đánh gục một nước đang còn trả được nợ, như vài nước khu vực euro giai đoạn 2010–2012.'),
      p('Có người nói giảm thuế bằng cách vay nợ thì vô ích: dân biết mai này thuế sẽ tăng nên để dành hết. Đó là **tương đương Ricardo**. Thực tế, nhiều người vẫn tiêu một phần, nên ý này chỉ đúng một phần.'),
      list('Phe lo: nợ cao đẩy lãi suất lên, chèn lấn đầu tư, ít chỗ xoay xở khi có khủng hoảng', 'Phe bớt lo: khi lãi suất thấp, vay để đầu tư công có lợi hơn là cắt', 'Cả hai đồng ý: không có một con số thần kỳ, vượt qua là sụp'),
    ] },
  ],
  quiz: [
    num('Thuế 300, chi tiêu và trợ cấp 320, tiền lãi 15 (tỷ $). Thâm hụt tổng?', 320 + 15 - 300, 'tỷ $', '320 + 15 − 300.'),
    num('Vẫn vậy: thuế 300, chi tiêu và trợ cấp 320, tiền lãi 15. Thâm hụt sơ cấp?', 320 - 300, 'tỷ $', 'Bỏ tiền lãi ra: 320 − 300.'),
    mcq('Thâm hụt năm nay giảm từ 50 xuống 30 tỷ. Nợ công:', 'Tăng thêm 30 tỷ', ['Giảm 20 tỷ', 'Giảm 30 tỷ', 'Đứng yên'], 'Còn thâm hụt là còn vay thêm. Vòi nước nhỏ lại nhưng bồn vẫn đầy lên.'),
    num('Nợ 80% GDP, r = 5%, g = 3%. Cần thặng dư sơ cấp khoảng bao nhiêu % GDP để tỉ lệ nợ đứng yên?', (5 - 3) / 100 * 80, '% GDP', '(5% − 3%) × 80.', 0.06),
    num('Nợ 100% GDP, r = 3%, g = 5%, thâm hụt sơ cấp 1% GDP. Sau một năm nợ khoảng bao nhiêu % GDP? (tính nhanh)', 100 - 2 + 1, '% GDP', 'r − g = −2 điểm nên nợ tự co 2, thâm hụt thêm 1. Tính chính xác là 99,1.', 0.15),
    dir('Suy thoái đến, quốc hội chưa thông qua luật nào mới.', [['Tiền thuế thu được', 'down'], ['Trợ cấp thất nghiệp', 'up'], ['Thâm hụt', 'up']], 'Bình ổn tự động: ngân sách tự nới ra khi kinh tế xấu.'),
    dir('Lạm phát bất ngờ tăng mạnh. Nợ công cũ có lãi suất cố định.', [['GDP danh nghĩa', 'up'], ['Nợ trên GDP', 'down'], ['Giá trị thực mà người giữ trái phiếu nhận', 'down']], 'Nợ ghi bằng đô la đứng yên, GDP danh nghĩa phình lên. Người cho vay chịu thiệt.'),
    mcq('Vì sao cố cân bằng ngân sách giữa suy thoái lại nguy hiểm?', 'Cắt chi làm thu nhập giảm thêm', ['Luật cấm tăng thuế khi suy thoái', 'Nợ sẽ bị xoá nên mất lòng tin', 'Cắt chi làm lạm phát tăng vọt'], 'Thu nhập giảm thì thuế thu được cũng giảm, nên thâm hụt có khi chẳng nhỏ đi bao nhiêu.'),
    mcq('Theo tương đương Ricardo, giảm thuế hôm nay bằng cách vay nợ sẽ:', 'Không làm dân tiêu thêm, vì họ để dành cho thuế mai sau', ['Làm dân tiêu hết số tiền được giảm ngay trong năm', 'Làm dân tiêu ít hơn cả trước khi được giảm thuế', 'Làm chính phủ thu được nhiều thuế hơn cả trước kia'], 'Ý tưởng này cần dân nhìn xa, vay được dễ dàng và quan tâm đời sau, nên ngoài đời chỉ đúng một phần.'),
    multi('Hai nước cùng nợ 100% GDP. Điều nào làm nước A dễ thở hơn nước B?', ['A vay bằng đồng tiền của chính mình', 'Nợ của A nhiều năm nữa mới phải trả'], ['A có lãi suất cao hơn tăng trưởng', 'A phải vay lại phần lớn nợ trong năm nay'], 'Tiền tự in được và nợ dài hạn giảm nguy cơ bị kẹt tiền trả nợ.'),
    num('Nợ tăng từ 600 lên 630, GDP tăng từ 1.000 lên 1.050 (tỷ $). Nợ trên GDP mới?', 630 / 1050 * 100, '%', '630 ÷ 1.050. Nợ nhiều hơn 30 tỷ mà tỉ lệ đứng yên ở 60%.'),
  ],
  study: { title: 'Norland họp bàn ngân sách', story: 'Nợ công Norland bằng 100% GDP. Lãi suất nợ r = 2%, tăng trưởng g = 4%, thâm hụt sơ cấp 1% GDP mỗi năm.', steps: [
    num('Theo công thức tính nhanh, nợ/GDP đổi mấy điểm trong năm đầu? (giảm thì gõ dấu trừ)', (2 - 4) + 1, 'điểm', '(2% − 4%) × 100 + 1 = −1.', 0.08),
    num('Tính chính xác: nợ/GDP sau năm đầu? (làm tròn 1 chữ số)', round(debtPath(100, 2, 4, 1, 1)[1]), '% GDP', '100 × 1,02 ÷ 1,04 = 98,08. Cộng 1 được 99,08, làm tròn 99,1.', 0.05),
    num('Thị trường lo ngại, lãi suất lên 6%. Muốn giữ nợ đứng yên ở 100% thì cần thặng dư sơ cấp khoảng bao nhiêu % GDP?', 6 - 4, '% GDP', '(6% − 4%) × 100.', 0.1),
    num('Từ thâm hụt 1% sang mức đó, ngân sách phải chỉnh bao nhiêu % GDP?', 1 + 2, '% GDP', 'Từ −1 lên +2.', 0.1),
    mcq('Bộ trưởng muốn chỉnh hết trong một năm, đúng lúc suy thoái. Rủi ro lớn nhất?', 'GDP co lại nên tỉ lệ nợ có thể còn tăng', ['Lạm phát tăng vọt vì chính phủ chi quá nhiều', 'Dân hết muốn để dành nên ngân hàng cạn tiền', 'Nợ giảm quá nhanh làm thị trường mất trái phiếu'], 'Mẫu số của nợ/GDP là GDP. Cắt mạnh làm mẫu số nhỏ đi.'),
  ] },
  terms: [
    ['Thâm hụt ngân sách', 'Budget deficit', 'Chi nhiều hơn thu trong một năm.'],
    ['Thâm hụt sơ cấp', 'Primary deficit', 'Thâm hụt không kể tiền lãi trên nợ cũ.'],
    ['Nợ trên GDP', 'Debt-to-GDP ratio', 'Nợ công so với những gì cả nước làm ra trong một năm.'],
    ['Bình ổn tự động', 'Automatic stabilisers', 'Thuế và trợ cấp tự đổi theo kinh tế, làm cú sốc nhẹ bớt.'],
    ['Thắt lưng buộc bụng', 'Austerity', 'Cắt chi hoặc tăng thuế để giảm thâm hụt.'],
    ['Tương đương Ricardo', 'Ricardian equivalence', 'Ý tưởng rằng dân để dành hết phần thuế được giảm bằng nợ.'],
  ],
});
