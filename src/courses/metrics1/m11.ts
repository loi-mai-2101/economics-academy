import { bars, defineModule, dir, ex, flow, lab, list, m, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { fStat } from './model';

export default defineModule({
  id: 11, title: 'Thử nhiều hệ số cùng lúc', refs: 'LSE EC1C1 (2026/27): kiểm định giả thuyết · MIT 14.32 (2007): mục 12a (kiểm định F cho ràng buộc tuyến tính) · MIT 14.32 (2022): ghi chú bài giảng 8–9 · Hanck và cộng sự: chương 7',
  goal: 'Trả lời được "nhóm biến này có đáng giữ không", và không bị R² dắt đi.',
  lessons: [
    { title: 'Một câu hỏi, nhiều hệ số', idea: 'Muốn biết cả một nhóm biến có ích không thì phải thử chúng cùng một lúc.', blocks: [
      p('Doanh thu có theo mùa không? "Mùa" là ba biến giả. Thử từng t một thì có hai vấn đề: ba lần thử là ba cơ hội báo động giả, và có khi cả nhóm rõ ràng mà không biến nào rõ riêng lẻ.'),
      p('Cách nghĩ: ép cả nhóm bằng 0, chạy lại, rồi xem phần dư **phình lên** bao nhiêu. Phình nhiều thì nhóm đó có ích.'),
      m('F = \\frac{(SSR_{\\text{ép}} - SSR_{\\text{đủ}})/q}{SSR_{\\text{đủ}}/(n - k - 1)}', 'SSR là tổng bình phương phần dư. q là số hệ số bị ép bằng 0. k là số biến trong mô hình đủ.'),
      steps('Số nhỏ cho dễ', 'Mô hình ép: SSR = 1.200. Mô hình đủ: SSR = 1.000. Ép q = 2 hệ số, còn 100 bậc tự do.', 'Mỗi ràng buộc làm phình (1.200 − 1.000) ÷ 2 = 100.', 'Nhiễu thường của một quan sát: 1.000 ÷ 100 = 10.', 'F = 100 ÷ 10 = **10**. Ngưỡng 5% khoảng 3,1. Nhóm biến này có ích.'),
      p('Vì sao so với 1? Biến vô dụng thì khớp thêm được chỉ do may rủi, cỡ bằng một phần nhiễu thường. Nên F quanh 1 là "chẳng có gì".'),
    ] },
    { title: 'F trên bộ 400 nhân viên', idea: 'Hai biến "nữ" và "thành phố" cùng lúc có thêm được gì so với cột (3) không?', blocks: [
      steps('So cột (3) với cột (4) ở chương 5', 'Cột (3), không có hai biến: SSR = 10.890.', 'Cột (4), có thêm hai biến: SSR = 9.690, còn 400 − 5 − 1 = 394 bậc tự do.', 'Tử: (10.890 − 9.690) ÷ 2 = 600. Mẫu: 9.690 ÷ 394 = 24,6.', 'F = 600 ÷ 24,6 = **24,4**, so với ngưỡng 3,02.'),
      table(['Ép mấy hệ số (q)', '1', '2', '3', '5', '10'], ['Ngưỡng F 5%, mẫu lớn', '3,84', '3,00', '2,60', '2,21', '1,83']),
      list('**q = 1**: F đúng bằng t bình phương, và 3,84 = 1,96².', '**F của cả hồi quy**: ép mọi hệ số trừ hằng số bằng 0. Phần mềm luôn in sẵn, nhưng hiếm khi là câu hỏi hay.', 'Có phương sai thay đổi thì dùng bản F vững, phần mềm tính giúp.'),
      p('Đây cũng là F trong ANOVA ở môn Thống kê: so ba nhóm chính là thử hai biến giả cùng lúc.'),
    ] },
    { title: 'Hai biến gần như là một', idea: 'X₁ và X₂ luôn đi cùng nhau thì dữ liệu không thể nói công thuộc về ai.', blocks: [
      p('Muốn tách tác động của học vấn cha và học vấn mẹ. Nhưng trong mẫu, cha học cao thì mẹ gần như luôn học cao. Muốn tách phải có những nhà **lệch nhau**, mà nhà đó rất ít.'),
      lab('collin'),
      m('SE(\\hat\\beta_1) = \\frac{s_u}{s_{X_1}\\sqrt{n}} \\times \\frac{1}{\\sqrt{1 - R_1^2}}', 'R₁² là R² khi hồi quy X₁ theo các biến khác: phần X₁ mà người khác đoán được.'),
      p('Nhớ bài lọc ở chương 6: hệ số chỉ dùng phần dư của X₁. Nếu R₁² = 0,75 thì SE nhân 1 ÷ √0,25 = 2. Nếu 0,99 thì nhân 10.'),
      warn('**Đa cộng tuyến** không phải lỗi, và không làm hệ số lệch. SE lớn là câu trả lời thật thà: "dữ liệu này không tách được". Bỏ bớt một biến cho đẹp có thể đưa lệch do bỏ sót trở lại.'),
    ] },
    { title: 'So hai hệ số với nhau', idea: 'Hai hệ số khác nhau hay không cũng thử được: xét hiệu của chúng và sai số chuẩn của hiệu.', blocks: [
      p('Một năm học ở cao đẳng có đáng giá bằng một năm ở đại học không? H₀ là β₁ = β₂, tức β₁ − β₂ = 0.'),
      m('t = \\frac{\\hat\\beta_1 - \\hat\\beta_2}{\\sqrt{SE_1^2 + SE_2^2 - 2\\,Cov(\\hat\\beta_1, \\hat\\beta_2)}}', 'Phần Cov lấy từ phần mềm. Hai ước lượng thường dính nhau vì tính từ cùng một mẫu.'),
      steps('Số giả định', 'Cao đẳng: 0,065 (SE 0,010). Đại học: 0,085 (SE 0,006). Hiệp phương sai: 0,00001.', 'Phương sai của hiệu: 0,0001 + 0,000036 − 0,00002 = 0,000116.', 'SE = 0,0108. t = −0,020 ÷ 0,0108 = **−1,86**.', 'Chưa đủ để nói hai loại năm học khác nhau ở mức 5%.'),
      warn('Đừng nhìn hai khoảng tin cậy có chồng nhau hay không rồi kết luận. Hai khoảng có thể chồng một chút mà hiệu vẫn khác 0 rõ ràng.'),
    ] },
    { title: 'R² cao hơn không có nghĩa là tốt hơn', idea: 'Thêm biến nào vào thì R² cũng không giảm, kể cả biến là số bốc bừa.', blocks: [
      p('Vì OLS luôn có quyền cho biến mới hệ số 0, nên thêm biến không bao giờ làm phần dư phình ra. **R² hiệu chỉnh** phạt mỗi biến thêm vào:'),
      m('\\bar{R}^2 = 1 - (1 - R^2)\\,\\frac{n - 1}{n - k - 1}', 'k là số biến. Biến mới khớp thêm quá ít thì số này giảm.'),
      table(['Mục đích', 'Chọn biến theo gì'], ['Đo tác dụng của X', 'Gây nhiễu thì đưa vào, biến do X gây ra thì để ngoài. Mặc kệ R²'], ['Dự báo Y', 'Khả năng đoán đúng trên dữ liệu **chưa dùng**']),
      ex('Hồi quy số lần đau tim theo thuốc hạ áp, thêm "số lần nhập viện vì tim" thì R² vọt lên. Nhưng biến đó gần như là chính Y, đưa vào thì xoá hết điều muốn đo.'),
      bars('R² ở bảng chương 5', '', [['Cột (1)', 0.23], ['Cột (2)', 0.37], ['Cột (3)', 0.42], ['Cột (4)', 0.48]]),
      p('Từ (1) sang (2), R² nhảy mạnh nhất mà hệ số năm học hầu như không đổi. Từ (2) sang (3), R² nhích ít mà hệ số đổi nhiều. Hai chuyện khác nhau.'),
    ] },
    { title: 'Nhìn phần dư', idea: 'Vẽ phần dư theo X. Hồi quy tốt thì chẳng thấy hình gì trong đó.', blocks: [
      pic('resid'),
      p('Phần dư là những gì mô hình chưa giải thích. Còn thấy một hình dạng tức là còn điều gì đó để học.'),
      flow(['chart', 'Vẽ dữ liệu trước'], ['idea', 'Chọn biến theo lý lẽ'], ['search', 'Xem phần dư'], ['doc', 'Cho xem vài cách làm khác'], ['check', 'Kết luận nếu các cách đều gần nhau']),
      p('Bước thứ tư gọi là **kiểm độ vững**: đổi một biến, đổi dạng hàm, bỏ vài điểm lạ. Hệ số chính mà nhảy lung tung thì người đọc có quyền nghi ngờ.'),
      warn('Phần dư đẹp vẫn không chứng minh được nhân quả. Nó không thấy được biến bị quên.'),
    ] },
  ],
  quiz: [
    num('SSR ép = 660, SSR đủ = 600, q = 3, bậc tự do 120. F bằng bao nhiêu?', fStat(660, 600, 3, 120), '', '(60 ÷ 3) ÷ (600 ÷ 120) = 20 ÷ 5. Vượt ngưỡng khoảng 2,7.'),
    num('Mô hình có 206 quan sát, 5 biến và một hằng số. Bậc tự do còn bao nhiêu?', 206 - 5 - 1, '', 'n − k − 1.'),
    num('Thử một hệ số ra t = −2,5. Thử đúng hệ số đó bằng F (SE thường) ra bao nhiêu?', 6.25, '', 'q = 1 thì F = t²: 2,5².'),
    num('R² khi hồi quy X₁ theo các biến khác là 0,84. SE của hệ số X₁ bị nhân lên bao nhiêu lần so với khi không tương quan?', 1 / Math.sqrt(1 - 0.84), 'lần', '1 ÷ √0,16 = 1 ÷ 0,4.'),
    mcq('Hai biến có t = 0,9 và 1,1, nhưng F thử cả hai là 15. Hiểu thế nào?', 'Cả nhóm có ích, nhưng dữ liệu không tách được công của từng biến', ['Phần mềm tính sai, vì F phải nhỏ khi cả hai t đều nhỏ', 'Nên bỏ cả hai biến, vì không biến nào có sao', 'Một trong hai biến chắc chắn có hệ số bằng 0'], 'Dấu hiệu điển hình của hai biến tương quan cao. Bỏ một biến thì biến còn lại thường "sáng" lên.'),
    dir('Tương quan giữa X₁ và X₂ tăng từ 0,3 lên 0,95. Mọi thứ khác như cũ. Điều gì xảy ra?', [['SE của hệ số X₁', 'up'], ['Trung bình của hệ số X₁ qua nhiều mẫu', 'same'], ['Độ lớn của t, nói chung', 'down']], 'Hệ số vẫn không chệch, chỉ bấp bênh hơn.'),
    num('R² = 0,50, n = 101, k = 4 biến. R² hiệu chỉnh là bao nhiêu? (làm tròn 3 chữ số)', 1 - (0.5 * 100) / 96, '', '1 − 0,5 × 100 ÷ 96.', 0.002),
    mcq('Bạn thêm cột "số ngẫu nhiên" do máy sinh ra vào hồi quy. Điều gì chắc chắn?', 'R² không giảm', ['R² giảm một chút', 'R² hiệu chỉnh tăng', 'Hệ số của cột đó bằng đúng 0'], 'OLS tìm được chút trùng hợp để khớp thêm. R² hiệu chỉnh thường giảm, nhưng không chắc.'),
    mcq('Muốn đo tác dụng của phân bón lên năng suất. Biến "độ cao cây lúc thu hoạch" làm R² từ 0,3 lên 0,8. Có nên thêm?', 'Không, vì phân bón làm cây cao rồi mới tăng năng suất', ['Có, vì R² tăng rất mạnh sau khi thêm', 'Có, vì cây cao hay thấp cũng ảnh hưởng tới năng suất', 'Không, vì R² 0,8 là cao một cách đáng ngờ'], 'Đó là biến trung gian. Chọn biến theo lý lẽ, không theo R².'),
    multi('Vẽ phần dư theo X. Hình nào gợi ý phải đổi cách làm?', ['Phần dư âm ở hai đầu, dương ở giữa', 'Phần dư tản rộng dần về bên phải'], ['Phần dư rải đều quanh số 0', 'Có cả phần dư dương lẫn phần dư âm'], 'Hình cong: đổi dạng hàm. Hình quạt: dùng SE vững.'),
    num('Hệ số A là 2,0 (SE 0,6), hệ số B là 0,8 (SE 0,8), hiệp phương sai của hai ước lượng bằng 0. t để thử A = B là bao nhiêu?', 1.2 / Math.sqrt(0.36 + 0.64), '', '1,2 ÷ √(0,36 + 0,64).'),
    mcq('Hai khoảng 95%: A từ 0,82 tới 3,18, B từ −0,77 tới 2,37. Chúng chồng nhau. Nói "A và B không khác nhau" có đúng cách không?', 'Không, phải thử hiệu của hai hệ số', ['Đúng, chồng nhau là không khác nhau', 'Không, vì khoảng của B chứa số 0 nên B bằng 0', 'Đúng, vì cả hai khoảng đều chứa số 1'], 'Chồng nhau không trả lời được câu hỏi về hiệu.'),
  ],
  study: { title: 'Giá nhà và trường học', story: 'Hồi quy giá nhà (nghìn $) trên 206 căn. Mô hình đủ có 5 biến: diện tích, tuổi nhà, và ba biến giả cho bốn khu. SSR đủ = 8.000. Bỏ ba biến khu thì SSR = 9.200. (Số liệu giả định.)', steps: [
    num('q bằng bao nhiêu?', 3, '', 'Ba hệ số khu cùng bị ép bằng 0.'),
    num('F bằng bao nhiêu?', fStat(9200, 8000, 3, 200), '', '(1.200 ÷ 3) ÷ (8.000 ÷ 200) = 400 ÷ 40.'),
    mcq('Ngưỡng 5% là 2,65. Kết luận?', 'Khu nhà có liên quan tới giá, dù diện tích và tuổi như nhau', ['Cả ba khu đều khác khu gốc một cách rõ ràng', 'Khu nhà gây ra toàn bộ khác biệt về giá', 'Nên bỏ cả ba biến khu, vì chúng chỉ làm mô hình thêm rối rắm'], 'F chỉ nói có **ít nhất một** khu khác. Khu nào thì phải xem từng hệ số.'),
    num('Thêm biến "số phòng", tương quan rất cao với diện tích. R² khi hồi quy diện tích theo các biến khác lên 0,91. SE của diện tích nhân lên mấy lần? (so với lúc R² đó bằng 0, làm tròn 2 chữ số)', 1 / Math.sqrt(0.09), 'lần', '1 ÷ √0,09.'),
    mcq('Bạn chỉ quan tâm khu nhà. Số phòng và diện tích dính nhau có đáng lo không?', 'Không, hai biến kiểm soát dính nhau không hại gì hệ số khu', ['Có, phải bỏ một trong hai thì hồi quy mới đúng', 'Có, vì khi đó hệ số của các khu nhà cũng sẽ bị lệch theo', 'Không, vì R² 0,91 nghĩa là mô hình rất tốt'], 'Chỉ hệ số của hai biến dính nhau bị bấp bênh.'),
  ] },
  terms: [
    ['Kiểm định F', 'F-test', 'Thử nhiều ràng buộc trên các hệ số cùng một lúc.'],
    ['Mô hình bị ràng buộc', 'Restricted model', 'Mô hình sau khi ép một số hệ số theo H₀.'],
    ['Đa cộng tuyến', 'Multicollinearity', 'Các X đi cùng nhau quá chặt nên khó tách riêng.'],
    ['Hệ số phóng đại phương sai', 'Variance inflation factor (VIF)', '1 ÷ (1 − R₁²): phương sai của hệ số bị phóng lên mấy lần.'],
    ['R² hiệu chỉnh', 'Adjusted R-squared', 'R² có phạt số biến.'],
    ['Kiểm độ vững', 'Robustness check', 'Đổi vài lựa chọn khi phân tích, xem kết quả có đứng yên không.'],
  ],
});
