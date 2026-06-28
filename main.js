/* =============================================
   JS ENTRY — main.js
   ============================================= */

(() => {
  'use strict';

  // ── Navigation: scroll state
  const nav = document.querySelector('.nav');
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── Navigation: burger / mobile menu
  const burger   = document.getElementById('nav-burger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu.querySelectorAll('.nav__mobile-link');

  const closeMenu = () => {
    burger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  burger.addEventListener('click', () => {
    const isOpen = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!isOpen));
    mobileMenu.setAttribute('aria-hidden', String(isOpen));
    document.body.style.overflow = isOpen ? '' : 'hidden';
  });

  mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && burger.getAttribute('aria-expanded') === 'true') {
      closeMenu();
    }
  });

  // Close menu on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      burger.focus();
    }
  });

  // ── Scroll Reveal (Intersection Observer)
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback: show all
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // ── Phone input mask
  const phoneInput = document.getElementById('phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '');
      if (v.startsWith('8')) v = '7' + v.slice(1);
      if (v.length === 0) { e.target.value = ''; return; }

      let formatted = '+';
      if (v.length > 0)  formatted += v.substring(0, 1);
      if (v.length > 1)  formatted += ' (' + v.substring(1, 4);
      if (v.length > 4)  formatted += ') ' + v.substring(4, 7);
      if (v.length > 7)  formatted += '-' + v.substring(7, 9);
      if (v.length > 9)  formatted += '-' + v.substring(9, 11);

      e.target.value = formatted;
    });
  }

  // ── Form validation & submission
  const form          = document.getElementById('lead-form');
  const successOverlay = document.getElementById('form-success');

  const validators = {
    name: {
      el:  document.getElementById('name'),
      err: document.getElementById('name-error'),
      validate(val) {
        if (!val.trim()) return 'Введите ваше имя';
        if (val.trim().length < 2) return 'Имя должно содержать минимум 2 символа';
        return '';
      }
    },
    phone: {
      el:  document.getElementById('phone'),
      err: document.getElementById('phone-error'),
      validate(val) {
        const digits = val.replace(/\D/g, '');
        if (!val.trim()) return 'Введите номер телефона';
        if (digits.length < 11) return 'Введите полный номер телефона';
        return '';
      }
    }
  };

  const showError = (field, msg) => {
    field.el.classList.toggle('is-error', !!msg);
    field.err.textContent = msg;
  };

  const validateField = (field) => {
    const msg = field.validate(field.el.value);
    showError(field, msg);
    return !msg;
  };

  // Live validation on blur
  Object.values(validators).forEach(field => {
    field.el.addEventListener('blur', () => validateField(field));
    field.el.addEventListener('input', () => {
      if (field.el.classList.contains('is-error')) validateField(field);
    });
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const valid = Object.values(validators)
        .map(field => validateField(field))
        .every(Boolean);

      if (!valid) return;

      // Disable submit button during "send"
      const submitBtn = document.getElementById('form-submit');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Отправляю...';

      // Simulate async send (replace with real fetch/API call)
      setTimeout(() => {
        form.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Отправить заявку <svg class="btn__icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';

        // Show success state
        if (successOverlay) {
          successOverlay.setAttribute('aria-hidden', 'false');
          successOverlay.focus();
        }
      }, 1200);
    });
  }

  // ── Active nav link highlighting on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link:not(.nav__link--cta)');

  const activateLink = () => {
    let current = '';
    sections.forEach(section => {
      const sTop = section.offsetTop - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 80) - 10;
      if (window.scrollY >= sTop) current = section.id;
    });
    navLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('nav__link--active', href === current);
    });
  };
  window.addEventListener('scroll', activateLink, { passive: true });

})();
