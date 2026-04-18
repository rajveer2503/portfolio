window.onload = function () {
    const images = [
      "img/DSC_0033.jpg",
      "img/i2.jpg",
      "img/i3.jpg",
      "img/i1.jpg"
    ];

    const randomImage = images[Math.floor(Math.random() * images.length)];

    document.getElementById("profileImage").src = randomImage;
  };



/* ── DATA ─────────────────────────────────────────────── */
const skills = [
  "React.js","Node.js","Express.js","MongoDB","JavaScript","HTML5","CSS3",
  "REST APIs","Git & GitHub","VS Code","DSA","SQL", "Mongoose","JWT Auth","Tailwind CSS"
];

const projects = [
  {
    icon: "🛒",
    name: "ServiceHub Marketplace",
    desc: "A full-stack service-based marketplace platform connecting customers with local service providers. Features user auth, real-time listings, and booking management.",
    tags: ["React","Node.js","MongoDB","Express","JWT"],
    link: "https://github.com/rajveer253",
    linkLabel: "View on GitHub"
  },
  {
    icon: "⚙️",
    name: "Backend Utility Toolkit",
    desc: "A collection of reusable backend utilities for Node.js applications — rate limiting, error handling middleware, token management, and request logging.",
    tags: ["Node.js","Express","MongoDB","Middleware"],
    link: "https://github.com/rajveer253",
    linkLabel: "View on GitHub"
  },
  {
    icon: "🔐",
    name: "Auth Boilerplate API",
    desc: "Production-ready RESTful authentication API built with Node.js and MongoDB. Includes JWT access/refresh tokens, hashed passwords, and role-based access control.",
    tags: ["Node.js","MongoDB","JWT","REST API","Bcrypt"],
    link: "https://github.com/rajveer253",
    linkLabel: "View on GitHub"
  },
  {
    icon: "📊",
    name: "DSA Practice Tracker",
    desc: "A personal tracker for LeetCode / DSA problem-solving progress, categorizing problems by topic and difficulty. Helps maintain a structured approach to interview prep.",
    tags: ["React","JavaScript","LocalStorage"],
    link: "https://github.com/rajveer253",
    linkLabel: "View on GitHub"
  }
];

/* ── RENDER SKILLS ───────────────────────────────────── */
const skillsGrid = document.getElementById('skillsGrid');
skills.forEach((s, i) => {
  const el = document.createElement('div');
  el.className = 'skill-pill reveal';
  el.style.transitionDelay = (i * 0.04) + 's';
  el.innerHTML = `<span class="skill-dot"></span>${s}`;
  skillsGrid.appendChild(el);
});

/* ── RENDER PROJECTS ─────────────────────────────────── */
const projectsGrid = document.getElementById('projectsGrid');
projects.forEach((p, i) => {
  const el = document.createElement('div');
  el.className = 'project-card reveal';
  el.style.transitionDelay = (i * 0.1) + 's';
  el.innerHTML = `
    <div class="project-icon">${p.icon}</div>
    <div class="project-name">${p.name}</div>
    <div class="project-desc">${p.desc}</div>
    <div class="project-tags">${p.tags.map(t=>`<span class="project-tag">${t}</span>`).join('')}</div>
    <a class="project-link" href="${p.link}" target="_blank" rel="noopener">
      ${p.linkLabel}
      <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </a>`;
  projectsGrid.appendChild(el);
});

/* ── SCROLL REVEAL ───────────────────────────────────── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ── THEME TOGGLE ────────────────────────────────────── */
const themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', () => {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  themeBtn.textContent = isDark ? '☾' : '☀';
});

/* ── HAMBURGER ───────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

/* ── CURSOR GLOW ─────────────────────────────────────── */
const glow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top  = e.clientY + 'px';
});

/* ── ACTIVE NAV LINK ─────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
const scrollSpy = () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--accent)' : '';
    a.style.background = a.getAttribute('href') === `#${current}` ? 'var(--accent-subtle)' : '';
  });
};
window.addEventListener('scroll', scrollSpy, { passive: true });
