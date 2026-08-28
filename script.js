/* Boulangerie Traditions Poulingue — interactions du site vitrine */
(function () {
  'use strict';

  /* --- Menu mobile --- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* --- Ombre du header au scroll --- */
  var header = document.getElementById('header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* --- Apparition progressive des sections --- */
  var targets = document.querySelectorAll('.section-head, .card, .stack, .photo-card, .quote-card, .rating-block, .info-card, .map');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    targets.forEach(function (el) {
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  /* --- Horaires : jour courant + statut ouvert/fermé --- */
  // Horaires indicatifs, en minutes depuis minuit. 0 = dimanche.
  var HORAIRES = {
    0: [[7 * 60, 13 * 60]],
    1: [[7 * 60, 19 * 60 + 30]],
    2: [[7 * 60, 19 * 60 + 30]],
    3: [[7 * 60, 19 * 60 + 30]],
    4: [[7 * 60, 19 * 60 + 30]],
    5: [[7 * 60, 19 * 60 + 30]],
    6: [[7 * 60, 19 * 60 + 30]]
  };

  function format(minutes) {
    var h = Math.floor(minutes / 60);
    var m = minutes % 60;
    return h + 'h' + (m < 10 ? '0' + m : m);
  }

  var now = new Date();
  var day = now.getDay();
  var minutesNow = now.getHours() * 60 + now.getMinutes();
  var creneaux = HORAIRES[day] || [];

  var ouvert = false;
  var prochaineFermeture = null;
  var prochaineOuverture = null;

  creneaux.forEach(function (c) {
    if (minutesNow >= c[0] && minutesNow < c[1]) {
      ouvert = true;
      prochaineFermeture = c[1];
    } else if (minutesNow < c[0] && prochaineOuverture === null) {
      prochaineOuverture = c[0];
    }
  });

  var badge = document.getElementById('statut-badge');
  if (badge) {
    if (ouvert) {
      badge.textContent = 'Ouvert · ferme à ' + format(prochaineFermeture);
      badge.classList.remove('ferme');
    } else if (prochaineOuverture !== null) {
      badge.textContent = 'Fermé · ouvre à ' + format(prochaineOuverture);
      badge.classList.add('ferme');
    } else {
      badge.textContent = 'Fermé pour aujourd’hui';
      badge.classList.add('ferme');
    }
  }

  var heroStatut = document.getElementById('statut-hero');
  if (heroStatut) {
    heroStatut.textContent = ouvert ? 'Ouvert maintenant' : 'Actuellement fermé';
    var sub = heroStatut.nextElementSibling;
    if (sub) {
      if (ouvert) {
        sub.textContent = 'fermeture à ' + format(prochaineFermeture);
      } else if (prochaineOuverture !== null) {
        sub.textContent = 'ouverture à ' + format(prochaineOuverture);
      } else {
        sub.textContent = 'réouverture demain matin';
      }
    }
  }

  var ligne = document.querySelector('#hours tr[data-day="' + day + '"]');
  if (ligne) ligne.classList.add('today');

  /* --- Année du copyright --- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(now.getFullYear());
})();
