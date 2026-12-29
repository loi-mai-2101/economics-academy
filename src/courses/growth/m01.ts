import { defineModule, ex, f, lab, list, mcq, multi, num, p, pic, steps, warn } from '../../dsl';
import { grow, rate } from './model';

export default defineModule({
  id: 1, title: 'Đo quá khứ bằng gì', refs: 'LSE EH238 (dẫn nhập) · CORE Econ, The Economy 2.0: mục 1.2 · Maddison Project Database 2023 · Allen và cộng sự (2011), Wages, prices, and living standards in China',
  goal: 'Đọc được con số thu nhập của mấy trăm năm trước, và biết nên tin nó tới đâu.',
  lessons: [
    { title: 'Một nghìn năm gần như đi ngang', idea: 'Gần hết lịch sử, người ta không giàu lên. Giàu lên đều đặn là chuyện của 200 năm nay.', blocks: [
      ex('Dự án Maddison ước lượng người Anh năm 1000 có khoảng **$1.151** một năm, năm 1820 có **$3.306**, năm 2022 có **$38.407** (đô la quốc tế, giá năm 2011). Tám trăm năm đầu tăng chưa tới 3 lần. Hai trăm năm sau tăng gần 12 lần.'),
      lab('maddison'),
      p('Đường này bẹt rất lâu rồi dựng đứng, nên hay được gọi là **cây gậy khúc côn cầu**. Mỗi nước bẻ cong ở một thời điểm khác nhau. Cả môn học xoay quanh ba câu hỏi: vì sao trước kia bẹt, vì sao nơi này cong trước, và vì sao nơi khác cong muộn hoặc chưa cong.'),
      warn('Bẹt không có nghĩa là đứng yên. Có những thế kỷ khá lên rồi tụt lại. Thứ thiếu là tăng **đều và không quay đầu**.'),
    ] },
    { title: 'So tiền của hai nơi, hai thời', idea: 'Muốn so hai túi tiền, hãy hỏi mỗi túi mua được bao nhiêu thứ giống nhau.', blocks: [
      ex('Cắt tóc ở Mỹ $20, ở Ấn Độ tính ra $3. Cầm $20 sang Ấn Độ, bạn cắt được gần 7 lần. Đổi tiền theo tỷ giá ngoài ngân hàng sẽ làm người Ấn trông nghèo hơn thực tế.'),
      p('Cách chữa: lấy cùng một giỏ hàng, hỏi ở mỗi nước hết bao nhiêu tiền. Đó là **ngang giá sức mua** (PPP). Đồng tiền tưởng tượng mua được đúng lượng hàng mà $1 mua ở Mỹ gọi là **đô la quốc tế**.'),
      steps('Giỏ hàng này giá $50 ở Mỹ, 1.000 rupee ở Ấn Độ. Anil kiếm 200.000 rupee một năm. Đổi ra đô la quốc tế?', 'Tìm mức đổi theo sức mua: 1.000 rupee mua được bằng $50, vậy **20 rupee = $1 quốc tế**.', 'Chia thu nhập: 200.000 / 20 = **$10.000 quốc tế**.', 'Nếu ngân hàng đổi 80 rupee lấy $1, cách cũ chỉ cho ra $2.500. Lý do: nhà cửa, cắt tóc, bữa ăn ở Ấn Độ rẻ hơn nhiều.'),
      p('So hai **thời** cũng vậy: phải tính theo giá của một năm cố định (số của Maddison dùng giá năm 2011). Vĩ mô 1 gọi đó là GDP thực.'),
      warn('Giỏ hàng năm 1500 không có điện thoại, kháng sinh hay chuyến bay. Con số "giàu gấp 20 lần" bỏ sót giá trị của những thứ xưa kia có tiền cũng không mua được.'),
    ] },
    { title: 'Lương đổi được mấy giỏ sống', idea: 'Khi không biết GDP, hãy hỏi: lương một thợ nuôi nổi mấy gia đình?', blocks: [
      p('Sổ sách của nhà thờ, bệnh viện, công trường ghi lại tiền công và giá thóc từ hàng trăm năm. Robert Allen ghép hai thứ đó. Ông lập một **giỏ sống tối thiểu**: đủ khoảng 1.940 calo một ngày, chủ yếu là ngũ cốc rẻ nhất, thêm chút đậu, vài cân thịt, vài mét vải, chất đốt.'),
      f('Tỉ số phúc lợi = thu nhập cả năm của thợ / tiền mua giỏ sống cho cả nhà'),
      steps('Một thợ hồ (số giả định) được 10 gam bạc một ngày, làm 250 ngày. Nuôi cả nhà bằng giỏ tối thiểu tốn 1.000 gam bạc một năm.', 'Thu nhập cả năm: 10 × 250 = **2.500 gam bạc**.', 'Chia cho giỏ: 2.500 / 1.000 = **2,5**. Nhà này sống ở mức gấp 2,5 lần tối thiểu.', 'Nếu tỉ số bằng 1 thì vừa đủ sống. Dưới 1 thì phải ăn ít đi, hoặc vợ con cũng phải đi làm thêm.'),
      p('Tính theo cách này, nhóm của Allen (2011) thấy: ở thế kỷ 18, thợ London và Amsterdam sống khá hơn hẳn thợ Bắc Kinh, còn thợ ở nhiều nơi nghèo hơn của châu Âu thì ngang với thợ Trung Quốc.'),
      warn('Tỉ số này đo một người đàn ông có việc đủ ngày. Jane Humphries nhắc: nhiều nhà không có người đàn ông đi làm, nhiều thợ thất nghiệp theo mùa, và công việc của phụ nữ, trẻ em bị bỏ ngoài.'),
    ] },
    { title: 'Tốc độ nhỏ, thời gian dài', idea: 'Tăng đều chỉ 1% một năm mà kéo dài nghìn năm là chuyện không thể có trong quá khứ.', blocks: [
      ex('Người Anh đi từ $1.151 (năm 1000) tới $3.306 (năm 1820). Tổng cộng gấp 2,87 lần trong 820 năm. Tính ra mỗi năm chỉ tăng khoảng **0,13%**.'),
      f('Tốc độ mỗi năm = (cuối / đầu)^(1 / số năm) − 1', 'Lấy căn bậc “số năm” của số lần tăng, rồi trừ 1.'),
      lab('backward'),
      p('Đi lùi là cách chứng minh rất gọn. Nếu trước 1820 cũng tăng 1% một năm thì năm 1000 mỗi người chỉ có chưa tới $1 một năm. Không ai sống nổi. Vậy tăng nhanh **chắc chắn là chuyện mới**, dù số liệu xưa có sai nhiều.'),
      p('Đi tới thì dùng mẹo **quy tắc 70** từ Vĩ mô 1: số năm để gấp đôi khoảng bằng 70 chia cho tốc độ. Tăng 0,13% cần hơn 500 năm. Tăng 2% cần 35 năm.'),
    ] },
    { title: 'Tin con số cũ tới đâu', idea: 'Số liệu xưa là ước lượng ghép từ mảnh vụn. Tin vào khoảng cách lớn, đừng tin chênh lệch nhỏ.', blocks: [
      p('Không ai năm 1700 tính GDP. Người đời sau dựng lại từ dấu vết:'),
      list('Sổ rửa tội, chôn cất → số dân', 'Sổ thuế, sổ điền trang → sản lượng lúa, số gia súc', 'Hợp đồng và sổ công trường → tiền lương', 'Chiều cao lính mộ, xương → ăn uống và bệnh tật thời thơ ấu'),
      ex('Maddison ghi năm 1700: Anh $2.412, Trung Quốc $1.543. Giả sử mỗi số có thể lệch 25% về hai phía.'),
      pic('band'),
      p('Hai khoảng chồng lên nhau một đoạn nhỏ. Ta khá tin Anh giàu hơn, nhưng không dám nói chắc "hơn đúng 56%". Còn năm 1900, Anh $7.594 và Trung Quốc $972: sai 25% cũng chẳng đổi được kết luận.'),
      p('Chiều cao cũng gài bẫy. Lính mộ là người **chịu đi lính**. Khi việc ngoài xưởng nhiều lên, người cao khoẻ có việc tốt hơn, nên lính lùn đi dù cả dân không lùn. Một bài trên tạp chí Journal of Economic History (2017) cho rằng chuyện "người Anh lùn đi thời công nghiệp hoá" một phần là do vậy.'),
    ] },
  ],
  quiz: [
    num('Thu nhập mỗi người của một nước đi từ $1.000 lên $2.000 trong 100 năm. Trung bình mỗi năm tăng bao nhiêu %? (làm tròn 2 chữ số)', rate(1000, 2000, 100), '%', '2^(1/100) − 1 ≈ 0,70%. Quy tắc 70 cũng cho ra: 70 / 100 = 0,7.', 0.02),
    mcq('Vì sao biết chắc trước 1820 nước Anh không thể đã tăng 1% mỗi năm suốt 800 năm?', 'Vì đi lùi lại thì tổ tiên họ nghèo tới mức không sống nổi', ['Vì sổ sách thời đó ghi rõ là kinh tế không tăng', 'Vì thời đó chưa có tiền giấy nên không thể tăng trưởng', 'Vì dân số Anh thời đó không đổi trong suốt tám thế kỷ'], '3.306 / 1,01^820 chưa tới $1 một năm. Lý lẽ này đứng vững kể cả khi số liệu xưa sai nhiều.'),
    num('Cùng một giỏ hàng giá $40 ở Mỹ và 600 peso ở Mexico. Một người Mexico kiếm 150.000 peso một năm. Tính ra bao nhiêu đô la quốc tế?', 150000 / (600 / 40), '$', '600 / 40 = 15 peso bằng $1 theo sức mua. 150.000 / 15 = 10.000.'),
    mcq('Đổi thu nhập của nước nghèo sang đô la bằng tỷ giá ngân hàng thường làm nước đó trông thế nào?', 'Nghèo hơn thực tế, vì dịch vụ ở đó rẻ hơn', ['Giàu hơn thực tế, vì tiền của họ yếu hơn', 'Đúng như thực tế, vì tỷ giá phản ánh mọi loại giá cả', 'Nghèo hơn thực tế, vì ngân hàng thu phí đổi tiền'], 'Tỷ giá chủ yếu theo hàng mua bán qua biên giới. Nhà ở, cắt tóc, bữa ăn thì không, và chúng rẻ ở nước nghèo.'),
    num('Một thợ được 6 xu một ngày, làm 250 ngày. Nuôi cả nhà bằng giỏ sống tối thiểu tốn 1.200 xu một năm. Tỉ số phúc lợi là bao nhiêu?', (6 * 250) / 1200, 'lần', '1.500 / 1.200 = 1,25. Dư ra một phần tư so với mức vừa đủ sống.'),
    mcq('Tỉ số phúc lợi của một thợ là 0,8. Đọc thế nào là đúng?', 'Lương của ông không đủ mua giỏ tối thiểu cho cả nhà', ['Ông để dành được 80% số tiền lương của mình', 'Nhà ông ăn ít hơn 80% các gia đình khác', 'Ông chỉ đi làm 80% số ngày trong một năm'], 'Dưới 1 là thiếu 20% so với giỏ tối thiểu. Cả nhà phải ăn ít đi, hoặc thêm người đi làm.'),
    num('Anh tăng 0,13% mỗi năm thời trung cổ. Theo quy tắc 70, bao nhiêu năm mới gấp đôi? (làm tròn tới hàng đơn vị)', 70 / 0.13, 'năm', '70 / 0,13 ≈ 538 năm. Không ai sống qua một đời mà nhận ra mình đang giàu lên.', 3),
    num('Năm 1820 thế giới có trung bình $1.128 mỗi người, năm 2022 là $16.677 (Maddison 2023). Gấp bao nhiêu lần? (làm tròn 1 chữ số)', 16677 / 1128, 'lần', '16.677 / 1.128 ≈ 14,8. Trong khoảng đó dân số thế giới cũng tăng hơn 7 lần.', 0.1),
    multi('Số nào **dễ bị sai lệch theo một hướng** khi dùng làm thước đo mức sống của cả nước?', ['Chiều cao trung bình của lính tình nguyện', 'Lương của thợ xây có việc đủ ngày ở London'], ['Thu nhập bình quân tính cho toàn bộ dân cư', 'Tuổi thọ tính từ sổ khai tử của mọi giáo xứ'], 'Lính và thợ xây London là hai nhóm đặc biệt: người chịu đi lính, và người có việc ở thành phố giàu nhất. Thu nhập bình quân và sổ khai tử thì lấy cả dân, dù vẫn có sai số.'),
    mcq('Ước lượng cho năm 1650: nước A $1.300, nước B $1.400, mỗi số có thể lệch 25%. Kết luận nào hợp lý?', 'Chưa thể nói nước nào giàu hơn', ['Nước B giàu hơn khoảng 8%', 'Nước A chắc chắn giàu hơn', 'Hai nước giàu đúng bằng nhau'], 'Hai khoảng 975–1.625 và 1.050–1.750 gần như trùng nhau. Không phân biệt được khác với bằng nhau.'),
    mcq('Con số "ngày nay giàu gấp 20 lần năm 1700" bỏ sót điều gì quan trọng nhất?', 'Những thứ năm 1700 có bao nhiêu tiền cũng không mua được', ['Việc đồng tiền ngày nay đã mất giá so với hồi đó', 'Việc dân số ngày nay đông hơn dân số hồi đó', 'Việc các nước ngày nay không còn dùng chung đồng tiền'], 'Lạm phát và dân số đã được tính rồi (giá cố định, chia đầu người). Kháng sinh hay đèn điện thì không có giá năm 1700 để so.'),
    num('Thu nhập một nước là $2.000 và tăng 1,5% mỗi năm. Sau 100 năm là bao nhiêu? (làm tròn tới hàng đơn vị)', grow(2000, 1.5, 100), '$', '2.000 × 1,015^100 ≈ 2.000 × 4,43.', 10),
  ],
  study: { title: 'Hồ sơ của một thị trấn cũ', story: 'Bạn tìm được sổ của một thị trấn (số giả định). Năm 1600: thợ xây được 8 gam bạc một ngày, giỏ sống cho cả nhà tốn 1.600 gam bạc một năm. Năm 1800: thợ được 18 gam một ngày, giỏ tốn 3.000 gam. Cả hai năm thợ làm 250 ngày.', steps: [
    num('Tỉ số phúc lợi năm 1600?', (8 * 250) / 1600, 'lần', '2.000 / 1.600 = 1,25.'),
    num('Tỉ số phúc lợi năm 1800?', (18 * 250) / 3000, 'lần', '4.500 / 3.000 = 1,5.'),
    num('Lương tính bằng bạc tăng 125%. Mức sống tăng bao nhiêu %?', (1.5 / 1.25 - 1) * 100, '%', '1,5 / 1,25 = 1,2. Phần lớn chỗ lương tăng thêm bị giá cả ăn mất.'),
    num('Mức sống tăng trung bình bao nhiêu % mỗi năm trong 200 năm? (làm tròn 2 chữ số)', rate(1.25, 1.5, 200), '%', '1,2^(1/200) − 1 ≈ 0,09%.', 0.01),
    mcq('Bạn phát hiện sổ năm 1800 chỉ ghi thợ cả, còn sổ năm 1600 ghi cả thợ phụ. Mức sống thật đã tăng thế nào?', 'Có lẽ ít hơn con số vừa tính', ['Có lẽ nhiều hơn con số vừa tính', 'Đúng bằng con số vừa tính', 'Chắc chắn là đã giảm đi'], 'Thợ cả lương cao hơn thợ phụ. So hai nhóm khác nhau làm năm 1800 trông khá hơn thật.'),
  ] },
  terms: [
    ['Cây gậy khúc côn cầu', 'Hockey stick', 'Hình dáng của thu nhập qua lịch sử: bẹt rất lâu rồi dựng đứng.'],
    ['Ngang giá sức mua', 'Purchasing power parity (PPP)', 'Đổi tiền giữa hai nước theo giá của cùng một giỏ hàng.'],
    ['Đô la quốc tế', 'International dollar', 'Đồng tiền tưởng tượng mua được lượng hàng mà $1 mua ở Mỹ vào năm gốc.'],
    ['Giỏ sống tối thiểu', 'Subsistence basket', 'Lượng đồ ăn, vải, chất đốt rẻ nhất vừa đủ để sống.'],
    ['Tỉ số phúc lợi', 'Welfare ratio', 'Thu nhập cả năm của thợ chia cho tiền mua giỏ sống của cả nhà.'],
    ['Lệch do chọn mẫu', 'Sample selection bias', 'Sai lệch vì nhóm đo được khác với cả dân.'],
  ],
});
