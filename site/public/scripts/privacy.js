(() => {
  const key = 'whb-measurement';
  const tri = location.pathname.replace(/\/$/, '') === '/tri-valley-water-heater-replacement';
  function choice() {
    if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return 'blocked';
    try { return localStorage.getItem(key); } catch { return 'blocked'; }
  }
  function allowed() {
    const value = choice();
    return value === 'yes' || (!tri && value === null);
  }
  window.whbMeasure = allowed;
  if (!allowed()) {
    window.gtag = () => {};
    try { sessionStorage.removeItem('whb_campaign'); } catch {}
  }
  window.addEventListener('storage', e => {
    if ((e.key === key || e.key === null) && !allowed()) location.reload();
  });
  document.addEventListener('DOMContentLoaded', () => {
    const panel = document.getElementById('measurement-options');
    if (!panel) return;
    const status = panel.querySelector('[role=status]');
    const update = () => {
      const blocked = choice() === 'blocked';
      status.textContent = blocked ? 'Optional measurement is off because of your browser settings.' :
        choice() === 'no' ? 'Optional measurement is off.' :
        choice() === 'yes' ? 'Optional measurement is allowed.' : 'You can change this choice at any time.';
      panel.querySelectorAll('button').forEach(button => button.disabled = blocked);
    };
    update();
    panel.addEventListener('click', event => {
      const value = event.target.closest('button')?.dataset.choice;
      if (!['yes','no'].includes(value)) return;
      try { localStorage.setItem(key,value); }
      catch { status.textContent = 'Unable to save. Please block cookies in your browser.'; return; }
      update();
      if (tri || value === 'no') location.reload();
    });
    if (tri && choice()) panel.hidden = true;
  });
})();
