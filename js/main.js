/* BrewVerse Main Interactivity Engine */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Magnetic Custom Cursor
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  const follower = document.createElement('div');
  follower.className = 'cursor-follower';
  document.body.appendChild(cursor);
  document.body.appendChild(follower);

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
  });

  function renderCursorFollower() {
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;
    follower.style.transform = `translate3d(${followerX}px, ${followerY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(renderCursorFollower);
  }
  renderCursorFollower();

  // Hover states for cursor
  document.querySelectorAll('a, button, input, select, .product-card, .gallery-item').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  // 2. Sticky Navbar & Scroll Progress Indicator
  const navbar = document.querySelector('.navbar');
  const scrollProgressBar = document.querySelector('.scroll-progress-bar');
  const backToTopBtn = document.querySelector('.back-to-top');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;

    if (scrollProgressBar) {
      scrollProgressBar.style.width = `${scrollPercent}%`;
    }

    if (navbar) {
      if (scrollTop > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    if (backToTopBtn) {
      if (scrollTop > 400) {
        backToTopBtn.classList.add('active');
      } else {
        backToTopBtn.classList.remove('active');
      }
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 3. Mobile Navigation Drawer Toggle
  const mobileToggle = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
      }
    });
  }

  // 4. Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

  // 5. AI Drink Sommelier Engine Demo
  const quizState = {
    roast: 'medium',
    temp: 'hot',
    flavor: 'sweet'
  };

  const drinkRecommendations = {
    'dark-hot-bold': {
      name: 'Ethiopian Single Origin Espresso',
      desc: 'Deep berry notes with dark chocolate finish & thick golden crema.',
      price: '$6.50',
      img: 'assets/images/ethiopian_espresso.png'
    },
    'medium-cold-sweet': {
      name: 'Cold Brew Velvet Reserve',
      desc: 'Steeped for 24 hours, finished with vanilla bean foam & amber caramel.',
      price: '$7.50',
      img: 'assets/images/cold_brew_reserve.png'
    },
    'light-hot-sweet': {
      name: 'Ceremonial Matcha Latte',
      desc: 'First-harvest Uji matcha whisked with oat milk & honey blossom.',
      price: '$7.00',
      img: 'assets/images/matcha_latte.png'
    }
  };

  document.querySelectorAll('.quiz-option-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const group = e.target.closest('.quiz-options');
      group.querySelectorAll('.quiz-option-btn').forEach(b => b.classList.remove('selected'));
      e.target.classList.add('selected');

      const category = group.dataset.category;
      quizState[category] = e.target.dataset.value;

      updateSommelierResult();
    });
  });

  function updateSommelierResult() {
    const key = `${quizState.roast}-${quizState.temp}-${quizState.flavor}`;
    const resultBox = document.getElementById('sommelier-result');
    const match = drinkRecommendations[key] || drinkRecommendations['medium-cold-sweet'];

    if (resultBox) {
      resultBox.innerHTML = `
        <div style="display: flex; gap: 16px; align-items: center;">
          <img src="${match.img}" style="width: 80px; height: 80px; border-radius: 12px; object-fit: cover;" alt="${match.name}">
          <div>
            <span style="font-size: 0.75rem; font-weight: 700; color: var(--color-gold); text-transform: uppercase; letter-spacing: 1px;">AI Match (98% Match)</span>
            <h4 style="font-size: 1.2rem; margin: 2px 0; font-family: var(--font-serif);">${match.name}</h4>
            <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 8px;">${match.desc}</p>
            <span style="font-weight: 700; color: var(--color-gold);">${match.price}</span>
          </div>
        </div>
      `;
      resultBox.classList.add('active');
    }
  }

  // Initial call for Sommelier
  updateSommelierResult();

  // 6. Lightbox Gallery Modal
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img && lightboxModal && lightboxImg) {
        lightboxImg.src = img.src;
        lightboxModal.classList.add('active');
      }
    });
  });

  if (lightboxClose && lightboxModal) {
    lightboxClose.addEventListener('click', () => {
      lightboxModal.classList.remove('active');
    });
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('active');
      }
    });
  }

  // 7. Initialize GSAP animations if present
  if (typeof gsap !== 'undefined') {
    gsap.from('.hero-title span', {
      duration: 1.2,
      y: 60,
      opacity: 0,
      stagger: 0.2,
      ease: 'power4.out',
      delay: 0.2
    });
  }
});
