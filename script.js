// Pause the research film when the reader leaves it.
const film = document.querySelector('video');
if (film && 'IntersectionObserver' in window) {
  const visibility = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) film.pause();
  });
  visibility.observe(film);
}
