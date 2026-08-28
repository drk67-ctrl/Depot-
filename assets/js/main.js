/**
 * Maison Vallois — scripts du site.
 * Aucun framework, aucune dépendance externe.
 */
(function () {
  'use strict';

  /* --------------------------------------------------
   * Thème clair / sombre (mémorisé dans localStorage)
   * -------------------------------------------------- */
  var STORAGE_KEY = 'mv-theme';

  function readStoredTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null; // navigation privée, cookies bloqués…
    }
  }

  function storeTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {
      /* on ignore : le thème reste valable pour la session */
    }
  }

  function currentTheme() {
    var explicit = document.documentElement.getAttribute('data-theme');
    if (explicit) return explicit;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var toggle = document.querySelector('.theme-toggle');
    if (toggle) {
      toggle.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Activer le thème clair' : 'Activer le thème sombre'
      );
    }
  }

  var stored = readStoredTheme();
  if (stored === 'dark' || stored === 'light') applyTheme(stored);

  document.addEventListener('click', function (event) {
    var toggle = event.target.closest('.theme-toggle');
    if (!toggle) return;
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    storeTheme(next);
  });

  /* --------------------------------------------------
   * Navigation mobile
   * -------------------------------------------------- */
  var navToggle = document.querySelector('.nav__toggle');
  var navLinks = document.querySelector('.nav__links');

  function setNavOpen(open) {
    if (!navLinks || !navToggle) return;
    navLinks.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  }

  function closeNav() { setNavOpen(false); }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      setNavOpen(!navLinks.classList.contains('is-open'));
    });

    navLinks.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') closeNav();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape' || !navLinks.classList.contains('is-open')) return;
      closeNav();
      navToggle.focus();   // on rend le focus au bouton qui a ouvert le menu
    });

    // Un clic en dehors du panneau ferme le menu
    document.addEventListener('click', function (event) {
      if (!navLinks.classList.contains('is-open')) return;
      if (navLinks.contains(event.target) || navToggle.contains(event.target)) return;
      closeNav();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 760) closeNav();
    });
  }

  /* --------------------------------------------------
   * Ombre de l'en-tête au défilement
   * -------------------------------------------------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* --------------------------------------------------
   * Apparition progressive des blocs
   * -------------------------------------------------- */
  var revealables = document.querySelectorAll('.reveal');
  if (revealables.length) {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

      revealables.forEach(function (el) { observer.observe(el); });
    } else {
      revealables.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  /* --------------------------------------------------
   * Accordéon FAQ
   * -------------------------------------------------- */
  document.querySelectorAll('.faq__q').forEach(function (button) {
    button.addEventListener('click', function () {
      var item = button.closest('.faq__item');
      var isOpen = item.classList.toggle('is-open');
      button.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  /* --------------------------------------------------
   * Compteurs animés (statistiques)
   * -------------------------------------------------- */
  var counters = document.querySelectorAll('[data-count-to]');
  if (counters.length && 'IntersectionObserver' in window &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {

    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        countObserver.unobserve(el);

        var target = parseFloat(el.dataset.countTo);
        var suffix = el.dataset.countSuffix || '';
        var duration = 1200;
        var start = null;

        function tick(timestamp) {
          if (start === null) start = timestamp;
          var progress = Math.min((timestamp - start) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          var value = target * eased;
          var shown = target % 1 === 0
            ? String(Math.round(value))
            : value.toFixed(1).replace('.', ',');   // séparateur décimal français
          el.textContent = shown + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
      });
    }, { threshold: 0.4 });

    counters.forEach(function (el) { countObserver.observe(el); });
  }

  /* --------------------------------------------------
   * Formulaire de contact — validation côté client
   * -------------------------------------------------- */
  var form = document.querySelector('#contact-form');
  if (form) {
    var status = document.querySelector('#form-status');

    var setError = function (field, message) {
      var wrapper = field.closest('.field');
      var slot = wrapper.querySelector('.error');
      wrapper.classList.toggle('is-invalid', Boolean(message));
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
      if (!slot) return;

      slot.textContent = message || '';

      // Le message n'est rattaché au champ que lorsqu'il existe : un
      // aria-describedby permanent ferait annoncer un texte vide.
      if (message) {
        if (!slot.id) slot.id = (field.id || field.name) + '-error';
        field.setAttribute('aria-describedby', slot.id);
      } else {
        field.removeAttribute('aria-describedby');
      }
    };

    var validate = function (field) {
      var value = field.value.trim();

      if (field.required && !value) {
        setError(field, 'Ce champ est obligatoire.');
        return false;
      }
      if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        setError(field, 'Merci de saisir une adresse e-mail valide.');
        return false;
      }
      if (field.tagName === 'TEXTAREA' && value && value.length < 20) {
        setError(field, 'Décrivez votre besoin en 20 caractères minimum.');
        return false;
      }
      setError(field, '');
      return true;
    };

    var fields = Array.prototype.slice.call(
      form.querySelectorAll('input, textarea, select')
    ).filter(function (f) { return f.type !== 'checkbox' || f.required; });

    fields.forEach(function (field) {
      field.addEventListener('blur', function () { validate(field); });
      field.addEventListener('input', function () {
        if (field.closest('.field').classList.contains('is-invalid')) validate(field);
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var firstInvalid = null;
      fields.forEach(function (field) {
        if (!validate(field) && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        if (status) {
          status.hidden = false;
          status.textContent = 'Merci de corriger les champs signalés avant l’envoi.';
        }
        return;
      }

      // Démo statique : aucun back-end n'est branché.
      // Pour un envoi réel, remplacez ce bloc par un fetch() vers votre API
      // ou renseignez l'attribut action du formulaire (Formspree, Netlify Forms…).
      if (status) {
        status.hidden = false;
        status.textContent =
          'Merci ! Votre demande est bien enregistrée — nous vous rappelons sous 24 h ouvrées.';
      }
      form.reset();
    });
  }

  /* --------------------------------------------------
   * Année courante dans le pied de page
   * -------------------------------------------------- */
  document.querySelectorAll('[data-current-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
