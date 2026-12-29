import { defineModule, ex, flow, lab, list, mcq, multi, num, p, table, warn } from '../../dsl';

export default defineModule({
  id: 4, title: 'Vì sao châu Âu mà không phải Trung Quốc', refs: 'Pomeranz (2000), The Great Divergence · Broadberry, Guan và Li (2018, 2021) · Allen và cộng sự (2011) · CORE Econ: mục 2.9, 2.12',
  goal: 'Theo được cuộc tranh luận về cuộc tách tốp lớn: ai nói gì, dựa vào bằng chứng nào.',
  lessons: [
    { title: 'Ai giàu hơn, và từ lúc nào', idea: 'Một nghìn năm trước, Trung Quốc không thua gì nước Anh. Câu hỏi là lúc nào thì bị bỏ xa.', blocks: [
      p('Thời Tống, Trung Quốc đã có tiền giấy, thuốc súng, in ấn, thành phố lớn. Đây là số của Maddison Project 2023 (đô la quốc tế 2011):'),
      table(['Năm', 'Trung Quốc', 'Anh', 'Anh gấp mấy lần'], ['1000', '$1.225', '$1.151', '0,9'], ['1500', '$1.207', '$1.697', '1,4'], ['1700', '$1.543', '$2.412', '1,6'], ['1800', '$926', '$3.343', '3,6'], ['1900', '$972', '$7.594', '7,8']),
      p('**Cuộc tách tốp lớn** là quãng khoảng cách ấy toác ra. Nhìn bảng, có hai việc cùng xảy ra sau 1700: Anh đi lên, và thu nhập mỗi người của Trung Quốc **đi xuống** trong lúc dân số nước này tăng rất nhanh. Giảm nhiều tới đâu thì còn cãi, vì số dân và diện tích ruộng thời đó rất khó đếm.'),
      p('Chuyện này rất giống chương 2: nhà Thanh giữ được hoà bình, có giống cây mới từ châu Mỹ như ngô và khoai lang, và phần lớn thành quả biến thành thêm người.'),
    ] },
    { title: 'So nước với nước là chưa công bằng', idea: 'Trung Quốc rộng như cả châu Âu. Hãy so vùng giàu nhất với vùng giàu nhất.', blocks: [
      ex('Lấy trung bình cả Trung Quốc so với Hà Lan cũng giống lấy trung bình cả châu Âu so với châu thổ Dương Tử. Năm 1700, Trung Quốc có 138 triệu dân, Hà Lan chưa tới 2 triệu.'),
      p('Vùng giàu nhất Trung Quốc là **châu thổ Dương Tử**: đồng ruộng dày, kênh rạch chằng chịt, dệt lụa và bông khắp làng. Giữa thế kỷ 19, các nhà nghiên cứu ước lượng vùng này giàu hơn trung bình cả nước chừng **75%**.'),
      lab('yangzi'),
      p('So đúng vùng thì năm 1700 còn sát nút. Tới 1800 thì không cách nào kéo cho bằng được nữa. Mốc năm vì thế quan trọng: nó cho biết phải tìm nguyên nhân ở thời nào.'),
      warn('Mức hơn 75% là của giữa thế kỷ 19. Đem áp cho 1500 hay 1700 là một giả định, không phải số đo.'),
    ] },
    { title: 'Pomeranz: may mắn về than và châu Mỹ', idea: 'Hai nơi cùng kẹt đất. Châu Âu thoát nhờ than gần nhà và đất đai ở bên kia đại dương.', blocks: [
      p('Kenneth Pomeranz (2000) làm đảo lộn cuộc tranh luận. Ông nói: tới tận khoảng 1800, châu thổ Dương Tử vẫn ngang vùng giàu nhất châu Âu về ăn, mặc, chợ búa. Cả hai đều sắp hết đất để trồng lúa, lấy củi, lấy sợi.'),
      flow(['alert', 'Cả hai kẹt đất'], ['smoke', 'Anh có than', 'gần nhà máy, gần cảng'], ['ship', 'Châu Mỹ gửi sang', 'đường, bông, gỗ'], ['up', 'Anh thoát'] ),
      ex('Ông tính: muốn tự trồng để thay lượng calo từ **đường** của Tây Ấn, nước Anh phải dành 11–15% đất trồng trọt. Muốn nuôi cừu lấy len thay **bông** Bắc Mỹ thì cần nhiều đất hơn toàn bộ ruộng và đồng cỏ của Anh.'),
      p('Ông gọi đó là **ruộng ma**: đất không có trên bản đồ nước Anh nhưng đang nuôi nước Anh. Phần lớn ruộng ấy do người bị bắt làm nô lệ cày cấy, trên đất lấy của người bản địa (chương 10).'),
      p('Nói gọn: theo ông, châu Âu không giỏi hơn từ trước. Nó gặp may về địa chất và địa lý, cộng với bạo lực ở thuộc địa.'),
    ] },
    { title: 'Bên phản biện nói gì', idea: 'Số liệu mới đẩy mốc tách tốp về khoảng 1700, sớm hơn Pomeranz nghĩ.', blocks: [
      table(['Bằng chứng', 'Ai', 'Kết quả'], ['GDP mỗi người', 'Broadberry, Guan, Li (2018, 2021)', 'Vùng dẫn đầu Trung Quốc thua hẳn châu Âu sau 1700'], ['Lương thực tế của thợ', 'Allen và cộng sự (2011)', 'Thế kỷ 18, thợ Bắc Kinh, Quảng Châu, Tô Châu sống kém xa thợ London, Amsterdam'], ['Giá than', 'Clark và Jacks', 'Thiếu than thì nước Anh thiệt ít, vì có thứ thay thế']),
      p('Pomeranz sau này cũng nhận rằng mốc 1800 có lẽ hơi muộn. Peter Solar thì cho là khoảng cách còn mở ra sớm hơn cả 1700. Nhóm Broadberry trả lời: với sai số của số liệu xưa, chỉ dám nói Trung Quốc **tụt lại dứt khoát sau 1700**.'),
      p('Ấn Độ cũng có cuộc cãi giống vậy. Prasannan Parthasarathi cho rằng thế kỷ 18, tiền công ở nam Ấn Độ mua được lượng gạo ngang lượng lúa mì mà thợ Anh mua được. Stephen Broadberry và Bishnupriya Gupta phản bác: khoảng cách đã mở ra rõ từ trước 1800.'),
      p('Chỗ còn lại của Pomeranz vẫn rất vững: phải so vùng với vùng, và không được kể chuyện châu Âu như thể châu Mỹ không tồn tại.'),
      warn('Nếu tách tốp bắt đầu quanh 1700 thì nhà máy hơi nước (sau 1780) không thể là nguyên nhân **đầu tiên**. Kết quả không thể đến trước nguyên nhân.'),
    ] },
    { title: 'Nhà nước, ý tưởng và luật chơi', idea: 'Ngoài đất và than, còn ba lời giải thích về cách người ta tổ chức và suy nghĩ.', blocks: [
      list('**Nhiều nước nhỏ đua nhau.** Châu Âu chia thành nhiều nước kèn cựa nhau. Nhà tư tưởng bị vua này đuổi thì sang vua khác. Joel Mokyr cho rằng nhờ thế mà ý tưởng lạ sống sót.', '**Khoa học làm việc với tay nghề.** Justin Lin nói: khi phát minh đến từ thợ mày mò, nước đông dân như Trung Quốc có lợi. Khi nó đến từ thí nghiệm có phương pháp, đông người không còn đủ.', '**Quan hệ ruộng đất.** Robert Brenner: tá điền Anh phải đấu giá thuê đất nên phải làm giỏi hơn. Nông dân Dương Tử có đất chắc chắn trong tay nên không bị ép như vậy.'),
      p('David Landes từng nói mạnh hơn: nhà nước Trung Quốc quá to, văn hoá thích ổn định hơn đổi mới. Nhiều người phản đối cách nói đó. Cùng nền văn hoá ấy đã dẫn đầu thế giới thời Tống, và đã tăng trưởng rất nhanh sau 1978. Thứ **ít đổi** khó giải thích được thứ **đổi nhiều**.'),
      ex('Phép thử đơn giản cho mọi lời giải thích: nó có khác nhau giữa hai nơi không? Nó có thay đổi **trước** lúc tách tốp không? Nó có giải thích được cả Hà Lan lẫn Nhật Bản không?'),
      p('Tới giờ chưa có người thắng chung cuộc. Phần lớn nhà nghiên cứu chấp nhận nhiều nguyên nhân cùng lúc, và cãi nhau về **tỉ trọng** của từng cái.'),
    ] },
  ],
  quiz: [
    num('Năm 1800: Anh $3.343, Trung Quốc $926 mỗi người (Maddison 2023). Anh gấp mấy lần? (làm tròn 1 chữ số)', 3343 / 926, 'lần', '3.343 / 926 ≈ 3,6.', 0.05),
    num('Năm 1700 trung bình Trung Quốc là $1.543. Giả sử châu thổ Dương Tử hơn trung bình 75%. Vùng này có bao nhiêu $? (làm tròn tới hàng đơn vị)', 1543 * 1.75, '$', '1.543 × 1,75 ≈ 2.700, nhỉnh hơn nước Anh cùng năm ($2.412).', 2),
    num('Vẫn giả định hơn 75%. Năm 1800 trung bình Trung Quốc còn $926, Anh $3.343. Châu thổ Dương Tử bằng bao nhiêu % nước Anh? (làm tròn tới hàng đơn vị)', (100 * 926 * 1.75) / 3343, '%', '926 × 1,75 ≈ 1.621. 1.621 / 3.343 ≈ 48%.', 1),
    mcq('Vì sao so "Trung Quốc với Hà Lan" dễ gây hiểu lầm?', 'Vì một bên là trung bình của cả vùng rộng, một bên là góc giàu nhất', ['Vì Hà Lan không có số liệu nào từ trước thế kỷ 19', 'Vì hai nước chưa từng buôn bán với nhau trước 1800', 'Vì người Hà Lan và người Trung Quốc ăn uống khác nhau quá nhiều'], 'Trung bình của vùng rộng luôn trộn cả nơi nghèo. Hãy so vùng dẫn đầu với vùng dẫn đầu.'),
    mcq('"Ruộng ma" trong lời Pomeranz là gì?', 'Đất ở nơi khác đang làm ra đồ ăn và sợi cho nước Anh', ['Đất ở Anh bị bỏ hoang sau khi dịch hạch đi qua', 'Đất có ghi trong sổ thuế nhưng không hề tồn tại', 'Đất của người bản địa được trả lại sau độc lập'], 'Đường và bông nhập về tiết kiệm cho Anh rất nhiều đất. Nếu tự làm lấy, Anh không đủ chỗ.'),
    multi('Theo Pomeranz, hai thứ nào giúp nước Anh thoát cảnh thiếu đất?', ['Mỏ than nằm ở chỗ thuận tiện', 'Sản phẩm từ các vùng đất ở châu Mỹ'], ['Chợ búa tự do hơn hẳn Trung Quốc', 'Người dân siêng năng hơn châu thổ Dương Tử'], 'Ông cho rằng chợ búa và sự siêng năng ở châu thổ Dương Tử không kém gì Anh. Khác nhau là than và châu Mỹ.'),
    mcq('Bằng chứng mới cho thấy tách tốp bắt đầu khoảng 1700. Điều đó làm yếu lời giải thích nào nhất?', 'Tách tốp bắt đầu nhờ nhà máy chạy hơi nước', ['Tách tốp bắt đầu nhờ buôn bán đường biển xa', 'Tách tốp bắt đầu nhờ thể chế có từ thế kỷ 17', 'Tách tốp bắt đầu nhờ cuộc cách mạng khoa học'], 'Nhà máy hơi nước lan ra sau 1780, tức là đến sau. Ba thứ kia đều có từ trước 1700.'),
    mcq('Lời "Trung Quốc tụt lại vì văn hoá ngàn đời không thích đổi mới" vướng câu hỏi nào?', 'Vậy sao họ từng dẫn đầu và sau này lại tăng rất nhanh?', ['Vậy sao Trung Quốc lại đông dân hơn hẳn nước Anh?', 'Vậy sao người Anh lại uống trà của Trung Quốc?', 'Vậy sao Trung Quốc lại không có số liệu GDP?'], 'Một nguyên nhân gần như không đổi thì khó giải thích kết quả lúc dẫn đầu, lúc tụt lại, lúc bứt lên.'),
    num('Thu nhập mỗi người của Trung Quốc từ $1.543 (1700) xuống $926 (1800). Giảm bao nhiêu %? (làm tròn tới hàng đơn vị)', (1 - 926 / 1543) * 100, '%', '926 / 1.543 ≈ 0,60. Mất khoảng 40% trong một thế kỷ mà dân số tăng rất nhanh.', 1),
    mcq('Theo Justin Lin, vì sao đông dân thôi là lợi thế khi khoa học thí nghiệm ra đời?', 'Vì phát minh không còn dựa vào số lần thợ tình cờ mò ra', ['Vì nước đông dân không đủ tiền để mở trường học', 'Vì khoa học thí nghiệm chỉ làm được ở nước nhỏ', 'Vì người đông thì không ai chịu nghe ý tưởng của ai'], 'Mò mẫm thì càng đông càng dễ trúng. Thí nghiệm có phương pháp thì một nhóm nhỏ thử được nhiều hơn cả triệu lần tình cờ.'),
    num('Pomeranz: thay đường nhập bằng lương thực tự trồng cần 11–15% đất trồng trọt nước Anh. Giả sử Anh có 10 triệu héc-ta đất trồng. Lấy mức giữa 13%, cần bao nhiêu triệu héc-ta?', 10 * 0.13, 'triệu ha', '10 × 0,13 = 1,3 triệu héc-ta. (10 triệu là số giả định cho dễ tính.)', 0.01),
  ],
  study: { title: 'Bốn lời giải thích ra toà', story: 'Bạn chấm một bài luận về cuộc tách tốp lớn. Bài luận nêu bốn nguyên nhân: (1) than đá nằm gần nơi cần, (2) thuộc địa ở châu Mỹ, (3) nhà máy hơi nước, (4) nhiều nước cạnh tranh nhau. Coi mốc tách tốp là quanh năm 1700, và nhớ rằng Hà Lan giàu lên từ trước 1600.', steps: [
    mcq('Nguyên nhân nào bị loại ngay vì đến **sau** kết quả?', 'Nhà máy hơi nước', ['Than đá nằm gần', 'Thuộc địa ở châu Mỹ', 'Nhiều nước cạnh tranh'], 'Nó lan ra từ cuối thế kỷ 18. Nó giải thích được vì sao khoảng cách **rộng thêm**, không phải vì sao bắt đầu.'),
    mcq('Bài luận viết: "Tây Ban Nha có thuộc địa lớn nhất châu Mỹ." Câu này gây khó cho nguyên nhân nào?', 'Thuộc địa ở châu Mỹ, vì có thuộc địa mà vẫn nghèo đi', ['Than đá nằm gần, vì Tây Ban Nha có nhiều than hơn', 'Nhà máy hơi nước, vì Tây Ban Nha dùng nó trước Anh', 'Nhiều nước cạnh tranh, vì Tây Ban Nha là một đế quốc'], 'Có thuộc địa là chưa đủ. Câu trả lời khéo hơn: thuộc địa chỉ có ích khi trong nước đã có công nghiệp và thương nhân mạnh.'),
    num('Thu nhập Tây Ban Nha: $1.625 năm 1550, $1.009 năm 1650. Giảm bao nhiêu %? (làm tròn tới hàng đơn vị)', (1 - 1009 / 1625) * 100, '%', '1.009 / 1.625 ≈ 0,62. Giảm 38% ngay lúc bạc châu Mỹ chảy về.', 1),
    mcq('Cách nào kiểm được nguyên nhân (4) "nhiều nước cạnh tranh"?', 'Tìm nơi khác cũng chia nhiều nước nhỏ, xem có giàu lên không', ['Hỏi xem ngày nay châu Âu có còn chia nhiều nước hay không', 'Đếm số nhà khoa học nổi tiếng sống ở nước Anh năm 1700', 'Xem người Anh năm 1700 có nghĩ mình đang cạnh tranh không'], 'Ấn Độ hay Đông Nam Á cũng từng chia nhiều nước. Nếu ở đó không giàu lên thì phải nói thêm điều kiện gì đi kèm.'),
    mcq('Câu kết nào trung thực nhất với bằng chứng hiện có?', 'Nhiều nguyên nhân cùng góp, tỉ trọng từng cái còn đang cãi', ['Đã chứng minh xong: than đá là nguyên nhân duy nhất', 'Đã chứng minh xong: văn hoá quyết định tất cả từ đầu', 'Không biết được gì cả, nên mọi lời giải thích đều ngang nhau'], 'Chưa ngã ngũ không có nghĩa là hoà. Có lời đã bị số liệu bác, có lời vẫn đứng vững.'),
  ] },
  terms: [
    ['Cuộc tách tốp lớn', 'Great Divergence', 'Quãng Tây Âu bỏ xa Trung Quốc và phần lớn thế giới về thu nhập.'],
    ['Châu thổ Dương Tử', 'Yangzi Delta', 'Vùng giàu nhất Trung Quốc thời Minh – Thanh, quanh Tô Châu, Thượng Hải ngày nay.'],
    ['Ruộng ma', 'Ghost acreage', 'Đất ở nơi khác làm ra thứ mà nước nhập khỏi phải tự trồng.'],
    ['Trường phái California', 'California School', 'Nhóm sử gia cho rằng tới gần 1800 vùng giàu nhất châu Á vẫn ngang châu Âu.'],
    ['Vùng dẫn đầu', 'Leading region', 'Góc giàu nhất của một nước, dùng để so sánh cho công bằng.'],
  ],
});
