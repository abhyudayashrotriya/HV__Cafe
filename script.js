const preloader = document.getElementById('preloader');
const progressBar = document.getElementById('progressBar');
const customCursor = document.getElementById('customCursor');
const scrollTopBtn = document.getElementById('scrollTopBtn');
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const hero = document.querySelector('.hero');
const typewriterTarget = document.getElementById('typewriter');
const counters = document.querySelectorAll('.counter');
const revealElements = document.querySelectorAll('.reveal');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const galleryItems = document.querySelectorAll('.gallery-item');
const reservationForm = document.getElementById('reservationForm');
const formMessage = document.getElementById('formMessage');
const newsletterForm = document.getElementById('newsletterForm');
const newsletterMessage = document.getElementById('newsletterMessage');
const navItems = document.querySelectorAll('.nav-item');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      if (entry.target.classList.contains('counter')) return;
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

window.addEventListener('DOMContentLoaded', () => {
  typeWriterEffect();
  initParticles();
  initReveal();
  initTiltCards();
  initTestimonials();
  initGalleryLightbox();
});

let hasScrolled = false;

window.addEventListener('scroll', () => {
  if (!hasScrolled) {
    preloader.classList.add('hidden');
    hasScrolled = true;
  }
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPct = docHeight ? scrollTop / docHeight : 0;
  progressBar.style.transform = `scaleX(${scrollPct})`;
  navbar.classList.toggle('scrolled', scrollTop > 60);
  scrollTopBtn.classList.toggle('visible', scrollTop > 500);
  updateActiveNav();
});

window.addEventListener('mousemove', (event) => {
  customCursor.style.left = `${event.clientX}px`;
  customCursor.style.top = `${event.clientY}px`;
});

document.querySelectorAll('.btn, .nav-item, .gallery-item, .testimonial-card, .menu-card, .special-card').forEach((item) => {
  item.addEventListener('mouseenter', () => {
    customCursor.style.transform = 'translate(-50%, -50%) scale(1.8)';
    customCursor.style.background = 'rgba(200, 155, 60, 0.22)';
  });
  item.addEventListener('mouseleave', () => {
    customCursor.style.transform = 'translate(-50%, -50%) scale(1)';
    customCursor.style.background = 'transparent';
  });
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

function typeWriterEffect() {
  const phrases = [
    'Handcrafted brews, freshly baked delights, and a warm atmosphere that turns every sip into a memorable experience.',
  ];
  let index = 0;
  let char = 0;
  let current = '';
  let isDeleting = false;
  const type = () => {
    const fullText = phrases[index];
    if (isDeleting) {
      current = fullText.substring(0, char -= 1);
    } else {
      current = fullText.substring(0, char += 1);
    }
    typewriterTarget.textContent = current;
    if (!isDeleting && char === fullText.length) {
      isDeleting = true;
      setTimeout(type, 2000);
    } else if (isDeleting && char === 0) {
      isDeleting = false;
      index = (index + 1) % phrases.length;
      setTimeout(type, 500);
    } else {
      setTimeout(type, isDeleting ? 40 : 45);
    }
  };
  type();
}

function initReveal() {
  revealElements.forEach((el) => revealObserver.observe(el));
}

function initTiltCards() {
  const cards = document.querySelectorAll('.tilt-card');
  cards.forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      card.style.transform = `perspective(900px) rotateX(${(-y / 20).toFixed(2)}deg) rotateY(${(x / 20).toFixed(2)}deg) translateZ(4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateZ(0)';
    });
  });
}

function initTestimonials() {
  let current = 0;
  const changeSlide = () => {
    testimonialCards.forEach((card, index) => {
      card.classList.toggle('active', index === current);
    });
    current = (current + 1) % testimonialCards.length;
  };
  changeSlide();
  setInterval(changeSlide, 6000);
}

function initGalleryLightbox() {
  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const src = item.dataset.src || item.querySelector('img').src;
      lightboxImg.src = src;
      lightbox.classList.add('active');
    });
  });
  lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.classList.remove('active');
  });
}

function updateActiveNav() {
  const sections = document.querySelectorAll('main section[id]');
  const scrollPos = window.scrollY + window.innerHeight / 3;
  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.id;
    const link = document.querySelector(`.nav-item[href="#${id}"]`);
    if (scrollPos >= top && scrollPos < top + height) {
      navItems.forEach((item) => item.classList.remove('active'));
      if (link) link.classList.add('active');
    }
  });
}

function initParticles() {
  const layer = document.getElementById('particleLayer');
  const count = 30;
  for (let i = 0; i < count; i += 1) {
    const particle = document.createElement('span');
    particle.className = 'particle';
    const size = Math.random() * 8 + 4;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.opacity = `${Math.random() * 0.6 + 0.2}`;
    particle.style.animationDuration = `${Math.random() * 12 + 8}s`;
    particle.style.animationDelay = `${Math.random() * 4}s`;
    layer.appendChild(particle);
  }
}

const particleStyle = document.createElement('style');
particleStyle.textContent = `.particle { position: absolute; background: rgba(245, 230, 211, 0.7); border-radius: 50%; filter: blur(1px); animation: drift 14s linear infinite; }
@keyframes drift { 0% { transform: translateY(0) translateX(0); } 50% { transform: translateY(-32px) translateX(12px); } 100% { transform: translateY(0) translateX(-10px); } }`;
document.head.appendChild(particleStyle);

counters.forEach((counter) => {
  const updateCount = () => {
    const target = +counter.dataset.target;
    const count = +counter.innerText;
    const increment = target / 120;
    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(updateCount, 20);
    } else {
      counter.innerText = target;
    }
  };
  const countObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        updateCount();
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  countObserver.observe(counter);
});

reservationForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const guests = document.getElementById('guests').value;
  if (!name || !email || !date || !time || !guests) {
    formMessage.textContent = 'Please complete all fields to reserve your table.';
    return;
  }
  formMessage.textContent = 'Reservation confirmed! We look forward to serving you soon.';
  reservationForm.reset();
  setTimeout(() => { formMessage.textContent = ''; }, 5000);
});

newsletterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const emailInput = document.getElementById('newsletter');
  if (!emailInput.value.trim()) {
    newsletterMessage.textContent = 'Please enter a valid email.';
    return;
  }
  newsletterMessage.textContent = 'Subscribed successfully. Enjoy fresh news from BrownBrew.';
  newsletterForm.reset();
  setTimeout(() => { newsletterMessage.textContent = ''; }, 4500);
});
