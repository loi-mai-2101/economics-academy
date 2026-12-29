import { defineModule, dir, ex, f, flow, lab, list, mcq, multi, num, p, steps, table, warn } from '../../dsl';
import { popTimes } from './model';

export default defineModule({
  id: 8, title: 'Ít con hơn, học nhiều hơn', refs: 'LSE EH238 (chủ đề “life, inheritance”) · Galor, Unified Growth Theory · Becker, Hornung và Woessmann (2011) · Clark và Cummins (2013), Surnames and Social Mobility · Our World in Data: Demographic transition, Fertility rate',
  goal: 'Hiểu cú quay đầu của tỉ lệ sinh, vì sao nó nuôi tăng trưởng, và cha mẹ truyền lại gì cho con.',
  lessons: [
    { title: 'Hai đường cong của dân số', idea: 'Khi một xã hội khá lên, người ta chết ít đi trước, sinh ít đi sau. Ở giữa là một đợt bùng nổ dân số.', blocks: [
      ex('Ở Thuỵ Điển, tỉ lệ tử bắt đầu giảm khoảng năm 1800. Tỉ lệ sinh thì tới thập niên 1860 mới giảm. Sáu mươi năm ở giữa, dân số cứ thế đông lên.'),
      p('Các nhà dân số gọi đây là **quá độ dân số**. Trước nó: sinh nhiều, chết nhiều. Sau nó: sinh ít, chết ít. Gần như nước nào giàu lên cũng đi qua.'),
      lab('transition'),
      p('Trong mô hình này, hai đường rơi giống hệt nhau, chỉ lệch giờ. Vì thế dân số cuối cùng gấp mấy lần **chỉ tuỳ vào độ trễ**, không tuỳ mỗi đường rơi nhanh hay chậm. Mỗi năm trễ, dân số tăng thêm khoảng 3%.'),
      p('Các nước đi sau quá độ nhanh hơn nhiều. Hàn Quốc từ khoảng 6 con mỗi phụ nữ thập niên 1950 xuống dưới 1 vào năm 2023. Cả thế giới từ 4,9 xuống 2,3 (Our World in Data).'),
    ] },
    { title: 'Nhiều con hay con giỏi', idea: 'Khi học hành đáng tiền hơn, cha mẹ dồn tiền cho ít con hơn.', blocks: [
      p('Theo Malthus, giàu lên thì sinh thêm. Thực tế từ cuối thế kỷ 19 lại ngược hẳn. Gary Becker đưa ra cách nghĩ: cha mẹ không chỉ chọn **bao nhiêu** con mà còn chọn đầu tư cho **mỗi** đứa bao nhiêu.'),
      steps('Nhà Miller có 60 đồng cho con cái. Mỗi con tốn 10 đồng ăn mặc. So hai cách.', 'Không cho đi học: 60 / 10 = **6 con**.', 'Cho mỗi con thêm 5 đồng tiền học: 60 / 15 = **4 con**, nhưng con nào cũng có nghề.', 'Nghề chẳng ai trả thêm tiền thì 6 con hơn. Nghề được trả gấp đôi thì 4 con kia đáng giá bằng 8.'),
      lab('kids'),
      list('Trẻ sống sót nhiều hơn nên không cần sinh "dự phòng".', 'Phụ nữ có việc được trả lương, nên nghỉ ở nhà nuôi con đắt hơn.', 'Trẻ em bị cấm đi làm, phải đi học, nên không còn mang tiền về nhà.', 'Có cách tránh thai, và việc sinh ít trở nên bình thường trong mắt mọi người.'),
      warn('Các lý do này đến gần như cùng lúc. Tách phần của từng cái rất khó, và các nhà nghiên cứu chưa thống nhất.'),
    ] },
    { title: 'Trường học có làm nên cách mạng công nghiệp?', idea: 'Nước Anh dẫn đầu mà học hành chỉ trung bình. Học hành quan trọng hơn ở nước đi sau.', blocks: [
      p('Năm 1840, chỉ khoảng hai phần ba đàn ông và một nửa phụ nữ Anh biết chữ. Hà Lan, Scotland, nhiều vùng nước Đức còn cao hơn, mà công nghiệp hoá sau. Máy sợi thời đầu cần trẻ con khéo tay, không cần người biết đọc.'),
      p('Đi sau thì khác. Phải đọc được bản vẽ, hiểu hoá chất, học lại thứ người khác đã làm. Sascha Becker, Erik Hornung và Ludger Woessmann so 334 huyện của **nước Phổ**: nơi có nhiều trẻ đi học từ năm 1816 thì về sau có nhiều nhà máy hơn. Riêng ngành dệt thì không thấy.'),
      ex('Có người phản biện: huyện nhiều trường có thể cũng là huyện giàu hơn, gần chợ hơn, cai trị tốt hơn. Kinh tế lượng 1 gọi đó là **biến bị bỏ quên**. Nhóm Becker dùng biến công cụ để xử lý, và vẫn có người chưa chịu.'),
      table(['Giai đoạn', 'Tay nghề nào có giá'], ['Khoảng 1760–1830', 'Khéo tay, thợ cơ khí học việc'], ['Khoảng 1870–1914', 'Kỹ sư, hoá học, kế toán, thư ký'], ['Ngày nay', 'Giải quyết việc lạ, làm việc với người và máy']),
    ] },
    { title: 'Một câu chuyện từ đầu tới cuối', idea: 'Oded Galor muốn một mô hình duy nhất giải thích cả nghìn năm đi ngang lẫn lúc cất cánh.', blocks: [
      p('Malthus giải thích được trước 1800. Solow và Romer giải thích được sau 1900. Còn cú chuyển ở giữa? **Lý thuyết tăng trưởng thống nhất** nối hai đầu bằng một vòng tự lớn dần:'),
      flow(['people', 'Dân đông dần', 'nhiều ý tưởng hơn'], ['idea', 'Công nghệ nhanh dần'], ['study', 'Học hành có giá'], ['person', 'Sinh ít, dạy kỹ'], ['up', 'Thu nhập cất cánh']),
      p('Suốt thời Malthus nhìn bên ngoài như đứng yên, nhưng bên trong công nghệ đang nhanh lên từng chút. Tới một ngưỡng, học hành đáng giá đến mức cha mẹ đổi cách tính. Dân số thôi ăn hết phần tăng thêm.'),
      p('Điểm mạnh: không cần một phép màu từ trên trời rơi xuống. Điểm yếu: rất khó kiểm chứng một mô hình cho cả lịch sử, và nó không nói rõ vì sao **nước Anh**, vì sao **thế kỷ 18**.'),
      warn('Vòng lặp này là một giả thuyết mạch lạc, không phải định luật. Ở Pháp, tỉ lệ sinh đã giảm từ thế kỷ 18, trước khi có nhiều nhà máy. Có nhà nghiên cứu cho là do nhà thờ mất dần ảnh hưởng.'),
    ] },
    { title: 'Cha mẹ truyền lại gì', idea: 'Gia đình khá giả giữ được chỗ đứng lâu hơn ta tưởng. Vì sao thì còn cãi nhau dữ dội.', blocks: [
      p('Gregory Clark và Neil Cummins lần theo **họ hiếm** của giới giàu có ở Anh từ thời trung cổ, xem bao nhiêu người mang họ đó vào Oxford và Cambridge. Họ nào hơn mức trung bình thì qua nhiều đời vẫn còn hơn.'),
      steps('Một dòng họ đang hơn trung bình 100 điểm. Mỗi đời giữ lại một tỉ lệ b của phần hơn. Sau 4 đời còn bao nhiêu?', 'Cách đo quen thuộc, so cha với con, cho b khoảng 0,2–0,6. Lấy 0,4: 100 × 0,4⁴ ≈ **3 điểm**. Gần như hoà vào đám đông.', 'Clark và Cummins ước lượng b tới 0,73–0,9. Lấy 0,8: 100 × 0,8⁴ ≈ **41 điểm**. Vẫn thấy rõ.'),
      f('Phần hơn còn lại sau n đời = phần hơn ban đầu × bⁿ'),
      p('Vì sao hai cách đo lệch nhau? Thu nhập một năm của một người có nhiều may rủi, che mất nền tảng thật. Lấy trung bình cả dòng họ thì may rủi triệt tiêu.'),
      p('Nhiều nhà kinh tế phản đối: trung bình cả họ đo cả tác động của **nhóm** (nơi ở, sắc tộc, tiếng tăm), không chỉ của cha mẹ, nên không so được với số cha–con. Và con số cao **không** cho biết nguyên nhân là gien, tiền bạc, quen biết hay cách dạy con.'),
    ] },
  ],
  quiz: [
    num('Trong mô hình của chương, khoảng hở giữa sinh và tử lúc rộng nhất là 30 phần nghìn, và sinh giảm muộn hơn tử 30 năm. Dân số cuối cùng gấp e^(0,03 × 30) lần, bằng bao nhiêu? (làm tròn 2 chữ số)', popTimes(30), 'lần', 'e^0,9 ≈ 2,46.', 0.02),
    mcq('Ở nước A và nước B, sinh đều giảm muộn hơn tử 40 năm. Nước A chuyển xong trong 40 năm, nước B trong 120 năm. Theo mô hình của chương, dân số cuối cùng thế nào?', 'Gấp lên cùng một số lần', ['Nước A gấp lên nhiều hơn', 'Nước B gấp lên nhiều hơn', 'Nước B không tăng gì cả'], 'Diện tích giữa hai đường chỉ tuỳ độ trễ. Nước B có khoảng hở hẹp hơn nhưng kéo dài hơn.'),
    dir('Lương của người có học tăng vọt so với người không học. Theo cách nghĩ của Becker?', [['Tiền học cho mỗi con', 'up'], ['Số con mỗi nhà', 'down']], 'Dạy kỹ đáng tiền hơn, nên cùng túi tiền đó dồn cho ít con hơn.'),
    num('Một nhà có 72 đồng, mỗi con tốn 12 đồng ăn mặc. Nếu chi thêm 6 đồng tiền học cho mỗi con thì nuôi được mấy con?', 72 / 18, 'con', '72 / (12 + 6) = 4, thay vì 6.'),
    mcq('Vì sao tỉ lệ sinh giảm theo thu nhập lại phá được bẫy Malthus?', 'Vì thu nhập tăng không còn kéo theo đông người hơn', ['Vì dân số giảm nên nhà nước thu được nhiều thuế hơn', 'Vì ít trẻ con nên người lớn không phải đi làm nữa', 'Vì người giàu sống ngắn hơn nên dân số ổn định'], 'Trong bẫy, mỗi lần khá lên là đông lên và trở về mức cũ. Khi mối nối đó đổi chiều, phần tăng thêm được giữ lại.'),
    mcq('Nước Anh dẫn đầu công nghiệp dù tỉ lệ biết chữ không cao nhất. Hợp lý nhất là kết luận gì?', 'Trường học không phải thứ quyết định **ở giai đoạn đầu**', ['Trường học không bao giờ có ích cho sự phát triển', 'Số liệu biết chữ của nước Anh chắc chắn là sai', 'Người biết chữ làm việc trong nhà máy kém hơn'], 'Số liệu nước Phổ cho thấy học hành liên quan rõ với công nghiệp ngoài ngành dệt ở giai đoạn sau.'),
    mcq('Becker, Hornung và Woessmann dùng biến công cụ vì lo điều gì?', 'Huyện nhiều trường có thể vốn đã khác ở nhiều mặt', ['Số huyện trong nước Phổ quá ít để tính trung bình', 'Trẻ em nước Phổ không chịu khai đúng số tuổi thật', 'Nhà máy của nước Phổ không chịu ghi chép sổ sách'], 'Biến bị bỏ quên: giàu sẵn thì vừa có trường vừa có nhà máy. Biến công cụ tìm phần khác nhau về trường học không dính tới chuyện đó.'),
    num('Một họ hơn trung bình 50 điểm. Mỗi đời giữ lại 0,8 phần hơn. Sau 3 đời còn hơn bao nhiêu điểm?', 50 * 0.8 ** 3, 'điểm', '50 × 0,512 = 25,6.', 0.1),
    num('Vẫn họ đó, nhưng mỗi đời chỉ giữ lại 0,5. Sau 3 đời còn hơn bao nhiêu điểm?', 50 * 0.5 ** 3, 'điểm', '50 × 0,125 = 6,25.', 0.05),
    mcq('Clark và Cummins thấy địa vị bền qua nhiều đời. Kết luận nào **vượt quá** bằng chứng?', 'Vậy địa vị là do gien quyết định', ['Vậy đo cha–con có thể đánh giá thấp độ bền', 'Vậy một số họ vẫn còn hơn sau nhiều thế kỷ', 'Vậy đổi đời thường chậm hơn người ta tưởng'], 'Độ bền không nói nguyên nhân. Tiền thừa kế, trường học, mối quen biết cũng truyền qua các đời.'),
    multi('Theo lý thuyết của Galor, điều gì xảy ra ở lúc chuyển từ thời Malthus sang thời tăng trưởng?', ['Công nghệ nhanh tới mức học hành đáng giá', 'Cha mẹ chọn ít con hơn và dạy kỹ hơn'], ['Dân số giảm mạnh vì một trận dịch lớn', 'Đất đai mới được tìm thấy ở nơi khác'], 'Cú chuyển đến từ bên trong mô hình, không cần cú sốc từ ngoài.'),
  ],
  study: { title: 'Làng Osby qua ba thế hệ', story: 'Làng Osby (giả định). Đời ông bà: mỗi phụ nữ sinh 6 con, 3 con sống tới tuổi trưởng thành. Đời cha mẹ: vẫn sinh 6, nhưng 5 con sống. Đời nay: sinh 2,2, sống 2,1. Coi mỗi cặp vợ chồng thay cho 2 người.', steps: [
    num('Đời ông bà, mỗi thế hệ dân số gấp mấy lần?', 3 / 2, 'lần', '3 con thay cho 2 người.'),
    num('Đời cha mẹ, mỗi thế hệ dân số gấp mấy lần?', 5 / 2, 'lần', 'Tử giảm mà sinh chưa giảm: đây là lúc bùng nổ.'),
    num('Làng có 200 người lớn ở đời ông bà. Tới đời cháu là bao nhiêu người lớn?', 200 * 1.5 * 2.5, 'người', '200 × 1,5 = 300, rồi 300 × 2,5 = 750.'),
    mcq('Vì sao đời cha mẹ vẫn sinh 6 con dù trẻ ít chết hơn hẳn?', 'Họ quen với cảnh trẻ hay chết, thói quen đổi chậm', ['Họ muốn dân số của cả làng phải tăng thật nhanh', 'Họ có ít tiền hơn đời ông bà nên phải sinh nhiều', 'Họ không biết rằng con mình đang còn sống khoẻ'], 'Người ta dựa vào những gì thấy khi lớn lên. Độ trễ này là thanh "Sinh giảm muộn hơn tử" trong đồ thị.'),
    num('Đời nay mỗi thế hệ dân số gấp mấy lần?', 2.1 / 2, 'lần', '2,1 / 2 = 1,05. Gần như đứng yên trở lại, nhưng ở mức sinh ít, chết ít.'),
  ] },
  terms: [
    ['Quá độ dân số', 'Demographic transition', 'Chuyển từ sinh nhiều chết nhiều sang sinh ít chết ít, tử giảm trước.'],
    ['Đánh đổi số con – chất lượng', 'Quantity–quality trade-off', 'Cùng túi tiền: nhiều con thì mỗi con được ít, ít con thì mỗi con được nhiều.'],
    ['Vốn con người', 'Human capital', 'Hiểu biết, tay nghề, sức khoẻ giúp một người làm ra nhiều hơn.'],
    ['Lý thuyết tăng trưởng thống nhất', 'Unified growth theory', 'Mô hình nối thời Malthus với thời tăng trưởng trong một câu chuyện.'],
    ['Độ bền qua các đời', 'Intergenerational persistence', 'Phần hơn (hay kém) của cha mẹ còn lại ở đời con, từ 0 tới 1.'],
  ],
});
