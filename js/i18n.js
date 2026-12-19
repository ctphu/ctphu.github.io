/**
 * i18n.js - Multi-language support for ctphu.github.io
 * Default: English ('en') | Secondary: Vietnamese ('vi')
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'site_lang';
  const DEFAULT_LANG = 'en';

  const translations = {
    en: {
      // Global Navigation & Common
      "index.meta_title": "Cao Thanh Phu — AI • Technology • Creativity",
      "index.meta_desc": "Official portfolio of Cao Thanh Phu — AI, creative technology, YouTube & digital skills training.",
      "index.og_title": "Cao Thanh Phu — AI • Technology • Creativity",
      "index.og_desc": "Applying AI to work & digital creativity. Start small, stay consistent.",
      "nav.about": "About",
      "nav.expertise": "Expertise",
      "nav.work": "Work & Projects",
      "nav.courses": "Courses",
      "nav.blog": "Blog",
      "nav.contact": "Contact",
      "nav.connect": "Connect",
      "nav.brand_title": "Cao Thanh Phu, M.Sc.",
      "footer.rights": "All rights reserved. | Start small, stay consistent.",
      "footer.built": "Minimalist, fast, and SEO-optimized. Built with ❤️",

      // Chat Widget
      "chat.launcher": "💬 AI Assistant",
      "chat.title": "AI Assistant",
      "chat.close": "Close",
      "chat.placeholder": "Ask a question...",
      "chat.send": "Send",
      "chat.sending": "Sending...",
      "chat.greeting": "Hello! I am your AI assistant. How can I help you today?",
      "chat.error": "An error occurred. Please try again later.",

      // Home: Hero
      "home.badge": "AI • Technology • Creativity",
      "home.hero_title": "I'm <span style=\"background:linear-gradient(90deg,var(--brand),var(--accent)); -webkit-background-clip:text; background-clip:text; color:transparent\">Cao Thanh Phu</span>.<br/> Applying AI to work & digital content.",
      "home.hero_lead": "20 years of software development experience across roles from Developer to Technical Architect, Project Manager, and Product Manager. Worked with enterprise clients in North America & Asia across finance, technology, and training. My mission is to help people <b>easily understand, adopt, and succeed</b> with AI.",
      "home.btn_work": "Explore Work",
      "home.btn_about": "Learn More",
      "home.stat_exp": "Years of Experience",
      "home.stat_degree": "M.Sc. Computer Science",
      "home.stat_creator": "YouTube • Tutorials",
      "home.edu_title": "Education",
      "home.edu_item1": "<b>M.Sc. in Computer Science</b> — Saigon International University",
      "home.edu_item2": "<b>B.Sc. in Information Technology</b> — VNUHCM - University of Science",
      "home.highlights_title": "Highlights",
      "home.hl_1": "Systems thinking & AI-driven workflow optimization",
      "home.hl_2": "Hands-on expertise in finance, exchanges, and portfolio management",
      "home.hl_3": "Translating complex technology into accessible insights for everyone",
      "home.btn_youtube": "▶️ YouTube",
      "home.btn_contact": "✉️ Contact",
      "home.btn_services": "💼 Services",

      // Home: About
      "about.title": "About",
      "about.quote": "“Start small, but stay consistent.” — my working philosophy when adopting AI into practice.",
      "about.exp_title": "Professional Experience",
      "about.role1_title": "Applied AI Consultant & Trainer",
      "about.role1_meta": "2023 — present • Vietnam",
      "about.role1_desc": "Architecting automated workflows, business processes & digital content systems. M.Sc. in Computer Science specializing in AI/ML/NLP.",
      "about.role2_title": "Technical Architect & Product Manager",
      "about.role2_meta": "2018 — 2022 • Blockchain & Finance",
      "about.role2_desc": "Blockchain Exchange, Investment Portfolio Management. Collaborated directly with Canadian enterprise clients, designing and building systems from the ground up.",
      "about.role3_title": "Technical Architect & Operation Manager",
      "about.role3_meta": "2012 — 2018 • Gold Exchange",
      "about.role3_desc": "High-frequency gold trading platform handling thousands of transactions/second, banking integrations, and encrypted client data security.",
      "about.role4_title": "Project Manager & Developer",
      "about.role4_meta": "2002 — 2011 • Finance & Accounting",
      "about.role4_desc": "Stock Trading Software, Accounting Management System. Built WinForms & WebForms enterprise applications with real-time financial streaming.",
      "about.tech_title": "Technical Skills",

      // Home: Expertise / Services
      "services.title": "Expertise & Services",
      "services.sub": "Focused on measurable outcomes, fast execution, and practical adoption for all levels.",
      "services.card1_title": "AI for Enterprise",
      "services.card1_desc": "Custom workflow design, automated content pipelines, and seamless AI integration into existing business processes.",
      "services.card2_title": "Training & Workshops",
      "services.card2_desc": "Hands-on curriculum for teams and individuals: taking you from 0 to 1 with real-world AI applications.",
      "services.card3_title": "Content Strategy",
      "services.card3_desc": "YouTube and social media channel development, technical SEO, editorial calendars, and systematic production pipelines.",

      // Home: Work / Projects
      "work.title": "Featured Projects",
      "work.sub": "Major enterprise systems and platforms delivered over 20 years across finance, blockchain, and AI.",
      "work.role_label": "Role:",
      "work.p1_title": "Blockchain Exchange Management System",
      "work.p1_role": "Technical Architect & Product Manager",
      "work.p1_desc": "Complete digital asset exchange management platform featuring matching engine, trade execution, real-time order books, and blockchain wallet custody. Provided REST & WebSocket APIs for automated trading clients.",
      "work.p2_title": "Gold Exchange Management & Operation",
      "work.p2_role": "Technical Architect & Operation Manager",
      "work.p2_desc": "Trading and operations engine for gold bullion exchange handling high-concurrency order flows, low-latency live market quotes, bank clearing integrations, and sensitive customer data encryption.",
      "work.p3_title": "Investment Portfolio Management System",
      "work.p3_role": "Technical Architect & Project Manager",
      "work.p3_desc": "Multi-asset portfolio management system for investment funds and institutional investors. Enabled mandate-based automated strategy execution with high-throughput migration utilities from legacy platforms.",
      "work.p4_title": "Stock Trading Software",
      "work.p4_role": "Project Manager",
      "work.p4_desc": "Real-time securities trading workstation. Implemented financial math algorithms (IRR, realized/unrealized gain & loss) and WebSocket push channels for live equity feeds.",
      "work.p5_title": "Accounting Management System",
      "work.p5_role": ".NET Developer & Team Leader",
      "work.p5_desc": "Comprehensive accounting, procurement, and inventory control ERP software for enterprise commerce.",

      // Home: Contact
      "contact.title": "Contact & Connect",
      "contact.sub": "Reach out via email or social platforms. Looking forward to discussing opportunities and ideas!",
      "contact.info_title": "Information",
      "contact.btn_email": "✉️ Send Email",
      "contact.btn_youtube": "Subscribe on YouTube",

      // Courses Hub (`courses.html`)
      "courses_hub.meta_title": "Courses & Lectures — Cao Thanh Phu, M.Sc.",
      "courses_hub.meta_desc": "Comprehensive lecture slides, study guides, code repositories, and hands-on exercises by Cao Thanh Phu, M.Sc.",
      "courses_hub.badge": "📚 Official Courses & Learning Materials",
      "courses_hub.title": "Courses & Lectures Directory",
      "courses_hub.lead": "Comprehensive lecture slides, reference materials, sample code repositories, and hands-on practice labs for students and course participants.",
      "courses_hub.search_placeholder": "Search courses, topics, keywords...",
      "courses_hub.cat_all": "All",
      "courses_hub.cat_prog": "Programming",
      "courses_hub.cat_ai": "AI & Automation",
      "courses_hub.c1_title": "Python Programming",
      "courses_hub.c1_tag_prog": "Programming",
      "courses_hub.c1_desc": "Master Python programming from core syntax, data structures, and object-oriented programming (OOP) to data analysis with Pandas/NumPy and workflow automation.",
      "courses_hub.c1_duration": "12 Weeks (45 Periods)",
      "courses_hub.c1_chapters": "9 Chapters",
      "courses_hub.c1_btn": "View Course",
      "courses_hub.c2_title": "Claude Code Mastery for Developers",
      "courses_hub.c2_desc": "Supercharge your developer productivity with Claude Code, master advanced prompt engineering, build autonomous AI agentic workflows, and automate engineering lifecycles.",
      "courses_hub.c2_duration": "8 Weeks (30 Periods)",
      "courses_hub.c2_modules": "6 Modules",
      "courses_hub.c2_btn": "View Course",

      // Course Detail: Python (`courses/python-programming.html`)
      "py_course.meta_title": "Course: Python Programming — Cao Thanh Phu, M.Sc.",
      "py_course.meta_desc": "Comprehensive syllabus, lecture slides, Jupyter notebooks, and assignments for Python Programming.",
      "py_course.breadcrumb_home": "Home",
      "py_course.breadcrumb_courses": "Courses",
      "py_course.badge_level": "Fundamentals & Advanced",
      "py_course.title": "Course: Python Programming & Applications",
      "py_course.lead": "Curated collection of lecture slides, presentation materials, hands-on Jupyter Notebooks, and practice assignments for Python Programming students.",
      "py_course.duration": "Duration: 12 Weeks (45 Periods)",
      "py_course.instructor": "Instructor: Cao Thanh Phu, M.Sc.",
      "py_course.obj_title": "Course Objectives",
      "py_course.obj_1": "Master algorithmic thinking and modern Python programming syntax.",
      "py_course.obj_2": "Build proficiency in Object-Oriented Programming (OOP) and exception handling in Python.",
      "py_course.obj_3": "Proficiently apply Pandas and NumPy libraries for real-world exploratory data analysis.",
      "py_course.obj_4": "Design and implement a complete, functional Python application as a capstone project.",
      "py_course.curriculum_title": "Course Curriculum (9 Chapters)",
      "py_course.ch1_title": "Chapter 1: Python Overview & Environment Setup",
      "py_course.ch1_desc": "Introduction to Python history, advantages, Anaconda ecosystem, Jupyter Notebook, and VS Code configuration.",
      "py_course.ch2_title": "Chapter 2: Variables, Data Types & Operators",
      "py_course.ch2_desc": "Variables, primitive types (int, float, str, bool), arithmetic, comparison, and logical operators.",
      "py_course.ch3_title": "Chapter 3: Control Flow & Loops",
      "py_course.ch3_desc": "Conditional branching (if-elif-else), loops (for, while, break, continue) and foundational algorithm challenges.",
      "py_course.ch4_title": "Chapter 4: Functions & Modules",
      "py_course.ch4_desc": "Function declaration (def), parameters, return values, variable scopes, lambda expressions, and module imports.",
      "py_course.ch5_title": "Chapter 5: Data Structures (List, Tuple, Dict, Set)",
      "py_course.ch5_desc": "Collection indexing, slicing, mutations, traversals, and Pythonic List Comprehensions.",
      "py_course.ch6_title": "Chapter 6: Object-Oriented Programming (OOP)",
      "py_course.ch6_desc": "Classes, Objects, Inheritance, Encapsulation, Polymorphism, and modular object design.",
      "py_course.ch7_title": "Chapter 7: File I/O & Exception Handling",
      "py_course.ch7_desc": "Reading and writing TXT, CSV, JSON files with robust try-except-finally error handling.",
      "py_course.ch8_title": "Chapter 8: Data Analysis Fundamentals (Pandas & NumPy)",
      "py_course.ch8_desc": "NumPy arrays, Pandas DataFrames, data filtering, aggregation, and Matplotlib visualization.",
      "py_course.ch9_title": "Chapter 9: Capstone Project & Course Wrap-up",
      "py_course.ch9_desc": "Final team project guidance, milestone deliverables, rubric evaluation, and defense.",
      "py_course.sidebar_title": "Course Information",
      "py_course.info_code": "Course Code",
      "py_course.info_credits": "Credits",
      "py_course.info_credits_val": "3 Credits",
      "py_course.info_format": "Format",
      "py_course.info_format_val": "Offline / Hybrid",
      "py_course.info_lang": "Language",
      "py_course.info_lang_val": "English & Vietnamese",
      "py_course.info_req": "Prerequisites",
      "py_course.info_req_val": "Personal Laptop",
      "py_course.back_btn": "← Back to Courses Directory",

      // Course Detail: Claude Code (`courses/claude-code-mastery.html`)
      "cc_course.meta_title": "Claude Code Mastery — Professional Developer Workshop",
      "cc_course.back_link": "← Back to Courses",
      "cc_course.sidebar_kicker": "WORKSHOP TRAINING",
      "cc_course.nav_home": "Course Overview",
      "cc_course.nav_taskflow": "TaskFlow Project",
      "cc_course.nav_group": "4 WORKSHOP SESSIONS",
      "cc_course.nav_w1": "Session 1 — Agentic Fundamentals",
      "cc_course.nav_w2": "Session 2 — Context & Memory",
      "cc_course.nav_w3": "Session 3 — System Extensibility",
      "cc_course.nav_w4": "Session 4 — Harness Engineering",
      "cc_course.hero_sub": "Master AI Agents<br>in Daily Software Development",
      "cc_course.hero_lead": "4 sessions × 2.0 hours: from agentic mindset, context window optimization, system extensibility, to enterprise-grade guardrails — 75% hands-on lab time.",
      "cc_course.chip_time": "4 sessions × 2.0 hours",
      "cc_course.chip_format": "0.5h theory + 1.5h lab per session",
      "cc_course.chip_project": "Hands-on with real repo",
      "cc_course.obj_section": "Target Outcomes",
      "cc_course.obj_heading": "What You Will Master",
      "cc_course.obj1_title": "1. Agentic Coding Mindset",
      "cc_course.obj1_desc": "Learn how to steer and collaborate with an autonomous AI agent capable of invoking tools and self-correcting code in an execution loop — shifting your role from coder to Architect / Tech Lead.",
      "cc_course.obj2_title": "2. High-Efficiency Context Management",
      "cc_course.obj2_desc": "Master token pruning, context window discipline, and persistent repository memory through CLAUDE.md.",
      "cc_course.obj3_title": "3. System Extensibility",
      "cc_course.obj3_desc": "Leverage 6 extension mechanisms (Skills, Subagents, MCP, Hooks, Custom Commands, Plugins) using a structured Decision Matrix.",
      "cc_course.obj4_title": "4. Enterprise Guardrails & Harnessing",
      "cc_course.obj4_desc": "Build deterministic verification pipelines, external tool connections, and enforce code quality via Harness Engineering principles.",
      "cc_course.journey_kicker": "Curriculum Journey",
      "cc_course.journey_heading": "The 4-Session Road",
      "cc_course.b1_title": "Session 1 · Agentic Coding Fundamentals",
      "cc_course.b1_desc": "Environment setup, mastering the Agentic Loop (Context → Act → Verify), and observing the agent self-heal real repository bugs. <em>Learn to <strong>command</strong> the agent.</em>",
      "cc_course.b2_title": "Session 2 · Context & Memory",
      "cc_course.b2_desc": "Prevent context bloat, utilize /context /compact /clear, target files with @, and author robust CLAUDE.md configs. <em>Learn to <strong>maintain</strong> the agent.</em>",
      "cc_course.b3_title": "Session 3 · System Extensibility",
      "cc_course.b3_desc": "6 extensibility mechanisms and Decision Matrix; build Skills, Custom Commands, and delegate tasks to Subagents. <em>Learn to <strong>scale</strong> the agent.</em>",
      "cc_course.b4_title": "Session 4 · Harness Engineering",
      "cc_course.b4_desc": "The Ratchet principle, 4-layer guardrail architecture, deterministic hooks, and automated review loops. <em>Learn to <strong>trust</strong> the agent.</em>",
      "cc_course.instructor_kicker": "Instructor",
      "cc_course.prep_kicker": "Prerequisites",
      "cc_course.prep_heading": "Before Session 1",
      "cc_course.footer": "Claude Code Mastery — Internal Training Workshop · Instructor: Cao Thanh Phu, M.Sc. · linkedin.com/in/ctphu",

      // Blog Hub (`blog.html`)
      "blog_hub.meta_title": "Blog & Engineering Notes — Cao Thanh Phu, M.Sc.",
      "blog_hub.meta_desc": "Deep-dive articles, technical analyses, architecture notes, and interactive guides on AI tools and software engineering by Cao Thanh Phu, M.Sc.",
      "blog_hub.badge": "✍️ Engineering Notes & AI Insights",
      "blog_hub.title": "Blog & Technical Articles",
      "blog_hub.lead": "In-depth technical breakdowns, practical AI engineering notes, caching mechanics, and interactive guides — written in English and Vietnamese.",
      "blog_hub.search_placeholder": "Search articles, tags, keywords...",
      "blog_hub.cat_all": "All",
      "blog_hub.cat_ai_tools": "AI Tools",
      "blog_hub.cat_architecture": "Architecture",
      "blog_hub.cat_tutorials": "Tutorials",
      "blog_hub.read_article": "Read Article",
      "blog_hub.interactive": "Interactive",
      "blog_hub.empty_title": "No matching articles found",
      "blog_hub.empty_desc": "Try clearing your search query or switching to a different category.",
      "blog_hub.reset_filters": "Reset filters",
      "blog_hub.count_one": "1 article",
      "blog_hub.count_many": "{count} articles"
    },
    vi: {
      // Global Navigation & Common
      "index.meta_title": "Cao Thanh Phú — AI • Công nghệ • Sáng tạo",
      "index.meta_desc": "Trang cá nhân chính thức của Cao Thanh Phú — AI, công nghệ sáng tạo, YouTube & đào tạo kỹ năng số.",
      "index.og_title": "Cao Thanh Phú — AI • Công nghệ • Sáng tạo",
      "index.og_desc": "Ứng dụng AI vào công việc & sáng tạo. Start small, stay consistent.",
      "nav.about": "Giới thiệu",
      "nav.expertise": "Chuyên môn",
      "nav.work": "Dự án & Nội dung",
      "nav.courses": "Bài giảng",
      "nav.blog": "Blog",
      "nav.contact": "Liên hệ",
      "nav.connect": "Kết nối",
      "nav.brand_title": "ThS. Cao Thanh Phú",
      "footer.rights": "Tất cả quyền được bảo lưu. | Start small, stay consistent.",
      "footer.built": "Thiết kế tối giản, nhanh, chuẩn SEO. Build with ❤️",

      // Chat Widget
      "chat.launcher": "💬 Hỗ trợ AI",
      "chat.title": "Trợ lý AI",
      "chat.close": "Đóng",
      "chat.placeholder": "Nhập câu hỏi...",
      "chat.send": "Gửi",
      "chat.sending": "Đang gửi...",
      "chat.greeting": "Xin chào! Mình là trợ lý AI. Bạn cần hỗ trợ gì hôm nay?",
      "chat.error": "Đã có lỗi xảy ra. Vui lòng thử lại sau.",

      // Home: Hero
      "home.badge": "AI • Công nghệ • Sáng tạo",
      "home.hero_title": "Mình là <span style=\"background:linear-gradient(90deg,var(--brand),var(--accent)); -webkit-background-clip:text; background-clip:text; color:transparent\">Cao Thanh Phú</span>.<br/> Ứng dụng AI vào công việc & nội dung số.",
      "home.hero_lead": "20 năm kinh nghiệm phát triển phần mềm, đảm nhiệm nhiều vai trò từ Developer đến Technical Architect, Project Manager, Product Manager. Làm việc với khách hàng tại Mỹ & Châu Á trong lĩnh vực tài chính, công nghệ và đào tạo. Sứ mệnh của mình là giúp mọi người <b>dễ hiểu – dễ làm – dễ thành công</b> với AI.",
      "home.btn_work": "Xem nội dung",
      "home.btn_about": "Tìm hiểu thêm",
      "home.stat_exp": "Năm kinh nghiệm",
      "home.stat_degree": "ThS. Khoa học Máy tính",
      "home.stat_creator": "YouTube • Hướng dẫn",
      "home.edu_title": "Học vấn",
      "home.edu_item1": "<b>ThS. Khoa học Máy tính</b> — ĐH Quốc tế Sài Gòn",
      "home.edu_item2": "<b>Cử nhân CNTT</b> — ĐH Khoa học Tự nhiên TP.HCM",
      "home.highlights_title": "Điểm nổi bật",
      "home.hl_1": "Tư duy hệ thống & tối ưu hoá quy trình bằng AI",
      "home.hl_2": "Kinh nghiệm thực tế trong tài chính, sàn giao dịch, quản lý quỹ",
      "home.hl_3": "Chia sẻ kiến thức dễ hiểu cho người mới bắt đầu",
      "home.btn_youtube": "▶️ YouTube",
      "home.btn_contact": "✉️ Liên hệ",
      "home.btn_services": "💼 Dịch vụ",

      // Home: About
      "about.title": "Giới thiệu",
      "about.quote": "“Start small, but stay consistent.” — triết lý làm việc của mình khi áp dụng AI vào thực tế.",
      "about.exp_title": "Kinh nghiệm chuyên môn",
      "about.role1_title": "Tư vấn & Đào tạo AI ứng dụng",
      "about.role1_meta": "2023 — nay • Việt Nam",
      "about.role1_desc": "Xây dựng quy trình, workflow tự động hóa & nội dung số. ThS. Khoa học Máy tính với chuyên môn AI/ML/NLP.",
      "about.role2_title": "Technical Architect & Product Manager",
      "about.role2_meta": "2018 — 2022 • Blockchain & Tài chính",
      "about.role2_desc": "Blockchain Exchange, Investment Portfolio Management. Làm việc trực tiếp với khách hàng Canada, thiết kế và xây dựng hệ thống từ đầu.",
      "about.role3_title": "Technical Architect & Operation Manager",
      "about.role3_meta": "2012 — 2018 • Gold Exchange",
      "about.role3_desc": "Hệ thống giao dịch vàng, xử lý hàng nghìn giao dịch/giây, tích hợp ngân hàng, mã hóa thông tin khách hàng.",
      "about.role4_title": "Project Manager & Developer",
      "about.role4_meta": "2002 — 2011 • Tài chính & Kế toán",
      "about.role4_desc": "Stock Trading Software, Accounting Management System. Phát triển ứng dụng WinForms, WebForms, xử lý dữ liệu realtime.",
      "about.tech_title": "Kỹ năng kỹ thuật",

      // Home: Expertise / Services
      "services.title": "Chuyên môn & Dịch vụ",
      "services.sub": "Tập trung vào kết quả có thể đo lường, triển khai nhanh, phù hợp người mới bắt đầu.",
      "services.card1_title": "AI cho doanh nghiệp",
      "services.card1_desc": "Thiết kế workflow, tự động hóa nội dung, tích hợp AI vào quy trình hiện tại.",
      "services.card2_title": "Đào tạo & Workshop",
      "services.card2_desc": "Chương trình dành cho đội nhóm/ cá nhân: từ 0 đến 1 với AI một cách thực tế.",
      "services.card3_title": "Chiến lược nội dung",
      "services.card3_desc": "Xây dựng kênh YouTube/ social, SEO, lịch nội dung và hệ thống hoá sản xuất.",

      // Home: Work / Projects
      "work.title": "Dự án đã hoàn thành",
      "work.sub": "Các dự án lớn đã thực hiện trong 20 năm qua, từ hệ thống tài chính đến blockchain và AI.",
      "work.role_label": "Vai trò:",
      "work.p1_title": "Blockchain Exchange Management System",
      "work.p1_role": "Technical Architect & Product Manager",
      "work.p1_desc": "Hệ thống quản lý sàn giao dịch Blockchain bao gồm Matching system, Trade management, Real-time price board, và Blockchain wallet management. Cung cấp APIs cho Auto trading application.",
      "work.p2_title": "Gold Exchange Management & Operation",
      "work.p2_role": "Technical Architect & Operation Manager",
      "work.p2_desc": "Hệ thống quản lý và vận hành sàn giao dịch vàng với khả năng xử lý hàng nghìn giao dịch/giây, hiển thị dữ liệu realtime, tích hợp ngân hàng, và mã hóa thông tin khách hàng.",
      "work.p3_title": "Investment Portfolio Management System",
      "work.p3_role": "Technical Architect & Project Manager",
      "work.p3_desc": "Hệ thống quản lý danh mục đầu tư cho Investment Funds và nhà đầu tư. Cho phép nhà đầu tư ủy quyền quỹ đầu tư thực hiện đầu tư theo mô hình chiến lược cụ thể. Bao gồm data migration tool để import dữ liệu từ nhiều hệ thống cũ khác nhau.",
      "work.p4_title": "Stock Trading Software",
      "work.p4_role": "Project Manager",
      "work.p4_desc": "Ứng dụng WinForms quản lý giao dịch chứng khoán, bảng giá realtime. Áp dụng các thuật toán tính toán IRR, Realize gain/loss. Sử dụng web sockets để cung cấp dữ liệu realtime.",
      "work.p5_title": "Accounting Management System",
      "work.p5_role": ".NET Developer & Team Leader",
      "work.p5_desc": "Hệ thống quản lý kế toán, mua hàng và tồn kho. Ứng dụng WinForms sử dụng Visual Studio controls.",

      // Home: Contact
      "contact.title": "Liên hệ & Kết nối",
      "contact.sub": "Ưu tiên email hoặc mạng xã hội. Hẹn gặp bạn trong một buổi trao đổi ngắn!",
      "contact.info_title": "Thông tin",
      "contact.btn_email": "✉️ Gửi email",
      "contact.btn_youtube": "Theo dõi YouTube",

      // Courses Hub (`courses.html`)
      "courses_hub.meta_title": "Bài Giảng & Môn Học — ThS. Cao Thanh Phú",
      "courses_hub.meta_desc": "Danh sách bài giảng, học liệu, slide và bài tập thực hành các môn học của ThS. Cao Thanh Phú.",
      "courses_hub.badge": "📚 Học liệu & Khoá học chính thức",
      "courses_hub.title": "Danh Sách Môn Học & Bài Giảng",
      "courses_hub.lead": "Hệ thống slide bài giảng, tài liệu tham khảo, mã nguồn mẫu và bài tập thực hành dành cho sinh viên & học viên trong các khoá đào tạo.",
      "courses_hub.search_placeholder": "Tìm kiếm môn học, từ khóa...",
      "courses_hub.cat_all": "Tất cả",
      "courses_hub.cat_prog": "Lập trình",
      "courses_hub.cat_ai": "AI & Automation",
      "courses_hub.c1_title": "Lập Trình Python",
      "courses_hub.c1_tag_prog": "Lập Trình",
      "courses_hub.c1_desc": "Nền tảng lập trình Python từ cú pháp cơ bản, cấu trúc dữ liệu, lập trình hướng đối tượng (OOP) đến xử lý dữ liệu với Pandas/NumPy và tự động hóa công việc.",
      "courses_hub.c1_duration": "12 Tuần (45 Tiết)",
      "courses_hub.c1_chapters": "9 Chương",
      "courses_hub.c1_btn": "Xem Bài Giảng",
      "courses_hub.c2_title": "Claude Code Mastery for Developers",
      "courses_hub.c2_desc": "Bứt phá hiệu suất lập trình với Claude Code, làm chủ kỹ thuật Prompt Engineering chuyên sâu, xây dựng AI Agentic Workflows và tự động hóa quy trình dev.",
      "courses_hub.c2_duration": "8 Tuần (30 Tiết)",
      "courses_hub.c2_modules": "6 Module",
      "courses_hub.c2_btn": "Xem Bài Giảng",

      // Course Detail: Python (`courses/python-programming.html`)
      "py_course.meta_title": "Môn Học: Lập Trình Python — ThS. Cao Thanh Phú",
      "py_course.meta_desc": "Chi tiết bài giảng, slide, notebook và bài tập môn Lập Trình Python - ThS. Cao Thanh Phú.",
      "py_course.breadcrumb_home": "Trang chủ",
      "py_course.breadcrumb_courses": "Bài giảng",
      "py_course.badge_level": "Cơ bản & Nâng cao",
      "py_course.title": "Môn Học: Lập Trình Python & Ứng Dụng",
      "py_course.lead": "Trang tổng hợp bài giảng, slide thuyết trình, Jupyter Notebooks thực hành và đề bài bài tập dành cho học viên tham gia môn Lập Trình Python.",
      "py_course.duration": "Thời lượng: 12 Tuần (45 Tiết)",
      "py_course.instructor": "Giảng viên: ThS. Cao Thanh Phú",
      "py_course.obj_title": "Mục Tiêu Môn Học",
      "py_course.obj_1": "Nắm vững tư duy thuật toán và cú pháp ngôn ngữ lập trình Python.",
      "py_course.obj_2": "Thạo lập trình hướng đối tượng (OOP) và xử lý ngoại lệ trong Python.",
      "py_course.obj_3": "Sử dụng thành thạo thư viện Pandas & NumPy để phân tích dữ liệu cơ bản.",
      "py_course.obj_4": "Xây dựng hoàn chỉnh một đồ án lập trình ứng dụng Python thực tế.",
      "py_course.curriculum_title": "Nội Dung Bài Giảng (9 Chương)",
      "py_course.ch1_title": "Chương 1: Tổng quan Python & Cài đặt môi trường",
      "py_course.ch1_desc": "Giới thiệu lịch sử Python, ưu điểm, môi trường Anaconda, Jupyter Notebook và VS Code.",
      "py_course.ch2_title": "Chương 2: Biến, Kiểu dữ liệu & Toán tử",
      "py_course.ch2_desc": "Khái niệm biến, kiểu dữ liệu int, float, str, bool. Các toán tử số học, so sánh và logic.",
      "py_course.ch3_title": "Chương 3: Cấu trúc rẽ nhánh & Vòng lặp",
      "py_course.ch3_desc": "Lệnh if-elif-else, vòng lặp for, while, break, continue và ứng dụng giải thuật toán cơ bản.",
      "py_course.ch4_title": "Chương 4: Hàm (Functions) & Module",
      "py_course.ch4_desc": "Định nghĩa hàm (def), tham số truyền vào, giá trị trả về, phạm vi biến (scope), lambda function và import module.",
      "py_course.ch5_title": "Chương 5: Cấu trúc dữ liệu List, Tuple, Dictionary, Set",
      "py_course.ch5_desc": "Thao tác truy xuất, thêm, sửa, xóa, duyệt và List Comprehension trong Python.",
      "py_course.ch6_title": "Chương 6: Lập trình hướng đối tượng (OOP)",
      "py_course.ch6_desc": "Lớp (Class), Đối tượng (Object), Thừa kế (Inheritance), Đóng gói (Encapsulation) và Đa hình (Polymorphism).",
      "py_course.ch7_title": "Chương 7: Thao tác File & Xử lý ngoại lệ",
      "py_course.ch7_desc": "Đọc ghi file TXT, CSV, JSON và kỹ thuật xử lý lỗi try-except-finally.",
      "py_course.ch8_title": "Chương 8: Nhập môn Xử lý dữ liệu (Pandas & NumPy)",
      "py_course.ch8_desc": "Làm quen với Mảng (Array NumPy), DataFrame (Pandas), lọc dữ liệu và vẽ biểu đồ với Matplotlib.",
      "py_course.ch9_title": "Chương 9: Đồ án môn học & Tổng kết",
      "py_course.ch9_desc": "Hướng dẫn làm đồ án cuối kỳ, tiêu chí đánh giá và nghiệm thu bài tập nhóm.",
      "py_course.sidebar_title": "Thông Tin Khoá Học",
      "py_course.info_code": "Mã môn học",
      "py_course.info_credits": "Số tín chỉ",
      "py_course.info_credits_val": "3 Tín chỉ",
      "py_course.info_format": "Hình thức học",
      "py_course.info_format_val": "Offline / Hybrid",
      "py_course.info_lang": "Ngôn ngữ",
      "py_course.info_lang_val": "Tiếng Việt",
      "py_course.info_req": "Yêu cầu",
      "py_course.info_req_val": "Laptop cá nhân",
      "py_course.back_btn": "← Quay lại danh sách môn",

      // Course Detail: Claude Code (`courses/claude-code-mastery.html`)
      "cc_course.meta_title": "Claude Code Mastery — Khóa đào tạo cho lập trình viên",
      "cc_course.back_link": "← Danh sách môn học",
      "cc_course.sidebar_kicker": "KHÓA ĐÀO TẠO",
      "cc_course.nav_home": "Tổng quan khóa học",
      "cc_course.nav_taskflow": "Dự án TaskFlow",
      "cc_course.nav_group": "4 BUỔI WORKSHOP",
      "cc_course.nav_w1": "Buổi 1 — Nền tảng Agentic",
      "cc_course.nav_w2": "Buổi 2 — Context & Memory",
      "cc_course.nav_w3": "Buổi 3 — Mở rộng hệ thống",
      "cc_course.nav_w4": "Buổi 4 — Harness Engineering",
      "cc_course.hero_sub": "Làm chủ AI Agent<br>trong công việc lập trình",
      "cc_course.hero_lead": "Khóa workshop 4 buổi × 2 giờ: từ tư duy Agentic Coding, quản lý context, mở rộng hệ thống, đến xây guardrails chuẩn enterprise — 75% thời lượng là thực hành trực tiếp.",
      "cc_course.chip_time": "4 buổi × 2.0 giờ",
      "cc_course.chip_format": "0.5h lý thuyết + 1.5h lab mỗi buổi",
      "cc_course.chip_project": "Thực hành trên dự án thật",
      "cc_course.obj_section": "Mục tiêu",
      "cc_course.obj_heading": "Sau khóa học, bạn sẽ làm chủ",
      "cc_course.obj1_title": "1. Tư duy Agentic Coding",
      "cc_course.obj1_desc": "Hiểu cách tương tác và điều khiển một AI Agent có khả năng tự gọi công cụ và chạy vòng lặp sửa mã nguồn — chuyển từ người gõ code sang vai trò Kiến trúc sư / PM.",
      "cc_course.obj2_title": "2. Quản lý Context hiệu quả",
      "cc_course.obj2_desc": "Làm chủ kỹ thuật điều tiết token, context window và cấu hình bộ nhớ bền vững qua CLAUDE.md.",
      "cc_course.obj3_title": "3. Mở rộng năng lực hệ thống",
      "cc_course.obj3_desc": "Áp dụng đúng 6 cơ chế mở rộng (Skill, Subagent, MCP, Hook, Custom Command, Plugin) bằng Ma trận quyết định.",
      "cc_course.obj4_title": "4. Tích hợp thực tế & Guardrails",
      "cc_course.obj4_desc": "Tự xây kịch bản tự động hóa, kết nối API ngoài, và thiết kế quy trình tất định ép chất lượng code theo nguyên lý Harness Engineering.",
      "cc_course.journey_kicker": "Lộ trình",
      "cc_course.journey_heading": "Hành trình 4 buổi",
      "cc_course.b1_title": "B1 · Nền tảng Agentic Coding",
      "cc_course.b1_desc": "Cài đặt môi trường, hiểu Vòng lặp Agentic (Context → Act → Verify), và tận mắt xem agent tự sửa bug thật. <em>Bạn học cách <strong>chỉ huy</strong> một agent.</em>",
      "cc_course.b2_title": "B2 · Context & Memory",
      "cc_course.b2_desc": "Chống phình context window, 3 lệnh /context /compact /clear, chọn lọc bằng @ và viết CLAUDE.md. <em>Bạn học cách <strong>nuôi</strong> agent.</em>",
      "cc_course.b3_title": "B3 · Mở rộng hệ thống",
      "cc_course.b3_desc": "6 cơ chế mở rộng và Ma trận quyết định; tự tay xây Skill, Custom Command và giao việc cho Subagent. <em>Bạn học cách <strong>mở rộng</strong> agent.</em>",
      "cc_course.b4_title": "B4 · Harness Engineering",
      "cc_course.b4_desc": "Nguyên tắc Ratchet, kiến trúc guardrail 4 lớp, hook tất định và vòng review tự động. <em>Bạn học cách <strong>tin</strong> agent.</em>",
      "cc_course.instructor_kicker": "Giảng viên",
      "cc_course.prep_kicker": "Chuẩn bị",
      "cc_course.prep_heading": "Trước khi vào Buổi 1",
      "cc_course.footer": "Claude Code Mastery — Khóa đào tạo nội bộ · Giảng viên: ThS. Cao Thanh Phú · linkedin.com/in/ctphu",

      // Blog Hub (`blog.html`)
      "blog_hub.meta_title": "Blog & Ghi chú Kỹ thuật — ThS. Cao Thanh Phú",
      "blog_hub.meta_desc": "Các bài viết chuyên sâu, phân tích kỹ thuật, ghi chú kiến trúc và hướng dẫn tương tác về công cụ AI và phát triển phần mềm của ThS. Cao Thanh Phú.",
      "blog_hub.badge": "✍️ Ghi chú Kỹ thuật & Góc nhìn AI",
      "blog_hub.title": "Blog & Bài viết Chuyên sâu",
      "blog_hub.lead": "Phân tích kỹ thuật thực chiến, cơ chế hoạt động của công cụ AI, tối ưu quota/cache và các hướng dẫn có công cụ tương tác — song ngữ Anh & Việt.",
      "blog_hub.search_placeholder": "Tìm bài viết, chủ đề, từ khóa...",
      "blog_hub.cat_all": "Tất cả",
      "blog_hub.cat_ai_tools": "Công cụ AI",
      "blog_hub.cat_architecture": "Kiến trúc",
      "blog_hub.cat_tutorials": "Hướng dẫn",
      "blog_hub.read_article": "Đọc bài viết",
      "blog_hub.interactive": "Tương tác",
      "blog_hub.empty_title": "Không tìm thấy bài viết phù hợp",
      "blog_hub.empty_desc": "Hãy thử xóa từ khóa tìm kiếm hoặc chọn danh mục khác.",
      "blog_hub.reset_filters": "Đặt lại bộ lọc",
      "blog_hub.count_one": "1 bài viết",
      "blog_hub.count_many": "{count} bài viết"
    }
  };

  function getCurrentLang() {
    return localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
  }

  function setLanguage(lang) {
    if (lang !== 'en' && lang !== 'vi') lang = DEFAULT_LANG;
    localStorage.setItem(STORAGE_KEY, lang);
    applyLanguage(lang);
  }

  function applyLanguage(lang) {
    document.documentElement.lang = lang;
    const dict = translations[lang] || translations[DEFAULT_LANG];

    // 1. Text elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // 2. HTML elements with data-i18n-html
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    // 3. Placeholder attributes
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) {
        el.placeholder = dict[key];
      }
    });

    // 4. Aria labels
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key]) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    // 5. Page title
    const titleEl = document.querySelector('[data-i18n-title]');
    if (titleEl) {
      const key = titleEl.getAttribute('data-i18n-title');
      if (dict[key]) document.title = dict[key];
    }

    // 6. Meta description & OpenGraph tags
    const metaDesc = document.querySelector('meta[name="description"][data-i18n-meta]');
    if (metaDesc) {
      const key = metaDesc.getAttribute('data-i18n-meta');
      if (dict[key]) metaDesc.setAttribute('content', dict[key]);
    }
    const ogTitle = document.querySelector('meta[property="og:title"][data-i18n-meta]');
    if (ogTitle) {
      const key = ogTitle.getAttribute('data-i18n-meta');
      if (dict[key]) ogTitle.setAttribute('content', dict[key]);
    }
    const ogDesc = document.querySelector('meta[property="og:description"][data-i18n-meta]');
    if (ogDesc) {
      const key = ogDesc.getAttribute('data-i18n-meta');
      if (dict[key]) ogDesc.setAttribute('content', dict[key]);
    }

    // 7. Update Switcher buttons active state
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const btnLang = btn.getAttribute('data-lang');
      if (btnLang === lang) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }
    });

    // Dispatch global event for custom listeners (chat widget, search logic, etc.)
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang, dict } }));
  }

  function initLanguageSwitcher() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const selectedLang = this.getAttribute('data-lang');
        setLanguage(selectedLang);
      });
    });
  }

  // Expose to window
  window.i18n = {
    getLang: getCurrentLang,
    setLang: setLanguage,
    apply: applyLanguage,
    t: function (key) {
      const lang = getCurrentLang();
      return (translations[lang] && translations[lang][key]) || translations[DEFAULT_LANG][key] || key;
    }
  };

  // Run on DOMContentLoaded or immediately if already loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      applyLanguage(getCurrentLang());
      initLanguageSwitcher();
    });
  } else {
    applyLanguage(getCurrentLang());
    initLanguageSwitcher();
  }
})();
