import { initRouter } from './router.js';
import { Navbar } from './components/navbar.js';
import { Footer } from './components/footer.js';
import { WhatsAppWidget } from './components/whatsapp-widget.js';
import { initScrollAnimations } from './utils/animations.js';

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
  // Render layout components
  document.getElementById('main-nav').innerHTML = Navbar();
  document.getElementById('main-footer').innerHTML = Footer();
  document.getElementById('whatsapp-widget').innerHTML = WhatsAppWidget();

  // Initialize interactive components
  initNavbar();
  initBackToTop();
  initWhatsAppWidget();

  // Initialize router
  initRouter();
  
  // Initialize scroll animations
  setTimeout(initScrollAnimations, 100); // Small delay to let initial DOM paint
});

// --- Component Initializers ---

function initNavbar() {
  const navbar = document.getElementById('main-nav');
  const toggleBtn = navbar.querySelector('.nav-toggle');
  const navMenu = navbar.querySelector('.nav-menu');
  const navLinks = navbar.querySelectorAll('.nav-link');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      toggleBtn.classList.toggle('active');
      navMenu.classList.toggle('open');
      document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        toggleBtn.classList.remove('active');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

function initWhatsAppWidget() {
  const fab = document.querySelector('.whatsapp-fab');
  if (!fab) return;

  const btn = fab.querySelector('.whatsapp-btn');
  const popup = fab.querySelector('.whatsapp-popup');
  
  if (btn && popup) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      popup.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
      if (!fab.contains(e.target) && popup.classList.contains('open')) {
        popup.classList.remove('open');
      }
    });
  }
}
