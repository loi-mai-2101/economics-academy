import { bars, defineModule, dir, ex, flow, lab, list, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { learn, rate } from './model';

export default defineModule({
  id: 13, title: 'Hôm nay, và lịch sử dạy được gì', refs: 'World Inequality Report 2022 · Our World in Data: CO₂ emissions, Cheap renewables, Fertility · Maddison Project Database 2023 · CORE Econ: mục 1.3, 2.11',
  goal: 'Nhìn chuyện hôm nay bằng con mắt dài hạn, và biết lịch sử không trả lời được gì.',
  lessons: [
    { title: 'Nước giàu tăng chậm lại', idea: 'Năm mươi năm qua nước giàu tăng chậm dần. Có thể vì hết việc dễ, có thể vì ta đo sót.', blocks: [
      bars('GDP mỗi người của Mỹ tăng mỗi năm', '%', [['1870–1913', 1.75], ['1950–1973', 2.45], ['1973–2000', 2.04], ['2000–2018', 1.06]]),
      p('Nước Anh cũng vậy: 2,4% giai đoạn 1950–1973, 0,65% giai đoạn 2008–2018 (Maddison 2023).'),
      list('**Hết quả ở cành thấp.** Robert Gordon: nước máy, điện, kháng sinh, ô tô chỉ phát minh được một lần. Điện thoại thông minh không bằng.', '**Ý tưởng khó tìm hơn.** Cần ngày càng nhiều nhà nghiên cứu để giữ cùng một tốc độ (xem Vĩ mô 2, chương 4).', '**Già đi, học vấn đã cao.** Phần tăng nhờ thêm người đi học, thêm phụ nữ đi làm đã dùng gần hết.', '**Đợi thêm chút nữa.** Giống điện năm 1900: máy tính và trí tuệ nhân tạo cần nhiều năm để người ta xếp lại cách làm việc.'),
      warn('"Chậm" ở đây vẫn nhanh gấp nhiều lần mọi thời trước 1800. Và 1% một năm vẫn gấp đôi thu nhập trong 70 năm.'),
    ] },
    { title: 'Giữa các nước, trong từng nước', idea: 'Khoảng cách giữa các nước đang hẹp lại. Khoảng cách trong từng nước, tính chung, thì rộng ra.', blocks: [
      p('Theo World Inequality Report 2022, hai mươi năm qua:'),
      table(['So cái gì', 'Trước', 'Nay'], ['10% nước giàu nhất với 50% nước nghèo nhất', 'Khoảng 50 lần', 'Dưới 40 lần'], ['10% người giàu nhất với 50% người nghèo nhất **trong một nước**', '8,5 lần', '15 lần']),
      lab('unequal'),
      p('Tính cả thế giới năm 2021, 10% người giàu nhất nhận 52% thu nhập, nửa nghèo hơn nhận 8,5%.'),
      p('Nhìn dài hơn: thời 1820 nghèo giàu chủ yếu do bạn thuộc tầng lớp nào. Tới 1950 chủ yếu do bạn sinh ra ở **nước nào**. Giờ đang quay lại một phần, nhờ châu Á khá lên. Branko Milanovic chia lịch sử hai trăm năm đó thành ba thời như vậy.'),
      warn('Bất bình đẳng giảm giữa các nước không an ủi được người mất việc ở nước giàu. Hai chuyện cùng đúng, và cùng ảnh hưởng tới lá phiếu.'),
    ] },
    { title: 'Hoá đơn của than', idea: 'Thứ đưa ta ra khỏi bẫy Malthus cũng đang làm nóng trái đất. Ai đốt trước và ai chịu nặng không phải cùng một người.', blocks: [
      bars('Phần trong tổng CO₂ đã thải từ 1750 tới 2024', '%', [['Mỹ', 23.5], ['28 nước châu Âu (EU và Anh)', 20.6], ['Trung Quốc', 15.5]]),
      p('Phần của Trung Quốc đang tăng nhanh: tính tới 2017 mới là 13%. Cả châu Phi cộng lại chỉ khoảng 3%. Tới năm 1882, riêng nước Anh đã chiếm hơn nửa số CO₂ mà loài người từng thải (Our World in Data).'),
      p('Vậy có phải chọn giữa giàu và sạch? Trước kia thu nhập và khí thải đi đôi. Nay nhiều nước như Anh, Pháp, Đức, Thuỵ Điển, Đan Mạch có GDP tăng mà khí thải mỗi người giảm. Đó là **tách rời**. Câu hỏi còn lại là có đủ nhanh không.'),
      steps('Vì sao nhiều người lạc quan về mặt trời? Giá tấm pin năm 1976 khoảng $106 mỗi watt.', 'Mỗi lần tổng sản lượng từng làm ra gấp đôi, giá giảm khoảng 20%.', 'Sau 10 lần gấp đôi: 106 × 0,8¹⁰ ≈ **$11,4**.', 'Sau 25 lần: 106 × 0,8²⁵ ≈ **$0,40**, sát con số thật $0,38.'),
      lab('learn'),
      p('Đây là chuyện Allen kể ở chương 6, đổi vai. Lúc đầu máy dở, chỉ có lời nhờ được trợ giá ở vài nước. Càng làm nhiều càng tốt lên, rồi lan ra khắp nơi.'),
    ] },
    { title: 'Lịch sử nói được gì', idea: 'Lịch sử không cho công thức. Nó cho danh sách những thứ đã từng đánh lừa người ta.', blocks: [
      table(['Lịch sử khá chắc rằng', 'Lịch sử chưa trả lời được'], ['Tăng trưởng đều là chuyện mới, không phải luật trời', 'Nguyên nhân nào nặng nhất trong việc nước Anh đi trước'], ['Nước nghèo có thể đuổi kịp trong một đời người', 'Làm sao để một nước cụ thể làm được điều đó'], ['Luật chơi quan trọng, và dấu vết rất dai', 'Đổi luật chơi cho tốt lên bằng cách nào'], ['Tăng trưởng tạo ra người thua, đôi khi qua mấy thế hệ', 'Trí tuệ nhân tạo sẽ giống điện hay giống máy dệt']),
      p('Vì sao khó hơn? Chỉ có một dòng lịch sử. Không thể chạy lại thế kỷ 18 mà bỏ than đi. Nên nhà nghiên cứu phải tìm **ranh giới, cú sốc, vùng giống nhau** để so, như Dell, Banerjee, Nunn đã làm.'),
      warn('Cẩn thận với bài học rút từ **một** nước thành công. Người ta từng khuyên cả thế giới học Liên Xô (thập niên 1950), rồi Nhật (thập niên 1980).'),
    ] },
    { title: 'Năm câu hỏi mang theo', idea: 'Gặp một câu "nước X giàu nhờ Y", hãy hỏi năm câu này trước khi tin.', blocks: [
      flow(['data', 'Số ở đâu ra?', 'đo hay đoán'], ['clock', 'Y có trước không?'], ['world', 'Nơi khác có Y thì sao?'], ['scale', 'So với cái gì?'], ['people', 'Ai được, ai mất?']),
      ex('"Nước Anh giàu nhờ hơi nước." Có trước không? Anh đã vượt lên từ 1700, máy hơi nước lan ra sau 1780: **không**. Nó giải thích được vì sao không dừng lại, không giải thích được lúc bắt đầu.'),
      ex('"Hàn Quốc giàu nhờ văn hoá Nho giáo." Nơi khác có thì sao? Triều Tiên cùng văn hoá ấy, và chính Hàn Quốc năm 1960 còn nghèo hơn Ghana: **không đủ**.'),
      p('Bạn đã có đủ đồ nghề để đọc một nghiên cứu lịch sử kinh tế: biết đọc con số cũ, biết mô hình Malthus và Solow, biết soi biến công cụ, và biết hỏi "nếu không thì sao". Phần còn lại là đọc nhiều và giữ thói quen nghi ngờ vừa phải.'),
    ] },
  ],
  quiz: [
    num('Mỹ có $45.886 mỗi người năm 2000, $55.455 năm 2018 (Maddison). Trung bình mỗi năm tăng bao nhiêu %? (làm tròn 2 chữ số)', rate(45886, 55455, 18), '%', '(55.455 / 45.886)^(1/18) − 1 ≈ 1,06%.', 0.02),
    num('Nếu nước Mỹ giữ được 2,04% một năm trong 18 năm đó thì năm 2018 thu nhập là bao nhiêu $? (từ $45.886, làm tròn tới hàng trăm)', 45886 * 1.0204 ** 18, '$', '45.886 × 1,0204^18 ≈ 66.000. Chậm lại một điểm trong 18 năm là mất khoảng $10.500 mỗi người mỗi năm.', 150),
    mcq('Robert Gordon cho rằng tăng trưởng chậm lại vì sao?', 'Những phát minh lớn nhất chỉ làm được một lần', ['Người ta không còn muốn phát minh ra thứ mới', 'Nhà nước đánh thuế quá cao lên các hãng công nghệ', 'Dân số các nước giàu tăng nhanh hơn trước nhiều'], 'Có nước máy rồi thì không có lần thứ hai. Người phản bác nhắc chuyện điện: phần lời lớn đến muộn hàng chục năm.'),
    mcq('Khoảng cách **giữa** các nước giảm, khoảng cách **trong** từng nước tăng. Bất bình đẳng toàn cầu tính theo người sẽ ra sao?', 'Có thể tăng hoặc giảm, tuỳ bên nào mạnh hơn', ['Chắc chắn giảm, vì các nước nghèo đang khá lên', 'Chắc chắn tăng, vì người giàu ở đâu cũng giàu thêm', 'Không đổi, vì hai điều đó luôn triệt tiêu hết nhau'], 'Hai lực ngược chiều. Phải đo mới biết. Mấy chục năm qua lực thứ nhất mạnh hơn theo ước lượng của Milanovic.'),
    num('Trong thế giới hai nước ở đồ thị, nước giàu gấp 9 lần nước nghèo, và trong mỗi nước nửa giàu gấp 4 lần nửa nghèo. Nhóm cao nhất gấp nhóm thấp nhất mấy lần?', 9 * 4, 'lần', '9 × 4 = 36. Hai khoảng cách nhân với nhau.'),
    num('Giá pin mặt trời $106 mỗi watt, giảm 20% mỗi lần sản lượng cộng dồn gấp đôi. Sau 5 lần gấp đôi giá là bao nhiêu $? (làm tròn 1 chữ số)', learn(106, 20, 5), '$', '106 × 0,8⁵ = 106 × 0,32768 ≈ 34,7.', 0.1),
    dir('Một nước "tách rời" được tăng trưởng khỏi khí thải thì các thứ sau đi hướng nào?', [['GDP', 'up'], ['Khí thải', 'down']], 'Nếu khí thải chỉ tăng chậm hơn GDP thì gọi là tách rời một phần. Cũng cần kiểm tra xem có phải chỉ đẩy nhà máy sang nước khác không.'),
    mcq('Vì sao so khí thải theo **tổng cộng dồn** lại khác so theo khí thải năm nay?', 'Vì CO₂ ở lại trong không khí hàng trăm năm', ['Vì khí thải ngày xưa độc hơn khí thải ngày nay', 'Vì năm nay chưa có nước nào chịu công bố số liệu', 'Vì tổng cộng dồn chỉ tính những nước còn nghèo'], 'Cái nóng hôm nay là do tổng đã thải. Nước đi trước đốt sớm nên phần cộng dồn lớn, dù năm nay thải ít hơn.'),
    mcq('Lời khuyên "hãy làm y như Hàn Quốc" yếu ở chỗ nào nhất?', 'Chỉ nhìn nước thành công, bỏ qua nước làm giống mà thất bại', ['Hàn Quốc ngày nay thật ra không giàu hơn thời năm 1960', 'Không ai biết được Hàn Quốc đã thực hiện chính sách gì', 'Các nước nghèo không được phép dùng chính sách công nghiệp'], 'Muốn biết một chính sách có ích không, phải nhìn mọi nước đã thử nó.'),
    mcq('"Nước Anh giàu lên trước vì có than." Câu hỏi nào thử được câu này tốt nhất?', 'Nơi khác cũng có nhiều than thì có giàu lên trước không?', ['Người Anh thời đó có biết là mình may mắn hay không?', 'Ngày nay nước Anh còn dùng nhiều than nữa hay không?', 'Than ở nước Anh có màu gì và nằm sâu bao nhiêu mét?'], 'Bỉ, vùng Ruhr, bắc Trung Quốc cũng có than. Than có thể cần thiết mà vẫn chưa đủ.'),
    multi('Điều nào lịch sử **khá chắc**?', ['Trước 1800 không nơi nào tăng trưởng nhanh và đều qua nhiều thế hệ', 'Có nước đi từ nghèo tới giàu trong một đời người'], ['Nước nào có dân chủ thì cũng sẽ giàu lên nhanh', 'Tăng trưởng của nước giàu sẽ sớm trở lại như 1950'], 'Câu về dân chủ là một quy luật chưa được xác lập, câu về mức tăng năm 1950 là dự đoán.'),
    num('Thu nhập tăng 1% một năm. Sau 70 năm (một đời người), thu nhập gấp mấy lần? (làm tròn 1 chữ số)', 1.01 ** 70, 'lần', '1,01^70 ≈ 2,0. Người Anh trung cổ phải đợi hơn 500 năm cho chừng ấy.', 0.05),
  ],
  study: { title: 'Viết một trang cho tổng thống', story: 'Nước Lumen (giả định) có $4.000 mỗi người, tăng 2% một năm. Cố vấn A nói: "Thời 1960–1990 các nước Đông Á tăng 7%. Ta cứ dồn đầu tư như họ là được 7%." Cố vấn B nói: "Nước giàu cũng chỉ tăng 1–2%, ta như thế là ổn."', steps: [
    num('Giữ 2%, sau 35 năm Lumen có bao nhiêu $? (dùng 1,02^35, làm tròn tới hàng đơn vị)', 4000 * 1.02 ** 35, '$', '4.000 × 2,0 ≈ 8.000.', 10),
    num('Nếu đạt 5%, sau 35 năm có bao nhiêu $? (làm tròn tới hàng đơn vị)', 4000 * 1.05 ** 35, '$', '4.000 × 5,516 ≈ 22.064. Ba điểm phần trăm là khác biệt giữa hai loại nước.', 40),
    mcq('Cố vấn B sai ở đâu?', 'Nước nghèo còn chép được nhiều, nên có thể tăng nhanh hơn', ['Nước giàu thật ra đang tăng nhanh hơn 1–2% rất nhiều', 'Nước nghèo thì bao giờ cũng tăng chậm hơn nước giàu', 'Tốc độ tăng trưởng không quan trọng bằng mức thu nhập'], 'Nước giàu phải tự nghĩ ra cái mới. Lumen còn cả một kho công nghệ có sẵn để học.'),
    mcq('Cố vấn A sai ở đâu?', 'Chỉ dồn vốn thì chậm dần, và nhiều nước dồn vốn mà không cất cánh', ['Các nước Đông Á thật ra chưa bao giờ tăng được tới 7% một năm', 'Đầu tư không bao giờ giúp ích gì cho tăng trưởng của nước nghèo', 'Đông Á tăng nhanh hoàn toàn nhờ may mắn nên không học được gì'], 'Đông Á còn có trường học, xuất khẩu, tỉ lệ sinh giảm, và kỷ luật với hãng được giúp.'),
    mcq('Câu mở đầu nào cho trang giấy là trung thực nhất?', '"Đuổi kịp là làm được, đây là những thứ thường đi kèm, và đây là điều ta chưa chắc"', ['"Lịch sử đã chứng minh công thức duy nhất để giàu, và ta chỉ cần làm theo từng bước"', '"Không ai biết vì sao các nước giàu lên, nên mọi kế hoạch đều vô nghĩa như nhau"', '"Số phận kinh tế của Lumen đã do vị trí địa lý và quá khứ quyết định xong cả rồi"'], 'Vừa dùng được, vừa không hứa quá điều bằng chứng cho phép.'),
  ] },
  terms: [
    ['Tăng trưởng chậm lại', 'Growth slowdown', 'Tốc độ tăng của các nước giàu giảm dần từ thập niên 1970.'],
    ['Bất bình đẳng giữa các nước', 'Between-country inequality', 'Phần giàu nghèo do sinh ra ở nước nào.'],
    ['Bất bình đẳng trong nước', 'Within-country inequality', 'Phần giàu nghèo giữa người với người trong cùng một nước.'],
    ['Tách rời', 'Decoupling', 'GDP tăng trong khi khí thải giảm.'],
    ['Tỉ lệ học hỏi', 'Learning rate', 'Giá giảm bao nhiêu % mỗi lần tổng sản lượng từng làm ra gấp đôi.'],
    ['Lệch do chỉ nhìn người thắng', 'Survivorship bias', 'Rút bài học từ kẻ thành công mà quên những kẻ làm giống mà thất bại.'],
  ],
});
