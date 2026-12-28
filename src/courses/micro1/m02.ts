import { defineModule, dir, ex, f, flow, lab, list, mcq, multi, num, p, table, warn } from '../../dsl';

export default defineModule({
  id: 2, title: 'Cung và cầu', refs: 'MIT 14.01: bài 1 · CORE Econ: chương 8',
  goal: 'Đoán được giá và lượng đi hướng nào khi có tin tức mới.',
  lessons: [
    { title: 'Cầu', idea: 'Giá càng cao, người ta mua càng ít.', blocks: [
      p('**Đường cầu** cho biết ở mỗi mức giá, người mua muốn và có thể mua bao nhiêu. Nó dốc xuống.'),
      table(['Chuyện xảy ra', 'Trên đồ thị'], ['Giá của chính món đó đổi', '**Trượt dọc** đường cầu'], ['Thứ khác đổi: thu nhập, sở thích, giá hàng liên quan, kỳ vọng, số người mua', '**Dịch cả đường** cầu']),
      p('Đường cầu đã tính sẵn mọi mức giá, nên giá đổi chỉ là đi sang điểm khác trên đường. Thứ khác đổi thì phải vẽ đường mới.'),
      list('**Hàng thay thế**: Pepsi tăng giá thì cầu Coca tăng', '**Hàng bổ sung**: máy in tăng giá thì cầu mực in giảm', '**Hàng thứ cấp**: thu nhập tăng thì cầu lại giảm, ví dụ mì gói'),
    ] },
    { title: 'Cung', idea: 'Giá càng cao, người bán càng muốn bán nhiều.', blocks: [
      p('**Đường cung** cho biết ở mỗi mức giá, người bán muốn bán bao nhiêu. Nó thường dốc lên.'),
      list('Giá đầu vào tăng → cung giảm (dịch sang trái)', 'Công nghệ tốt hơn → cung tăng (dịch sang phải)', 'Thêm người bán → cung tăng'),
      warn('"Cung tăng" nghĩa là cả đường **dịch sang phải**, không phải dịch lên trên.'),
    ] },
    { title: 'Cân bằng', idea: 'Giá tự chạy tới chỗ lượng muốn mua bằng lượng muốn bán.', blocks: [
      flow(['up', 'Giá quá cao'], ['box', 'Dư thừa', 'hàng ế trong kho'], ['down', 'Người bán hạ giá'], ['scale', 'Cân bằng']),
      flow(['down', 'Giá quá thấp'], ['queue', 'Thiếu hụt', 'xếp hàng tranh mua'], ['up', 'Giá bị đẩy lên'], ['scale', 'Cân bằng']),
      f('Cân bằng: lượng cầu = lượng cung'),
      ex('Người mua muốn Qd = 100 − P, người bán muốn Qs = P − 20. Cho bằng nhau: 100 − P = P − 20 → **P = 60, Q = 40**.'),
    ] },
    { title: 'Dịch chuyển: ba bước', idea: 'Hỏi: đường nào dịch? Sang đâu? Cân bằng mới ở đâu?', blocks: [
      lab('market'),
      table(['', 'Cung như cũ', 'Cung tăng', 'Cung giảm'], ['**Cầu như cũ**', '—', 'P ▼ Q ▲', 'P ▲ Q ▼'], ['**Cầu tăng**', 'P ▲ Q ▲', 'P ? Q ▲', 'P ▲ Q ?'], ['**Cầu giảm**', 'P ▼ Q ▼', 'P ▼ Q ?', 'P ? Q ▼']),
      p('▲ là tăng, ▼ là giảm, **?** là chưa chắc: tuỳ đường nào dịch mạnh hơn.'),
    ] },
  ],
  quiz: [
    mcq('Điều nào làm trượt dọc đường cầu cà phê, chứ không dịch nó?', 'Giá cà phê giảm', ['Giá trà tăng', 'Thu nhập tăng', 'Báo khen cà phê tốt cho tim'], 'Chỉ giá của chính món hàng mới tạo ra trượt dọc.'),
    dir('Sương giá phá hỏng vườn cam ở Florida. Thị trường cam đổi thế nào?', [['Giá', 'up'], ['Lượng', 'down']], 'Cung dịch trái, cầu đứng yên: giá lên, lượng xuống.'),
    dir('Giá pin xe điện giảm mạnh. Thị trường xe điện đổi thế nào?', [['Giá xe', 'down'], ['Lượng xe', 'up']], 'Pin là đầu vào. Đầu vào rẻ thì cung dịch phải.'),
    dir('Thu nhập tăng. Thị trường mì gói (hàng thứ cấp) đổi thế nào?', [['Giá', 'down'], ['Lượng', 'down']], 'Hàng thứ cấp: thu nhập tăng làm cầu dịch trái.'),
    num('Qd = 120 − 2P, Qs = P − 15. Giá cân bằng?', (120 + 15) / 3, '$', '120 − 2P = P − 15 → 3P = 135.'),
    num('Vẫn thị trường đó. Lượng cân bằng?', (120 + 15) / 3 - 15, 'đơn vị', 'Thay P = 45 vào Qs = 45 − 15.'),
    num('Qd = 100 − P, Qs = P − 20. Nếu giá bị giữ ở 50 thì thiếu bao nhiêu?', (100 - 50) - (50 - 20), 'đơn vị', 'Cầu 50, cung 30.'),
    mcq('Cầu tăng và cung cùng tăng. Điều gì chắc chắn xảy ra?', 'Lượng tăng, giá chưa rõ', ['Giá tăng, lượng chưa rõ', 'Cả giá và lượng tăng', 'Giá giảm, lượng tăng'], 'Cả hai đều đẩy lượng lên, nhưng kéo giá về hai phía ngược nhau.'),
    multi('Điều nào làm cầu vé máy bay tăng?', ['Giá vé tàu cao tốc tăng', 'Giá khách sạn điểm đến giảm'], ['Giá vé máy bay giảm', 'Giá nhiên liệu bay giảm'], 'Tàu là hàng thay thế, khách sạn là hàng bổ sung. Giá vé giảm chỉ gây trượt dọc, nhiên liệu thuộc về cung.'),
    mcq('Giá trứng tăng và lượng bán cũng tăng. Lời giải thích hợp lý nhất?', 'Cầu tăng', ['Cung giảm', 'Cung tăng', 'Cầu giảm'], 'Giá và lượng cùng chiều là dấu hiệu cầu dịch. Ngược chiều là cung dịch.'),
  ],
  study: { title: 'Cơn sốt giày chạy bộ', story: 'Thị trường giày: Qd = 100 − P, Qs = P − 20 (nghìn đôi, $). Phong trào chạy bộ nổi lên, ở mỗi mức giá người ta muốn mua thêm 20 nghìn đôi.', steps: [
    num('Giá cân bằng ban đầu?', 60, '$', '100 − P = P − 20.'),
    num('Giá cân bằng mới?', (120 + 20) / 2, '$', 'Qd mới = 120 − P. Cho bằng P − 20 → P = 70.'),
    num('Lượng cân bằng mới?', 120 - 70, 'nghìn đôi', '120 − 70 = 50.'),
    mcq('Cầu tăng 20 nhưng lượng chỉ tăng 10. Vì sao?', 'Giá tăng làm bớt một phần người mua', ['Người bán giữ lại hàng để chờ giá cao', 'Đường cung dịch sang trái', 'Giày là hàng thứ cấp'], 'Giá lên từ 60 tới 70 khiến một số người thôi mua, đồng thời kéo thêm cung.'),
  ] },
  terms: [
    ['Cầu', 'Demand', 'Lượng người mua muốn và có thể mua ở mỗi mức giá.'],
    ['Cung', 'Supply', 'Lượng người bán muốn và có thể bán ở mỗi mức giá.'],
    ['Cân bằng', 'Equilibrium', 'Mức giá làm lượng cầu bằng lượng cung.'],
    ['Hàng thay thế', 'Substitute', 'Món này đắt lên thì người ta chuyển sang món kia.'],
    ['Hàng bổ sung', 'Complement', 'Hai món thường dùng cùng nhau.'],
    ['Hàng thứ cấp', 'Inferior good', 'Thu nhập tăng thì cầu giảm.'],
  ],
});
