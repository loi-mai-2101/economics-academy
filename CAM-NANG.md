# Cẩm nang soạn một môn

Người học: một người Việt trưởng thành, tự học một mình, chưa học kinh tế, muốn đạt trình độ cử nhân theo chương trình **Anh – Mỹ**. App chạy offline. Đọc hết file này và đọc mẫu `src/courses/micro1/` (ít nhất `index.ts`, `m02.ts`, `m06.ts`, `m12.ts`, `market.tsx`, `visuals.tsx`, `check.ts`) trước khi viết.

## 1. Giọng văn: quan trọng nhất
Chủ dự án muốn: ngắn, cô đọng từng chữ, dễ hiểu **như một người nói chuyện với một người**. Lần review trước, lỗi lớn nhất là **nén quá tay**: công thức đứng trước, thiếu chữ "vì sao". Vì vậy:
1. **Ví dụ bằng số đứng trước, công thức đứng sau.** Người đọc phải tự thấy ra công thức.
2. Mỗi bài **một ý**. `idea` là câu nói thẳng ý đó, người chưa biết gì cũng hiểu (≤ 130 chữ cái), không phải định nghĩa.
3. Kết luận nào cũng kèm **vì sao**, trong một câu.
4. Thuật ngữ và ký hiệu mới: giải nghĩa bằng lời thường ngay lần đầu, kèm tên tiếng Anh ở `terms`. Không dùng thứ chưa dạy.
5. Xưng "bạn". Câu ngắn, chủ động, có chủ ngữ. Tránh văn dịch ("được thực hiện bởi", "mang tính"), tránh câu cụt lủn khó đoán, tránh rào đón và tính từ rỗng.
6. Không viết "bạn sẽ học…", "trong bài này…", "như đã biết". Không emoji. Không dùng "bé", "em".
7. Ví dụ gần đời sống, bối cảnh Anh – Mỹ hoặc quốc tế, tiền là `$`. Nhân vật quen: Anna, Ben.
8. Số trong chữ viết kiểu Việt: `1.250` và `12,5`. Trong LaTeX và mã Python giữ kiểu Anh, trừ khi dễ nhầm.

## 2. Kiến thức
- Trước khi viết: **tra syllabus gốc** (MIT OCW, LSE course guide, sách mở). Phủ đủ các chủ đề lõi của môn đó ở bậc cử nhân; mỗi chương ghi `refs` trỏ tới bài giảng / chương thật. Không bịa số bài giảng: không tra được thì ghi tên chủ đề.
- **Viết mới hoàn toàn**, không chép câu chữ, đề bài hay hình từ nguồn. Không dùng OpenStax (họ cấm đưa sách vào AI).
- Số liệu thật (GDP, năm, kết quả nghiên cứu, tên người): chỉ ghi khi đã tra nguồn hoặc là kiến thức kinh điển chắc chắn. Số bịa để luyện tập thì ghi rõ "giả định". Luật và số liệu thay đổi theo thời gian thì ghi năm.
- Chỗ các nhà kinh tế còn tranh luận: nói rõ là còn tranh luận, nêu các phía.
- Dùng cùng tên thuật ngữ Việt với Vi mô 1 (chi phí cơ hội, thặng dư, tổn thất vô ích, co giãn…).

## 3. Khối lượng một môn
10–14 chương, mỗi chương 4–5 bài (3–7), ≥ 10 câu kiểm tra, 1 tình huống 4–5 bước nối nhau, 5–6 thuật ngữ. Khoảng 12–16 đồ thị kéo thử (ít nhất 60 % số chương), 5–10 hình tĩnh, còn lại dùng `flow`, `bars`, `table`, `steps`. Ít nhất 70 % số bài phải có gì đó để nhìn. Ít nhất 3 kiểu câu hỏi; ≥ 40 % câu là tính toán hoặc suy luận hướng, không chỉ hỏi định nghĩa.

## 4. Cấu trúc thư mục
`src/courses/<mã môn>/`: `m01.ts`… (nội dung) · `index.ts` (`defineCourse`) · `model.ts` (hàm thuần cho đồ thị và đáp số) · `labs.tsx` (có thể tách vài file) · `visuals.tsx` (`PICS`, `COVERS`) · `check.ts` (kiểm mô hình). Có `index.ts` là app tự nạp môn, không phải đăng ký. **Không sửa file ngoài thư mục môn của bạn.** Cần thêm gì ở phần chung thì ghi vào báo cáo cuối.

### Nội dung (`src/dsl.ts`)
```ts
import { bars, defineModule, dir, ex, f, flow, lab, list, m, mcq, multi, num, p, pic, steps, table, warn } from '../../dsl'; // chỉ import thứ dùng
export default defineModule({ id: 1, title, goal, refs, lessons: [{ title, idea, blocks: [...] }], quiz: [...], study: { title, story, steps: [...] }, terms: [[vi, en, nghĩa], …] });
```
- `p`, `ex` (ví dụ), `warn` (hay nhầm), `note` (lưu ý trung tính), `list(...)`, `table(head, ...rows)`: có `**đậm**` và công thức LaTeX trong dòng giữa hai dấu `` ` ``. Mỗi đoạn ≤ 330 ký tự.
- `f('Lợi nhuận = (P − ATC) × Q', ghi chú?)`: công thức bằng chữ thường. `m('\\frac{a}{b}', ghi chú?)`: LaTeX (nhớ gạch chéo kép). Chỉ dùng `m` khi cần phân số, tổng, ma trận, mũ phức tạp.
- `steps('Đề', 'bước 1', 'bước 2'…)`: lời giải mở dần từng bước, rất hợp cho bài tính.
- `code(mã Python, kết quả in ra)`: chỉ khi đã **chạy thật** để lấy kết quả.
- `flow([icon, tên, ghi chú?]…)` 2–5 bước, icon xem `src/components/icons.ts`. `bars(tên, đơn vị, [[nhãn, số dương]…], [nhãn vạch, số]?)`.
- `lab('id')`: mỗi lab dùng đúng một lần. `pic('id')`.

### Câu hỏi
- `mcq(đề, đúng, [3 sai], vì sao)`: app tự xáo. Phương án sai phải là **lỗi người học hay mắc**, **thật sự sai**, và dài cỡ câu đúng (câu đúng dài nhất ở tối đa 40 % số câu).
- `num(đề, phép tính, đơn vị, vì sao, dung sai = 0.01)`: đáp số viết thành **phép tính** hoặc gọi hàm trong `model.ts`, không gõ tay kết quả. Đáp số lẻ thì nói rõ "làm tròn 2 chữ số" và để dung sai phù hợp. Người học gõ được cả `12,5` và `12.5`.
- `multi` có tổng 4 phương án. `dir(đề, [[đại lượng, 'up'|'down'|'same']…], vì sao)`: rất hợp cho "điều gì xảy ra khi…".
- `why` giải thích ngắn, nói cả vì sao phương án dễ nhầm lại sai. Đọc một mình câu hỏi phải đủ dữ kiện (câu được đưa ra ôn riêng lẻ); bước tình huống thì được dựa vào `story`.

### Đồ thị kéo thử (`src/labs/kit.tsx`)
`Lab({ title, hint, plot, controls, stats, goals, children })`; `Plot({ title, xMax, yMax, xLabel, yLabel, probe })`; `Curve({ fn, tone, label, from, to, dash, dy })`; `Path({ pts, tone, label, dash })` (đường qua điểm, khi một x có nhiều y); `VLine`, `Area({ pts, tone, label })`, `Dot({ x, y, label, tone, guide })`; `Slider`, `Choice`; `fmt(số, chữ số lẻ)`. Plot bắt đầu từ 0 ở cả hai trục; cần trục âm thì tự vẽ SVG trong `children` với class `.plot` bọc ngoài, dùng class `ax`, `s c1`, `lbl`, `tick`.
- Màu theo **vai trò**, giữ nguyên trong cả môn: `c1` xanh dương, `c2` cam, `c3` lục, `c4` tím, `bad` phần mất, `mute` phụ. Tối đa 4 màu, đường nào cũng có nhãn chữ. Chữ không tô theo màu đường.
- Mỗi lab có 2–3 `goals` bắt người học **suy nghĩ** rồi tự kéo ra được; điều kiện phải đạt được với bước nhảy của thanh trượt.
- Lab phải cho thấy điều mà chữ nói khó: đổi một thứ, nhìn hậu quả. Đừng làm lab chỉ để có.
- Nút ngẫu nhiên (gieo mẫu…) dùng `<button className="btn">` trong `controls`, và bộ sinh số có hạt giống.

### Hình (`visuals.tsx`)
`PICS[id] = { alt, box: '0 0 480 H', body }`; class sẵn có: `ax` trục, `s c1…c4/bad` nét, `gd` nét đứt, `fl c1…` mảng mờ, `tk`/`arr` nét đậm, chữ: mặc định, `sm`, `b`, `mid-t` (giữa), `end`. Trên điện thoại chữ to hơn 20 %, chừa chỗ. `alt` mô tả đủ để người không thấy hình vẫn hiểu.
`COVERS[số chương]`: vẽ trong khung 124×98, trục là `<path className="ax" d="M16 8V84H112" />`, thêm `s c1`, `a c1` (mảng), `circle`. Mỗi bìa là **đồ thị đặc trưng** của chương.

### `index.ts`
Như `micro1/index.ts`. `symbols` là bảng ký hiệu → nghĩa bằng lời thường: app tự hiện ở đầu bài nào có dùng, nên ký hiệu nào xuất hiện trong bài cũng phải có. Đừng đưa chữ cái dễ trùng từ thường. Ký hiệu phải viết bằng LaTeX thì để khoá trong dấu `` ` ``, đúng nguyên văn như trong bài: ``['`\\hat\\beta`', 'con số ước lượng được']``. Cùng một ký hiệu mà đổi nghĩa giữa các chương thì khai nhiều dòng, thêm danh sách chương ở vị trí thứ ba: `['K', 'vốn: máy, nhà xưởng', [7, 8]]`. Ký hiệu nằm trong đồ thị/hình khai ở `symbolsIn`. `needs` viết cho người học ("Nên học xong Vi mô 1."). `sources` ≥ 2 nguồn chính thống Anh – Mỹ, đã mở được thật.

### `check.ts`
Dùng `node:assert`. Đối chiếu mỗi hàm trong `model.ts` bằng **cách tính khác** (tích phân số, dò lưới, mô phỏng, ví dụ đã biết đáp số), không lặp lại chính công thức đó.

## 5. Kiểm
```
npx tsc -b                      # kiểu
npm run -s verify -- <mã môn>   # nội dung + mô hình, phải ra ✓
npm run -s sweep -- <mã môn>    # mở mọi màn hình ở 2 cỡ, dò thử thách; thêm số chương để chạy riêng
npx tsx scripts/export.ts <mã môn>   # đọc lại toàn bộ như người học
```
Sau `sweep` phải **mở xem ảnh** của mọi lab và hình (thư mục nó in ra; đặt `SHOTS=<thư mục>` để đổi chỗ). Dòng `[kiểm tay]` là thử thách máy dò không ra: tự chứng minh là đạt được, không thì sửa. Người khác có thể đang soạn môn khác cùng lúc: lỗi ở thư mục khác thì bỏ qua.

## 6. Tự soát trước khi báo xong
Đọc lại bản `export` với tư cách người mới. Với từng bài hỏi: đọc một lần có hiểu không? Có công thức nào rơi từ trên trời xuống không? Câu nào bỏ đi vẫn hiểu thì bỏ. Tính lại mọi con số trong chữ. Phương án sai nào bào chữa được thì thay.

## 7. Riêng cho môn năm 2
Người học đã xong 7 môn năm 1. **Đọc lướt `index.ts` và tên bài các môn làm nền** để biết họ đã biết gì, dùng đúng tên gọi và ký hiệu cũ, và không dạy lại: nhắc một câu, ghi "xem Vi mô 1, chương 6", rồi đi tiếp. Năm 2 khác năm 1 ở chỗ **tự suy ra được kết quả bằng toán**, nên:
- Mỗi mô hình đi theo thứ tự: chuyện đời thường → ví dụ bằng số giải trọn → công thức chung → ý nghĩa kinh tế → khi nào mô hình sai.
- Phép biến đổi dài thì để trong `steps`, mỗi bước nói **đang làm gì và vì sao**, không nhảy bước đại số.
- Có bài tính nhiều bước đúng cỡ đề thi đại học, nhưng đề phải nói đủ dữ kiện.
- Môn đã lên mạng, người học đã có tiến độ: **không sửa môn năm 1**.

Lỗi từng gặp ở lượt soát năm 1, tránh trước:
- Nói một điều chỉ đúng có điều kiện mà không nói điều kiện (nhất là "luôn", "chắc chắn").
- Dùng đại lượng biên (giá bóng, đạo hàm) như thể đúng cho cả một đơn vị lớn.
- Hai chương nói ngược nhau; câu hỏi thiếu dữ kiện khi bị tách khỏi bài.
- Số liệu nghiên cứu ghi theo trí nhớ. Tra không ra thì đừng ghi con số.
- Bỏ quên ý kiến phản biện của một nghiên cứu nổi tiếng.
