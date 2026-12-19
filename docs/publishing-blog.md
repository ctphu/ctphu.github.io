# Hướng dẫn xuất bản bài Blog mới (Publishing Guide)

Trang Blog của `ctphu.github.io` được thiết kế không cần bước build (zero-build) và hoạt động trực tiếp trên cả GitHub Pages lẫn khi mở file cục bộ (`file:///`).

Chỉ cần **2 bước** để đăng bài blog HTML mới:

## Bước 1: Chép file bài viết và hình ảnh vào `blog/`

- Đặt file HTML bài viết vào thư mục `blog/` (có thể có bản tiếng Anh, tiếng Việt hoặc cả hai):
  ```
  blog/
  ├── posts.js
  ├── ten-bai-viet.html
  ├── ten-bai-viet-vi.html        (tùy chọn nếu song ngữ)
  └── images/
      └── ten-bai-viet/
          ├── 01-cover.png
          └── 02-diagram.png
  ```
- Trong file HTML bài viết, dùng đường dẫn ảnh tương đối `./images/<ten-bai-viet>/...`.
- Nên gắn nút quay lại trang Blog và liên kết chuyển ngôn ngữ trên thanh `<header>` để đồng bộ với website:
  ```html
  <a class="brand" href="../index.html">...</a>
  <div class="nav-actions">
    <a class="btn-ghost" href="../blog.html" style="text-decoration:none;">← Blog</a>
    <div class="lang-pill">
      <a href="./ten-bai-viet.html" onclick="try{localStorage.setItem('site_lang','en')}catch(e){}">EN</a>
      <span class="active">VI</span>
    </div>
  </div>
  ```

## Bước 2: Khai báo bài viết trong `blog/posts.js`

Mở `blog/posts.js` và thêm 1 object vào mảng `window.BLOG_POSTS`:

```js
{
  id: 'ten-bai-viet',
  date: '2026-12-25',               // Định dạng YYYY-MM-DD (tự động sắp xếp mới nhất lên đầu)
  category: 'ai-tools',             // 'ai-tools' | 'architecture' | 'tutorials' (hoặc slug tùy ý)
  cover: 'blog/images/ten-bai-viet/01-cover.png', // Tùy chọn; để trống sẽ hiện icon fallback
  icon: '🚀',                       // Dùng khi không có ảnh cover
  featured: false,
  interactive: false,               // true nếu bài có simulator / checklist tương tác
  tags: ['AI', 'Workflow'],
  en: {
    title: 'Article Title in English',
    excerpt: 'Short 1–2 sentence summary shown on the Blog card.',
    url: 'blog/ten-bai-viet.html',
    readTime: '~6 min read'
  },
  vi: {
    title: 'Tiêu đề bài viết tiếng Việt',
    excerpt: 'Tóm tắt ngắn 1–2 câu hiển thị trên thẻ Blog.',
    url: 'blog/ten-bai-viet-vi.html',
    readTime: '~6 phút đọc'
  }
}
```

> **Lưu ý:** Nếu bài viết chỉ có 1 ngôn ngữ (chỉ `en` hoặc chỉ `vi`), chỉ cần giữ lại key ngôn ngữ đó — trang `blog.html` sẽ tự động fallback sang phiên bản hiện có.

## Kiểm tra trước khi push

Mở `blog.html` bằng trình duyệt (hoặc Live Server) và kiểm tra:
1. Thẻ bài viết mới hiển thị đúng ảnh bìa, tiêu đề, ngày đăng, tags.
2. Chuyển nút `EN / VI` trên thanh điều hướng cập nhật đúng nội dung và liên kết.
3. Thanh tìm kiếm và bộ lọc danh mục hoạt động bình thường.
4. Click vào bài viết và nút `← Blog` điều hướng chính xác.
