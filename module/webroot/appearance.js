// Shared by the dashboard and the offline Christmas preview. No device access.
(() => {
  const theme = window.fsTheme;
  const panel = document.getElementById('appearance');
  if (!panel || !theme) return;
  const accent = panel.querySelector('#theme-accent');
  const background = panel.querySelector('#theme-background');
  const motion = panel.querySelector('#reduce-motion');
  const note = panel.querySelector('#appearance-note');
  const presets = panel.querySelectorAll('[data-theme]');
  const motionKey = 'he-reduce-motion';
  const setMotion = enabled => {
    motion.checked = enabled;
    document.body.classList.toggle('reduce-motion', enabled);
  };
  function sync() {
    const colors = theme.read();
    accent.value = colors.accent;
    background.value = colors.background;
    for (const button of presets) {
      const selected = button.dataset.theme === accent.value && button.dataset.bg === background.value;
      button.setAttribute('aria-pressed', String(selected));
    }
  }
  document.addEventListener('fs-appearance-temporary', () => {
    note.textContent = 'Storage is unavailable. Changes last until you close or reload this page.';
  });
  document.addEventListener('fs-theme-change', sync);
  for (const button of presets) {
    button.addEventListener('click', () => {
      theme.set({accent: button.dataset.theme, background: button.dataset.bg});
    });
  }
  const saveColors = () => theme.set({accent: accent.value, background: background.value});
  accent.addEventListener('change', saveColors);
  background.addEventListener('change', saveColors);
  motion.addEventListener('change', () => {
    setMotion(motion.checked);
    theme.storage.write(motionKey, motion.checked ? '1' : '0');
  });
  panel.querySelector('#reset-appearance').addEventListener('click', () => {
    theme.reset();
    setMotion(false);
    theme.storage.write(motionKey, null);
  });
  setMotion(theme.storage.read(motionKey) === '1');
  sync();
})();
