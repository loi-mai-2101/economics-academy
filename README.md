# Economics Academy

App tự học kinh tế học bằng tiếng Việt, theo khung cử nhân Anh – Mỹ (LSE, MIT). Chạy offline. Hiện có môn **Vi mô 1**.

- **Mở để học:** bấm đúp `dist-single/index.html`. Tiến độ lưu trong trình duyệt đang dùng.
- **Sửa rồi xem ngay:** `npm run dev` → http://localhost:5190
- **Trước khi giao:** `npm run release` (chạy mọi test, đạt thì chép bản mới vào `docs/`).

- **Đóng gói:** `npm run pack` → hai file zip trong `goi/`: một để đưa lên GitHub Pages, một là mã nguồn.

## Thêm nội dung
- Chương: `src/content/mNN.ts`, viết bằng các hàm trong `dsl.ts`. Đáp số ghi thành phép tính, không gõ tay kết quả.
- Mã câu hỏi theo vị trí: câu mới thêm vào **cuối** danh sách để không lệch tiến độ đã lưu.
- Đồ thị kéo thử: `src/labs/`, công thức ở `src/engine/econ.ts`. Hình tĩnh và sơ đồ: `src/components/Diagrams.tsx`.
- Lộ trình và nguồn: `src/content/roadmap.ts`.
- Soát câu chữ: `npx tsx scripts/export.ts > noi-dung.txt`. Nguyên tắc: ví dụ bằng số đứng trước công thức; ký hiệu nào cũng có nghĩa ở đầu bài (`src/components/symbols.ts`).

## Quy ước đã chốt với chủ dự án
- Khung và tài liệu theo Anh – Mỹ, không theo chương trình Việt Nam. Nguồn chính: MIT OCW 14.01 Fall 2023, CORE Econ 2.0. Viết mới, không chép (CORE cấm bản phái sinh).
- Không dùng nội dung OpenStax: trang của họ cấm đưa sách vào AI khi chưa có phép.
- Ngắn gọn, trực quan, dễ thao tác. Giao diện riêng, không lặp lại các khoá khác trong `Test Claude/`.
- Màu đồ thị theo vai trò và giữ nguyên cả khoá (xem đầu `src/styles/charts.css`).

## Test
- `npm test`: chạy tất cả. Gồm soát nội dung và phép tính (`scripts/verify.ts`), test đơn vị (`tests/*.test.ts`), rồi mở app thật bằng trình duyệt (`tests/e2e/`): xem mọi bài, trả lời mọi câu, thử rời trang và quay lại. Máy mới cần chạy một lần `npx playwright install chromium`.
- Test trên trình duyệt sinh từ nội dung, nên chương, bài, câu hỏi mới tự có test.
- **Sổ nội dung** `tests/content.lock.json` ghi tên bài, câu hỏi và đáp án đã duyệt. Thêm hay sửa nội dung thì test báo hỏng và liệt kê chỗ khác. Soát lại đáp án rồi chạy `npm run test:update`. Lệnh này từ chối nếu câu cũ bị đổi mã (chèn vào giữa, xoá ở giữa), vì tiến độ đã lưu sẽ lệch.
- GitHub tự chạy lại toàn bộ mỗi lần push (`.github/workflows/test.yml`).

## Nhớ chỗ đang học
`src/engine/resume.ts` giữ vị trí cuộn từng trang, câu trả lời dở, đề thi và lượt ôn trong 7 ngày, tách khỏi tiến độ. Đồ thị mới thì dùng `useKept('ten-do-thi.bien', …)` thay `useState` để giữ thanh trượt khi chuyển trang.

## GitHub Pages
Trang web lấy từ `docs/index.html` trên nhánh `main` (**Settings → Pages**: `main`, `/docs`). Cập nhật: `npm run release` (chỉ chép vào `docs/` khi mọi test đạt), rồi commit và push.
