/* ==========================================================================
   Portfolio scripts — static/scripts.js
   ========================================================================== */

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
const roles = [
  'Artificial intelligence',
  'Computer vision',
  'Software engineer',
  'System admin'
];

let roleIndex = 0;

function typeText(text, onDone) {
  let i = 0;
  heroRoleEl.textContent = '';
  const id = setInterval(() => {
    if (i < text.length) {
      heroRoleEl.textContent += text[i];
      i++;
    } else {
      clearInterval(id);
      onDone();
    }
  }, 50);
}

function deleteText(text, onDone) {
  let i = text.length;
  const id = setInterval(() => {
    if (i >= 0) {
      heroRoleEl.textContent = text.slice(0, i);
      i--;
    } else {
      clearInterval(id);
      onDone();
    }
  }, 40);
}

function cycleRole() {
  const current = roles[roleIndex];
  typeText(current, () => {
    setTimeout(() => {
      deleteText(current, () => {
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(cycleRole, 400);
      });
    }, 2000);
  });
}

if (heroRoleEl) {
  cycleRole();
}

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
