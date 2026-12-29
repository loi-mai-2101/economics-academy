# Economics Academy

App tự học kinh tế học bằng tiếng Việt, theo khung cử nhân Anh – Mỹ (LSE, MIT). Chạy offline. Đã xong **năm 1**: Vi mô 1, Vĩ mô 1, Toán nền tảng, Toán cho kinh tế, Thống kê, Tư duy và lập luận kinh tế, Kinh tế lượng 1. Năm 2–3 xem `src/roadmap.ts`.

- **Mở để học:** bấm đúp `dist-single/index.html`. Tiến độ lưu trong trình duyệt đang dùng.
- **Sửa rồi xem ngay:** `npm run dev` → http://localhost:5190
- **Trước khi giao:** `npm run release` (chạy mọi test, đạt thì chép bản mới vào `docs/`).

- **Đóng gói:** `npm run pack` → hai file zip trong `goi/`: một để đưa lên GitHub Pages, một là mã nguồn.

## Thêm môn hoặc sửa nội dung
- Mỗi môn là một thư mục `src/courses/<mã môn>/`; có `index.ts` là app tự nạp. Cách soạn: `CAM-NANG.md`. Cách soát: `SOAT.md`. Tình trạng: `DIEU-PHOI.md`.
- Kiểm: `npm run verify -- <môn>` (nội dung, đáp án, mô hình) và `npm run sweep -- <môn> [chương…]` (mở mọi màn hình ở hai cỡ).
- Mã câu hỏi theo vị trí: câu mới thêm vào **cuối** danh sách để không lệch tiến độ đã lưu.

## Quy ước đã chốt với chủ dự án
- Khung và tài liệu theo Anh – Mỹ, không theo chương trình Việt Nam. Nguồn chính: MIT OCW 14.01 Fall 2023, CORE Econ 2.0. Viết mới, không chép (CORE cấm bản phái sinh).
- Không dùng nội dung OpenStax: trang của họ cấm đưa sách vào AI khi chưa có phép.
- Ngắn gọn, trực quan, dễ thao tác. Giao diện riêng, không lặp lại các khoá khác trong `Test Claude/`.
- Màu đồ thị theo vai trò và giữ nguyên cả khoá (xem đầu `src/styles/charts.css`).

## Test
- `npm test`: chạy tất cả. Gồm soát nội dung và phép tính (`scripts/verify.ts`), test đơn vị (`tests/*.test.ts`), rồi mở app thật bằng trình duyệt (`tests/e2e/`): xem mọi bài, trả lời mọi câu, thử rời trang và quay lại. Máy mới cần chạy một lần `npx playwright install chromium`.
- Test trên trình duyệt sinh từ nội dung, nên môn, chương, bài, câu hỏi mới tự có test.
- **Sổ nội dung** `tests/content.lock.json` ghi tên bài, câu hỏi và đáp án đã duyệt. Thêm hay sửa nội dung thì test báo hỏng và liệt kê chỗ khác. Soát lại đáp án rồi chạy `npm run test:update`. Lệnh này từ chối nếu câu cũ bị đổi mã (chèn vào giữa, xoá ở giữa), vì tiến độ đã lưu sẽ lệch.
- GitHub tự chạy lại toàn bộ mỗi lần push (`.github/workflows/test.yml`).

## Nhớ chỗ đang học
`src/engine/resume.ts` giữ vị trí cuộn từng trang, câu trả lời dở, đề thi từng môn, lượt ôn và giá trị đồ thị trong 7 ngày, tách khỏi tiến độ. Đồ thị dùng `Slider`, `Choice`, `Goals` trong `src/labs/kit.tsx` thì tự được nhớ. Thanh trượt tự vẽ thì dùng `useKept('môn.đồ-thị/tên', …)` thay `useState`.

## Trang năm 2
`docs/nam-2/index.html` là bản dựng sẵn chủ dự án gửi (29/12/2026), chưa có mã nguồn trong repo, nên chưa có phần nhớ chỗ và sổ nội dung. Trang chính dẫn sang qua `site` trong `src/roadmap.ts`. `tests/e2e/site.spec.ts` mở mọi bài và đối chiếu số lượng với bảng trong `docs/nam-2/README.md`.

Khi có mã nguồn: đưa các môn vào `src/courses/`, bỏ `site`, và chuyển tiến độ đã lưu ở khoá `economics_academy_nam2_v1` sang `economics_academy_v1`.

## GitHub Pages
Trang web lấy từ `docs/index.html` trên nhánh `main` (**Settings → Pages**: `main`, `/docs`). Cập nhật: `npm run release` (chỉ chép vào `docs/` khi mọi test đạt), rồi commit và push.
