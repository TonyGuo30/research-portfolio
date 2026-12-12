// The strip contains 24 evenly spaced frames in six columns. Hovering never seeks.
export function addScrubbers() {
  for (const video of document.querySelectorAll('.teaser-video, .demo-video video')) {
    const teaser = video.closest('.teaser-frame');
    const track = document.createElement('div');
    track.className = 'film-track';
    track.innerHTML = `<input type="range" aria-label="Seek through ${teaser ? 'preview' : 'full demo'}" min="0" max="1000" value="0"><span aria-hidden="true"></span>`;
    const range = track.querySelector('input');
    const preview = track.querySelector('span');
    const src = video.querySelector('source').src;
    const strip = `url("${src.replace('.mp4','-strip.jpg')}")`;
    if (!teaser) {
      const reel = document.createElement('div');
      reel.className = 'film-frames';
      reel.setAttribute('aria-hidden','true');
      for (let index=0; index<24; index+=2) {
        const cell = document.createElement('i');
        cell.style.backgroundImage = strip;
        cell.style.backgroundPosition = `${(index%6)*20}% ${Math.floor(index/6)*100/3}%`;
        reel.append(cell);
      }
      track.prepend(reel);
    }
    (teaser || video).after(track);
    let pending = null;

    function show(ratio) {
      const frame = Math.min(23, Math.floor(ratio * 24));
      preview.style.backgroundImage = strip;
      preview.style.backgroundPosition = `${(frame%6)*20}% ${Math.floor(frame/6)*100/3}%`;
      preview.style.left = `clamp(76px, ${ratio*100}%, 100% - 76px)`;
      preview.classList.add('show');
    }
    function sync() {
      if (!Number.isFinite(video.duration)) return;
      if (pending !== null) {
        video.currentTime = pending * video.duration;
        pending = null;
      }
      const progress = video.currentTime / video.duration;
      range.value = Math.round(progress * 1000);
      range.setAttribute('aria-valuetext', Math.round(progress * 100) + '%');
      track.style.setProperty('--progress', progress * 100 + '%');
    }
    range.addEventListener('pointermove', e => {
      const bounds = range.getBoundingClientRect();
      show(Math.max(0, Math.min(1, (e.clientX-bounds.left) / bounds.width)));
    });
    range.addEventListener('input', () => {
      pending = range.valueAsNumber / 1000;
      show(pending);
      if (video.readyState) sync();
      else if (video.networkState !== video.NETWORK_LOADING) video.preload = 'metadata';
    });
    for (const type of ['pointerleave','pointerup','pointercancel','blur','change']) {
      range.addEventListener(type, () => preview.classList.remove('show'));
    }
    video.addEventListener('loadedmetadata', sync);
    video.addEventListener('timeupdate', sync);
    sync();
  }
}
