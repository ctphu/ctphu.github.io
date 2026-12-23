/**
 * Blog posts registry for ctphu.github.io
 *
 * Uses a plain JS global (`window.BLOG_POSTS`) instead of JSON fetch so
 * blog.html works identically over local `file:///` previews and GitHub Pages
 * without CORS errors.
 *
 * How to publish a new article:
 *   1. Copy your article HTML file(s) into `blog/` (and images into `blog/images/<slug>/`).
 *   2. Add a new object to the `window.BLOG_POSTS` array below.
 *      You may include both `en` and `vi`, or just one language — `blog.html`
 *      automatically falls back to the available language.
 *
 * Categories supported with built-in i18n labels:
 *   - 'ai-tools'      -> "AI Tools" / "Công cụ AI"
 *   - 'architecture'  -> "Architecture" / "Kiến trúc"
 *   - 'tutorials'     -> "Tutorials" / "Hướng dẫn"
 *   (Custom category slugs also work and are displayed in Title Case.)
 */

window.BLOG_POSTS = [
  {
    id: 'github-copilot-handoff',
    date: '2026-12-23',
    category: 'ai-tools',
    icon: '🔁',
    tags: ['GitHub Copilot', 'Handoff', 'Copilot CLI', 'Cloud Agent', 'Hooks'],
    en: {
      title: 'Handoff Unfinished Work with GitHub Copilot: VS Code, CLI, and Cloud Agent',
      excerpt: 'Transfer task state with handoff.md, resume a session, delegate through Copilot CLI /delegate, and load context with hooks.',
      url: 'blog/github-copilot-handoff-en.html',
      readTime: '~8 min read'
    },
    vi: {
      title: 'Đang làm dở với AI? Handoff công việc qua GitHub Copilot như thế nào?',
      excerpt: 'Cách lưu trạng thái vào handoff.md, tiếp tục trong VS Code, giao việc bằng Copilot CLI /delegate và tự động nạp ngữ cảnh với Hooks.',
      url: 'blog/github-copilot-handoff.html',
      readTime: '~8 phút đọc'
    }
  },
  {
    id: 'antigravity-quota-limit-and-caching',
    date: '2026-12-19',
    category: 'ai-tools',
    cover: 'blog/images/antigravity-quota-cache/01-hero-cover.png',
    icon: '⚡',
    featured: true,
    interactive: true,
    tags: ['Google Antigravity', 'Prompt Caching', 'KV Cache', 'Hooks', 'Quota'],
    en: {
      title: 'Hit the 5-Hour or Weekly Limit in Google Antigravity? Account Switching, Two-Layer Caching & Auto-Handoff Hooks',
      excerpt: 'Why switching accounts directly burns 10×–15× more quota, how two-layer caching and 1-hour idle TTL / re-warming behave, and how to automate unfinished-task handoffs with Hooks.',
      url: 'blog/antigravity-quota-limit-and-caching.html',
      readTime: '~9 min read'
    },
    vi: {
      title: 'Hết limit 5h / tuần trên Antigravity: Đổi tài khoản có khả thi? Giải mã cơ chế Cache 2 tầng',
      excerpt: 'Phân tích kỹ thuật về Sign-out/Sign-in đổi tài khoản khi hết limit trên Google Antigravity, 4 cái bẫy ẩn, bài toán Cache Miss đốt quota gấp 10–15× và playbook xử lý chuẩn kỹ sư.',
      url: 'blog/antigravity-quota-limit-va-co-che-cache.html',
      readTime: '~9 phút đọc'
    }
  }
];
