# Design Specification: Courses & Lecture Pages

**Date:** 2026-08-04  
**Author:** ThS. Cao Thanh Phú & AI Assistant  
**Status:** Approved  

---

## 1. Overview
Add a new **"Bài giảng" (Lectures/Courses)** section to `ctphu.github.io`.  
The section consists of:
1. A navigation link in the top header (placed right before "Liên hệ").
2. A course index page (`courses.html`) listing available courses in modern card-style layouts.
3. Subpages for each individual course placed in `courses/` directory containing structured curriculum, lesson materials, slides, code samples, and exercises.

---

## 2. Navigation Update (`index.html` & Header Components)
- Add `<a href="courses.html">Bài giảng</a>` into `.nav-links` before `<a href="#contact">Liên hệ</a>`.
- Ensure consistent navigation across all pages (`index.html`, `courses.html`, and course subpages).

---

## 3. Course Index Page (`courses.html`)
- **Theme & Aesthetics**: Matches existing dark theme (`#0b1220` radial background, Inter font, glassmorphism card styling, CSS variables).
- **Hero Section**: Title "Học liệu & Bài giảng Môn học", subtitle highlighting continuous digital learning and AI application.
- **Initial Course Cards**:
  1. **Lập Trình Python**:
     - Description: Nền tảng lập trình Python từ cơ bản đến nâng cao, xử lý dữ liệu và tự động hóa.
     - Target Link: `courses/python-programming.html`
  2. **Claude Code Mastery for Developers**:
     - Description: Làm chủ AI-assisted coding, quy trình phát triển phần mềm hiện đại cùng Claude Code & Agentic Workflows.
     - Target Link: `courses/claude-code-mastery.html`

---

## 4. Course Detail Pages (`courses/*.html`)
- **Location**:
  - `courses/python-programming.html`
  - `courses/claude-code-mastery.html`
- **Structure**:
  1. **Breadcrumb & Header**: Quick back navigation, course badge, meta info (duration, level, last updated).
  2. **Course Overview**: Learning objectives with stylized checkmarks and course highlights.
  3. **Interactive Curriculum**: Accordion/List of modules/chapters containing lesson titles, slides, downloadable code templates, and exercises.
  4. **Resources & Assignments**: Textbooks, GitHub repos, end-of-course assignment guidelines.

---

## 5. File Structure
```
/
├── index.html (updated with 'Bài giảng' link in header)
├── courses.html (new page: Course hub)
└── courses/
    ├── python-programming.html (new page: Python course detail)
    └── claude-code-mastery.html (new page: Claude Code course detail)
```
