(function () {
  'use strict';

  /* -------------------------------------------------------------------
   * A. ON-LOAD HERO & HEADER ENTRANCE ANIMATIONS
   * ------------------------------------------------------------------- */
  const siteHeader = document.getElementById('site-header');
  const heroContent = document.getElementById('hero-content');

  function triggerLoadAnimations() {
    requestAnimationFrame(() => {
      setTimeout(() => {
        if (siteHeader) siteHeader.classList.remove('header-preload');
        if (heroContent) heroContent.classList.add('hero-loaded');
      }, 90);
    });
  }

  /* -------------------------------------------------------------------
   * B. SCROLL-RESPONSIVE HEADER (Slides up on scroll down, down on scroll up)
   * ------------------------------------------------------------------- */
  let lastScrollY = window.scrollY;

  function updateHeaderOnScroll() {
    if (!siteHeader) return;
    const currentY = window.scrollY;

    if (currentY > 40) {
      siteHeader.classList.add('is-scrolled');
    } else {
      siteHeader.classList.remove('is-scrolled');
    }

    // Slide up out of view when scrolling down, slide down when scrolling up
    if (currentY <= 60) {
      siteHeader.classList.remove('header-hidden');
    } else if (currentY > lastScrollY + 6 && currentY > 100) {
      siteHeader.classList.add('header-hidden');
    } else if (currentY < lastScrollY - 6) {
      siteHeader.classList.remove('header-hidden');
    }

    lastScrollY = currentY;
  }

  window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
  updateHeaderOnScroll();

  /* -------------------------------------------------------------------
   * C. FULL-SCREEN RESPONSIVE MOBILE HEADER MENU
   * ------------------------------------------------------------------- */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenuClose = document.getElementById('mobile-menu-close');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  function toggleMobileMenu(forceClose = false) {
    if (!mobileMenu || !mobileMenuBtn) return;
    const isOpen = mobileMenu.classList.contains('is-open');
    const shouldOpen = forceClose ? false : !isOpen;

    if (shouldOpen) {
      mobileMenu.classList.add('is-open');
      mobileMenu.setAttribute('aria-hidden', 'false');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (menuIconOpen) menuIconOpen.classList.add('hidden');
      if (menuIconClose) menuIconClose.classList.remove('hidden');
    } else {
      mobileMenu.classList.remove('is-open');
      mobileMenu.setAttribute('aria-hidden', 'true');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (menuIconOpen) menuIconOpen.classList.remove('hidden');
      if (menuIconClose) menuIconClose.classList.add('hidden');
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMobileMenu(false);
    });
  }

  if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMobileMenu(true);
    });
  }

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => toggleMobileMenu(true));
  });

  /* -------------------------------------------------------------------
   * C. SUBTLE SLIDE-IN ANIMATIONS ON SCROLL
   * ------------------------------------------------------------------- */
  const revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  /* -------------------------------------------------------------------
   * D. FULL-BLEED KEN BURNS SLIDESHOW CROSSFADE
   * ------------------------------------------------------------------- */
  const heroSlides = document.querySelectorAll('.hero-slide');
  let activeSlide = 0;

  if (heroSlides.length > 1) {
    setInterval(() => {
      heroSlides[activeSlide].classList.remove('opacity-100');
      heroSlides[activeSlide].classList.add('opacity-0');
      activeSlide = (activeSlide + 1) % heroSlides.length;
      heroSlides[activeSlide].classList.remove('opacity-0');
      heroSlides[activeSlide].classList.add('opacity-100');
    }, 7000);
  }

  /* -------------------------------------------------------------------
   * E. PORTFOLIO CATEGORY FILTER & LIGHTBOX MODAL
   * ------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => {
        b.classList.remove('bg-plum-900', 'text-rosegold-200', 'shadow-sm');
        b.classList.add('bg-linen-50', 'text-plum-900/80');
      });
      btn.classList.add('bg-plum-900', 'text-rosegold-200', 'shadow-sm');
      btn.classList.remove('bg-linen-50', 'text-plum-900/80');

      projectCards.forEach((card) => {
        const cardCat = card.getAttribute('data-category');
        if (cat === 'all' || cardCat === cat) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  const modal = document.getElementById('project-modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalClose = document.getElementById('modal-close');

  function openProjectModal(card) {
    if (!modal) return;
    modalImg.src = card.getAttribute('data-img') || '';
    modalImg.alt = card.getAttribute('data-title') || '';
    modalTitle.textContent = card.getAttribute('data-title') || '';
    modalDesc.textContent = card.getAttribute('data-full') || '';
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  projectCards.forEach((card) => {
    card.addEventListener('click', () => openProjectModal(card));
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      toggleMobileMenu(true);
    }
  });

  /* -------------------------------------------------------------------
   * F. CONTACT FORM HANDLER
   * ------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const service = document.getElementById('contact-service').value;
      const message = document.getElementById('contact-message').value.trim();

      const subject = encodeURIComponent(`Aanvraag Harmoniestyling: ${service} (${name})`);
      const body = encodeURIComponent(`Naam: ${name}\nE-mail: ${email}\nOnderwerp: ${service}\n\nBericht:\n${message}`);
      window.location.href = `mailto:info@harmoniestyling.nl?subject=${subject}&body=${body}`;

      if (formFeedback) {
        formFeedback.classList.remove('hidden');
      }
    });
  }

  /* -------------------------------------------------------------------
   * G. INTERACTIVE CORNER FOLIAGE + DRIFTING ROSE-GOLD LEAVES
   * ------------------------------------------------------------------- */
  const canvas = document.getElementById('leaf-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const branchBR = document.getElementById('branch-br');

  let width = canvas ? (canvas.width = window.innerWidth) : window.innerWidth;
  let height = canvas ? (canvas.height = window.innerHeight) : window.innerHeight;

  window.addEventListener('resize', () => {
    if (!canvas) return;
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const pointer = { x: width * 0.5, y: height * 0.5, active: false };

  window.addEventListener('mousemove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches[0]) {
      pointer.x = e.touches[0].clientX;
      pointer.y = e.touches[0].clientY;
      pointer.active = true;
    }
  }, { passive: true });

  const branchState = { br: { angle: 0, vel: 0 } };
  const leaves = [];
  const MAX_LEAVES = 42;

  const leafColors = [
    { main: '#E5B99B', edge: '#F7E4D4', vein: '#B88367' },
    { main: '#D4A387', edge: '#F0D2BC', vein: '#9C684C' },
    { main: '#C99374', edge: '#E8C3A9', vein: '#82523A' }
  ];

  function createLeaf(x, y, burst = false) {
    if (leaves.length >= MAX_LEAVES) {
      leaves.shift();
    }
    const palette = leafColors[Math.floor(Math.random() * leafColors.length)];
    return {
      x: x,
      y: y,
      vx: burst ? (Math.random() - 0.5) * 1.9 : 0.18 + Math.random() * 0.35,
      vy: burst ? 0.5 + Math.random() * 0.9 : 0.45 + Math.random() * 0.55,
      size: 10 + Math.random() * 8,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      flutterPhase: Math.random() * Math.PI * 2,
      flutterSpeed: 0.018 + Math.random() * 0.016,
      opacity: 0,
      targetOpacity: 0.72 + Math.random() * 0.2,
      palette: palette
    };
  }

  function spawnLeafBurst(x, y, count = 5) {
    for (let i = 0; i < count; i++) {
      const offsetX = x + (Math.random() - 0.5) * 56;
      const offsetY = y + (Math.random() - 0.5) * 42;
      leaves.push(createLeaf(offsetX, offsetY, true));
    }
  }

  function triggerSunRipple(x, y) {
    const ripple = document.createElement('div');
    ripple.className = 'sun-ripple';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 2150);
  }

  // Spawn drifting rose-gold leaves wherever the user clicks on the page
  document.addEventListener('click', (e) => {
    const cx = e.clientX;
    const cy = e.clientY;
    if (typeof cx !== 'number' || typeof cy !== 'number') return;
    triggerSunRipple(cx, cy);
    spawnLeafBurst(cx, cy, 5);
  });

  // Gentle single-leaf drift when hovering over interactive cards or buttons (throttled)
  let lastHoverLeaf = 0;
  document.querySelectorAll('.arch-btn, .project-card').forEach((el) => {
    el.addEventListener('mouseenter', (e) => {
      const now = performance.now();
      if (now - lastHoverLeaf < 750) return;
      lastHoverLeaf = now;
      const rect = el.getBoundingClientRect();
      const hx = e.clientX || rect.left + rect.width * 0.5;
      const hy = e.clientY || rect.top + rect.height * 0.35;
      spawnLeafBurst(hx, hy, 2);
    });
  });

  if (branchBR) {
    branchBR.addEventListener('click', (e) => {
      e.stopPropagation();
      const rect = branchBR.getBoundingClientRect();
      const cx = e.clientX || rect.left + rect.width * 0.5;
      const cy = e.clientY || rect.top + rect.height * 0.5;
      branchState.br.vel -= 0.035;
      triggerSunRipple(cx, cy);
      spawnLeafBurst(cx, cy, 7);
    });
  }

  function drawLeaf(leaf) {
    if (!ctx) return;
    ctx.save();
    ctx.translate(leaf.x, leaf.y);
    ctx.rotate(leaf.rotation);

    const flutterScale = 0.55 + 0.45 * Math.abs(Math.cos(leaf.flutterPhase));
    ctx.scale(1, flutterScale);
    ctx.globalAlpha = leaf.opacity;

    const len = leaf.size * 1.65;
    const wid = leaf.size * 0.72;

    const grad = ctx.createLinearGradient(-len * 0.5, 0, len * 0.5, 0);
    grad.addColorStop(0, leaf.palette.edge);
    grad.addColorStop(0.55, leaf.palette.main);
    grad.addColorStop(1, leaf.palette.vein);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(-len * 0.5, 0);
    ctx.quadraticCurveTo(0, -wid, len * 0.5, 0);
    ctx.quadraticCurveTo(0, wid, -len * 0.5, 0);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 246, 238, 0.55)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(-len * 0.42, 0);
    ctx.lineTo(len * 0.42, 0);
    ctx.stroke();

    ctx.restore();
  }

  let lastAmbientSpawn = 0;

  function animate(timestamp) {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    if (timestamp - lastAmbientSpawn > 4800 && leaves.length < 6) {
      lastAmbientSpawn = timestamp;
      const startX = Math.min(width * 0.25, 260) * (0.2 + Math.random() * 0.8);
      leaves.push(createLeaf(startX, -20, false));
    }

    for (let i = leaves.length - 1; i >= 0; i--) {
      const l = leaves[i];
      l.flutterPhase += l.flutterSpeed;
      l.rotation += l.rotSpeed;

      if (l.y > height - 110) {
        l.opacity = Math.max(0, l.opacity - 0.015);
      } else if (l.opacity < l.targetOpacity) {
        l.opacity = Math.min(l.targetOpacity, l.opacity + 0.025);
      }

      l.x += l.vx + Math.sin(l.flutterPhase) * 0.65;
      l.y += l.vy;

      if (pointer.active) {
        const dx = l.x - pointer.x;
        const dy = l.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110 && dist > 1) {
          const force = (110 - dist) / 110;
          l.x += (dx / dist) * force * 2.2;
          l.y += (dy / dist) * force * 1.4;
        }
      }

      drawLeaf(l);

      if (l.y > height + 40 || l.x > width + 60 || l.x < -60) {
        leaves.splice(i, 1);
      }
    }

    const t = timestamp * 0.0012;
    if (branchBR) {
      let targetBR = Math.cos(t * 0.9) * 1.3;
      let shiftX_BR = 0;
      let shiftY_BR = 0;
      if (pointer.active && pointer.x > width - 340 && pointer.y > height - 300) {
        const proximity = 1 - Math.hypot(width - pointer.x, height - pointer.y) / 450;
        targetBR -= proximity * 6.0;
        shiftX_BR = -proximity * 5;
        shiftY_BR = -proximity * 5;
      }
      branchState.br.vel += (targetBR - branchState.br.angle) * 0.04;
      branchState.br.vel *= 0.86;
      branchState.br.angle += branchState.br.vel;
      branchBR.style.transform = `translate3d(${shiftX_BR}px, ${shiftY_BR}px, 0) rotate(${branchState.br.angle.toFixed(2)}deg)`;
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener('DOMContentLoaded', triggerLoadAnimations);

  window.addEventListener('load', () => {
    triggerLoadAnimations();
    requestAnimationFrame(animate);
  });
})();
