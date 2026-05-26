/* ═══════════════════════════════════════════════════
   OFENTJE PHALA — PORTFOLIO JS
═══════════════════════════════════════════════════ */

// ── Year ─────────────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

// ── Navbar scroll effect ──────────────────────────
const navbar   = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Navbar shrink
  navbar.classList.toggle('scrolled', scrollY > 60);

  // Back to top button
  backToTop.classList.toggle('visible', scrollY > 400);

  // Active nav link
  updateActiveLink();
});

// ── Hamburger menu ────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ── Active nav link on scroll ─────────────────────
function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');

  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) current = section.getAttribute('id');
  });

  links.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// ── Scroll reveal ─────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Staggered delay for grid children
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

// Observe all section children that should reveal
document.querySelectorAll(
  '.about .section-inner, .project-card, .timeline-item, .contact-inner, .section-header'
).forEach((el, i) => {
  el.classList.add('reveal');
  el.dataset.delay = (i % 4) * 80; // stagger within groups
  revealObserver.observe(el);
});

// ── Contact form ──────────────────────────────────
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Basic validation
  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    shake(contactForm);
    return;
  }

  if (!isValidEmail(email)) {
    shake(document.getElementById('email'));
    return;
  }

  // Simulate sending — swap with your backend / EmailJS / Formspree
  const btn = contactForm.querySelector('button[type="submit"]');
  btn.textContent = 'Sending…';
  btn.disabled = true;

  setTimeout(() => {
    contactForm.reset();
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    btn.disabled = false;
    formSuccess.classList.add('show');
    setTimeout(() => formSuccess.classList.remove('show'), 5000);
  }, 1400);
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shake(el) {
  el.style.animation = 'none';
  el.offsetHeight; // reflow
  el.style.animation = 'shake 0.45s ease';
  setTimeout(() => el.style.animation = '', 500);
}

// Inject shake keyframe
const style = document.createElement('style');
style.textContent = `
@keyframes shake {
  0%,100% { transform: translateX(0); }
  20%      { transform: translateX(-8px); }
  40%      { transform: translateX(8px); }
  60%      { transform: translateX(-5px); }
  80%      { transform: translateX(5px); }
}
`;
document.head.appendChild(style);

// ── Smooth scroll for anchor links ───────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ── Typing effect on home role (optional) ─────────
const roles = ['Software Developer', 'QA Engineer', 'Frontend Dev', 'Test Automator'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const roleEls = document.querySelectorAll('.role-tag');
if (roleEls.length >= 1) {
  const typingEl = roleEls[0];
  typingEl.textContent = '';

  function type() {
    const current = roles[roleIndex];
    if (isDeleting) {
      typingEl.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingEl.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 60 : 100;

    if (!isDeleting && charIndex === current.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  // Start after a short delay so the page loads first
  setTimeout(type, 1200);
}

// ── Cursor sparkle trail (subtle, opt-in) ────────
const isMobile = window.matchMedia('(max-width: 768px)').matches;
if (!isMobile) {
  document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.85) createSparkle(e.clientX, e.clientY);
  });
}

function createSparkle(x, y) {
  const sparkle = document.createElement('div');
  const symbols = ['✿', '❀', '·', '✦', '˖'];
  sparkle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  sparkle.style.cssText = `
    position: fixed;
    left: ${x}px;
    top: ${y}px;
    pointer-events: none;
    z-index: 9999;
    font-size: ${8 + Math.random() * 10}px;
    color: ${Math.random() > 0.5 ? '#e8789e' : '#d4a0c8'};
    opacity: 0.7;
    transform: translate(-50%, -50%);
    animation: sparkleAnim 0.9s ease forwards;
  `;
  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 900);
}

const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
@keyframes sparkleAnim {
  0%   { opacity: 0.7; transform: translate(-50%, -50%) scale(1); }
  100% { opacity: 0; transform: translate(-50%, calc(-50% - 30px)) scale(0.4); }
}`;
document.head.appendChild(sparkleStyle);
