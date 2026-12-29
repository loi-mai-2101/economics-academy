import { bars, defineModule, ex, f, flow, lab, list, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { catchYears, rate } from './model';

export default defineModule({
  id: 9, title: 'Lan ra và đuổi kịp', refs: 'Gerschenkron (1962), Economic Backwardness in Historical Perspective · David (1990), The Dynamo and the Computer · Bộ Giáo dục Nhật (MEXT): lịch sử giáo dục tiểu học · Maddison Project Database 2023',
  goal: 'Tính được bao lâu thì đuổi kịp, và biết nước đi sau đã làm gì để chạy nhanh hơn.',
  lessons: [
    { title: 'Lợi thế của người đi sau', idea: 'Người đi trước phải mò. Người đi sau được chép bài, nên có thể chạy nhanh hơn.', blocks: [
      ex('Nước Anh mất nhiều thế hệ để dò ra cách luyện thép, đặt đường ray, nối điện báo. Nhật Bản có thể mua cả nhà máy sợi, thuê kỹ sư về lắp, và dùng ngay kiểu máy mới nhất.'),
      p('Alexander Gerschenkron cho rằng nước càng tụt hậu lúc bắt đầu thì cú bật càng mạnh, và càng cần **một thứ đứng ra gom vốn** thay cho các ông chủ nhỏ:'),
      table(['Nước', 'Ai gom vốn, theo Gerschenkron'], ['Anh', 'Chủ xưởng dùng tiền mình, tiền họ hàng'], ['Đức', 'Ngân hàng lớn, vừa cho vay vừa ngồi trong ban điều hành'], ['Nga', 'Nhà nước']),
      p('Về sau nhiều người cho rằng ông nói hơi quá vai trò của ngân hàng Đức và nhà nước Nga. Nhưng câu hỏi của ông vẫn sống: chép bài thì nhanh hơn được bao nhiêu?'),
      steps('Nước trước có $20.000, tăng 2% một năm. Nước sau có $5.000, tăng 4%. Bao lâu thì đuổi kịp?', 'Lúc đầu nước trước gấp **4 lần**. Đuổi kịp là lúc con số 4 này về 1.', 'Mỗi năm nước trước nhân 1,02, nước sau nhân 1,04. Vậy khoảng cách bị chia cho 1,04 / 1,02 ≈ **1,0196**.', 'Phải chia bao nhiêu lần thì 4 về 1? Tìm n để 1,0196ⁿ = 4. Ẩn nằm trên mũ nên lấy logarit hai vế: n × ln 1,0196 = ln 4.', 'n = ln 4 / ln 1,0196 ≈ 1,386 / 0,0194 ≈ **71 năm**.', 'Thử lại bằng quy tắc 70: hơn nhau 2 điểm thì khoảng 35 năm khoảng cách giảm một nửa. Từ 4 về 1 là hai lần giảm một nửa: 70 năm.'),
      f('Số năm đuổi kịp = ln(khoảng cách) / ln(tốc độ tương đối)', 'Khoảng cách: nước trước gấp mấy lần nước sau. Tốc độ tương đối: (1 + tốc độ sau) / (1 + tốc độ trước).'),
      lab('catchup'),
      warn('Lợi thế này là **cơ hội**, không phải lời hứa. Nếu tụt hậu tự nó làm chạy nhanh, thì giờ không còn nước nghèo nào. Phép tính trên cũng coi hai tốc độ là không đổi. Đời thật, càng tới gần thì nước sau càng chậm lại.'),
    ] },
    { title: 'Đức và Mỹ vượt lên', idea: 'Từ 1870, thép, điện và hoá chất đổi luật chơi. Nước Anh vẫn tăng, nhưng bị vượt.', blocks: [
      table(['Nước', 'GDP mỗi người 1870', '1913', 'Tăng mỗi năm'], ['Mỹ', '$4.803', '$10.108', '1,75%'], ['Đức', '$2.931', '$5.815', '1,61%'], ['Anh', '$5.829', '$8.212', '0,80%'], ['Nhật', '$1.580', '$2.431', '1,01%']),
      p('**Cách mạng công nghiệp lần hai** (khoảng 1870–1914) dựa vào thép, điện, hoá chất, động cơ đốt trong. Chúng cần phòng thí nghiệm, trường kỹ thuật và nhà máy rất lớn, chứ không chỉ thợ khéo.'),
      list('**Nước Mỹ:** thị trường khổng lồ, đất và khoáng sản nhiều, người thì đắt. Nên máy móc và hàng làm hàng loạt phát triển mạnh.', '**Nước Đức:** đại học và ngân hàng lớn đứng sau thép và hoá chất.', '**Nước Anh:** nhiều vốn chảy ra nước ngoài, vẫn mạnh về bông, tàu, tài chính. Anh "suy tàn" hay chỉ là nước khác lớn lên? Các sử gia còn cãi.'),
      p('Số trong bảng là của Maddison 2023. Chênh nhau chưa tới một điểm phần trăm mà kéo dài 43 năm là đủ để đổi ngôi.'),
    ] },
    { title: 'Vì sao có điện rồi mà bốn mươi năm sau mới thấy', idea: 'Công nghệ mới chỉ trổ hết sức khi người ta xếp lại cả cách làm việc quanh nó.', blocks: [
      ex('Năm 1899, mô-tơ điện chạy chưa tới 5% máy móc trong nhà máy Mỹ. Phải tới đầu thập niên 1920 mới quá một nửa, và lúc đó năng suất ngành chế tạo mới vọt lên (Paul David 1990).'),
      pic('drive'),
      p('Lúc đầu chủ xưởng chỉ thay cục máy hơi nước bằng một mô-tơ to, giữ nguyên trục và dây đai. Đỡ chút than, thế thôi. Phần lời lớn chỉ đến khi **xây lại nhà máy**: một tầng, đủ sáng, máy đặt theo đường đi của hàng.'),
      p('Nhà máy cũ còn tốt nên không ai nỡ đập. Vì vậy phải đợi lứa nhà xưởng cũ hết đời. Paul David viết bài này năm 1990 để giải thích vì sao **máy tính** cũng chưa thấy đâu trong số liệu năng suất.'),
      warn('Đây là lý do nên cẩn thận với cả hai câu: "công nghệ này sẽ đổi mọi thứ ngay" và "chưa thấy gì trong số liệu, vậy là vô ích".'),
    ] },
    { title: 'Nhật Bản thời Minh Trị', idea: 'Trong 45 năm, Nhật đổi thuế, trường học, luật lệ, và sửa công nghệ phương Tây cho hợp túi tiền mình.', blocks: [
      p('Năm 1868 chính quyền mới lên, dưới sức ép tàu chiến và hiệp ước bất bình đẳng của phương Tây. Họ cử đoàn đi xem Âu Mỹ rồi chép có chọn lọc.'),
      flow(['coins', 'Thuế đất bằng tiền', '3% giá đất, từ 1873'], ['study', 'Trường tiểu học', '28% trẻ đi học năm 1873'], ['ship', 'Mua máy, thuê thầy'], ['tool', 'Sửa cho hợp', 'nhiều người, ít vốn']),
      bars('Tỉ lệ trẻ em Nhật đi học bắt buộc', '%', [['1873', 28], ['1887', 45], ['1895', 61.2], ['1905', 95.6]]),
      p('Điểm hay nhất là **sửa cho hợp**. Ở Nhật, người rẻ mà máy đắt. Các nhà máy sợi, bắt đầu từ thời hãng Osaka mở cửa năm 1883, chạy máy cả ngày lẫn đêm theo hai ca, để một cái máy đắt tiền làm việc gấp đôi. Đây đúng là phép tính chọn kỹ thuật ở chương 6.'),
      p('Cái giá cũng thật. Thợ phần lớn là phụ nữ trẻ từ nông thôn, làm ca đêm, ký hợp đồng nhiều năm. Thuế đất gây ra nhiều cuộc nổi dậy, nên năm 1877 phải hạ xuống 2,5%.'),
    ] },
    { title: 'Vì sao không phải ai cũng đuổi kịp', idea: 'Chép công nghệ cần người học được, vốn, chợ và một nhà nước cho phép. Thiếu một thứ là đứng lại.', blocks: [
      ex('Argentina năm 1913 có $6.052 mỗi người, hơn cả Đức ($5.815). Năm 2018: Argentina $18.461, Đức $46.377. Hơn một thế kỷ, Argentina chỉ tăng 1,07% một năm.'),
      list('**Năng lực hấp thụ:** có người đọc được bản vẽ và sửa được máy.', '**Hợp giá:** máy tiết kiệm người chưa chắc có lời ở nơi người rẻ.', '**Quyền tự quyết:** Nhật tự định luật và ngân sách của mình. Thuộc địa thì không. Tuy vậy Nhật cũng bị hiệp ước buộc giữ thuế nhập khẩu thấp suốt nhiều chục năm.', '**Ổn định:** chiến tranh, đảo chính, vỡ nợ làm mất nhiều năm.'),
      p('Trước 1914 chỉ một nhóm nước theo kịp hoặc vượt nhịp của Anh: phần lớn Tây Âu, Mỹ, Canada, Argentina, và Nhật ở mức khiêm tốn. Phần còn lại tụt xa hơn. Hai chương sau hỏi vì sao: thuộc địa, nô lệ, thể chế, địa lý.'),
    ] },
  ],
  quiz: [
    num('Nước A có $10.000 tăng 2% một năm. Nước B có $2.500 tăng 5%. Bao nhiêu năm thì B đuổi kịp A? (làm tròn tới hàng đơn vị)', catchYears(25, 5, 2), 'năm', 'ln 4 / ln(1,05 / 1,02) ≈ 1,386 / 0,02899 ≈ 48.', 1),
    num('Mỗi năm nước đi sau tăng nhanh hơn 1 điểm %. Dùng quy tắc 70, khoảng cách giữa hai nước **giảm một nửa** sau khoảng bao nhiêu năm?', 70, 'năm', 'Tỉ số hai nước thay đổi gần 1% một năm, nên 70 năm thì tỉ số giảm một nửa.', 2),
    mcq('Theo Gerschenkron, vì sao nước đi sau hay cần ngân hàng lớn hoặc nhà nước?', 'Vì công nghệ lúc đó cần vốn lớn, chủ nhỏ gom không nổi', ['Vì người dân ở các nước đi sau không thích làm chủ', 'Vì các nước đi trước cấm tư nhân ở nước đi sau vay tiền', 'Vì công nghệ lúc đó đơn giản tới mức nhà nước tự làm được'], 'Xưởng sợi năm 1780 dựng bằng tiền nhà. Nhà máy thép năm 1880 thì không.'),
    num('Thu nhập Đức từ $2.931 (1870) lên $5.815 (1913). Tăng trung bình bao nhiêu % một năm? (làm tròn 2 chữ số)', rate(2931, 5815, 43), '%', '(5.815 / 2.931)^(1/43) − 1 ≈ 1,61%.', 0.02),
    mcq('Vì sao điện mất khoảng bốn mươi năm mới đẩy năng suất nhà máy Mỹ lên?', 'Vì phải xây lại và xếp lại nhà máy mới dùng hết cái hay của nó', ['Vì điện lúc đầu yếu hơn sức người nên không dùng được', 'Vì chính phủ Mỹ cấm nhà máy dùng điện trước năm 1920', 'Vì công nhân Mỹ sợ điện nên đình công suốt nhiều chục năm'], 'Cắm mô-tơ vào cái trục cũ thì chỉ đỡ chút than. Phần lời lớn nằm ở cách bố trí mới.'),
    mcq('Ở Nhật thời Minh Trị, vì sao nhà máy sợi chạy cả ca đêm?', 'Vì máy đắt, người rẻ, nên bắt máy làm nhiều giờ cho đáng', ['Vì ban đêm sợi kéo ra chắc và đẹp hơn sợi kéo ban ngày', 'Vì công nhân Nhật tự xin được làm đêm để ban ngày nghỉ', 'Vì luật của phương Tây bắt buộc các nhà máy phải chạy đêm'], 'Chạy hai ca chia đôi tiền vốn trên mỗi cuộn sợi. Nơi người đắt máy rẻ thì không cần làm vậy.'),
    num('Một máy giá $1.000 mỗi năm (khấu hao và lãi). Một ca kéo được 500 cuộn sợi một năm. Chạy hai ca thì tiền máy trên mỗi cuộn giảm bao nhiêu $?', 1000 / 500 - 1000 / 1000, '$', 'Từ $2 xuống $1.'),
    num('Nhật có 28% trẻ đi học năm 1873, 95,6% năm 1905. Trung bình mỗi năm tăng bao nhiêu điểm %? (làm tròn 1 chữ số)', (95.6 - 28) / 32, 'điểm %', '67,6 / 32 ≈ 2,1.', 0.05),
    mcq('Argentina 1913 giàu hơn Đức, giờ nghèo hơn nhiều. Câu nào rút ra **đúng mức**?', 'Giàu sớm không bảo đảm sẽ tiếp tục đuổi kịp', ['Nước xuất khẩu nông sản luôn luôn nghèo đi', 'Nước giàu sớm thì chắc chắn sẽ tụt lại sau', 'Đuổi kịp chỉ là chuyện may rủi, không có lý do'], 'Một trường hợp đủ để bác câu "giàu rồi thì giàu mãi", không đủ để dựng một quy luật mới.'),
    multi('Điều nào giúp một nước **chép được** công nghệ của nước khác?', ['Nhiều người đủ học vấn để hiểu và sửa máy', 'Có quyền tự đặt luật, thuế, ngân sách'], ['Thu nhập ban đầu càng thấp thì càng chắc chắn', 'Lương thấp, vì máy nào cũng có lời ở nơi lương thấp'], 'Nghèo chỉ cho nhiều chỗ để tăng. Còn máy tiết kiệm người thì ít có lời ở nơi người rẻ.'),
    num('Mỹ $4.803 năm 1870, tăng 1,75% một năm. Anh $5.829, tăng 0,8%. Bao nhiêu năm thì Mỹ vượt Anh? (làm tròn tới hàng đơn vị)', catchYears((100 * 4803) / 5829, 1.75, 0.8), 'năm', 'ln(1,2136) / ln(1,0175 / 1,008) ≈ 0,1936 / 0,00938 ≈ 21. Số thật của Maddison: khoảng thập niên 1890.', 1),
  ],
  study: { title: 'Nước Zuda gọi vốn làm đường sắt', story: 'Zuda (giả định) có thu nhập bằng 25% nước dẫn đầu. Nước dẫn đầu tăng 1,5% một năm. Zuda đang tăng 1,5%. Kế hoạch: xây đường sắt và trường học để tăng 4,5%.', steps: [
    mcq('Nếu không làm gì, bao giờ Zuda đuổi kịp?', 'Không bao giờ', ['Sau khoảng 70 năm', 'Sau khoảng 47 năm', 'Sau khoảng 25 năm'], 'Cùng tốc độ thì tỉ số đứng yên ở 25%. Khoảng cách tính bằng tiền còn rộng thêm.'),
    num('Nếu kế hoạch thành công, bao nhiêu năm thì đuổi kịp? (làm tròn tới hàng đơn vị)', catchYears(25, 4.5, 1.5), 'năm', 'ln 4 / ln(1,045 / 1,015) ≈ 1,386 / 0,02913 ≈ 48.', 1),
    mcq('Đại sứ một nước giàu khuyên mua dây chuyền tự động nhất. Lương ở Zuda rất thấp, vốn rất đắt. Nên trả lời sao?', 'Hỏi có kiểu nào ít vốn, dùng nhiều người hơn không', ['Mua ngay, vì máy mới nhất luôn cho chi phí thấp nhất', 'Từ chối hết, vì nước nghèo không nên dùng máy móc', 'Mua ngay, vì lương thấp thì máy càng nhanh hoàn vốn'], 'Giống Nhật thời Minh Trị: chọn kỹ thuật theo giá trong nước, không theo giá của người bán.'),
    num('Sau 20 năm tăng 4,5% (nước dẫn đầu 1,5%), Zuda bằng bao nhiêu % nước dẫn đầu? (làm tròn tới hàng đơn vị)', 25 * (1.045 / 1.015) ** 20, '%', '25 × (1,045 / 1,015)^20 ≈ 25 × 1,79 ≈ 45%.', 1),
    mcq('Tới lúc đó tốc độ của Zuda bắt đầu chậm lại. Lý do tự nhiên nhất?', 'Thứ dễ chép đã chép gần hết', ['Người dân Zuda đã chán làm việc', 'Nước dẫn đầu đã ngừng tăng trưởng', 'Đường sắt đã làm hỏng ruộng đất'], 'Càng gần người dẫn đầu thì càng phải tự nghĩ ra cái mới, và tự nghĩ thì chậm hơn chép.'),
  ] },
  terms: [
    ['Lợi thế của người đi sau', 'Advantage of backwardness', 'Nước tụt hậu có thể tăng nhanh nhờ dùng ngay công nghệ có sẵn.'],
    ['Cách mạng công nghiệp lần hai', 'Second Industrial Revolution', 'Thép, điện, hoá chất, động cơ, khoảng 1870–1914.'],
    ['Minh Trị Duy tân', 'Meiji Restoration', 'Cuộc cải cách của Nhật từ 1868: thuế, trường học, luật, quân đội.'],
    ['Kỹ thuật hợp cảnh', 'Appropriate technology', 'Công nghệ được chọn hoặc sửa theo giá người, giá vốn trong nước.'],
    ['Năng lực hấp thụ', 'Absorptive capacity', 'Khả năng hiểu, dùng và sửa công nghệ của người khác.'],
    ['Công nghệ đa dụng', 'General purpose technology', 'Công nghệ dùng được ở khắp nơi, như hơi nước, điện, máy tính.'],
  ],
});
