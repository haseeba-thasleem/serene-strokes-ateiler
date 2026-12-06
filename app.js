/**
 * Serene Strokes Atelier - Interactive Logic
 * Features: Interactive mouse glow, scroll navbar effects, and mobile menu toggle.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mouse Glow Effect for Background
  const body = document.body;
  
  // Track cursor position to update CSS Custom Properties
  window.addEventListener('mousemove', (e) => {
    // Calculate percentage coordinates relative to viewport
    const x = ((e.clientX / window.innerWidth) * 100).toFixed(2);
    const y = ((e.clientY / window.innerHeight) * 100).toFixed(2);
    
    document.documentElement.style.setProperty('--mouse-x', `${x}%`);
    document.documentElement.style.setProperty('--mouse-y', `${y}%`);
  });

  // 2. Navbar Scroll Style Shift
  const navbar = document.querySelector('.navbar');
  
  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  // Initial check on load
  handleScroll();

  // 3. Mobile Navigation Menu Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
      
      // Prevent body scrolling when menu is open
      if (navMenu.classList.contains('open')) {
        body.style.overflow = 'hidden';
      } else {
        body.style.overflow = '';
      }
    });

    // Close menu when a link is clicked
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('open');
        navMenu.classList.remove('open');
        body.style.overflow = '';
      });
    });
  }

  // 4. Smooth Anchor Scrolling for CTAs and links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      e.preventDefault();
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // 5. Scroll Reveal Intersection Observer for Sections and Dividers
  const revealElements = document.querySelectorAll('section, .animate-trigger');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-active');
        observer.unobserve(entry.target); // Animate once
      }
    });
  }, {
    threshold: 0.15 // Trigger when 15% is in view
  });
  
  revealElements.forEach(el => {
    if (el.id === 'about' || el.id === 'gallery' || el.id === 'contact' || el.classList.contains('animate-trigger')) {
      revealObserver.observe(el);
    }
  });

  // 6. Dynamic Local Cursor Glow for Gallery Cards & Contact Cards
  const glowCards = document.querySelectorAll('.gallery-card, .contact-info-card');
  glowCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left).toFixed(1);
      const y = (e.clientY - rect.top).toFixed(1);
      
      card.style.setProperty('--card-x', `${x}px`);
      card.style.setProperty('--card-y', `${y}px`);
    });
  });

  // 7. Gold Floating Particles Canvas Simulation for Home Section
  const canvas = document.getElementById('home-particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 65;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
      constructor() {
        this.reset(true);
      }

      reset(init = false) {
        this.x = Math.random() * canvas.width;
        this.y = init ? Math.random() * canvas.height : canvas.height + 10;
        this.vx = (Math.random() - 0.5) * 0.25; // slow lateral drift
        this.vy = -(Math.random() * 0.4 + 0.2); // slow vertical drift
        this.radius = Math.random() * 1.5 + 0.5; // fine gold dust
        this.alpha = Math.random() * 0.4 + 0.15; // base opacity
        this.pulse = Math.random() * 0.015 + 0.005; // twinkle speed
        this.pulseDirection = Math.random() > 0.5 ? 1 : -1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Soft twinkle fade transitions
        this.alpha += this.pulse * this.pulseDirection;
        if (this.alpha >= 0.6) {
          this.pulseDirection = -1;
        } else if (this.alpha <= 0.1) {
          this.pulseDirection = 1;
        }

        // Loop if particle exits viewport boundaries
        if (this.y < -10 || this.x < -10 || this.x > canvas.width + 10) {
          this.reset();
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(223, 186, 115, ${this.alpha})`; // var(--color-gold-mid) #dfba73
        ctx.shadowBlur = this.radius * 3;
        ctx.shadowColor = 'rgba(223, 186, 115, 0.4)';
        ctx.fill();
        ctx.shadowBlur = 0; // reset shadow for performance
      }
    }

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    initParticles();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.update();
        p.draw();
      });

      requestAnimationFrame(animate);
    };

    animate();
  }

  // 8. Active Navigation Link Scroll-Spy
  const updateActiveNavLink = () => {
    const navLinks = document.querySelectorAll('.nav-menu .nav-link');
    const scrollSpySections = document.querySelectorAll('section');
    const viewportHeight = window.innerHeight;
    let activeSectionId = 'home'; // default fallback
    
    // Find the last section that has scrolled past the threshold
    scrollSpySections.forEach(section => {
      const rect = section.getBoundingClientRect();
      // If the top of the section is in the top 40% of the viewport or above
      if (rect.top <= viewportHeight * 0.4) {
        activeSectionId = section.id;
      }
    });

    // Update nav links active class
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      const isHome = href === '#' || href === '#home';
      const targetId = isHome ? 'home' : href.substring(1);
      
      if (targetId === activeSectionId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  };

  window.addEventListener('resize', updateActiveNavLink);
  window.addEventListener('scroll', updateActiveNavLink);
  window.addEventListener('load', updateActiveNavLink);
  updateActiveNavLink();

  // 8. Custom Cursor Follower with Lerping Outer Ring
  const cursorDot = document.getElementById('cursorDot');
  const cursorOutline = document.getElementById('cursorOutline');

  if (cursorDot && cursorOutline) {
    let mouseX = 0, mouseY = 0; // Target coordinates
    let outlineX = 0, outlineY = 0; // Current ring coordinates
    
    // Position cursor offscreen initially
    cursorDot.style.left = '-100px';
    cursorDot.style.top = '-100px';
    cursorOutline.style.left = '-100px';
    cursorOutline.style.top = '-100px';

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Instantly position the center dot
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    // Lerp (Linear Interpolation) for smooth outline ring trailing
    const lerp = (start, end, factor) => start + (end - start) * factor;

    const updateCursor = () => {
      // 0.15 is the lerp speed; smaller = slower trailing ring
      outlineX = lerp(outlineX, mouseX, 0.15);
      outlineY = lerp(outlineY, mouseY, 0.15);

      cursorOutline.style.left = `${outlineX}px`;
      cursorOutline.style.top = `${outlineY}px`;

      requestAnimationFrame(updateCursor);
    };

    // Run outline animation frame loop
    requestAnimationFrame(updateCursor);

    // Toggle hovered status for interactive elements
    const hoverSelectors = 'a, button, .btn, .nav-link, .gallery-card, .contact-info-card, .mobile-toggle, select, input, textarea';
    
    const bindCursorHoverEvents = () => {
      const interactives = document.querySelectorAll(hoverSelectors);
      interactives.forEach(el => {
        // Prevent duplicate listener bindings
        if (el.dataset.cursorBound) return;
        el.dataset.cursorBound = "true";

        el.addEventListener('mouseenter', () => {
          cursorDot.classList.add('hovered');
          cursorOutline.classList.add('hovered');
        });

        el.addEventListener('mouseleave', () => {
          cursorDot.classList.remove('hovered');
          cursorOutline.classList.remove('hovered');
        });
      });
    };

    // Initial binding
    bindCursorHoverEvents();

    // Re-bind hover listeners dynamically if cards or contents are updated
    const observer = new MutationObserver(bindCursorHoverEvents);
    observer.observe(document.body, { childList: true, subtree: true });

    // Smooth show/hide when mouse enters/leaves the window viewport
    document.addEventListener('mouseleave', () => {
      cursorDot.style.opacity = '0';
      cursorOutline.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
      cursorDot.style.opacity = '1';
      cursorOutline.style.opacity = '1';
    });
  }
});

