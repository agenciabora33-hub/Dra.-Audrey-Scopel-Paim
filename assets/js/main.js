/**
 * Dra. Audrey Scopel Paim — Fisioterapia, Pilates e Taping
 * JavaScript Vanilla 60fps, Acessibilidade, SXO e Formulário de Contato
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle + Escape Support
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileNav = document.querySelector('.mobile-nav');

  if (mobileToggle && mobileNav) {
    const closeMobileNav = () => {
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('is-open');
      document.body.style.overflow = '';
    };

    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileNav.classList.toggle('is-open', !isExpanded);
      document.body.style.overflow = !isExpanded ? 'hidden' : '';
    });

    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMobileNav);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        closeMobileNav();
      }
    });
  }

  // 2. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');

        faqItems.forEach(sibling => {
          if (sibling !== item) {
            sibling.classList.remove('is-open');
            const siblingBtn = sibling.querySelector('.faq-question');
            if (siblingBtn) siblingBtn.setAttribute('aria-expanded', 'false');
          }
        });

        item.classList.toggle('is-open', !isOpen);
        questionBtn.setAttribute('aria-expanded', String(!isOpen));
      });
    }
  });

  // 3. Adaptive Sticky Header on Scroll
  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    const syncHeaderState = () => {
      if (window.scrollY > 18) {
        siteHeader.classList.add('is-scrolled');
      } else {
        siteHeader.classList.remove('is-scrolled');
      }
    };
    syncHeaderState();
    window.addEventListener('scroll', syncHeaderState, { passive: true });
  }

  // 4. 60fps GPU-Friendly Scroll Reveal via IntersectionObserver
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls = document.querySelectorAll('[data-reveal]');

  if (revealEls.length > 0) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(el => el.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

      revealEls.forEach(el => revealObserver.observe(el));
    }
  }

  // 5. Verified Facts Counter Animation (Strictly real numbers with data-count)
  const counterEls = document.querySelectorAll('[data-count]');
  if (counterEls.length > 0 && !prefersReducedMotion && 'IntersectionObserver' in window) {
    const countObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count') || '0', 10);
        const startVal = parseInt(el.getAttribute('data-count-start') || '0', 10);
        const suffix = el.getAttribute('data-count-suffix') || '';
        const duration = 700;
        const startTime = performance.now();

        const tick = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(startVal + (target - startVal) * eased);
          el.textContent = `${current}${suffix}`;
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            el.textContent = `${target}${suffix}`;
          }
        };
        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    }, { threshold: 0.25 });

    counterEls.forEach(el => countObserver.observe(el));
  }

  // 6. Floating WhatsApp Tooltip Hint (Non-intrusive, after brief dwell)
  const floatingWrap = document.querySelector('.floating-whatsapp-wrap');
  if (floatingWrap && !prefersReducedMotion) {
    setTimeout(() => {
      floatingWrap.classList.add('show-tip');
      setTimeout(() => {
        floatingWrap.classList.remove('show-tip');
      }, 4200);
    }, 3500);
  }

  // 7. Interactive Contact Form (/contato) with "Como você nos conheceu?" + AI fields
  const contactForm = document.getElementById('clinic-contact-form');
  if (contactForm) {
    const originSelect = document.getElementById('contact-origin');
    const aiFields = document.getElementById('ai-extra-fields');
    const aiNameInput = document.getElementById('contact-ai-name');
    const aiPromptInput = document.getElementById('contact-ai-prompt');
    const feedbackBox = document.getElementById('contact-form-feedback');

    if (originSelect && aiFields) {
      const toggleAiFields = () => {
        const isAi = originSelect.value === 'IA (ChatGPT, Gemini, Perplexity ou similar)';
        aiFields.classList.toggle('is-visible', isAi);
        if (!isAi) {
          if (aiNameInput) aiNameInput.value = '';
          if (aiPromptInput) aiPromptInput.value = '';
        }
      };
      originSelect.addEventListener('change', toggleAiFields);
      toggleAiFields();
    }

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('contact-name')?.value || '').trim();
      const phone = (document.getElementById('contact-phone')?.value || '').trim();
      const service = (document.getElementById('contact-service')?.value || '').trim();
      const origin = (originSelect?.value || '').trim();
      const aiName = (aiNameInput?.value || '').trim();
      const aiPrompt = (aiPromptInput?.value || '').trim();
      const message = (document.getElementById('contact-message')?.value || '').trim();

      if (!name || !phone) {
        if (feedbackBox) {
          feedbackBox.textContent = 'Por favor, informe seu nome e telefone ou WhatsApp para prosseguir.';
          feedbackBox.classList.add('is-visible');
        }
        return;
      }

      const lines = [
        'Olá! Vi seu contato no Site e gostaria de informações para marcar um horário.',
        `Nome: ${name}`,
        `Telefone/WhatsApp: ${phone}`
      ];
      if (service) lines.push(`Interesse principal: ${service}`);
      if (origin) lines.push(`Como conheceu: ${origin}`);
      if (aiName) lines.push(`IA utilizada: ${aiName}`);
      if (aiPrompt) lines.push(`O que pesquisou: ${aiPrompt}`);
      if (message) lines.push(`Observações: ${message}`);

      const waUrl = `https://wa.me/5554984233245?text=${encodeURIComponent(lines.join('\n'))}`;

      if (feedbackBox) {
        feedbackBox.innerHTML = `Dados preparados com sucesso. <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="font-weight:700; text-decoration:underline;">Clique aqui caso o WhatsApp não abra automaticamente</a>.`;
        feedbackBox.classList.add('is-visible');
      }

      const popup = window.open(waUrl, '_blank', 'noopener,noreferrer');
      if (!popup) {
        window.location.href = waUrl;
      }
    });
  }

  // 8. Analytics hook for WhatsApp CTAs
  document.querySelectorAll('[data-cta="whatsapp"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const page = btn.getAttribute('data-page') || window.location.pathname;
      const position = btn.getAttribute('data-position') || 'unknown';
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'click_whatsapp', {
          event_category: 'Conversao',
          event_label: `WhatsApp - ${page} - ${position}`
        });
      }
    });
  });
});
