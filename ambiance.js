(() => {
  const audio = document.getElementById('site-ambiance');
  const button = document.getElementById('ambiance-toggle');
  const label = button.querySelector('span');
  const preferenceKey = 'selloum-ambiance-muted';
  let muted = false;
  try {
    muted = localStorage.getItem(preferenceKey) === 'true';
  } catch {
    // The button also works when browser storage is unavailable.
  }

  function updateButton() {
    const playing = !audio.paused;
    const action = playing ? button.dataset.mute : button.dataset.play;
    button.dataset.playing = String(playing);
    button.setAttribute('aria-label', action);
    button.title = action;
    label.textContent = action;
  }

  function start() {
    audio.play().then(updateButton, updateButton);
  }

  button.addEventListener('click', () => {
    muted = !audio.paused;
    try {
      localStorage.setItem(preferenceKey, String(muted));
    } catch {
      // Keep the current choice for this page.
    }
    if (muted) audio.pause();
    else start();
    updateButton();
  });
  audio.addEventListener('play', updateButton);
  audio.addEventListener('pause', updateButton);
  audio.volume = 0.6;
  updateButton();
  button.hidden = false;
  if (!muted) start();
})();
