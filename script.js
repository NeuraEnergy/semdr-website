// ===== Navigation Functionality =====

// Hamburger menu toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });
}

// Close mobile menu when clicking a link
const navLinkElements = document.querySelectorAll('.nav-link');
navLinkElements.forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    }
  });
});

// Active navigation link on scroll
const sections = document.querySelectorAll('section[id]');

function updateActiveNavLink() {
  const scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinkElements.forEach(link => link.classList.remove('active'));
      if (navLink) navLink.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNavLink);

// Navbar scroll effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;

    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// ===== Hero Particles Animation =====
// Particles disabled for cleaner hero background
// function createParticles() {
//   const particlesContainer = document.getElementById('particles');
//   if (!particlesContainer) return;
//
//   const particleCount = 30;
//
//   for (let i = 0; i < particleCount; i++) {
//     const particle = document.createElement('div');
//     particle.className = 'particle';
//
//     // Random position
//     particle.style.left = Math.random() * 100 + '%';
//     particle.style.top = Math.random() * 100 + '%';
//
//     // Random animation delay
//     particle.style.animationDelay = Math.random() * 3 + 's';
//
//     particlesContainer.appendChild(particle);
//   }
// }
//
// createParticles();

// ===== Partner Cards Interaction =====
const partnerCards = document.querySelectorAll('.partner-card');
const partnerDetails = document.getElementById('partnerDetails');

partnerCards.forEach(card => {
  card.addEventListener('click', function() {
    const partnerId = this.getAttribute('data-partner');
    const detailCard = document.getElementById(`${partnerId}-details`);

    // Close all detail cards
    const allDetailCards = document.querySelectorAll('.partner-detail-card');
    allDetailCards.forEach(dc => dc.classList.remove('active'));

    // Open clicked partner's detail card
    if (detailCard) {
      detailCard.classList.add('active');

      // Scroll to details
      setTimeout(() => {
        detailCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 100);
    }
  });
});

// Close partner details
function closePartnerDetails() {
  const allDetailCards = document.querySelectorAll('.partner-detail-card');
  allDetailCards.forEach(dc => dc.classList.remove('active'));
}

// Make closePartnerDetails globally accessible
window.closePartnerDetails = closePartnerDetails;

// ===== Updates Filtering =====
const filterButtons = document.querySelectorAll('.filter-btn');
const timelineCards = document.querySelectorAll('.update-card, .timeline-item');

filterButtons.forEach(button => {
  button.addEventListener('click', function() {
    const filter = this.getAttribute('data-filter');

    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    this.classList.add('active');

    // Filter update cards and timeline items
    timelineCards.forEach(card => {
      const category = card.getAttribute('data-category');

      if (filter === 'all' || category === filter) {
        card.style.display = card.classList.contains('timeline-item') ? 'flex' : 'block';
        // Add fade-in animation
        card.style.animation = 'fadeInUp 0.5s ease-out';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ===== Scroll Animations =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in-up');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe elements for animation
const animateElements = document.querySelectorAll('.solution-card, .partner-card, .update-card, .update-preview-card, .timeline-item, .stat-card, .info-card');
animateElements.forEach(el => observer.observe(el));

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
  // Update active nav link on load
  updateActiveNavLink();

  // Add loaded class to body for any CSS transitions
  document.body.classList.add('loaded');

  console.log('SEMDR Website initialized successfully!');
});