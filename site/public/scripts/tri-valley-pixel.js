(async () => {
  if (!['www.waterheaterboys.com','waterheaterboys.com'].includes(location.hostname) ||
      !window.whbMeasure?.() || window.oaiq) return;
  const pixelId = '5xtVDCBga2QDT42zwy7Vn6';
  // Matching is controlled by Ads Manager. Fail closed on unknown settings.
  try {
    const result = await fetch('https://bzrcdn.openai.com/pixel-config/v1/' + pixelId + '.json',
      {credentials:'omit', cache:'no-store', referrerPolicy:'no-referrer'});
    if (!result.ok || (await result.json()).automatic_advanced_matching_enabled !== false) return;
  } catch { return; }
  if (!window.whbMeasure() || window.oaiq) return;
  const queue = function () { queue.q.push(arguments); };
  queue.q = [];
  window.oaiq = queue;
  const sdk = document.createElement('script');
  sdk.async = true;
  sdk.src = 'https://bzrcdn.openai.com/sdk/oaiq.min.js';
  document.head.appendChild(sdk);
  queue('init', {pixelId});
  document.addEventListener('click', event => {
    if (event.isTrusted && event.target.closest?.('a[href^="tel:" i]') && window.whbMeasure()) {
      window.oaiq('measure','custom',{type:'custom'},{custom_event_name:'phone_click'});
    }
  }, true);
})();
