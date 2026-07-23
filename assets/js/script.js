'use strict';

const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
const navLinks = [...document.querySelectorAll('.nav-link')];
const header = document.querySelector('.header');
const year = document.querySelector('#current-year');

function closeMenu() {
  if (!menuBtn || !nav) return;

  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.setAttribute('aria-label', 'Buka menu navigasi');
  nav.classList.remove('open');
  document.body.classList.remove('menu-active');
}

if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';

    menuBtn.setAttribute('aria-expanded', String(!isOpen));
    menuBtn.setAttribute('aria-label', isOpen ? 'Buka menu navigasi' : 'Tutup menu navigasi');
    nav.classList.toggle('open', !isOpen);
    document.body.classList.toggle('menu-active', !isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeMenu();
  });
}

function updateHeader() {
  if (!header) return;
  header.classList.toggle('scrolled', window.scrollY > 8);
}

const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

function updateActiveNav() {
  if (!sections.length) return;

  const headerHeight = header?.offsetHeight ?? 0;
  const position = window.scrollY + headerHeight + 140;
  let activeId = sections[0].id;

  sections.forEach((section) => {
    if (section.offsetTop <= position) {
      activeId = section.id;
    }
  });

  const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  if (nearBottom) {
    activeId = sections.at(-1).id;
  }

  navLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${activeId}`;
    link.classList.toggle('active', isActive);
    link.setAttribute('aria-current', isActive ? 'page' : 'false');
  });
}

function updatePageState() {
  updateHeader();
  updateActiveNav();
}

updatePageState();
window.addEventListener('scroll', updatePageState, { passive: true });
window.addEventListener('resize', updateActiveNav);

if (year) {
  year.textContent = String(new Date().getFullYear());
}
