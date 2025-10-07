// script.js
/**
 * Enhanced Portfolio JavaScript
 * - Removed circular progress bars
 * - Kept portfolio filtering functionality
 * - Added smooth scroll behavior
 * - Implemented contact form validation
 * - Enhanced back-to-top button
 * - Improved accessibility
 */

// ===== Portfolio Filter Functionality =====
document.addEventListener('DOMContentLoaded', function() {
  const filterButtons = document.querySelectorAll('.filter-item');
  const portfolioItems = document.querySelectorAll('.post');

  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      const filterValue = this.getAttribute('data-filter');
      
      // Update active state
      filterButtons.forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      });
      this.classList.add('active');
      this.setAttribute('aria-pressed', 'true');

      // Filter portfolio items
      portfolioItems.forEach(item => {
        if (filterValue === 'all') {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 10);
        } else if (item.classList.contains(filterValue)) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 10);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });
});

// ===== Sticky Navbar on Scroll =====
document.addEventListener('DOMContentLoaded', function() {
  const navbar = document.getElementById('navbar-top');
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbar.classList.add('fixed-top');
      // Add padding to body to prevent content jump
      document.body.style.paddingTop = navbar.offsetHeight + 'px';
    } else {
      navbar.classList.remove('fixed-top');
      document.body.style.paddingTop = '0';
    }
  });
});

// ===== Back to Top Button =====
const backToTopButton = document.getElementById('btn-back-to-top');

// Show/hide button based on scroll position
window.addEventListener('scroll', function() {
  if (window.scrollY > 300) {
    backToTopButton.style.display = 'block';
  } else {
    backToTopButton.style.display = 'none';
  }
});

// Scroll to top when clicked
backToTopButton.addEventListener('click', function() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// ===== Contact Form Validation =====
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

contactForm.addEventListener('submit', function(event) {
  event.preventDefault();
  
  // Reset previous validation states
  const inputs = contactForm.querySelectorAll('.form-control');
  inputs.forEach(input => {
    input.classList.remove('is-invalid');
  });
  
  let isValid = true;
  
  // Validate name
  const nameInput = document.getElementById('nameInput');
  if (nameInput.value.trim() === '') {
    nameInput.classList.add('is-invalid');
    isValid = false;
  }
  
  // Validate email
  const emailInput = document.getElementById('emailInput');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailInput.value.trim())) {
    emailInput.classList.add('is-invalid');
    isValid = false;
  }
  
  // Validate message
  const messageInput = document.getElementById('messageInput');
  if (messageInput.value.trim() === '') {
    messageInput.classList.add('is-invalid');
    isValid = false;
  }
  
  // If form is valid, show success message
  if (isValid) {
    // Hide form temporarily
    contactForm.style.opacity = '0.5';
    
    // Show success message
    successMessage.style.display = 'block';
    
    // Reset form after 2 seconds
    setTimeout(() => {
      contactForm.reset();
      contactForm.style.opacity = '1';
      successMessage.style.display = 'none';
    }, 3000);
  }
});

// Remove invalid class on input
contactForm.querySelectorAll('.form-control').forEach(input => {
  input.addEventListener('input', function() {
    if (this.classList.contains('is-invalid')) {
      this.classList.remove('is-invalid');
    }
  });
});

// ===== Smooth Scroll for Navigation Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(event) {
    const href = this.getAttribute('href');
    
    // Ignore empty anchors or anchors that are just '#'
    if (href === '#' || href === '') {
      return;
    }
    
    event.preventDefault();
    
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      const navbarHeight = document.querySelector('.navbar').offsetHeight;
      const targetPosition = targetElement.offsetTop - navbarHeight - 20;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
      
      // Close mobile menu if open
      const navbarCollapse = document.getElementById('navbarNav');
      if (navbarCollapse.classList.contains('show')) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
          toggle: true
        });
      }
    }
  });
});

// ===== Active Navigation Link Highlighting =====
window.addEventListener('scroll', function() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  
  let currentSection = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    
    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + currentSection) {
      link.classList.add('active');
    }
  });
});

// ===== Keyboard Navigation Enhancement =====
// Ensure keyboard navigation works properly for interactive elements
document.addEventListener('DOMContentLoaded', function() {
  const interactiveElements = document.querySelectorAll('a, button, input, textarea, select');
  
  interactiveElements.forEach(element => {
    element.addEventListener('keydown', function(event) {
      // Handle Enter key for buttons that aren't submit buttons
      if (event.key === 'Enter' && this.tagName === 'BUTTON' && this.type !== 'submit') {
        event.preventDefault();
        this.click();
      }
    });
  });
});

// ===== Initialize Portfolio Item Styles =====
document.addEventListener('DOMContentLoaded', function() {
  const portfolioItems = document.querySelectorAll('.post');
  portfolioItems.forEach(item => {
    item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    item.style.opacity = '1';
    item.style.transform = 'scale(1)';
  });
});

// ===== Mobile Menu Close on Link Click =====
document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
  link.addEventListener('click', function() {
    const navbarToggler = document.querySelector('.nav-menu');
    const navbarCollapse = document.getElementById('navbarNav');
    
    // Only close if menu is open (on mobile)
    if (window.innerWidth < 768 && navbarCollapse.classList.contains('show')) {
      navbarToggler.click();
    }
  });
});