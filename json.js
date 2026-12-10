const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('nav-links');

function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
}

toggle.addEventListener('click', () => {
  setMenu(!menu.classList.contains('open'));
});

menu.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') setMenu(false);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false);
});