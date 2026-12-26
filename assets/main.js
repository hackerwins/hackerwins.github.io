// Carry the clicked event's dot to its place on the post page.
document.addEventListener('click', (event) => {
  const dot = event.target.closest('.event')?.querySelector('.dot');
  if (!dot || !event.target.closest('a')) return;
  document.querySelectorAll('.dot').forEach((el) => { el.style.viewTransitionName = 'none'; });
  dot.style.viewTransitionName = 'here';
});

// Mark the section being read in the table of contents.
const links = [...document.querySelectorAll('.toc a')];
if (links.length) {
  const sections = links.map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1))));
  const mark = () => {
    let current = -1;
    sections.forEach((section, i) => {
      if (section && section.getBoundingClientRect().top < 120) current = i;
    });
    links.forEach((link, i) => {
      if (i === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };
  addEventListener('scroll', mark, { passive: true });
  mark();
}
