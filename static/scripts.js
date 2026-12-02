/* ==========================================================================
   Portfolio scripts — static/scripts.js
   ========================================================================== */

const PORTFOLIO_I18N = {
  en: {
    pageTitle: 'Trần Tây — Portfolio',
    navHome: 'Home',
    navToggle: 'Toggle navigation',
    navSections: 'Section navigation',
    navAbout: 'About',
    navSkills: 'Skills',
    navTools: 'Tools',
    navProjects: 'Projects',
    navContact: 'Contact',
    heroAria: 'Introduction',
    heroLabel: 'AI student & builder',
    heroRole1: 'Artificial intelligence',
    heroRole2: 'Computer vision',
    heroRole3: 'Software engineer',
    heroRole4: 'System admin',
    heroProjects: 'View projects',
    heroContact: 'Get in touch',
    aboutHeading: 'About',
    aboutP1: "I'm an AI student focused on computer vision and general machine learning. I build models, web applications, and tools — and I enjoy pushing what is possible with the technology available today.",
    aboutP2Html: 'Currently studying at <a href="https://lhu.edu.vn/" target="_blank" rel="noopener">Lac Hong University</a>. Three years of self-taught Python and C++. Always learning.',
    skillsHeading: 'Skills',
    skillsLanguages: 'Languages',
    skillsLibraries: 'Libraries',
    skillsFrameworks: 'Frameworks & tools',
    toolsHeading: 'Tools',
    toolsIntro: 'Interactive utilities built with the nova-design system. Each tool lives on its own page.',
    live: 'Live',
    styleTitle: 'Style generator',
    styleDesc: 'Customize nova-design colors and typography, preview the changes live, then download your own copy as a ZIP.',
    neuralTitle: 'Neural playground',
    neuralDesc: 'Build a tiny neural network, choose its features and shape, and watch the decision boundary learn in real time.',
    qrTitle: 'QR tool',
    qrDesc: 'Generate styled QR codes or read one from an uploaded, dropped, or pasted image. Everything runs in your browser.',
    imageTitle: 'Image editor',
    imageDesc: 'Crop, draw, rotate, and export an image without uploading it.',
    moreTitle: 'More tools',
    moreDesc: 'New utilities will appear here as they are built.',
    comingSoon: 'Coming soon',
    openTool: 'Open tool',
    projectsHeading: 'Projects',
    badgeCV: 'Computer vision',
    badgeML: 'Machine learning',
    badgeWeb: 'Web',
    badgeResearch: 'Research',
    badgeTool: 'Tool',
    project1Title: 'Project 1',
    project1Desc: 'Short description of project 1 — what it does and why it matters.',
    project2Title: 'Project 2',
    project2Desc: 'Short description of project 2 — what it does and why it matters.',
    project3Title: 'Project 3',
    project3Desc: 'Short description of project 3 — what it does and why it matters.',
    project4Title: 'Project 4',
    project4Desc: 'Short description of project 4 — what it does and why it matters.',
    project5Title: 'Project 5',
    project5Desc: 'Short description of project 5 — what it does and why it matters.',
    viewProject: 'View project',
    contactHeading: 'Contact',
    contactIntro: 'Reach me through any of the channels below.'
  },
  vi: {
    pageTitle: 'Trần Tây — Hồ sơ',
    navHome: 'Trang chủ',
    navToggle: 'Mở hoặc đóng điều hướng',
    navSections: 'Điều hướng mục',
    navAbout: 'Giới thiệu',
    navSkills: 'Kỹ năng',
    navTools: 'Công cụ',
    navProjects: 'Dự án',
    navContact: 'Liên hệ',
    heroAria: 'Giới thiệu',
    heroLabel: 'Sinh viên AI & người xây dựng',
    heroRole1: 'Trí tuệ nhân tạo',
    heroRole2: 'Thị giác máy tính',
    heroRole3: 'Kỹ sư phần mềm',
    heroRole4: 'Quản trị hệ thống',
    heroProjects: 'Xem dự án',
    heroContact: 'Liên hệ',
    aboutHeading: 'Giới thiệu',
    aboutP1: 'Tôi là sinh viên AI, tập trung vào thị giác máy tính và học máy tổng quát. Tôi xây dựng mô hình, ứng dụng web và công cụ — và tôi thích đẩy xa những gì công nghệ hiện tại có thể làm.',
    aboutP2Html: 'Hiện đang học tại <a href="https://lhu.edu.vn/" target="_blank" rel="noopener">Đại học Lạc Hồng</a>. Ba năm tự học Python và C++. Luôn học hỏi.',
    skillsHeading: 'Kỹ năng',
    skillsLanguages: 'Ngôn ngữ',
    skillsLibraries: 'Thư viện',
    skillsFrameworks: 'Framework & công cụ',
    toolsHeading: 'Công cụ',
    toolsIntro: 'Các tiện ích tương tác được xây dựng với hệ thống nova-design. Mỗi công cụ có trang riêng.',
    live: 'Hoạt động',
    styleTitle: 'Trình tạo giao diện',
    styleDesc: 'Tùy biến màu sắc và kiểu chữ của nova-design, xem trước thay đổi trực tiếp, rồi tải bản sao của bạn dưới dạng ZIP.',
    neuralTitle: 'Sân chơi mạng nơ-ron',
    neuralDesc: 'Xây dựng một mạng nơ-ron nhỏ, chọn đặc trưng và cấu trúc, rồi xem ranh giới quyết định học theo thời gian thực.',
    qrTitle: 'Công cụ QR',
    qrDesc: 'Tạo mã QR có kiểu dáng hoặc đọc mã từ ảnh tải lên, kéo thả hay dán. Mọi thứ chạy trong trình duyệt của bạn.',
    imageTitle: 'Trình chỉnh sửa ảnh',
    imageDesc: 'Cắt, vẽ, xoay và xuất ảnh mà không cần tải lên.',
    moreTitle: 'Thêm công cụ',
    moreDesc: 'Các tiện ích mới sẽ xuất hiện ở đây khi được xây dựng.',
    comingSoon: 'Sắp ra mắt',
    openTool: 'Mở công cụ',
    projectsHeading: 'Dự án',
    badgeCV: 'Thị giác máy tính',
    badgeML: 'Học máy',
    badgeWeb: 'Web',
    badgeResearch: 'Nghiên cứu',
    badgeTool: 'Công cụ',
    project1Title: 'Dự án 1',
    project1Desc: 'Mô tả ngắn về dự án 1 — nó làm gì và vì sao quan trọng.',
    project2Title: 'Dự án 2',
    project2Desc: 'Mô tả ngắn về dự án 2 — nó làm gì và vì sao quan trọng.',
    project3Title: 'Dự án 3',
    project3Desc: 'Mô tả ngắn về dự án 3 — nó làm gì và vì sao quan trọng.',
    project4Title: 'Dự án 4',
    project4Desc: 'Mô tả ngắn về dự án 4 — nó làm gì và vì sao quan trọng.',
    project5Title: 'Dự án 5',
    project5Desc: 'Mô tả ngắn về dự án 5 — nó làm gì và vì sao quan trọng.',
    viewProject: 'Xem dự án',
    contactHeading: 'Liên hệ',
    contactIntro: 'Liên hệ với tôi qua bất kỳ kênh nào dưới đây.'
  }
};

const portfolioI18n = window.NovaI18n;
if (portfolioI18n) {
  portfolioI18n.init({ dictionaries: PORTFOLIO_I18N });
}

/* --------------------------------------------------------------------------
   SMOOTH SCROLL — anchor links
   -------------------------------------------------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (event) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    closeSidebar(); // close mobile sidebar on nav click
  });
});

/* --------------------------------------------------------------------------
   SIDEBAR TOGGLE — mobile hamburger opens/closes the left sidebar
   -------------------------------------------------------------------------- */
const toggleBtn = document.querySelector('.nav-menu-toggle');
const sideNav   = document.getElementById('sideNav');
const overlay   = document.getElementById('sideNavOverlay');

function openSidebar() {
  sideNav.setAttribute('aria-hidden', 'false');
  overlay.setAttribute('aria-hidden', 'false');
  toggleBtn.setAttribute('aria-expanded', 'true');
}

function closeSidebar() {
  sideNav.setAttribute('aria-hidden', 'true');
  overlay.setAttribute('aria-hidden', 'true');
  toggleBtn.setAttribute('aria-expanded', 'false');
}

if (toggleBtn && sideNav) {
  toggleBtn.addEventListener('click', () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    isOpen ? closeSidebar() : openSidebar();
  });
}

if (overlay) {
  overlay.addEventListener('click', closeSidebar);
}

/* Escape key closes sidebar */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeSidebar();
});

/* --------------------------------------------------------------------------
   SCROLL-SPY — highlights the active sidebar link as the user scrolls
   Uses IntersectionObserver; threshold chosen so the active link updates
   when a section occupies at least 20% of the viewport.
   -------------------------------------------------------------------------- */
const sideNavLinks = document.querySelectorAll('.side-nav-link');

function setActiveLink(id) {
  sideNavLinks.forEach(link => {
    const matches = link.getAttribute('href') === '#' + id;
    link.setAttribute('aria-current', matches ? 'true' : 'false');
  });
}

const sections = document.querySelectorAll('section[id]');

if (sections.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActiveLink(entry.target.id);
      }
    });
  }, {
    rootMargin: '-20% 0px -60% 0px', // fires when section crosses the upper third
    threshold: 0,
  });

  sections.forEach(section => observer.observe(section));
}

/* --------------------------------------------------------------------------
   HERO ROLE TYPER
   Cycles through roles, typing and deleting each one.
   -------------------------------------------------------------------------- */
const heroRoleEl = document.getElementById('heroRole');
const ROLE_KEYS = ['heroRole1', 'heroRole2', 'heroRole3', 'heroRole4'];
const roleFallback = [
  'Artificial intelligence',
  'Computer vision',
  'Software engineer',
  'System admin'
];

let roles = ROLE_KEYS.map((key, index) => (
  portfolioI18n ? portfolioI18n.t(key) : roleFallback[index]
));
let roleIndex = 0;
let roleRun = 0;

function typeText(text, onDone, run) {
  let i = 0;
  heroRoleEl.textContent = '';
  const id = setInterval(() => {
    if (run !== roleRun) {
      clearInterval(id);
      return;
    }
    if (i < text.length) {
      heroRoleEl.textContent += text[i];
      i++;
    } else {
      clearInterval(id);
      onDone();
    }
  }, 50);
}

function deleteText(text, onDone, run) {
  let i = text.length;
  const id = setInterval(() => {
    if (run !== roleRun) {
      clearInterval(id);
      return;
    }
    if (i >= 0) {
      heroRoleEl.textContent = text.slice(0, i);
      i--;
    } else {
      clearInterval(id);
      onDone();
    }
  }, 40);
}

function cycleRole(run) {
  if (run !== roleRun) return;
  const current = roles[roleIndex];
  typeText(current, () => {
    if (run !== roleRun) return;
    setTimeout(() => {
      if (run !== roleRun) return;
      deleteText(current, () => {
        if (run !== roleRun) return;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(() => cycleRole(run), 400);
      }, run);
    }, 2000);
  }, run);
}

function restartRoleCycle() {
  roleRun += 1;
  roleIndex = 0;
  if (heroRoleEl) cycleRole(roleRun);
}

if (portfolioI18n) {
  portfolioI18n.onChange(() => {
    roles = ROLE_KEYS.map(key => portfolioI18n.t(key));
    restartRoleCycle();
  });
}

restartRoleCycle();

/* --------------------------------------------------------------------------
   NOVA TOOLS PLUGIN API
   Future interactive tools register here with:

     window.NovaTools.register({
       id:          'color-picker',          // unique string
       title:       'Color palette generator',
       description: 'Pick a base color ...',
       badge:       'Live',                  // optional badge text
       bare:        false,                   // true = no card header/title/description
       mount(container) {
         // Build and append your tool's DOM into `container`.
         // `container` is a <div class="tool-card-body"> inside a card.
       },
     });

   Cards render in the order tools are registered.
   Call register() before DOMContentLoaded or after — both work.
   -------------------------------------------------------------------------- */
(function () {
  const grid        = document.getElementById('toolsGrid');
  const registry    = [];
  let   domReady    = false;

  function renderTool(tool) {
    if (!grid) return;

    const article = document.createElement('article');
    article.className = 'card tool-card' + (tool.bare ? ' tool-card--bare' : '');
    article.setAttribute('aria-label', tool.title);

    const header = document.createElement('div');
    header.className = 'tool-card-header';
    if (tool.badge) {
      const badge = document.createElement('span');
      badge.className = 'badge badge-accent';
      badge.textContent = tool.badge;
      header.appendChild(badge);
    }

    const title = document.createElement('h3');
    title.className = 'tool-card-title';
    title.textContent = tool.title;

    const desc = document.createElement('p');
    desc.className = 'tool-card-desc';
    desc.textContent = tool.description || '';

    const body = document.createElement('div');
    body.className = 'tool-card-body';

    if (!tool.bare) {
      article.appendChild(header);
      article.appendChild(title);
      if (tool.description) article.appendChild(desc);
    }
    article.appendChild(body);

    grid.appendChild(article);

    try {
      tool.mount(body);
    } catch (err) {
      console.error('[NovaTools] mount() failed for tool "' + tool.id + '":', err);
      const errMsg = document.createElement('p');
      errMsg.style.color = 'var(--danger-fg)';
      errMsg.style.fontSize = 'var(--text-xs)';
      errMsg.textContent = 'Tool failed to load.';
      body.appendChild(errMsg);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    domReady = true;
    // Remove placeholder cards once real tools register
    if (grid && registry.length > 0) {
      grid.querySelectorAll('.tool-card--placeholder').forEach(el => el.remove());
    }
    registry.forEach(renderTool);
  });

  window.NovaTools = {
    /**
     * Register an interactive tool.
     * @param {object} opts
     * @param {string}   opts.id          - Unique identifier
     * @param {string}   opts.title       - Display name
     * @param {string}  [opts.description]- Short description
     * @param {string}  [opts.badge]      - Badge label (e.g. 'Live', 'Beta')
     * @param {boolean} [opts.bare]       - Skip the card header/title/description
     * @param {function} opts.mount       - Called with a container element; build DOM inside it
     */
    register(opts) {
      if (!opts || typeof opts.mount !== 'function') {
        console.warn('[NovaTools] register() requires a mount() function.');
        return;
      }
      registry.push(opts);
      if (domReady) {
        // Late registration (e.g. a dynamically loaded script)
        if (grid) {
          grid.querySelectorAll('.tool-card--placeholder').forEach(el => el.remove());
        }
        renderTool(opts);
      }
    },

    /** Returns a copy of the current registry (read-only). */
    list() {
      return registry.slice();
    },
  };
}());
