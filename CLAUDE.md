# Economics Academy

Đọc `README.md` trước: cách thêm nội dung, test và đưa lên web.

Mỗi khi thêm hoặc sửa nội dung hay tính năng, làm đủ các bước này trong cùng một commit:
1. Câu hỏi, bài mới thêm vào **cuối** danh sách (mã theo vị trí, tiến độ người học lưu theo mã).
2. Chạy `npm run test:unit`. Test sổ nội dung sẽ liệt kê chỗ khác. Tự tính lại từng đáp án mới hoặc đã sửa bằng cách khác với cách ghi trong bài, rồi mới chạy `npm run test:update`. Không dùng `--force` nếu chủ dự án chưa đồng ý.
3. Phần test nào chưa tự bao được thì viết thêm:
   - công thức mới trong `src/engine/econ.ts`: phép đối chiếu độc lập trong `scripts/verify.ts`;
   - loại câu hỏi mới: cách trả lời trong `tests/e2e/app.ts`;
   - loại khối hay đồ thị mới: luật kiểm trong `scripts/verify.ts`, và `useKept` cho thanh trượt;
   - tính năng mới: test trong `tests/e2e/`.
4. Chạy `npm run release`, commit cả `docs/index.html` và `tests/content.lock.json`.

Test hỏng thì tìm nguyên nhân. Không xoá, bỏ qua hay nới lỏng test chỉ để nó đạt.
