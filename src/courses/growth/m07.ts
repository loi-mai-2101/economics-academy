import { bars, defineModule, ex, lab, list, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { regions } from './model';

export default defineModule({
  id: 7, title: 'Người làm thuê được gì', refs: 'Allen (2009), Engels’ pause · Crafts (2020) · Kelly, Mokyr và Ó Gráda (2023) · Humphries, History from Underneath và Childhood and Child Labour (2010) · Davenport (2020), Urbanization and mortality',
  goal: 'Cân được hai mặt của công nghiệp hoá: sản lượng tăng, còn đời sống thợ thuyền thì sao.',
  lessons: [
    { title: 'Quãng lặng của Engels', idea: 'Trong vài chục năm, chiếc bánh to ra mà miếng của người làm thuê gần như không to thêm.', blocks: [
      p('Năm 1845 Friedrich Engels viết về công nhân Manchester: nhà máy mọc lên, thợ vẫn khốn khổ. Robert Allen lấy số liệu thử lại và đặt tên cho hiện tượng này là **quãng lặng Engels**.'),
      table(['Giai đoạn (Allen 2009)', 'Sản lượng mỗi lao động', 'Lương thực tế'], ['1780–1840', '+46%', '+12%'], ['1840–1900', '+90%', '+123%']),
      p('Phần chênh đi đâu? Theo Allen, vào lợi nhuận. Phần của vốn trong thu nhập quốc gia đi từ khoảng 20% cuối thế kỷ 18 lên hơn 40% giữa thế kỷ 19.'),
      lab('pause'),
      p('Đồ thị trên dùng số **khác** của Crafts, và khoảng cách trong đó nhỏ hơn. Vì sao cùng một chuyện mà hai người ra hai số? Bài sau trả lời.'),
    ] },
    { title: 'Quãng lặng có thật tới đâu', idea: 'Kết luận tuỳ vào chỉ số giá, và vào việc bạn nhìn cả nước hay từng vùng.', blocks: [
      list('**Gregory Clark** tính lương tăng nhanh hơn và GDP tăng chậm hơn. Quãng lặng gần như biến mất. Allen không tin chuỗi số này.', '**Nick Crafts** (2020) dùng số GDP mới. Quãng lặng còn, nhưng ngắn hơn, nông hơn và nằm ở cuối thế kỷ 18. Phần của người lao động không giảm trong nửa đầu thế kỷ 19. Ông còn cho rằng con số +46% của Allen tính đúng ra chỉ là +39%.', '**Crafts nhắc thêm:** lúc đó dân số tăng rất nhanh. Ở thời Malthus, chừng ấy người đông thêm sẽ làm lương **giảm** khoảng 25%. Lương đứng yên đã là khác thường.'),
      p('Kelly, Mokyr và Ó Gráda lại chỉ vào chỗ khác: con số trung bình che mất hai miền đi ngược chiều nhau. Miền bắc công nghiệp lương tăng vọt, miền nam nông nghiệp lương giảm rõ rệt.'),
      lab('northsouth'),
      warn('"Trung bình không đổi" và "không ai đổi" là hai câu khác hẳn nhau.'),
    ] },
    { title: 'Trẻ em đi làm', idea: 'Trẻ con vẫn luôn làm việc. Công nghiệp hoá kéo các em vào làm sớm hơn, trước khi xã hội đẩy ngược lại.', blocks: [
      p('Jane Humphries đọc hơn 600 cuốn hồi ký của người lao động. Hầu như ai cũng nhớ mình bắt đầu đi làm năm mấy tuổi.'),
      bars('Tuổi bắt đầu đi làm của con trai, theo năm sinh', 'tuổi', [['1627–1790', 11.5], ['1791–1820', 10.28], ['1821–1850', 9.98], ['1851–1878', 11.39]]),
      p('Con gái có hình chữ U y hệt: 11,4 rồi 10,3 rồi **9,6** rồi 11,4. Robert Collyer nhớ những đứa trẻ bảy, tám tuổi đứng máy sợi mười ba giờ một ngày.'),
      ex('Điều gì đẩy con đi làm sớm? Trong số liệu của Humphries, nhà nào có người cha khoẻ, có việc đều thì con đi làm **muộn hơn**. Cha chết, ốm hay bỏ đi thì con phải đi làm sớm.'),
      p('Đạo luật Nhà máy **1833** cấm trẻ dưới 9 tuổi trong phần lớn nhà máy dệt (trừ tơ lụa), và lần đầu có thanh tra đi kiểm. Có người cho rằng cha mẹ đã chọn điều tốt nhất trong hoàn cảnh (Nardinelli). Người khác cho rằng đây là **cái bẫy tập thể**: trẻ con đi làm kéo lương người lớn xuống, nên nhà nào cũng phải cho con đi làm.'),
    ] },
    { title: 'Thành phố ăn mòn người', idea: 'Lương ở thành phố cao hơn, một phần vì sống ở đó dễ chết sớm hơn.', blocks: [
      bars('Tuổi thọ lúc sinh ra ở một số nơi của Anh, 1838–1844 (Davenport 2020)', 'năm', [['Liverpool', 27], ['Manchester', 28], ['Bristol', 33], ['Sheffield', 35], ['Birmingham', 36], ['Bradford', 38]]),
      p('Con số thấp vì rất nhiều trẻ chết trong vài năm đầu, không phải vì người lớn chết ở tuổi 27. Nước bẩn, nhà chật, bệnh lây nhanh: đó là **cái giá thành thị**.'),
      p('Simon Szreter và Graham Mooney (1998) còn cho rằng thập niên 1830–1840 có một cuộc **khủng hoảng**: tuổi thọ ở thành phố lớn rơi xuống.'),
      p('Romola Davenport tính lại và không thấy cú rơi mạnh. Trẻ nhỏ đúng là chết nhiều hơn vào thập niên 1830, nhưng ở quê cũng vậy, có lẽ do bệnh tinh hồng nhiệt. Hai bên còn tranh luận, nhưng cùng thấy thành phố lớn chết chóc hơn nông thôn.'),
      steps('Anna có thể ở quê với lương $20 một tuần, hoặc ra Manchester với $26. Ra đó có đáng không?', 'Lương cao hơn 30%. Nhưng tiền nhà, tiền đồ ăn ở thành phố đắt hơn, chẳng hạn 15%.', 'Lương thực tế chỉ hơn: 26 / 1,15 ≈ $22,6, tức **13%**.', 'Phần 13% đó còn phải trả cho khói bụi, nước bẩn và nguy cơ mất con. GDP không trừ những thứ này.'),
    ] },
    { title: 'Vậy cuối cùng là tốt hay xấu', idea: 'Mỗi thước đo kể một phần. Câu trả lời đổi theo thước đo, theo nhóm người và theo mốc thời gian.', blocks: [
      table(['Thước đo', 'Trước khoảng 1840', 'Sau khoảng 1850'], ['Lương thực tế trung bình', 'Tăng rất chậm', 'Tăng rõ'], ['Tuổi thọ thành phố lớn', 'Rất thấp', 'Khá lên, nhanh nhất cuối thế kỷ'], ['Trẻ em đi làm', 'Sớm hơn', 'Muộn dần'], ['Vải, đồ dùng rẻ', 'Có', 'Có, nhiều hơn']),
      p('**Phe lạc quan** nhìn lương và hàng hoá sau 1850. **Phe bi quan** nhìn sức khoẻ, giờ làm, sự tự chủ bị mất trước 1840. Cả hai nói về cùng một nước, nhưng về những thứ và những năm khác nhau.'),
      p('Câu hỏi khó hơn: **nếu không có** công nghiệp hoá thì sao? Dân số Anh tăng gấp đôi trong nửa thế kỷ. Không có việc ở nhà máy và đồ ăn nhập từ nước ngoài, nhiều khả năng đời sống còn tệ hơn. Nhưng "tệ hơn nữa nếu không" không làm cho mười ba giờ một ngày thành chấp nhận được.'),
      p('Sau 1840 lương mới đuổi kịp. Lý do được nêu ra: vốn đã dày lên nên cần thêm người, trẻ em bớt đi làm, thợ được lập hội và dần có quyền bầu cử. Không điều nào tự đến.'),
    ] },
  ],
  quiz: [
    num('Allen: 1780–1840 sản lượng mỗi lao động tăng 46%, lương thực tế tăng 12%. Nếu 1780 lương bằng 60% sản lượng thì năm 1840 bằng bao nhiêu %? (làm tròn tới hàng đơn vị)', (60 * 1.12) / 1.46, '%', '60 × 1,12 / 1,46 ≈ 46%. Phần của lao động co lại khi lương chậm hơn sản lượng.', 1),
    mcq('Quãng lặng Engels nói điều gì?', 'Sản lượng tăng mà lương thực tế gần như đứng yên', ['Sản lượng và lương thực tế cùng đứng yên một chỗ', 'Lương thực tế giảm vì sản lượng ngày một giảm sút', 'Sản lượng đứng yên còn lương thực tế thì tăng dần'], 'Tên gọi nhắc tới phần của người làm thuê dừng lại, không phải nền kinh tế dừng lại.'),
    mcq('Hai nhà nghiên cứu dùng cùng số lương bằng tiền nhưng ra lương **thực tế** khác nhau. Khác nhau nhiều khả năng ở đâu?', 'Ở chỉ số giá dùng để chia', ['Ở số dân nước Anh thời đó', 'Ở số ngày trong một tuần', 'Ở tỷ giá giữa bảng Anh và đô la'], 'Lương thực tế = lương bằng tiền / giá. Giỏ hàng nào, giá bánh mì lấy ở đâu, đều làm đổi kết quả.'),
    num('Ban đầu miền bắc lương 80, miền nam 100, mỗi bên nửa số thợ. Miền bắc tăng 40%, miền nam giảm 20%, số thợ mỗi bên không đổi. Trung bình cả nước mới?', regions(40, 20, 50).avg, '', 'Bắc 112, nam 80, trung bình 96. Trước đó là 90.'),
    num('Ban đầu miền bắc lương 80, miền nam 100, mỗi bên nửa số thợ. Lương hai miền giữ nguyên, nhưng 70% số thợ giờ ở miền bắc. Trung bình cả nước?', regions(0, 0, 70).avg, '', '0,7 × 80 + 0,3 × 100 = 86. Không ai giảm lương mà trung bình giảm 4.'),
    mcq('Tuổi thọ lúc sinh ở Manchester khoảng 1840 là 28. Đọc thế nào là đúng?', 'Trẻ nhỏ chết rất nhiều, nên trung bình bị kéo xuống', ['Người lớn ở Manchester thường chết khi vừa 28 tuổi', 'Người Manchester chỉ được phép làm việc tới 28 tuổi', 'Một nửa dân Manchester đang ở quanh tuổi 28'], 'Ai qua được tuổi thơ thì thường sống lâu hơn 28 nhiều. Trung bình trộn cả trẻ chết trong năm đầu.'),
    mcq('Trong hồi ký mà Humphries đọc, điều gì khiến đứa trẻ phải đi làm sớm hơn?', 'Người cha chết, ốm hoặc không có việc', ['Người cha kiếm được nhiều tiền hơn trước', 'Đứa trẻ học kém hơn anh em trong nhà', 'Gia đình có quá ít con để sai việc nhà'], 'Con đi làm là cách nhà nghèo bù phần thu nhập bị mất.'),
    num('Con trai sinh 1627–1790 đi làm trung bình lúc 11,5 tuổi, sinh 1821–1850 lúc 9,98 tuổi. Sớm hơn bao nhiêu tháng? (làm tròn tới hàng đơn vị)', (11.5 - 9.98) * 12, 'tháng', '1,52 năm × 12 ≈ 18 tháng.', 1),
    mcq('Vì sao có người gọi việc trẻ em đi làm là "cái bẫy tập thể"?', 'Trẻ đi làm hạ lương người lớn, nên nhà nào cũng phải cho con đi làm', ['Vì các chủ nhà máy họp nhau bắt cóc trẻ em về làm việc', 'Vì trẻ em làm việc tốt hơn người lớn ở mọi loại công việc', 'Vì cha mẹ nào cũng muốn con đi làm thay vì cho con đi học'], 'Từng nhà không tự thoát ra được. Một luật cấm chung có thể nâng lương người lớn đủ để không nhà nào cần con đi làm.'),
    num('Ở quê lương $24. Ở thành phố lương $30 nhưng giá cả cao hơn 20%. Lương thành phố tính theo giá ở quê là bao nhiêu $?', 30 / 1.2, '$', '30 / 1,2 = 25. Hơn ở quê có $1, chưa kể khói bụi và bệnh tật.'),
    multi('Bằng chứng nào thường được **phe bi quan** dùng?', ['Tuổi thọ ở các thành phố lớn rất thấp', 'Trẻ em bắt đầu đi làm sớm hơn trước'], ['Lương thực tế tăng hơn gấp đôi giai đoạn 1840–1900', 'Vải vóc và đồ dùng ngày càng rẻ hơn'], 'Lương tăng sau 1840 và hàng rẻ đi là bằng chứng của phe lạc quan. Cả bốn đều đúng, chỉ khác thời điểm và thước đo.'),
    mcq('Crafts nói lương thực tế gần như đứng yên thời 1770–1820 "thật ra là khá". Lý lẽ là gì?', 'Dân số tăng nhanh như vậy thì trước kia lương đã giảm mạnh', ['Công nhân thời đó không cần tới lương cao để sống khoẻ', 'Lương thực tế đứng yên nghĩa là mọi người đều có lương bằng nhau', 'Giá cả thời đó giảm nên lương đứng yên cũng là tăng lên'], 'Phải so với điều đáng lẽ xảy ra. Ở thời Malthus, chừng ấy người đông thêm sẽ đè lương xuống khoảng một phần tư.'),
  ],
  study: { title: 'Gia đình Ellis chuyển tới Bradford', story: 'Năm 1830 (số giả định). Ở quê, ông Ellis kiếm $18 một tuần. Ở Bradford ông kiếm $24, con gái 10 tuổi kiếm $4 trong nhà máy sợi. Giá cả ở Bradford cao hơn ở quê 20%.', steps: [
    num('Nếu chỉ ông đi làm, thu nhập ở Bradford tính theo giá ở quê là bao nhiêu $?', 24 / 1.2, '$', '24 / 1,2 = 20.'),
    num('Nếu con gái cũng đi làm, thu nhập cả nhà tính theo giá ở quê? (làm tròn 1 chữ số)', 28 / 1.2, '$', '28 / 1,2 ≈ 23,3.', 0.05),
    num('Phần của con gái chiếm bao nhiêu % thu nhập cả nhà? (làm tròn 1 chữ số)', (4 / 28) * 100, '%', '4 / 28 ≈ 14,3%.', 0.1),
    mcq('Luật mới cấm trẻ dưới 11 tuổi vào nhà máy sợi. Nhà Ellis mất $4. Điều gì có thể bù lại một phần?', 'Nhà máy thiếu người nên trả lương người lớn cao hơn', ['Giá vải tăng nên quần áo của nhà Ellis rẻ đi', 'Con gái được đi học nên tuần sau đã kiếm nhiều hơn', 'Số người lớn đi tìm việc tăng lên nhiều hơn trước'], 'Bớt trẻ em là bớt cung lao động. Bù được bao nhiêu thì tuỳ, và những nhà không có người lớn khoẻ mạnh vẫn thiệt.'),
    mcq('Muốn biết nhà Ellis có **sống tốt hơn** nhờ chuyển đi không, con số nào còn thiếu nhất?', 'Khả năng con cái ốm chết ở mỗi nơi', ['Tổng sản lượng sợi của cả nước Anh', 'Lợi nhuận hằng năm của nhà máy sợi', 'Giá bông thô nhập từ nước Mỹ về'], 'Thu nhập đã có. Sức khoẻ thì chưa, và nó khác nhau rất nhiều giữa quê và phố.'),
  ] },
  terms: [
    ['Quãng lặng Engels', 'Engels’ pause', 'Mấy chục năm đầu công nghiệp hoá, sản lượng tăng mà lương thực tế gần như đứng yên.'],
    ['Lương thực tế', 'Real wage', 'Lương tính bằng lượng hàng mua được. Vĩ mô 1 gọi tắt là lương thực.'],
    ['Cái giá thành thị', 'Urban penalty', 'Tỉ lệ chết ở thành phố cao hơn nông thôn, trước khi có nước sạch và cống.'],
    ['Đạo luật Nhà máy 1833', 'Factory Act 1833', 'Cấm trẻ dưới 9 tuổi trong nhà máy dệt ở Anh, có thanh tra.'],
    ['Lệch do gộp nhóm', 'Composition effect', 'Trung bình đổi vì tỉ lệ các nhóm đổi, không phải vì từng nhóm đổi.'],
    ['Phe lạc quan, phe bi quan', 'Optimists and pessimists', 'Hai cách đánh giá đời sống công nhân thời công nghiệp hoá.'],
  ],
});
