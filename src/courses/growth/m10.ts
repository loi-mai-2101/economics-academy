import { defineModule, ex, flow, lab, list, mcq, multi, num, p, pic, table, warn } from '../../dsl';
import { lossWithout, rate } from './model';

export default defineModule({
  id: 10, title: 'Thuộc địa, nô lệ và buôn bán', refs: 'SlaveVoyages (dữ liệu các chuyến tàu) · Eltis và Engerman (2000) · Heblich, Redding và Voth (2022), Slavery and the British Industrial Revolution · Nunn (2008) · Banerjee và Iyer (2005) · Donaldson (2018) · Dell và Olken (2020) · CORE Econ: mục 1.11, 2.9',
  goal: 'Nói về thuộc địa và nô lệ bằng bằng chứng, không làm nhẹ tội ác và cũng không nói quá điều số liệu cho phép.',
  lessons: [
    { title: 'Mười hai triệu con người', idea: 'Trước khi hỏi nô lệ đem lại bao nhiêu tiền, cần nhớ đây là những con người bị bắt và bị bán.', blocks: [
      p('Từ thế kỷ 16 tới 19, khoảng **12–13 triệu** người châu Phi bị đưa lên tàu sang châu Mỹ. Patrick Manning ước lượng khoảng 12 triệu lên tàu và 10,5 triệu tới nơi. David Eltis (2025) đưa số lên tàu lên khoảng 12,75 triệu, với tới 2 triệu người chết trên biển.'),
      p('Những con số đó chưa kể người chết khi bị săn bắt, khi đi bộ ra bờ biển, khi bị nhốt chờ tàu.'),
      table(['Sự thật ít người biết', 'Con số'], ['Phần tới Bắc Mỹ (nước Mỹ ngày nay)', 'Chưa tới 4%'], ['Phần tới Caribe và Nam Mỹ', 'Khoảng 95%'], ['Phần tới vùng trồng mía đường', 'Hơn hai phần ba']),
      p('(Theo SlaveVoyages, cơ sở dữ liệu ghi từng chuyến tàu.) Cùng thời, thương nhân cũng đưa người qua sa mạc Sahara, Biển Đỏ và Ấn Độ Dương.'),
      ex('Năm 1833 Anh ra luật bãi bỏ chế độ nô lệ ở phần lớn đế quốc. Nhà nước trả **20 triệu bảng** đền bù, cỡ 40% ngân sách và 5% GDP. Tiền đó trả cho **chủ nô**. Khoảng 800.000 người được giải phóng không nhận được đồng nào, phần lớn còn phải làm "học việc" không công thêm mấy năm.'),
    ] },
    { title: 'Nước Anh có giàu nhờ nô lệ không', idea: 'Hỏi "chiếm bao nhiêu phần trăm" và hỏi "nếu không có thì sao" là hai câu khác nhau.', blocks: [
      p('Năm 1944 Eric Williams, sau này là thủ tướng Trinidad và Tobago, viết rằng lợi nhuận từ nô lệ đã nuôi cách mạng công nghiệp Anh. Từ đó người ta tranh luận không ngừng.'),
      table(['Phía', 'Bằng chứng'], ['Phần đó nhỏ (Eltis và Engerman 2000)', 'Ngành đường Caribe chưa tới 2,5% thu nhập quốc gia, không lớn hơn nhiều ngành trong nước. Tàu chở nô lệ dưới 3% trọng tải tàu Anh.'], ['Phần đó đáng kể (Heblich, Redding, Voth 2022)', 'Nơi có nhiều chủ nô thì có nhiều nhà máy bông, máy hơi nước hơn. Tính ra cả nước giàu thêm 3,5%, nơi dính nhiều nhất hơn 40%.'], ['Phần đó lớn (Williams 1944, Inikori 2002)', 'Phải đếm cả chuỗi quanh nó: đóng tàu, bảo hiểm, tín dụng, hàng xưởng bán sang châu Phi và châu Mỹ, bông do người nô lệ trồng.']),
      lab('williams'),
      p('Các phía không hẳn trái nhau, vì mỗi bên đếm một vòng rộng hẹp khác nhau. 3,5% bằng khoảng một thập niên tăng trưởng lúc đó: **thật, nhưng không phải toàn bộ câu chuyện**. Chỗ khác nhau là phần lan toả. Heblich và đồng nghiệp cho rằng của cải từ nô lệ giúp chủ xưởng có vốn đúng lúc khó vay nhất.'),
      warn('Mức đóng góp lớn hay nhỏ không làm thay đổi mức độ của tội ác. Và một nước có thể làm điều tàn ác mà gần như không giàu lên nhờ nó.'),
    ] },
    { title: 'Châu Phi mất gì', idea: 'Vùng bị bắt nhiều người nhất ngày xưa hiện nay nghèo hơn, và người ta ít tin nhau hơn.', blocks: [
      p('Nathan Nunn (2008) ghép sổ tàu với ghi chép về gốc gác của người bị bắt, để đếm số người mất đi ở từng nước ngày nay. Tính trung bình, nơi mất nhiều người hơn thì **thu nhập ngày nay thấp hơn**.'),
      ex('Có thể nào ngược lại: nơi vốn nghèo yếu nên bị bắt nhiều? Nunn kiểm tra và thấy ngược hẳn: vùng bị buôn bán nhiều lúc đầu lại **đông dân và khá giả hơn**. Ông cũng dùng khoảng cách tới các chợ nô lệ làm biến công cụ.'),
      flow(['alert', 'Bắt cóc, đánh úp', 'có khi do chính láng giềng'], ['shield', 'Không ai dám tin ai'], ['deal', 'Khó buôn bán, khó lập nước lớn'], ['down', 'Nghèo kéo dài']),
      p('Nunn và Leonard Wantchekon (2011) dùng khảo sát ngày nay: người thuộc nhóm từng bị săn bắt nhiều thì ít tin hàng xóm, người thân và chính quyền địa phương hơn.'),
      p('Có người dè dặt. Số liệu thế kỷ 16 rất mỏng. Từ đó tới nay còn thời thuộc địa, độc lập, nội chiến. Kết quả này là bằng chứng mạnh rằng quá khứ **còn dấu vết**, chưa phải lời giải thích trọn vẹn cho châu Phi hôm nay.'),
    ] },
    { title: 'Ấn Độ dưới quyền Anh', idea: 'Theo số hiện có, thu nhập Ấn Độ giảm từ trước khi Anh cai trị, rồi gần như đứng yên suốt thời thuộc địa.', blocks: [
      pic('india'),
      p('Theo Maddison 2023, Ấn Độ có $1.264 mỗi người năm 1600, $1.068 năm 1750, $850 năm 1870 và $987 năm 1950. Sau độc lập mới tăng đều.'),
      list('**Phía phê phán:** thuế chảy về London mà không đổi lại gì, gọi là **dòng chảy của cải** (ý của Dadabhai Naoroji từ thế kỷ 19). Đường sắt lo việc quân và chở nguyên liệu. Nghề dệt tay sụp trước vải Manchester. Nhiều nạn đói lớn xảy ra ngay thời đó, như ở Bengal năm 1943 với hàng triệu người chết.', '**Phía dè dặt:** Tirthankar Roy cho rằng những con số khổng lồ về "của bị lấy đi" dựa trên cách tính không đứng vững, và Ấn Độ vốn dư người, thiếu vốn, thiếu nước tưới.', '**Bằng chứng hai chiều:** Dave Donaldson thấy đường sắt nâng thu nhập thực của vùng có ga vào khoảng 16%.'),
      p('Abhijit Banerjee và Lakshmi Iyer so các huyện với nhau. Nơi người Anh giao quyền thu thuế cho **địa chủ** thì tới tận sau độc lập vẫn kém: ở nơi không qua địa chủ, năng suất lúa mì cao hơn 23% và tử vong trẻ sơ sinh thấp hơn 40%.'),
      p('Vegard Iversen, Richard Palmer-Jones và Kunal Sen (2013) soi lại hồ sơ cũ và cho rằng một vùng lớn, các Tỉnh Trung tâm, bị xếp nhầm vào nhóm địa chủ. Xếp lại thì phần kém về nông nghiệp không còn thấy rõ. Banerjee và Iyer đã đáp lại. Kết quả này vì thế nên coi là **còn tranh luận**.'),
      warn('So Ấn Độ với Nhật để nói "đáng lẽ được như thế" là quá nhanh. Không ai biết chắc một Ấn Độ không bị cai trị sẽ ra sao.'),
    ] },
    { title: 'Học cách nói về thuộc địa', idea: 'Thuộc địa không phải một thứ. Hãy hỏi: chính sách nào, ở đâu, so với cái gì.', blocks: [
      ex('Java thế kỷ 19: Hà Lan **ép** nông dân trồng mía cho các nhà máy đường. Melissa Dell và Benjamin Olken thấy ngày nay làng quanh các nhà máy cũ có nhiều trường, đường tốt và khá giả hơn làng tương tự ở xa.'),
      p('Vậy cưỡng bức là tốt? Không. Người bị ép đã chịu khổ, và hai tác giả không so với một Java tự do. Họ cho thấy **đường sá, nhà máy** để lại dấu vết khác với **luật lệ bóc lột**. Hai loại dấu vết có thể nằm cùng một chỗ.'),
      table(['Câu hỏi', 'Vì sao phải hỏi'], ['So với cái gì?', 'Với trước đó, với nơi không bị chiếm, hay với một khả năng tưởng tượng?'], ['Ai được, ai mất?', 'GDP tăng mà tiền về tay chủ đồn điền thì người dân không thấy'], ['Bao lâu sau?', 'Cái hại tức thì và dấu vết hai trăm năm là hai chuyện'], ['Ai được quyết?', 'Có đường sắt nhưng không có quyền tự quyết cũng là một mất mát']),
      p('Có hai câu nên tránh: "thuộc địa giải thích mọi cái nghèo hôm nay" và "thuộc địa cũng có mặt tốt nên hoà". Câu đầu không khớp với những nước từng là thuộc địa mà nay giàu. Câu sau đem đường sắt ra trừ mạng người, là phép trừ không ai có quyền làm hộ người khác.'),
    ] },
  ],
  quiz: [
    num('Theo Manning, khoảng 12 triệu người bị đưa lên tàu và 10,5 triệu người tới nơi. Tỉ lệ chết trên biển là bao nhiêu %? (làm tròn 1 chữ số)', (1.5 / 12) * 100, '%', '1,5 / 12 = 12,5%. Cứ tám người lên tàu thì một người chết.', 0.1),
    mcq('Phần lớn người châu Phi bị bắt làm nô lệ bị đưa tới đâu?', 'Vùng Caribe và Nam Mỹ, chủ yếu để trồng mía', ['Các đồn điền bông ở miền nam nước Mỹ ngày nay', 'Các nhà máy sợi bông ở miền bắc nước Anh', 'Các mỏ than và nhà máy ở vùng Tây Âu'], 'Chưa tới 4% tới nước Mỹ ngày nay. Dân số nô lệ ở đó về sau tăng chủ yếu do sinh tại chỗ.'),
    mcq('Khoản đền bù 20 triệu bảng khi Anh bãi bỏ nô lệ được trả cho ai?', 'Cho các chủ nô, vì "mất tài sản"', ['Cho những người vừa được giải phóng', 'Cho các nước châu Phi bị mất dân', 'Cho các hội vận động bãi bỏ nô lệ'], 'Người được giải phóng không nhận gì. Danh sách nhận tiền này về sau thành nguồn số liệu cho Heblich và đồng nghiệp.'),
    num('Một ngành chiếm 2,5% thu nhập. Nếu bỏ nó, vốn và người chuyển sang việc khác làm được 80% giá trị cũ, không có lan toả. Cả nước mất bao nhiêu %?', lossWithout(2.5, 80, 0), '%', '2,5 × (1 − 0,8) = 0,5%. Đây là lý do tỉ trọng của ngành thường **nói quá** phần mất.'),
    num('Vẫn ngành 2,5% đó, thay thế được 80%, nhưng mỗi $1 của ngành còn kéo thêm $1,2 ở nơi khác. Cả nước mất bao nhiêu %?', lossWithout(2.5, 80, 1.2), '%', '2,5 × (0,2 + 1,2) = 3,5%. Lan toả có thể làm một ngành nhỏ quan trọng hơn tỉ trọng của nó.'),
    mcq('Eltis–Engerman nói "nhỏ", Heblich–Redding–Voth nói "đáng kể". Khác nhau chủ yếu ở đâu?', 'Có tính phần của cải ấy kích thích nơi khác hay không', ['Một bên dùng số liệu nước Anh, một bên dùng số liệu nước Pháp', 'Một bên cho rằng nô lệ là đúng, một bên cho rằng là sai', 'Một bên tính cho thế kỷ 16, một bên tính cho thế kỷ 20'], 'Bên đầu đo kích cỡ của ngành. Bên sau hỏi nước Anh sẽ ra sao nếu không có nó, kể cả vốn mà nó tạo ra.'),
    mcq('Nunn lo rằng nơi vốn đã nghèo mới bị bắt nhiều người. Bằng chứng nào làm bớt lo?', 'Các vùng bị buôn bán nhiều lúc đầu lại đông và khá hơn', ['Các vùng đó ngày nay có thu nhập thấp hơn các vùng khác', 'Các vùng đó ngày nay có nhiều người học đại học hơn', 'Các vùng đó nằm ở xa biển nhất so với các vùng còn lại'], 'Nếu nơi khá giả ngày xưa lại là nơi nghèo ngày nay, thì khó nói nghèo có trước.'),
    num('Thu nhập Ấn Độ từ $1.068 (1750) xuống $850 (1870). Trung bình mỗi năm giảm bao nhiêu %? (ghi số dương, làm tròn 2 chữ số)', -rate(1068, 850, 120), '%', '(850 / 1.068)^(1/120) − 1 ≈ −0,19%.', 0.02),
    mcq('Theo Maddison, thu nhập Ấn Độ đã giảm từ 1600, trước khi Công ty Đông Ấn nắm quyền. Điều này cho phép nói gì?', 'Không thể đổ toàn bộ sự sa sút cho người Anh', ['Người Anh không gây hại gì cho kinh tế Ấn Độ', 'Số liệu về Ấn Độ hoàn toàn không dùng được', 'Ấn Độ sẽ nghèo hơn nữa nếu người Anh không tới'], 'Nó cũng không xoá trách nhiệm: suốt gần hai thế kỷ sau đó thu nhập vẫn không hồi lại.'),
    mcq('Banerjee và Iyer so các huyện **trong cùng** Ấn Độ thay vì so Ấn Độ với Nhật. Lợi ở đâu?', 'Các huyện giống nhau hơn nên dễ tách tác động của luật thuế', ['Các huyện có nhiều dân hơn nên số liệu chắc chắn đúng hơn', 'Các huyện không bị người Anh cai trị nên khách quan hơn', 'Các huyện giàu ngang nhau nên không cần phải so sánh nữa'], 'Cùng nước, cùng thời, cùng người cai trị, chỉ khác cách thu thuế. So với Nhật thì hàng trăm thứ khác nhau cùng lúc.'),
    multi('Câu nào **đúng mức** với bằng chứng trong chương?', ['Dấu vết của buôn bán nô lệ còn thấy được trong kinh tế ngày nay', 'Các chính sách thuộc địa khác nhau để lại hậu quả khác nhau'], ['Mọi nước nghèo ngày nay đều nghèo chỉ vì từng là thuộc địa', 'Nước Anh không thể công nghiệp hoá nếu không có nô lệ'], 'Các câu "chỉ vì từng là thuộc địa" và "không thể nếu không có" nói tuyệt đối quá. Có thuộc địa cũ nay rất giàu, và phần lớn nhà nghiên cứu coi nô lệ là một phần, không phải điều kiện duy nhất.'),
    mcq('Iversen và đồng nghiệp chuyển một vùng của Ấn Độ sang nhóm khác, và phần kém về nông nghiệp mà Banerjee và Iyer tìm ra không còn rõ. Bài học là gì?', 'Kết quả có thể tuỳ vào cách xếp loại tài liệu lịch sử', ['Luật thuế ruộng thời thuộc địa chắc chắn không gây hại gì', 'So các huyện trong cùng một nước là cách làm vô ích', 'Cứ đổi nhóm tới khi có kết quả vừa ý là cách làm đúng'], 'Lời phê bình làm bằng chứng yếu đi, không chứng minh điều ngược lại. Muốn xếp lại thì phải dựa vào hồ sơ, không dựa vào kết quả mình thích.'),
  ],
  study: { title: 'Bài báo: "Đường sắt là món quà"', story: 'Một bài báo viết: "Thuộc địa X (giả định) có đường sắt năm 1880. Tới 1910, vùng có ga khá hơn vùng không ga 20%. Vậy cai trị thuộc địa làm X giàu lên 20%." Một nửa dân X sống ở vùng có ga. Mỗi năm X nộp về chính quốc 3% thu nhập.', steps: [
    num('Nếu vùng không ga không đổi, vùng có ga khá hơn 20%, cả nước X khá lên bao nhiêu %?', 0.5 * 20, '%', 'Nửa dân được 20%, nửa kia 0: trung bình 10%, không phải 20%. (Coi hai vùng ban đầu ngang nhau.)'),
    num('Trừ thêm 3% nộp về chính quốc, dân X còn khá lên bao nhiêu %? (so với ban đầu, làm tròn 1 chữ số)', (1.1 * 0.97 - 1) * 100, '%', '1,10 × 0,97 = 1,067.', 0.1),
    mcq('Bài báo ngầm so X với tình huống nào?', 'Một nước X không bao giờ có đường sắt', ['Một nước X độc lập tự xây đường sắt', 'Một nước X giàu ngang chính quốc', 'Một nước X không hề phải nộp thuế'], 'Nhật, Thái Lan không là thuộc địa mà vẫn có đường sắt. Đường sắt và quyền cai trị là hai thứ tách được.'),
    mcq('Ga thường được đặt ở vùng vốn đã có mỏ và cảng. Điều này làm con số 20%...', 'có thể nói quá tác động của đường sắt', ['chắc chắn nói thiếu tác động của đường sắt', 'không bị ảnh hưởng gì vì ga đã xây xong', 'trở thành tác động của toàn bộ chế độ cai trị'], 'Vùng có ga vốn đã dễ khá hơn. Đây là lệch do chọn, giống các ví dụ ở Kinh tế lượng 1.'),
    mcq('Sửa câu kết của bài báo thế nào cho đúng mức?', '"Vùng có ga khá hơn, một phần có thể nhờ đường sắt"', ['"Đường sắt chứng minh cai trị thuộc địa là tốt"', '"Đường sắt không đem lại lợi ích gì cho nước X"', '"Nước X nghèo hôm nay hoàn toàn do đường sắt"'], 'Nói đúng thứ đã đo, chừa chỗ cho nghi ngờ, không nhảy sang đánh giá cả một chế độ.'),
  ] },
  terms: [
    ['Luận điểm Williams', 'Williams thesis', 'Lợi nhuận từ nô lệ đã giúp nuôi cách mạng công nghiệp Anh.'],
    ['Quãng đường giữa', 'Middle Passage', 'Chuyến tàu chở người bị bắt từ châu Phi sang châu Mỹ.'],
    ['Dòng chảy của cải', 'Drain of wealth', 'Của cải rời thuộc địa về chính quốc mà không đổi lại gì.'],
    ['Tình huống đối chứng', 'Counterfactual', 'Điều đáng lẽ xảy ra nếu nguyên nhân đang xét không có.'],
    ['Lan toả', 'Linkages and spillovers', 'Tác động của một ngành lên ngành khác, qua vốn, cầu, kỹ thuật.'],
    ['Hệ thống trồng trọt cưỡng bức', 'Cultivation System', 'Chính sách của Hà Lan ở Java thế kỷ 19, ép nông dân trồng cây xuất khẩu.'],
  ],
});
