// Optional presentation-only clearance. Load with defer in each proposal page.
(() => {
  if (parent === window) return;
  const spacer = document.createElement('div');
  spacer.setAttribute('aria-hidden', 'true');
  spacer.dataset.designLabClearance = '';
  Object.assign(spacer.style, { display: 'block', width: '100%', flexShrink: '0', pointerEvents: 'none' });
  function ready() {
    document.body.append(spacer);
    parent.postMessage({ type: 'design-lab:ready' }, location.origin);
  }
  window.addEventListener('message', event => {
    if (event.source !== parent || event.origin !== location.origin || event.data?.type !== 'design-lab:clearance') return;
    const height = event.data.height;
    if (typeof height !== 'number' || !Number.isFinite(height) || height < 0 || height > 10000) return;
    spacer.style.height = Math.ceil(height) + 'px';
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready, { once: true });
  else ready();
})();
