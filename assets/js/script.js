/**
 * Ketan Shaw – Portfolio Script
 * Features: Typing Effect, Scroll Reveal, Smooth Scroll,
 *           Sticky Navbar, Active Nav Highlight, Scroll Progress,
 *           Back To Top, Card Hover Effects, Contact Form
 */

// ================================================================
// 1. SCROLL PROGRESS BAR
// ================================================================
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop    = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress     = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    bar.style.width = progress + '%';
  }, { passive: true });
}

// ================================================================
// 2. STICKY NAVBAR – add .scrolled class after scrolling 20px
// ================================================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}

// ================================================================
// 3. ACTIVE NAVIGATION HIGHLIGHT
//    Highlights nav link based on visible section
// ================================================================
function initActiveNav() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

// ================================================================
// 4. MOBILE NAV TOGGLE
// ================================================================
function initMobileNav() {
  const toggle   = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen.toString());
  });

  // Close nav when a link is clicked
  navLinks.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ================================================================
// 5. SCROLL REVEAL
//    Elements with .reveal class animate in when visible
// ================================================================
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  // Use requestAnimationFrame for performance
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // once is enough
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

// ================================================================
// 6. TYPING EFFECT
//    Cycles through an array of strings in #typing-text
// ================================================================
function initTypingEffect() {
  const el = document.getElementById('typing-text');
  if (!el) return;

  // Strings to cycle through (pulled from resume info)
  const strings = [
    'B.Tech IT Graduate',
    'Python Developer',
    'Machine Learning Enthusiast',
    'Data Science Explorer',
    'Web Developer',
    'Problem Solver',
  ];

  let   stringIndex = 0;
  let   charIndex   = 0;
  let   isDeleting  = false;
  const typeSpeed   = 90;
  const deleteSpeed = 50;
  const pauseTime   = 1800;

  function type() {
    const current = strings[stringIndex];

    if (isDeleting) {
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && charIndex === current.length) {
      // Pause at end of word
      delay = pauseTime;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      // Move to next string
      isDeleting = false;
      stringIndex = (stringIndex + 1) % strings.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  // Start after short delay for better UX
  setTimeout(type, 800);
}

// ================================================================
// 7. SMOOTH SCROLL
//    Handles anchor links with offset for fixed navbar
// ================================================================
function initSmoothScroll() {
  const NAVBAR_HEIGHT = 64;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

// ================================================================
// 8. BACK TO TOP BUTTON
// ================================================================
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener(
    'scroll',
    () => {
      btn.classList.toggle('visible', window.scrollY > 400);
    },
    { passive: true }
  );

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ================================================================
// 9. CONTACT FORM – Frontend validation & feedback
// ================================================================
function initContactForm() {
  const form   = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = form.querySelector('#name').value.trim();
    const email   = form.querySelector('#email').value.trim();
    const message = form.querySelector('#message').value.trim();

    // Basic validation
    if (!name || !email || !message) {
      showStatus('Please fill in all fields.', false);
      return;
    }

    if (!isValidEmail(email)) {
      showStatus('Please enter a valid email address.', false);
      return;
    }

    // Simulate submission (replace with real backend / mailto: link)
    showStatus('Thank you! Your message has been received.', true);
    form.reset();
  });

  function showStatus(msg, success) {
    if (!status) return;
    status.textContent = msg;
    status.style.color = success ? '#34d399' : '#f87171';
    setTimeout(() => { status.textContent = ''; }, 5000);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}

// ================================================================
// 10. CARD HOVER EFFECTS – subtle tilt on project cards
// ================================================================
function initCardHover() {
  const cards = document.querySelectorAll('.project-card');

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect  = card.getBoundingClientRect();
      const x     = (e.clientX - rect.left) / rect.width  - 0.5;
      const y     = (e.clientY - rect.top)  / rect.height - 0.5;
      const tiltX = y * -6;
      const tiltY = x *  6;
      card.style.transform = `translateY(-4px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
      card.style.transition = 'transform 0.05s ease';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease';
    });
  });
}

// ================================================================
// INITIALISE ALL FEATURES ON DOM READY
// ================================================================
document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initNavbar();
  initActiveNav();
  initMobileNav();
  initScrollReveal();
  initTypingEffect();
  initSmoothScroll();
  initBackToTop();
  initContactForm();
  initCardHover();

  // Trigger reveal for elements already in viewport on load
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) {
        el.classList.add('visible');
      }
    });
  }, 100);
});
