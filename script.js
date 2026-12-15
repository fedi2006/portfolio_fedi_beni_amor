/* ===== script.js — interactions du portfolio ===== */
const nav = document.querySelector('.nav');
const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');

// Menu mobile : ouverture / fermeture
function toggleMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
}
burger.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));

// Bordure de la barre de navigation après défilement
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 10), { passive: true });

// Apparition des éléments au défilement
const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Lien actif dans le menu selon la section visible
const links = [...menu.querySelectorAll('a:not(.btn)')];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
links.forEach(l => { const s = document.querySelector(l.getAttribute('href')); if (s) sectionObserver.observe(s); });

// Liens GitHub/LinkedIn pas encore renseignés (href="#") : on évite le saut vers le haut
document.querySelectorAll('a[data-github]').forEach(a => {
  if (a.getAttribute('href') === '#') {
    a.addEventListener('click', e => e.preventDefault());
    a.title = 'Lien à renseigner dans index.html';
  }
});

// Année du pied de page
document.getElementById('year').textContent = new Date().getFullYear();