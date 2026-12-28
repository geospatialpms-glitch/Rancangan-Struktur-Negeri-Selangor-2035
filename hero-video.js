(() => {
 const video = document.getElementById('hero-video');
 const toggle = document.getElementById('hero-video-toggle');
 const hero = document.getElementById('home-hero');
 if (!video || !toggle || !hero) return;
 const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
 let inView = true, userChoice = null, failed = false;
 video.muted = true;
 const updateControl = () => {
  const paused = video.paused;
  toggle.setAttribute('aria-label', paused ? 'Mainkan video latar' : 'Jeda video latar');
  toggle.title = paused ? 'Mainkan video latar' : 'Jeda video latar';
  toggle.firstElementChild.textContent = paused ? '▶' : 'Ⅱ';
 };
 const sync = () => {
  const route = location.hash.slice(1);
  const home = !/^bab-[1-7](?:\/|$)/.test(route) && route !== 'dokumentasi';
  const wantsPlayback = userChoice ?? !reducedMotion.matches;
  if (!failed && home && inView && !document.hidden && wantsPlayback) {
   video.play().catch(() => updateControl());
  } else video.pause();
  updateControl();
 };
 toggle.hidden = false;
 toggle.addEventListener('click', () => { userChoice = video.paused; sync(); });
 video.addEventListener('play', updateControl);
 video.addEventListener('pause', updateControl);
 video.addEventListener('error', () => { failed = true; toggle.hidden = true; });
 if ('IntersectionObserver' in window) new IntersectionObserver(entries => {
  inView = entries[0].isIntersecting; sync();
 }, {threshold: 0.1}).observe(hero);
 document.addEventListener('visibilitychange', sync);
 window.addEventListener('hashchange', sync);
 reducedMotion.addEventListener('change', sync);
 sync();
})();
