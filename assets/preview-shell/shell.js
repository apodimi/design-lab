(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const config = window.DESIGN_LAB;
  function localURL(value) {
    const url = new URL(value, location.href);
    if (!/^https?:$/.test(url.protocol) || url.origin !== location.origin) throw new Error('Proposal pages must use same-origin HTTP(S) URLs.');
    return url.href;
  }
  try {
    if (!config || typeof config.storageKey !== 'string' || !config.storageKey.trim() || !Array.isArray(config.directions) || !config.directions.length) throw new Error('Set a unique storageKey and at least one direction in config.js.');
    const ids = new Set();
    for (const direction of config.directions) {
      if (typeof direction.id !== 'string' || !/^[a-z0-9_-]+$/i.test(direction.id) || ids.has(direction.id) || typeof direction.name !== 'string' || !direction.name.trim() || typeof direction.url !== 'string' || !direction.url.trim()) throw new Error('Each direction needs a unique stable id, name and URL.');
      ids.add(direction.id);
      direction.url = localURL(direction.url);
    }
  } catch (error) {
    $('#setupError').hidden = false;
    $('#setupError').textContent = error.message;
    $('#stage').hidden = true;
    $('.navigator').hidden = true;
    return;
  }
  const directions = config.directions;
  const key = config.storageKey;
  const emptyState = () => ({ selected: null, reviews: Object.create(null) });
  let state = emptyState();
  let storage = true;
  try {
    let saved;
    try { saved = JSON.parse(localStorage.getItem(key)); }
    catch (error) { if (!(error instanceof SyntaxError)) throw error; }
    if (saved && typeof saved === 'object' && saved.reviews && typeof saved.reviews === 'object' && !Array.isArray(saved.reviews)) {
      state.selected = directions.some(d => d.id === saved.selected) ? saved.selected : null;
      for (const d of directions) {
        const review = Object.hasOwn(saved.reviews, d.id) ? saved.reviews[d.id] : null;
        if (!review || typeof review !== 'object') continue;
        state.reviews[d.id] = {
          comment: typeof review.comment === 'string' ? review.comment : '',
          keep: typeof review.keep === 'string' ? review.keep : '',
          opinion: ['like', 'change'].includes(review.opinion) ? review.opinion : ''
        };
      }
    }
    localStorage.setItem(key, JSON.stringify(state));
  } catch { storage = false; }
  let index = Math.max(0, directions.findIndex(d => d.id === location.hash.slice(1)));
  const panel = $('#panel');
  const review = () => state.reviews[directions[index].id] || {};
  function node(tag, value, className) {
    const item = document.createElement(tag);
    if (value !== undefined) item.textContent = value;
    if (className) item.className = className;
    return item;
  }
  function save() {
    try { localStorage.setItem(key, JSON.stringify(state)); storage = true; }
    catch { storage = false; }
    $('#saved').textContent = storage ? 'Saved in this browser.' : 'Session only: browser storage is unavailable. Export before closing.';
  }
  function updateReview(field, value) {
    state.reviews[directions[index].id] = { ...review(), [field]: value };
    save();
  }
  function referenceLink(reference) {
    if (typeof reference.url !== 'string' || !reference.url.trim()) return null;
    try {
      const url = new URL(reference.url, location.href);
      if (!/^https?:$/.test(url.protocol)) return null;
      const a = node('a', reference.title || url.hostname);
      a.href = url.href; a.target = '_blank'; a.rel = 'noreferrer';
      const p = node('p'); p.append(a);
      if (reference.note) p.append(node('span', ' — ' + reference.note));
      return p;
    } catch { return null; }
  }
  function renderDetails() {
    const d = directions[index];
    const detail = $('#rationale'); detail.replaceChildren(node('h3', d.name));
    for (const [label, value] of [['Rationale', d.rationale], ['Tradeoff', d.tradeoff], ['Typography', d.typography]]) {
      if (value) detail.append(node('h4', label), node('p', value));
    }
    if (Array.isArray(d.palette)) {
      const palette = node('div', undefined, 'palette');
      for (const entry of d.palette) {
        if (!entry || !CSS.supports('color', entry.color)) continue;
        const swatch = node('div', undefined, 'swatch');
        const chip = node('i'); chip.style.backgroundColor = entry.color; chip.setAttribute('aria-hidden', 'true');
        swatch.append(chip, node('span', `${entry.role || 'Color'}: ${entry.color}`)); palette.append(swatch);
      }
      detail.append(palette);
    }
    if (Array.isArray(d.references)) for (const reference of d.references) {
      const link = reference && referenceLink(reference); if (link) detail.append(link);
    }
    const r = review();
    $('#comment').value = r.comment || ''; $('#keep').value = r.keep || '';
    $('#like').setAttribute('aria-pressed', r.opinion === 'like');
    $('#change').setAttribute('aria-pressed', r.opinion === 'change');
    $('#saved').textContent = storage ? 'Reviews stay in this browser.' : 'Session only: browser storage is unavailable. Export before closing.';
    $('#allDirections').replaceChildren(...directions.map((d, i) => {
      const button = node('button', `${i + 1}. ${d.name}${state.selected === d.id ? ' ✓' : ''}`);
      button.setAttribute('aria-current', i === index);
      button.onclick = () => { index = i; render(); $('#allDirections').children[i].focus(); };
      return button;
    }));
  }
  function sendClearance() {
    const clearance = Math.ceil(innerHeight - $('.navigator').getBoundingClientRect().top + 16);
    for (const frame of [$('#preview'), $('#second')]) frame.contentWindow?.postMessage({ type: 'design-lab:clearance', height: clearance }, location.origin);
  }
  function render() {
    const d = directions[index];
    $('#preview').src = d.url;
    $('#preview').title = `Proposal: ${d.name}`;
    $('#frameLabel').textContent = d.name;
    $('#counter').textContent = `${index + 1} / ${directions.length} · PROPOSAL`;
    $('#name').textContent = d.name;
    $('#prev').disabled = index === 0; $('#next').disabled = index === directions.length - 1;
    $('#choose').textContent = state.selected === d.id ? '✓ Selected' : 'Choose this';
    $('#choose').setAttribute('aria-pressed', state.selected === d.id);
    history.replaceState(null, '', '#' + d.id);
    renderDetails();
    requestAnimationFrame(sendClearance);
  }
  function setViewport(mobile) {
    $('#stage').classList.toggle('mobile', mobile);
    $('#mobile').setAttribute('aria-pressed', mobile);
    $('#desktop').setAttribute('aria-pressed', !mobile);
  }
  function setComparison(id) {
    const d = directions.find(item => item.id === id);
    $('#stage').classList.toggle('compare', !!d);
    $('#comparison').hidden = !d;
    $('#second').src = d ? d.url : 'about:blank';
    $('#second').title = d ? `Comparison: ${d.name}` : 'Comparison proposal';
    $('#secondLabel').textContent = d ? d.name : '';
  }
  for (const d of directions) { const option = node('option', d.name); option.value = d.id; $('#compareSelect').append(option); }
  $('#prev').onclick = () => { if (index > 0) { index--; render(); } };
  $('#next').onclick = () => { if (index < directions.length - 1) { index++; render(); } };
  $('#desktop').onclick = () => setViewport(false); $('#mobile').onclick = () => setViewport(true);
  $('#details').onclick = () => panel.showModal(); $('#closePanel').onclick = () => panel.close();
  $('#choose').onclick = () => { state.selected = directions[index].id; save(); $('#choose').textContent = '✓ Selected'; $('#choose').setAttribute('aria-pressed', 'true'); renderDetails(); };
  $('#comment').oninput = event => updateReview('comment', event.target.value);
  $('#keep').oninput = event => updateReview('keep', event.target.value);
  for (const [id, value] of [['like', 'like'], ['change', 'change']]) $('#' + id).onclick = () => { updateReview('opinion', review().opinion === value ? '' : value); $('#like').setAttribute('aria-pressed', review().opinion === 'like'); $('#change').setAttribute('aria-pressed', review().opinion === 'change'); };
  $('#compareSelect').onchange = event => setComparison(event.target.value);
  $('#restart').onclick = () => {
    index = 0; $('#compareSelect').value = ''; setComparison(''); setViewport(false); render();
    $('#toolStatus').textContent = 'Preview restarted. Reviews and selection were preserved. Proposal-owned storage was not cleared.';
  };
  function summary() {
    return `${config.title || 'Design Lab'}\nSelected: ${directions.find(d => d.id === state.selected)?.name || 'None'}\n\n` + directions.map(d => {
      const r = state.reviews[d.id];
      return r ? `${d.name} [${d.id}]\nOpinion: ${r.opinion || '—'}\nComments: ${r.comment || '—'}\nKeep: ${r.keep || '—'}\n` : '';
    }).filter(Boolean).join('\n');
  }
  $('#export').onclick = () => {
    const url = URL.createObjectURL(new Blob([summary()], { type: 'text/plain;charset=utf-8' }));
    const link = node('a'); link.href = url; link.download = 'design-lab-review.txt'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    $('#toolStatus').textContent = 'Review export requested. Share the downloaded file with the agent.';
  };
  $('#copy').onclick = async () => {
    try { await navigator.clipboard.writeText(summary()); $('#toolStatus').textContent = 'Review copied.'; }
    catch { $('#toolStatus').textContent = 'Clipboard unavailable. Use Export review.'; }
  };
  for (const frame of [$('#preview'), $('#second')]) frame.addEventListener('load', sendClearance);
  window.addEventListener('message', event => {
    if (event.origin === location.origin && [$('#preview').contentWindow, $('#second').contentWindow].includes(event.source) && event.data?.type === 'design-lab:ready') sendClearance();
  });
  new ResizeObserver(sendClearance).observe($('.navigator'));
  window.addEventListener('resize', sendClearance);
  document.title = config.title || 'Design Lab';
  render();
})();
