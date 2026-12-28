import { defineModule, dir, ex, f, flow, lab, list, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl';

export default defineModule({
  id: 11, title: 'Công nghệ và giàu nghèo giữa các nước', refs: 'MIT 14.02: bài 15–16 · CORE Econ Macro: mục 9.3–9.12',
  goal: 'Giải thích vì sao có nước giàu lên trong một đời người, có nước thì không.',
  lessons: [
    { title: 'Ý tưởng khác máy móc', idea: 'Một cái máy chỉ một người dùng. Một công thức thì cả thế giới dùng cùng lúc.', blocks: [
      ex('Cho Anna mượn máy khoan thì Ben phải chờ. Nhưng Anna biết cách rửa tay để tránh bệnh thì Ben, và một tỷ người khác, cũng biết được mà không ai mất gì.'),
      p('Vì vậy ý tưởng không bị kẹt như máy móc ở chương 10. **Công nghệ** ở đây hiểu rộng: phát minh, cách tổ chức nhà xưởng, giống lúa mới, phần mềm. Nó làm cùng số người và máy ra nhiều hàng hơn.'),
      flow(['idea', 'Ý tưởng mới'], ['factory', 'Cùng máy, cùng người', 'làm ra nhiều hơn'], ['fund', 'Để dành được nhiều hơn'], ['tool', 'Thêm máy']),
      p('Kết luận: máy móc quyết định nước giàu **tới đâu**, công nghệ quyết định nước còn **giàu lên tiếp** hay không. Robert Solow nhận giải Nobel kinh tế năm 1987 nhờ lý thuyết tăng trưởng này.'),
    ] },
    { title: 'Tách tăng trưởng ra từng phần', idea: 'Trừ phần do thêm máy và thêm người, phần còn lại là nhờ làm khéo hơn.', blocks: [
      p('Ở các nước giàu, khoảng 1/3 thu nhập trả cho vốn, 2/3 trả cho lao động. Thêm 3% máy thì sản lượng tăng khoảng 1%. Thêm 3% người thì tăng khoảng 2%.'),
      f('Phần nhờ công nghệ = tăng sản lượng − 1/3 × tăng vốn − 2/3 × tăng lao động'),
      steps('Sản lượng tăng 4%, vốn tăng 3%, lao động tăng 1,5%. Công nghệ góp bao nhiêu?', 'Vốn góp 1/3 × 3 = 1.', 'Lao động góp 2/3 × 1,5 = 1.', 'Còn lại 4 − 1 − 1 = **2 điểm**, tức một nửa.'),
      warn('Phần còn lại này gọi là **số dư Solow**. Nó gom mọi thứ ta chưa đo được, kể cả lỗi đo. Có người gọi vui là "thước đo sự không biết của chúng ta".'),
    ] },
    { title: 'Đuổi kịp bằng cách học', idea: 'Nước đi sau có một lợi thế: chép được thứ người khác đã mất công phát minh.', blocks: [
      lab('catchup'),
      p('Chỉ để dành thôi thì nước nghèo dừng ở một mức vẫn thấp xa. Học công nghệ mới thu hẹp được khoảng cách. Nhưng học không tự động: cần trường học, kỹ sư, điện chạy đều, thị trường đủ mở.'),
      p('Càng tới gần nước dẫn đầu thì càng ít thứ để chép, phải tự sáng tạo. Vì vậy các nước tăng rất nhanh rồi sẽ chậm lại, như Nhật sau 1990.'),
    ] },
    { title: 'Hàn Quốc và Ghana', idea: 'Năm 1960 hai nước nghèo ngang nhau. Giờ một nước giàu gấp khoảng 17 lần nước kia.', blocks: [
      pic('korea'),
      p('Khoảng cách đó không thể chỉ do máy móc. Phải hỏi sâu hơn: vì sao có nơi người ta chịu học, chịu đầu tư, chịu sáng tạo, còn nơi khác thì không?'),
      table(['Lời giải thích', 'Ý chính'], ['**Thể chế**', 'Luật bảo vệ tài sản, toà án công bằng, quyền lực bị kiểm soát thì người ta dám đầu tư'], ['**Địa lý**', 'Bệnh nhiệt đới, đất xấu, không có biển làm mọi thứ khó hơn'], ['**Chính sách**', 'Giáo dục, mở cửa xuất khẩu, hạ tầng, ổn định giá'], ['**Bẫy nghèo**', 'Nghèo quá không để dành được, không để dành thì cứ nghèo']),
      p('Daron Acemoglu, Simon Johnson và James Robinson nhận Nobel 2024 nhờ nghiên cứu vai trò của thể chế. Bằng chứng vẫn bị tranh luận: thể chế tốt làm nước giàu, hay nước giàu mới có thể chế tốt? Có lẽ cả hai chiều.'),
      ex('Bán đảo Triều Tiên cùng văn hoá, cùng khí hậu, chia đôi sau 1945 với hai bộ luật lệ rất khác. Ngày nay mức sống hai bên cách nhau rất xa. Đây là ví dụ hay được dẫn nhất cho phe thể chế.'),
    ] },
    { title: 'Nuôi ý tưởng, và cái giá của nó', idea: 'Sáng tạo có lợi cho cả xã hội nhiều hơn cho người sáng tạo, nên thị trường làm quá ít.', blocks: [
      list('**Bằng sáng chế**: cho độc quyền vài năm để người ta chịu bỏ công nghiên cứu. Đổi lại giá cao trong lúc đó', '**Nghiên cứu công**: nhà nước trả cho khoa học cơ bản, thứ không hãng nào kiếm lời được ngay', '**Giáo dục**: thêm người có thể nghĩ ra và dùng được ý tưởng'),
      p('Cái mới cũng phá cái cũ: xe hơi đuổi xe ngựa. Joseph Schumpeter gọi đó là **sự phá huỷ sáng tạo**. Cả nước giàu lên, nhưng người thợ đóng xe ngựa thì mất nghề, nên cần giúp họ chuyển việc.'),
      p('Tăng trưởng có đụng trần của hành tinh không? Đốt nhiên liệu hoá thạch mãi thì không được. Nhưng tăng trưởng nhờ ý tưởng không nhất thiết tốn thêm vật chất. Giá điện mặt trời giảm mạnh là một ví dụ. Có đủ nhanh hay không thì còn tuỳ chính sách.'),
    ] },
  ],
  quiz: [
    num('Sản lượng tăng 5%, vốn tăng 6%, lao động tăng 1,5%. Vốn chiếm 1/3, lao động 2/3. Công nghệ góp mấy điểm?', 5 - 6 / 3 - 1.5 * 2 / 3, 'điểm', '5 − 2 − 1.'),
    num('Lao động đứng yên, công nghệ đứng yên, vốn tăng 9%. Vốn chiếm 1/3. Sản lượng tăng bao nhiêu?', 9 / 3, '%', '1/3 × 9. Lợi suất giảm dần: vốn tăng 9% mà hàng chỉ tăng 3%.'),
    mcq('Vì sao ý tưởng có thể nuôi tăng trưởng mãi mà máy móc thì không?', 'Nhiều người dùng chung một ý tưởng mà không ai mất phần', ['Ý tưởng được luật bảo vệ, còn máy móc thì không có gì bảo vệ', 'Ý tưởng không tốn công sức hay tiền bạc để nghĩ ra', 'Máy móc chỉ có ở nước giàu, còn ý tưởng thì ở đâu cũng có'], 'Tính chất dùng chung này làm ý tưởng không cạn dần khi chia cho nhiều người. Nghĩ ra nó thì vẫn rất tốn.'),
    mcq('Số dư Solow đo cái gì?', 'Phần tăng trưởng mà vốn và lao động không giải thích được', ['Số máy móc còn dư sau khi trừ phần đã hao mòn hết', 'Số tiền để dành còn lại sau khi mua máy mới', 'Khoảng cách thu nhập giữa nước giàu và nước nghèo'], 'Nó thường được coi là công nghệ, nhưng thật ra là mọi thứ chưa đo được.'),
    dir('Một nước tìm ra cách làm tốt hơn, dùng mãi về sau. So với không có nó, về lâu dài:', [['Sản lượng mỗi người', 'up'], ['Vốn mỗi người', 'up'], ['Tiêu dùng mỗi người', 'up']], 'Làm ra nhiều hơn thì để dành cũng nhiều hơn, nên máy cũng tăng theo.'),
    mcq('Nước nghèo tăng tỉ lệ để dành từ 20% lên 40% nhưng không học thêm công nghệ. Kết quả dài hạn?', 'Giàu hơn trước nhưng vẫn cách xa nước dẫn đầu', ['Đuổi kịp nước dẫn đầu sau vài thập niên', 'Tăng nhanh hơn nước dẫn đầu mãi mãi', 'Không giàu lên chút nào so với trước đó'], 'Để dành nâng mức sống một đoạn. Khoảng cách công nghệ vẫn còn nguyên.'),
    mcq('Vì sao thị trường tự do thường nghiên cứu ít hơn mức tốt cho xã hội?', 'Người khác hưởng lợi mà không trả cho người phát minh', ['Nghiên cứu luôn thất bại nên không ai muốn làm', 'Hãng tư nhân không có người đủ giỏi', 'Phát minh làm giá tăng nên dân không cần'], 'Đây là ngoại ứng tích cực, như đã gặp ở Vi mô 1.'),
    multi('Đâu là lý do hợp lý khiến một nước nghèo không đuổi kịp?', ['Dân sợ bị tịch thu tài sản nên không dám đầu tư', 'Ít người được học để dùng công nghệ mới'], ['Nước đó có ít máy nên mỗi máy thêm giúp quá ít', 'Nước đó có thể chép công nghệ của nước khác'], 'Hai ý sau ngược lại mới đúng: ít máy thì mỗi máy thêm giúp nhiều, và chép được là lợi thế.'),
    dir('Chính phủ kéo dài thời hạn bằng sáng chế thuốc.', [['Động lực tìm thuốc mới', 'up'], ['Số năm bệnh nhân phải trả giá độc quyền', 'up'], ['Tốc độ thuốc giá rẻ ra thị trường', 'down']], 'Đây là đánh đổi: thêm sáng tạo về sau, đắt hơn bây giờ.'),
    num('Nước A thu nhập $2.000, tăng 7% một năm. Nước B đứng yên ở $8.000. Theo quy tắc 70, khoảng bao nhiêu năm A đuổi kịp?', 2 * 10, 'năm', 'Cần gấp 4 lần, tức gấp đôi hai lần. Mỗi lần khoảng 10 năm.', 0.6),
    mcq('Máy dệt làm thợ dệt tay mất việc, còn vải rẻ đi nhiều. Schumpeter gọi chuyện này là gì?', 'Sự phá huỷ sáng tạo', ['Bẫy nghèo', 'Hội tụ', 'Lợi suất giảm dần'], 'Cái mới tốt hơn cho cả xã hội nhưng làm hại người gắn với cái cũ.'),
  ],
  study: { title: 'Hai anh em Norland và Sudland', story: 'Số giả định. Năm 0, cả hai nước có thu nhập mỗi người $5.000. Norland tăng 7% một năm, Sudland tăng 2% một năm. Ở Norland, trong 7% đó vốn mỗi người tăng 9% một năm. Vốn chiếm 1/3.', steps: [
    num('Theo quy tắc 70, sau 10 năm thu nhập mỗi người của Norland khoảng bao nhiêu?', 10000, '$', '70 ÷ 7 = 10 năm thì gấp đôi. Tính chính xác là $9.836.', 200),
    num('Vốn góp mấy điểm trong 7% của Norland?', 9 / 3, 'điểm', '1/3 × 9.'),
    num('Công nghệ góp mấy điểm?', 7 - 3, 'điểm', '7 − 3. Đã tính theo đầu người nên không còn phần lao động.'),
    num('Sau 70 năm, thu nhập Sudland gấp khoảng mấy lần? (quy tắc 70)', 4, 'lần', 'Gấp đôi mỗi 35 năm, hai lần trong 70 năm.', 0.1),
    mcq('Norland đã gần bằng nước dẫn đầu. Dự báo nào hợp lý nhất?', 'Tăng chậm lại, phải tự sáng tạo nhiều hơn', ['Tiếp tục 7% vì đã có đà', 'Tụt về mức của Sudland', 'Đứng yên hoàn toàn vì hết công nghệ'], 'Hết thứ dễ chép thì tốc độ về gần tốc độ của nước dẫn đầu, khoảng 1–2% một năm.'),
  ] },
  terms: [
    ['Tiến bộ công nghệ', 'Technological progress', 'Cách làm mới khiến cùng người và máy ra nhiều hàng hơn.'],
    ['Số dư Solow', 'Solow residual, total factor productivity', 'Phần tăng trưởng không do thêm vốn hay lao động.'],
    ['Thể chế', 'Institutions', 'Luật chơi của xã hội: luật pháp, quyền tài sản, cách chọn người cầm quyền.'],
    ['Sự phá huỷ sáng tạo', 'Creative destruction', 'Cái mới tốt hơn đẩy cái cũ ra khỏi thị trường.'],
    ['Bẫy nghèo', 'Poverty trap', 'Nghèo tạo ra chính những điều giữ người ta nghèo.'],
  ],
});
