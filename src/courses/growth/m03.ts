import { defineModule, dir, ex, flow, lab, list, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';
import { birth, death, income } from './model';

export default defineModule({
  id: 3, title: 'Cái Chết Đen, hôn nhân và cuộc tách tốp nhỏ', refs: 'LSE EH238 (chủ đề “love, death”) · Jedwab, Johnson và Koyama (2022), The Economic Impact of the Black Death · Dennison và Ogilvie (2014) · De Moor và van Zanden (2010)',
  goal: 'Hiểu vì sao cùng một trận dịch lại đưa Tây Âu, Đông Âu và Nam Âu đi ba ngả.',
  lessons: [
    { title: 'Nửa số người làm biến mất', idea: 'Dịch hạch giết người nhưng không phá ruộng. Người còn sống bỗng có nhiều đất và được trả nhiều hơn.', blocks: [
      p('Từ 1347 tới 1352, dịch hạch giết khoảng **30–50%** dân châu Âu. Jedwab, Johnson và Koyama dùng con số chừng 40%. Đây là cú sốc dân số lớn nhất trong lịch sử châu lục.'),
      steps('Dùng mô hình Ardale: 4 triệu dân, y = 20 / √N. Một nửa chết.', 'Trước dịch: 20 / √4 = **10 bao** mỗi người.', 'Sau dịch: 20 / √2 ≈ **14,1 bao**. Người còn sống khá hơn 41%.', 'Sinh 48,3 và tử 35,9 trên 1.000 dân, nên dân số bắt đầu hồi. Mỗi người lại bớt dần phần của mình.'),
      lab('shock'),
      p('Ở Anh, thu nhập mỗi người đi từ $1.229 (năm 1348) lên $1.717 (năm 1400), tức tăng khoảng 40% (Maddison 2023). Dân số thì tới tận thế kỷ 15 vẫn chưa hồi, vì dịch quay lại nhiều lần.'),
      warn('Không khá lên ngay. Hai năm đầu, lương thực tế (lượng hàng mà tiền công mua được) ở Anh còn **giảm** khoảng 20%: mùa màng bỏ ngoài đồng, chợ vắng, giá tăng vọt. Mô hình chỉ nói về vài chục năm sau.'),
    ] },
    { title: 'Cùng thiếu người, hai kết cục', idea: 'Thiếu người làm thì lương phải lên, nhưng chỉ khi người làm được phép bỏ đi.', blocks: [
      p('Vua và lãnh chúa không ngồi yên. Năm 1351 nước Anh ra **Quy chế Người lao động**: cấm đòi lương cao hơn năm 1346, cấm bỏ chủ. Luật khó giữ vì các lãnh chúa vẫn lén tranh thợ của nhau.'),
      pic('paths'),
      ex('Ở Anh, số nông nô từ khoảng 2 triệu trước dịch còn khoảng 1 triệu vào năm 1400, và chỉ còn vài nghìn người vào năm 1500 (Bailey, dẫn theo Jedwab và cộng sự).'),
      p('Ở nhiều vùng Đông Âu thì ngược lại: chủ đất mạnh hơn, thành phố ít hơn để trốn tới, nên về sau, nhất là từ thế kỷ 16, nông dân bị trói vào đất chặt hơn. Sử gia gọi đó là **chế độ nông nô lần hai**. Họ còn cãi nhau phần nào do dịch, phần nào do lãnh chúa muốn có người làm để bán lúa sang Tây Âu.'),
      p('Bài học đáng nhớ cho cả môn: **cú sốc giống nhau, luật chơi khác nhau, kết quả khác nhau**. Cung cầu nói lương muốn đi đâu. Quyền lực quyết định nó có đi được không.'),
    ] },
    { title: 'Cưới muộn, ở riêng, có người không cưới', idea: 'Ở Tây Bắc Âu, phụ nữ lấy chồng muộn hơn hẳn nhiều nơi khác. Sinh ít hơn thì đỡ kẹt trong bẫy Malthus.', blocks: [
      p('**Kiểu hôn nhân châu Âu** có ba nét: phụ nữ cưới muộn, một phần đáng kể không cưới bao giờ, và vợ chồng trẻ ra ở riêng.'),
      ex('Ở Anh khoảng năm 1800, phụ nữ cưới lần đầu trung bình ở tuổi 24. Gộp các nghiên cứu lại, Ba Lan và Hy Lạp là khoảng 22, Hungary 20, Nga 19, còn Đan Mạch tới 28 (Dennison và Ogilvie).'),
      p('Mỗi năm cưới muộn là bớt một năm có thể sinh con. Trong mô hình Malthus, đường sinh thấp hơn nghĩa là **thu nhập lâu dài cao hơn**, không cần ai phải chết.'),
      flow(['job', 'Đi ở, đi làm thuê vài năm'], ['fund', 'Để dành tiền ra riêng'], ['calendar', 'Cưới muộn'], ['people', 'Ít con hơn'], ['up', 'Mỗi người khá hơn']),
      p('Tine De Moor và Jan Luiten van Zanden (2010) đi xa hơn. Họ cho rằng sau dịch, phụ nữ trẻ có lương riêng, tự chọn chồng, học nghề, và "sức mạnh con gái" ấy góp phần làm Tây Bắc Âu giàu lên.'),
    ] },
    { title: 'Có thật nhờ hôn nhân không?', idea: 'Một câu chuyện hay phải qua được phép thử: nơi cưới muộn nhất có giàu nhanh nhất không?', blocks: [
      p('Tracy Dennison và Sheilagh Ogilvie (2014) gom số liệu từ 175 nghiên cứu dân số khắp châu Âu rồi đem câu chuyện trên ra thử.'),
      table(['Nơi', 'Cưới muộn, nhiều người không cưới?', 'Tăng trưởng thời đó'], ['Anh', 'Ở mức vừa', 'Nhanh'], ['Hà Lan', 'Ở mức vừa', 'Nhanh, rồi chậm lại'], ['Vùng nói tiếng Đức, Scandinavia', 'Rất rõ', 'Chậm']),
      p('Nơi mang nét này **đậm nhất** lại là nơi trì trệ. Kết luận của hai bà: hôn nhân muộn không phải nguyên nhân làm châu Âu giàu. Phải nhìn vào luật lệ, phường hội, nhà nước xung quanh gia đình.'),
      p('Nhóm De Moor và van Zanden đã trả lời (2016): đo kiểu hôn nhân chỉ bằng tuổi cưới là quá hẹp, thứ quan trọng là quyền tự quyết của phụ nữ. Cuộc tranh luận chưa khép lại.'),
      warn('Hai thứ cùng có ở nước Anh không có nghĩa thứ này sinh ra thứ kia. Luôn hỏi: **nơi khác có thứ đó thì sao?**'),
    ] },
    { title: 'Cuộc tách tốp nhỏ', idea: 'Trước khi châu Âu bỏ xa châu Á, một góc Tây Bắc đã bỏ xa phần còn lại của châu Âu.', blocks: [
      pic('little'),
      p('Trước dịch, bốn nước này gần như ngang nhau. Sau dịch, Hà Lan, Anh và Pháp khá lên. Tây Ban Nha thì không: dân vốn thưa, mất người là mất luôn chợ búa. Tới năm 1600, Hà Lan đã có $4.270 mỗi người, còn Tây Ban Nha $1.295 (Maddison 2023). Anh bứt lên sau 1650.'),
      p('Đây là **cuộc tách tốp nhỏ**. Bắc Ý từng khá lên sau dịch rồi trôi dần về mức cũ, đúng như Malthus dự đoán. Tây Bắc Âu thì giữ được phần đã lên và đi tiếp. Vì sao? Các lời giải thích đang được cân nhắc:'),
      list('Buôn bán biển xa làm thành phố lớn lên, kéo người khỏi ruộng', 'Nghị viện kìm được tay vua, thương nhân yên tâm bỏ vốn', 'Cưới muộn giữ dân số tăng chậm', 'Than bùn rồi than đá thay củi, đỡ tranh đất với lúa'),
      p('Chưa có lời nào một mình đủ sức. Điều chắc hơn là thứ tự thời gian: nước Anh **đã khá giả** trước khi có máy hơi nước trong nhà máy.'),
    ] },
  ],
  quiz: [
    num('Mô hình y = 20 / √N. Dân từ 4 triệu còn 2,56 triệu sau dịch. Mỗi người có bao nhiêu bao lúa?', income(20, 2.56), 'bao', '√2,56 = 1,6. 20 / 1,6 = 12,5, tăng từ 10.'),
    num('Ở câu chuyện trên, với y = 12,5 bao, mỗi năm trên 1.000 dân có 20 + 2y ca sinh và 50 − y ca tử. Dân số tăng bao nhiêu %? (2 chữ số lẻ)', (birth(12.5) - death(12.5)) / 10, '%', 'Sinh 45, tử 37,5, dư 7,5 trên 1.000 = 0,75%.', 0.01),
    dir('Một trận dịch giết 40% dân nhưng không phá ruộng, thợ được tự do đổi chủ. Vài chục năm sau, so với trước dịch?', [['Lương thực tế của thợ', 'up'], ['Tiền thuê đất', 'down'], ['Tổng sản lượng', 'down']], 'Người thành hiếm nên được giá, đất thành thừa nên mất giá. Tổng sản lượng giảm vì ít người làm, nhưng giảm ít hơn dân số.'),
    mcq('Sau dịch, lương ở Tây Âu lên còn nông dân nhiều vùng Đông Âu bị trói vào đất. Bài học kinh tế là gì?', 'Thiếu người chỉ nâng lương khi người làm có quyền bỏ đi', ['Thiếu người luôn luôn nâng lương, sớm hay muộn', 'Dịch bệnh ở Đông Âu không làm giảm dân số', 'Nông dân Đông Âu không muốn nhận lương cao hơn'], 'Cạnh tranh giữa các chủ mới đẩy lương lên. Nếu các chủ bắt tay nhau cấm đi, sức ép đó mất.'),
    mcq('Quy chế Người lao động 1351 của Anh là một ví dụ của khái niệm nào trong Vi mô 1?', 'Giá trần, áp vào tiền lương', ['Giá sàn, áp vào tiền lương', 'Thuế đánh vào người lao động', 'Trợ cấp cho người thuê thợ'], 'Luật cấm trả lương **cao hơn** mức cũ, nên là trần. Hậu quả quen thuộc: thiếu thợ, và chủ lén trả thêm.'),
    mcq('Hai năm đầu sau dịch, lương thực tế ở Anh giảm khoảng 20% dù người làm hiếm đi. Vì sao?', 'Chợ búa và mùa màng rối loạn, giá hàng tăng nhanh hơn lương', ['Vì người còn sống làm việc kém hơn người đã chết trong dịch', 'Vì vua tịch thu toàn bộ tiền lương của thợ để trả nợ', 'Vì đất đai bị nhiễm bệnh nên không trồng trọt được nữa'], 'Lương thực tế = lương chia giá. Lương ghi trên giấy có lên, nhưng giá lên nhanh hơn trong lúc hỗn loạn.'),
    multi('Đâu là nét của "kiểu hôn nhân châu Âu"?', ['Phụ nữ cưới lần đầu ở giữa tuổi hai mươi trở lên', 'Vợ chồng trẻ lập nhà riêng'], ['Con trai cả cưới sớm và ở chung với cha mẹ', 'Gần như mọi phụ nữ đều lấy chồng'], 'Nét thứ ba là một phần đáng kể không cưới bao giờ, ngược hẳn với hai câu sai.'),
    mcq('Dennison và Ogilvie bác lời giải thích "giàu nhờ cưới muộn" bằng cách nào?', 'Chỉ ra nơi cưới muộn nhất lại tăng trưởng chậm', ['Chứng minh rằng ở Anh phụ nữ cưới rất sớm', 'Chứng minh rằng số liệu hôn nhân đều là bịa', 'Chỉ ra rằng Hà Lan chưa từng tăng trưởng'], 'Nếu cưới muộn là nguyên nhân thì nơi có nó đậm nhất phải tăng nhanh nhất. Vùng nói tiếng Đức và Scandinavia thì không.'),
    num('Năm 1600: Hà Lan $4.270, Tây Ban Nha $1.295 mỗi người. Hà Lan gấp mấy lần? (làm tròn 1 chữ số)', 4270 / 1295, 'lần', '4.270 / 1.295 ≈ 3,3. Ba thế kỷ trước đó hai nơi còn gần ngang nhau.', 0.05),
    num('Anh có $1.446 mỗi người năm 1650 và $2.412 năm 1700 (Maddison 2023). Tăng tất cả bao nhiêu %? (làm tròn tới hàng đơn vị)', (2412 / 1446 - 1) * 100, '%', '2.412 / 1.446 ≈ 1,67. Năm 1650 vừa qua nội chiến nên điểm đầu thấp: đừng chọn mốc này để khoe.', 1),
    mcq('Lương thực tế ở Bắc Ý và ở Anh đều lên sau dịch. Vài thế kỷ sau, khi dân số đã hồi, hai nơi khác nhau ở đâu?', 'Bắc Ý cứ tụt dần, Anh từ thế kỷ 17 lại đi lên', ['Anh cứ tụt dần, Bắc Ý từ thế kỷ 17 lại đi lên', 'Cả hai nơi đều tụt về mức trước dịch rồi đứng yên', 'Cả hai nơi đều tiếp tục giàu lên nhanh như nhau'], 'Tụt về là chuyện mô hình Malthus dự đoán. Đi lên trở lại dù dân đông mới là điều cần giải thích.'),
  ],
  study: { title: 'Lãnh chúa Edmund mất một nửa tá điền', story: 'Năm 1350 (số giả định). Trước dịch, trang trại của Edmund có 100 tá điền, mỗi người làm ra 12 bao, giữ lại 8, nộp 4. Dịch giết 50 người. Nay mỗi người còn lại có nhiều ruộng hơn, làm ra 16 bao.', steps: [
    num('Trước dịch Edmund thu bao nhiêu bao?', 100 * 4, 'bao', '100 × 4.'),
    num('Sau dịch, nếu tá điền vẫn chỉ được giữ 8 bao, Edmund thu bao nhiêu?', 50 * 8, 'bao', 'Mỗi người nộp 16 − 8 = 8, nhân 50 = 400. Ông không mất gì, nếu giữ được mức cũ.'),
    mcq('Lãnh chúa bên cạnh cũng thiếu người và mời: "Sang đây được giữ 11 bao." Tá điền được đi tự do thì Edmund phải làm gì?', 'Cho giữ ít nhất khoảng 11 bao, nếu không họ đi hết', ['Giữ nguyên 8 bao vì đó là mức theo tục lệ lâu đời', 'Hạ xuống 6 bao để bù lại số người đã chết vì dịch', 'Cho giữ cả 16 bao vì ông chẳng còn lựa chọn nào khác'], 'Cạnh tranh giữa các chủ kéo phần của tá điền lên, nhưng không cần lên tới toàn bộ 16.'),
    num('Nếu phải cho giữ 11 bao, Edmund thu được bao nhiêu?', 50 * 5, 'bao', '(16 − 11) × 50 = 250, giảm 150 so với trước dịch.'),
    mcq('Các lãnh chúa trong vùng họp lại, thề không nhận tá điền của nhau và nhờ vua ra luật cấm đi. Điều gì khiến lời thề này dễ vỡ?', 'Mỗi người đều có lợi nếu lén mời thêm tá điền', ['Tá điền không thích ruộng của lãnh chúa khác', 'Vua luôn đứng về phía người nông dân nghèo', 'Ruộng đất bỏ hoang không còn giá trị gì nữa'], 'Giống các-ten trong Vi mô 1: cùng giữ lời thì cùng lợi, nhưng ai cũng muốn phá riêng. Nơi luật siết được thì lời thề đứng vững.'),
  ] },
  terms: [
    ['Cái Chết Đen', 'Black Death', 'Trận dịch hạch 1347–1352, giết khoảng 30–50% dân châu Âu.'],
    ['Nông nô', 'Serf', 'Nông dân bị buộc ở lại đất của chủ, phải làm hoặc nộp cho chủ.'],
    ['Kiểu hôn nhân châu Âu', 'European marriage pattern', 'Phụ nữ cưới muộn, nhiều người không cưới, vợ chồng trẻ ở riêng.'],
    ['Cuộc tách tốp nhỏ', 'Little Divergence', 'Hà Lan và Anh bỏ xa phần còn lại của châu Âu, khoảng 1500–1800.'],
    ['Quy chế Người lao động', 'Statute of Labourers', 'Luật Anh năm 1351, cấm lương cao hơn mức trước dịch.'],
  ],
});
