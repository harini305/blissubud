// Every Book / Reserve button lands on the site's own Book section with its topic filled in.
export function book(detail = {}) {
  window.dispatchEvent(new CustomEvent('bliss:book', { detail }));
  const el = document.getElementById('book');
  if (!el) return;
  history.replaceState(null, '', '#book');
  if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.3 });
  else el.scrollIntoView({ block: 'start' });
}
