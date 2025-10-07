// script.js
/**
 * Enhanced Portfolio JavaScript
 * - Removed portfolio filtering functionality (no longer needed)
 * - Added infinite marquee portfolio functionality
 * - Added smooth scroll behavior
 * - Implemented contact form validation
 * - Enhanced back-to-top button
 * - Improved accessibility
 */

// ===== Portfolio Marquee Initialization =====
document.addEventListener('DOMContentLoaded', function() {
  // Project data
 const projects = [
  {
    title: "Animated Car Landing Page",
    description: "A visually stunning car-themed landing page with smooth animations and sleek layout built using pure HTML and CSS.",
    tags: ["HTML", "CSS"],
    image: "./assets/lambo.jpg",
    link: "#"
  },
  {
    title: "Netflix Home Page",
    description: "A clean and modern replica of Netflix’s homepage designed using only HTML and CSS for a responsive and cinematic look.",
    tags: ["HTML", "CSS"],
    image: "./assets/netflixph.png",
    link: "#"
  },
  {
    title: "BGMI Landing Page",
    description: "An action-packed landing page inspired by BGMI, crafted with HTML and CSS to capture the gaming vibe and style.",
    tags: ["HTML", "CSS"],
    image: "./assets/bgmi.avif",
    link: "#"
  },
  {
    title: "Animated Earphone Landing Page",
    description: "A creative and interactive earphone landing page with smooth animations and a premium look using only HTML and CSS.",
    tags: ["HTML", "CSS"],
    image: "./assets/hd.jpg",
    link: "#"
  },
  {
    title: "Fashion Landing Page",
    description: "A stylish and elegant landing page for fashion brands, showcasing modern design and smooth layouts using pure HTML and CSS.",
    tags: ["HTML", "CSS"],
    image: "./assets/shadom.png",
    link: "#"
  }
];




  // Create project card HTML
  function createProjectCard(project) {
    return `
      <div class="project-card">
        <img src="${project.image}" alt="${project.title}" class="project-image" loading="lazy" onerror="this.src='https://via.placeholder.com/380x250/6f34fe/ffffff?text=${encodeURIComponent(project.title)}'">
        <div class="project-body">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-description">${project.description}</p>
          <div class="project-tags">
            ${project.tags.map(tag => `<span class="badge">${tag}</span>`).join('')}
          </div>
          <a href="${project.link}" class="project-link" target="_blank" rel="noopener noreferrer">
            View Project <i class="bi bi-arrow-right"></i>
          </a>
        </div>
      </div>
    `;
  }

  // Initialize marquee
  function initMarquee() {
    const marqueeContent = document.getElementById('marqueeContent');
    
    if (marqueeContent) {
      // Create project cards
      const projectsHTML = projects.map(createProjectCard).join('');
      
      // Duplicate for infinite effect (3 sets for smooth looping)
      marqueeContent.innerHTML = projectsHTML + projectsHTML + projectsHTML;
    }
  }

  // Initialize the marquee
  initMarquee();
});

// ===== Sticky Navbar on Scroll =====
document.addEventListener('DOMContentLoaded', function() {
  const navbar = document.getElementById('navbar-top');
  
  if (navbar) {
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
  }
});

// ===== Back to Top Button =====
const backToTopButton = document.getElementById('btn-back-to-top');

if (backToTopButton) {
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
}

// ===== Contact Form Validation =====
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

if (contactForm && successMessage) {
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
    if (nameInput && nameInput.value.trim() === '') {
      nameInput.classList.add('is-invalid');
      isValid = false;
    }
    
    // Validate email
    const emailInput = document.getElementById('emailInput');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput && !emailRegex.test(emailInput.value.trim())) {
      emailInput.classList.add('is-invalid');
      isValid = false;
    }
    
    // Validate message
    const messageInput = document.getElementById('messageInput');
    if (messageInput && messageInput.value.trim() === '') {
      messageInput.classList.add('is-invalid');
      isValid = false;
    }
    
    // If form is valid, show success message
    if (isValid) {
      // Hide form temporarily
      contactForm.style.opacity = '0.5';
      
      // Show success message
      successMessage.style.display = 'block';
      
      // Reset form after 3 seconds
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
}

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
      const navbar = document.querySelector('.navbar');
      const navbarHeight = navbar ? navbar.offsetHeight : 0;
      const targetPosition = targetElement.offsetTop - navbarHeight - 20;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
      
      // Close mobile menu if open
      const navbarCollapse = document.getElementById('navbarNav');
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        // Check if Bootstrap is available
        if (typeof bootstrap !== 'undefined') {
          const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
            toggle: true
          });
        }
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

// ===== Mobile Menu Close on Link Click =====
document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
  link.addEventListener('click', function() {
    const navbarToggler = document.querySelector('.nav-menu');
    const navbarCollapse = document.getElementById('navbarNav');
    
    // Only close if menu is open (on mobile)
    if (navbarToggler && navbarCollapse && window.innerWidth < 768 && navbarCollapse.classList.contains('show')) {
      navbarToggler.click();
    }
  });
});

// ===== Pause Marquee on Focus (Accessibility) =====
document.addEventListener('DOMContentLoaded', function() {
  const marqueeContent = document.getElementById('marqueeContent');
  
  if (marqueeContent) {
    // Pause animation when any card receives focus
    const projectCards = marqueeContent.querySelectorAll('.project-card, .project-link');
    
    projectCards.forEach(card => {
      card.addEventListener('focus', function() {
        marqueeContent.style.animationPlayState = 'paused';
      }, true);
      
      card.addEventListener('blur', function() {
        marqueeContent.style.animationPlayState = 'running';
      }, true);
    });
  }
});