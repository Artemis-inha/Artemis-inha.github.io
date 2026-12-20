// Only previews in view should play. Respect a manual pause and reduced motion.
(() => {
  const gallery = document.querySelector('.art-gallery');
  if (!gallery) return;
  const dialog = gallery.querySelector('.art-viewer');
  const stage = dialog.querySelector('.art-stage');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const previews = new Map();

  function update(video) {
    const state = previews.get(video);
    const play = state.visible && !document.hidden && !dialog.open &&
      (state.choice ?? !reduced.matches);
    if (play) video.play().catch(() => {});
    else video.pause();
  }
  const refresh = () => previews.forEach((_, video) => update(video));
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      previews.get(entry.target).visible = entry.intersectionRatio >= .2;
      update(entry.target);
    }
  }, { threshold: [0, .2] });
  document.addEventListener('visibilitychange', refresh);
  reduced.addEventListener('change', refresh);

  gallery.querySelectorAll('.art-entry').forEach(entry => {
    const title = entry.querySelector('h2').textContent;
    const zoom = entry.querySelector('.art-zoom');
    const video = zoom.querySelector('video');
    if (video) {
      const toggle = entry.querySelector('.art-motion');
      const state = { visible: false, choice: null };
      previews.set(video, state);
      video.muted = true;
      function reflect() {
        toggle.classList.toggle('playing', !video.paused);
        toggle.setAttribute('aria-label', (video.paused ? 'Play ' : 'Pause ') + title + ' preview');
      }
      toggle.hidden = false;
      toggle.addEventListener('click', () => {
        state.choice = video.paused;
        update(video);
      });
      video.addEventListener('play', reflect);
      video.addEventListener('pause', reflect);
      video.addEventListener('error', () => { toggle.hidden = true; });
      observer.observe(video);
    }

    zoom.addEventListener('click', () => {
      dialog.querySelector('#art-viewer-title').textContent = title;
      const legend = zoom.querySelector('.art-legend');
      if (legend) stage.append(legend.cloneNode(true));
      const copy = zoom.querySelector('img, video').cloneNode(true);
      stage.append(copy);
      dialog.showModal();
      refresh();
      if (video) {
        copy.preload = 'auto';
        copy.controls = true;
        copy.muted = true;
        copy.currentTime = video.currentTime;
        if (!reduced.matches && previews.get(video).choice !== false) copy.play().catch(() => {});
      }
    });
  });

  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    stage.querySelector('video')?.pause();
    stage.replaceChildren();
    refresh();
  });
})();
