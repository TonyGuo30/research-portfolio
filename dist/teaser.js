// Silent demo loops. The HTML ships as an ordinary video with controls; here it
// becomes an ambient loop that plays only while visible and never autoplays when
// the reader prefers reduced motion. A visible button always pauses or resumes it.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

export function initializeTeasers() {
  const frames = [...document.querySelectorAll('.teaser-frame')];
  if (!frames.length) return;
  const states = new Map();

  function render(frame) {
    const {video, button} = states.get(frame);
    const playing = !video.paused;
    button.textContent = playing ? 'Pause' : 'Play';
    button.setAttribute('aria-label', `${playing ? 'Pause' : 'Play'} the silent demo loop`);
    frame.classList.toggle('is-playing', playing);
  }

  function update(frame) {
    const state = states.get(frame);
    const wanted = state.visible && !frame.closest('[inert]') && !state.userPaused && (!reducedMotion.matches || state.userPlayed);
    if (wanted && state.video.paused) state.video.play().catch(() => render(frame));
    if (!wanted && !state.video.paused) state.video.pause();
  }

  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      states.get(entry.target).visible = entry.isIntersecting;
      update(entry.target);
    }
  }, {threshold: 0.35}) : null;

  for (const frame of frames) {
    const video = frame.querySelector('video');
    const button = frame.querySelector('.teaser-toggle');
    video.controls = false;
    video.removeAttribute('controls');
    video.preload = 'metadata';
    button.hidden = false;
    states.set(frame, {video, button, visible: !observer, userPaused: false, userPlayed: false});
    button.addEventListener('click', () => {
      const state = states.get(frame);
      if (video.paused) { state.userPaused = false; state.userPlayed = true; }
      else { state.userPaused = true; }
      update(frame);
    });
    video.addEventListener('play', () => render(frame));
    video.addEventListener('pause', () => render(frame));
    render(frame);
    if (observer) observer.observe(frame); else update(frame);
  }
  reducedMotion.addEventListener?.('change', () => frames.forEach(update));
  document.addEventListener('portfolio:folio', () => frames.forEach(update));
}
