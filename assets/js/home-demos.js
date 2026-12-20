// Keep the posters in place until a demo actually enters the viewport.
(() => {
  const videos = [...document.querySelectorAll('.lab-demos video')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const visible = new Set();
  const manual = new WeakMap();

  function sync(video) {
    if (!visible.has(video) || document.hidden || !(manual.get(video) ?? !motion.matches)) {
      video.pause();
      return;
    }
    if (!video.hasAttribute('src')) video.src = video.dataset.src;
    video.muted = true;
    video.play().catch(() => {}); // Leave the poster visible if autoplay is blocked.
  }

  const observe = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) visible.add(target);
      else visible.delete(target);
      sync(target);
    }
  });

  for (const video of videos) {
    const button = video.parentElement;
    const label = button.getAttribute('aria-label');
    const reflect = () => button.setAttribute('aria-label', (video.paused ? 'Play ' : 'Pause ') + label);
    reflect();
    video.addEventListener('play', reflect);
    video.addEventListener('pause', reflect);
    button.addEventListener('click', () => {
      manual.set(video, video.paused);
      sync(video);
    });
    if (observe) observe.observe(video);
    else {
      visible.add(video);
      sync(video);
    }
  }

  const refresh = () => videos.forEach(sync);
  document.addEventListener('visibilitychange', refresh);
  motion.addEventListener('change', refresh);
  window.addEventListener('pageshow', refresh);
})();
