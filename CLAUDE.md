# Economics Academy

Đọc `README.md` trước: cấu trúc, test và đưa lên web. Soạn môn theo `CAM-NANG.md`, soát theo `SOAT.md`, tình trạng ở `DIEU-PHOI.md`.

Mỗi khi thêm hoặc sửa nội dung hay tính năng, làm đủ các bước này trong cùng một commit:
1. Câu hỏi, bài mới thêm vào **cuối** danh sách (mã theo vị trí, tiến độ người học lưu theo mã).
2. Chạy `npm run test:unit`. Test sổ nội dung sẽ liệt kê chỗ khác. Tự tính lại từng đáp án mới hoặc đã sửa bằng cách khác với cách ghi trong bài, rồi mới chạy `npm run test:update`. Không dùng `--force` nếu chủ dự án chưa đồng ý.
3. Phần test nào chưa tự bao được thì viết thêm:
   - công thức mới trong `model.ts` của môn: phép đối chiếu bằng cách tính khác trong `check.ts` của môn;
   - loại câu hỏi mới: cách trả lời trong `tests/e2e/app.ts`;
   - loại khối hay đồ thị mới: luật kiểm trong `scripts/verify.ts`; thanh trượt tự vẽ thì dùng `useKept`;
   - tính năng mới: test trong `tests/e2e/`.
4. Chạy `npm run release`, commit cả `docs/` và `tests/content.lock.json`.

Test hỏng thì tìm nguyên nhân. Không xoá, bỏ qua hay nới lỏng test chỉ để nó đạt.

Mỗi năm là một trang riêng (chủ dự án đã chốt), đừng gộp. Trang đã có người học: không đổi mã câu hỏi, không đổi khoá lưu tiến độ.

Chủ dự án có thể gửi zip mã nguồn mới soạn ở nơi khác, thiếu phần nhớ chỗ và test. Khi đó ghép nội dung mới vào repo này, đừng chép đè: giữ `src/engine/resume.ts`, các chỗ dùng nó (`App.tsx`, `QuestionCard.tsx`, `LessonView.tsx`, `kit.tsx`), `tests/` và `.github/`.
