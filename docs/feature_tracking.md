# Feature Tracking

| Ngày | Chức năng / Tính năng | Mô tả chi tiết | Trạng thái | Tệp liên quan |
|---|---|---|---|---|
| 2026-08-04 | Thêm trang Bài giảng & Môn học | Thêm liên kết "Bài giảng" vào thanh Navigation bar trước "Liên hệ". Tạo trang trung tâm `courses.html` hiển thị thẻ môn học và các trang bài giảng chi tiết (`courses/python-programming.html`, `courses/claude-code-mastery.html`) trên nhánh `feature/courses-page`. | Hoàn thành | `index.html`, `courses.html`, `courses/python-programming.html`, `courses/claude-code-mastery.html` |
| 2026-08-04 | Cập nhật nội dung Claude Code Mastery | Cập nhật nội dung đầy đủ giáo trình Workshop 4 buổi từ file `khoa-hoc-claude-code.html` sang `courses/claude-code-mastery.html`. | Hoàn thành | `courses/claude-code-mastery.html` |
| 2026-09-11 | Hỗ trợ Đa ngôn ngữ (Tiếng Anh mặc định, Tiếng Việt thứ hai) | Triển khai hệ thống đa ngôn ngữ EN/VI với Tiếng Anh làm ngôn ngữ mặc định. Bổ sung nút chuyển đổi EN/VI trên thanh điều hướng mọi trang, lưu cấu hình vào localStorage (`site_lang`), đồng bộ nội dung các trang chính và bài giảng kèm bộ từ điển dịch thuật tập trung `js/i18n.js`. | Hoàn thành | `js/i18n.js`, `index.html`, `courses.html`, `courses/python-programming.html`, `courses/claude-code-mastery.html` |
