/* ============================================
   梨园春色 — 中华戏曲文化传播平台
   Interactive logic
   ============================================ */

(function () {
  'use strict';

  // --- DOM refs ---
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = navbar.querySelector('.nav-links');
  const navAnchors = navbar.querySelectorAll('.nav-links a');

  // --- Nav scroll state ---
  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 40);

    // Highlight current section link
    const sections = document.querySelectorAll('section[id], header[id]');
    let current = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 100;
      if (y >= top) current = sec.getAttribute('id');
    });
    navAnchors.forEach((a) => {
      const href = a.getAttribute('href') || '';
      a.classList.toggle('active', href === '#' + current);
    });
  }

  // --- Mobile nav toggle ---
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navAnchors.forEach((a) => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });

  // Close mobile nav when clicking outside
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) navLinks.classList.remove('open');
  });

  // --- Scroll reveal ---
  const revealEls = document.querySelectorAll(
    '.genre-card, .timeline-card, .master-card, .rep-inner, .feature-item'
  );
  revealEls.forEach((el) => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  // --- Repertoire tabs ---
  const repTabs = document.querySelectorAll('.rep-tab');
  const repItems = document.querySelectorAll('.rep-item');

  repTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      repTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.tab;
      repItems.forEach((item) => {
        if (cat === 'all' || item.dataset.cat === cat) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // --- Interactive mask (face-changing) ---
  const maskCanvas = document.getElementById('maskCanvas');
  const maskName = document.getElementById('maskName');
  const maskDesc = document.getElementById('maskDesc');
  const swatches = document.querySelectorAll('.mask-swatch');

  const colorMap = {
    red: '#C41E3A',
    black: '#2C2C2C',
    white: '#F0EDE5',
    blue: '#3B5998',
    gold: '#C9A96E',
    green: '#4A7C59',
  };

  swatches.forEach((btn) => {
    btn.addEventListener('click', () => {
      swatches.forEach((s) => s.classList.remove('active'));
      btn.classList.add('active');
      const color = colorMap[btn.dataset.color] || btn.dataset.color;
      maskCanvas.style.background = color;
      maskName.textContent = btn.dataset.name;
      maskDesc.textContent = btn.dataset.desc;
    });
  });

  // --- Subscribe form ---
  const subscribeForm = document.getElementById('subscribeForm');
  if (subscribeForm) {
    subscribeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = subscribeForm.querySelector('input');
      if (input && input.value.trim()) {
        const btn = subscribeForm.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = '已订阅 ✓';
        btn.style.background = 'var(--jade)';
        input.value = '';
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
        }, 3000);
      }
    });
  }

  // --- Bind scroll ---
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // initial run
})();
