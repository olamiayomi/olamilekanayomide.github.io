const sky = document.getElementById('home');
const directory = document.querySelector('.directory');
const film = document.querySelector('video');
let lastStar;
function showSection() {
  const panel = document.getElementById(location.hash.slice(1));
  const viewing = panel && panel.classList.contains('fullpage');
  sky.inert = Boolean(viewing);
  document.body.style.overflow = viewing ? 'hidden' : '';
  directory.open = false;
  if (viewing) {
    panel.scrollTop = 0;
    panel.focus();
    lastStar = sky.querySelector('.star[href="#' + panel.id + '"]');
  } else if (lastStar) {
    lastStar.focus();
  }
  if (panel?.id !== 'simulation') film.pause();
}
window.addEventListener('hashchange', showSection);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (sky.inert) location.hash = 'home';
    else if (directory.open) {
      directory.open = false;
      directory.querySelector('summary').focus();
    }
  }
});
showSection();
