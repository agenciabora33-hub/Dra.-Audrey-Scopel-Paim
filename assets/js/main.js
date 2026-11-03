/**
 * Dra. Audrey Scopel Paim - Fisioterapia, Pilates e Taping
 * JavaScript puro, leve, sem bibliotecas externas
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileNav = document.querySelector('.mobile-nav');

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', !isExpanded);
      mobileNav.classList.toggle('is-open');
      document.body.style.overflow = !isExpanded ? 'hidden' : '';
    });

    // Close on navigation click
    const mobileLinks = mobileNav.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  // 2. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');
        
        // Optional: close siblings
        faqItems.forEach(sibling => {
          if (sibling !== item) {
            sibling.classList.remove('is-open');
            const siblingBtn = sibling.querySelector('.faq-question');
            if (siblingBtn) siblingBtn.setAttribute('aria-expanded', 'false');
          }
        });

        item.classList.toggle('is-open', !isOpen);
        questionBtn.setAttribute('aria-expanded', !isOpen);
      });
    }
  });

  // 3. Analytics hook for WhatsApp CTAs
  const whatsappButtons = document.querySelectorAll('[data-cta="whatsapp"]');
  whatsappButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const page = btn.getAttribute('data-page') || window.location.pathname;
      const position = btn.getAttribute('data-position') || 'unknown';
      
      // Se o Google Analytics (gtag) estiver presente no futuro:
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'click_whatsapp', {
          event_category: 'Conversao',
          event_label: `WhatsApp - ${page} - ${position}`
        });
      }
    });
  });

  // 4. Header shadow on scroll
  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        siteHeader.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
      } else {
        siteHeader.style.boxShadow = 'var(--shadow-sm)';
      }
    }, { passive: true });
  }
});
