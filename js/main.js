// AFF Student Organization - Main JS

document.addEventListener('DOMContentLoaded', () => {

  // --- Sticky header shadow ---
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 10);
    });
  }

  // --- Mobile hamburger ---
  const hamburger = document.querySelector('.hamburger');
  const mobileNav  = document.querySelector('.mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });

    // Close on link click
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
      });
    });
  }

  // --- Active nav link ---
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // --- Fade-up on scroll ---
  const fadeEls = document.querySelectorAll('.fade-up');
  if (fadeEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    fadeEls.forEach(el => io.observe(el));
  }

  // --- Simple contact form (prevent default, show success) ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = contactForm.querySelector('[type="submit"]');
      btn.textContent = '送信中...';
      btn.disabled = true;
      setTimeout(() => {
        contactForm.innerHTML = `
          <div style="text-align:center;padding:48px 24px;">
            <div style="font-size:3rem;margin-bottom:16px;">✅</div>
            <h3 style="color:var(--green-dark);font-size:1.2rem;margin-bottom:12px;">お問い合わせを受け付けました</h3>
            <p style="color:var(--text-mid);font-size:.92rem;">3営業日以内にご連絡いたします。<br>お急ぎの場合は SNS にてご連絡ください。</p>
          </div>`;
      }, 900);
    });
  }

});
