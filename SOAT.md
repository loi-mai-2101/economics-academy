# Quy trình soát một môn (người soát khác người soạn, và sửa thẳng)

1. Đọc `CAM-NANG.md`. Xuất môn: `npx tsx scripts/export.ts <môn>` rồi đọc **toàn bộ**, cả câu hỏi và phương án sai.
2. **Kiến thức.** Tính lại mọi con số trong chữ và mọi đáp án (viết script riêng khi cần). Tìm: câu sai hoặc gây hiểu lầm; phương án "sai" mà bào chữa được; câu thiếu dữ kiện khi đứng một mình; mâu thuẫn giữa các bài; điều chỉ đúng có điều kiện mà không nói điều kiện.
3. **Sự kiện thật.** Tên, năm, số liệu, kết quả nghiên cứu, và mọi mục người soạn báo là "theo trí nhớ" hoặc "chỉ thấy ở tóm tắt tìm kiếm": mở nguồn gốc mà tra. Không tra được thì viết lại cho khỏi cần con số đó, hoặc bỏ.
4. **Độ đủ.** So với syllabus gốc trong `sources`. Khái niệm lõi nào sinh viên phải biết mà thiếu hoặc chỉ nhắc tên thì thêm (ngắn). Ý quan trọng đã dạy mà chưa có câu hỏi thì thêm câu.
5. **Câu chữ.** Đọc với tư cách người mới, từng bài hỏi: đọc một lần có hiểu? Ví dụ bằng số có đứng trước công thức? Ký hiệu, từ mới đã được gọi tên chưa? Có chữ "vì sao" chưa? Có nghe như người nói với người, hay như sách, như văn dịch? Câu nào thừa thì bỏ, câu nào nén quá thì gỡ. Sửa thẳng, không chỉ liệt kê.
6. Câu hỏi thêm mới đặt ở **cuối** danh sách. Đừng viết lại những gì đã tốt.
7. Kiểm: `npx tsc -b` (lỗi trong môn này), `npm run -s verify -- <môn>` ra ✓, `npm run -s sweep -- <môn>` 0 lỗi, xem lại ảnh của lab/hình đã đổi, và lướt ảnh các lab khác xem có rối hay khó hiểu không.
