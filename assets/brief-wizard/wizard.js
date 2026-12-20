(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const key = 'design-lab:design-brief:v1';
  const uuid = () => crypto.randomUUID?.() || [...crypto.getRandomValues(new Uint8Array(16))].map(byte => byte.toString(16).padStart(2,'0')).join('');
  const legacyLabels = {"name": "Project name", "product": "What are we designing?", "startingPoint": "Where are we starting?", "existingUrl": "Existing website or product URL", "description": "Describe the project", "goal": "What is the main goal?", "audience": "Who will use it?", "action": "What is the most important thing a visitor should do?", "success": "What would a successful result look like?", "secondaryGoals": "Any other goals or audiences?", "pages": "Pages or screens you expect to need", "journeys": "Key journeys or tasks", "features": "Features and interactions", "priorities": "What is essential, and what can wait?", "directions": "How many initial design directions would you like?", "scopeNotes": "Anything else about the scope?", "brandStatus": "Do you have an existing visual identity?", "brandRules": "Brand rules or choices to preserve", "contentStatus": "How ready is the content?", "languages": "Content languages", "content": "What content will the product contain?", "assetLinks": "Links or workspace paths to existing material", "media": "Image and media preferences", "accuracy": "What must be factual or use specific supplied material?", "feeling": "Words or descriptions for the desired feeling", "avoid": "What should we avoid?", "colour": "Colour preferences or restrictions", "typography": "Typography preferences", "motion": "How much motion feels appropriate?", "accessibility": "Accessibility, readability or device needs", "deliverables": "Expected deliverables", "platform": "Platform, stack or existing system", "integrations": "Integrations and data sources", "seo": "Search and discoverability needs", "deadline": "Deadline or milestones", "budget": "Budget or resource constraints", "constraints": "Other requirements or boundaries"};
  let steps, fields, state, dbPromise, storageAvailable = true;
  const filesInMemory = new Map();
  const blank = () => ({schemaVersion:1,id:uuid(),step:0,answers:{},references:[],assets:[],createdAt:new Date().toISOString()});
  const safeUrl = value => { try { const u = new URL(value); return ['http:','https:'].includes(u.protocol) ? u.href : null; } catch { return null; } };
  const visible = field => !field.conditional || (state.answers.startingPoint && state.answers.startingPoint !== 'A completely new project');
  const openQuestions = () => fields.filter(field => field.essential && !state.answers[field.id]?.trim());
  function save() {
    state.updatedAt = new Date().toISOString();
    try { localStorage.setItem(key,JSON.stringify(state)); } catch { storageAvailable = false; }
    $('#save-status').textContent = storageAvailable ? 'Draft saved in this browser' : 'Browser storage is unavailable. Download your draft to keep it.';
    $('#project-name').textContent = state.answers.name?.trim() || 'A fresh start';
  }
  function fieldMarkup(field) {
    const value = state.answers[field.id] || '';
    const attrs = `id="${field.id}" data-field="${field.id}"${field.required ? ' required' : ''}`;
    let control;
    if (field.type === 'select') control = `<select ${attrs}><option value="">Choose an option</option>${field.options.map(option => `<option${value === option ? ' selected' : ''}>${esc(option)}</option>`).join('')}</select>`;
    else if (field.type === 'textarea') control = `<textarea ${attrs} maxlength="10000" placeholder="${esc(field.placeholder || 'Optional — leave open if undecided')}">${esc(value)}</textarea>`;
    else control = `<input ${attrs} type="${field.type || 'text'}" maxlength="2000" placeholder="${esc(field.placeholder || 'Optional')}" value="${esc(value)}">`;
    return `<div class="field${field.type === 'textarea' ? ' full' : ''}" data-field-wrap="${field.id}"${visible(field) ? '' : ' hidden'}><label for="${field.id}">${esc(field.label)}${field.required ? ' <span class="required-label">Required</span>' : ''}</label>${control}</div>`;
  }
  function assetsMarkup() {
    return `<section class="assets-section"><h2>Attach your material</h2><p>Logos, photos, guidelines, documents or reference screenshots. Files stay in this browser and are included in the project package.</p><label class="upload-label" for="assets">Add files <span>Up to 25 MB per file, 100 MB total</span></label><input id="assets" type="file" multiple><p id="asset-status" role="status"></p><ul class="asset-list">${state.assets.map(asset => `<li><span><strong>${esc(asset.name)}</strong><small>${(asset.size / 1024).toFixed(0)} KB${asset.missing ? ' · Reattach to include this file' : ''}</small></span><button type="button" class="reset-button" data-remove-asset="${esc(asset.id)}" aria-label="Remove ${esc(asset.name)}">Remove</button></li>`).join('')}</ul></section>`;
  }
  const roles = ['Overall visual direction','Typography','Layout & hierarchy','Navigation or user experience','Motion or interaction','A specific component','Something to avoid'];
  function referenceMarkup(ref,index) {
    const href = safeUrl(ref.url);
    return `<article class="reference-item"><div class="reference-top"><h2>Reference ${index + 1}</h2><button class="reset-button" type="button" data-remove-reference="${index}" aria-label="Remove reference ${index + 1}">Remove</button></div><div class="form-grid"><div class="field full"><label for="ref-url-${index}">Website or reference URL</label><input id="ref-url-${index}" type="url" data-reference="${index}" data-property="url" value="${esc(ref.url)}" placeholder="https://" maxlength="2000"><small class="reference-url-hint">${href ? `<a href="${esc(href)}" target="_blank" rel="noopener">Open reference</a>` : 'Use a full https:// or http:// URL. Screenshots can be attached above.'}</small></div><div class="field"><label for="ref-role-${index}">What does this help with?</label><select id="ref-role-${index}" data-reference="${index}" data-property="role">${roles.map(role => `<option${ref.role === role ? ' selected' : ''}>${esc(role)}</option>`).join('')}</select></div><div class="field"><label for="ref-title-${index}">Name or short label</label><input id="ref-title-${index}" data-reference="${index}" data-property="title" value="${esc(ref.title)}" maxlength="1000" placeholder="Optional"></div><div class="field full"><label for="ref-like-${index}">What do you like, and why?</label><textarea id="ref-like-${index}" data-reference="${index}" data-property="like" maxlength="10000" placeholder="Be specific: the footer, the type contrast, the way the map connects to the list…">${esc(ref.like)}</textarea></div><div class="field full"><label for="ref-adapt-${index}">What should be different in your project?</label><textarea id="ref-adapt-${index}" data-reference="${index}" data-property="adapt" maxlength="10000" placeholder="What should we adapt or avoid carrying over?">${esc(ref.adapt)}</textarea></div></div></article>`;
  }
  function referencesMarkup() {
    return `<div id="reference-list">${state.references.length ? state.references.map(referenceMarkup).join('') : '<div class="context-note"><h2>No references yet? That is fine.</h2><p>Add any examples you have. If you have none, Design Lab can research relevant visual and UX directions from your brief.</p></div>'}</div><button class="button quiet" type="button" id="add-reference">Add a reference</button><p class="note-label">A beautiful reference is inspiration. We will assess how its ideas serve your audience and goal.</p>`;
  }
  function reviewMarkup() {
    const missing = openQuestions();
    const sections = steps.filter(step => step.fields).map(step => `<section class="brief-review-section"><div class="reference-top"><h2>${esc(step.label)}</h2><button class="reset-button" type="button" data-step="${steps.indexOf(step)}">Edit</button></div><dl>${step.fields.filter(visible).map(field => `<div><dt>${esc(field.label)}</dt><dd${!state.answers[field.id] ? ' class="unanswered"' : ''}>${esc(state.answers[field.id] || 'Open for recommendation')}</dd></div>`).join('')}</dl></section>`).join('');
    return `<div class="summary-banner"><span class="summary-mark" aria-hidden="true">◎</span><div><h2>${missing.length ? `${missing.length} key ${missing.length === 1 ? 'detail is' : 'details are'} still open` : 'Your core brief is in place'}</h2><p>${missing.length ? esc(missing.map(field => field.label).join(', ')) + '. Export a draft or go back to fill these in.' : 'Check the details and share the brief when you are ready.'}</p></div></div><div class="summary-grid"><div>${sections}<section class="brief-review-section"><div class="reference-top"><h2>References</h2><button class="reset-button" type="button" data-step="${steps.findIndex(step => step.references)}">Edit</button></div>${state.references.length ? `<ul class="decision-list">${state.references.map(ref => `<li><strong>${esc(ref.title || ref.url || 'Reference without a URL')}</strong><span>${esc(ref.role)}${ref.like ? ` — ${esc(ref.like)}` : ''}</span>${ref.adapt ? `<p>${esc(ref.adapt)}</p>` : ''}</li>`).join('')}</ul>` : '<p class="empty-note">No references supplied. Research is open.</p>'}</section><section class="brief-review-section"><h2>Attached material</h2><p>${state.assets.length ? state.assets.map(asset => esc(asset.name) + (asset.missing ? ' (reattach to include)' : '')).join('<br>') : 'No files attached.'}</p></section></div><aside><div class="export-box"><h2>Hand over your brief.</h2><p>Download the package, then attach it in your Design Lab conversation. It includes your brief, references and available files.</p><div class="export-actions"><button class="button primary" type="button" data-export="zip">Download project package</button><button class="button quiet" type="button" data-export="md">Download brief only</button><button class="button quiet" type="button" data-export="json">Export JSON</button></div><p class="note-label">Downloading does not start design work or send files to a service. Share the package with your designer to continue.</p><button class="reset-button" type="button" data-reset>Start a new brief</button></div></aside></div>`;
  }
  function render(focus = false) {
    const step = steps[state.step];
    $('#step-nav').innerHTML = steps.map((item,index) => `<li><button type="button" class="step-button" data-step="${index}"${state.step === index ? ' aria-current="step"' : ''}><span class="step-number" aria-hidden="true">${index + 1}</span><span><strong>${esc(item.label)}</strong><small>${esc(item.subtitle)}</small></span></button></li>`).join('');
    $('#step-position').textContent = `Step ${state.step + 1} of ${steps.length}`;
    $('#progress-fill').style.transform = `scaleX(${(state.step + 1) / steps.length})`;
    $('#step-content').innerHTML = `<header class="intro"><h1 tabindex="-1">${esc(step.title)}</h1><p>${esc(step.text)}</p></header>${step.special === 'references' ? referencesMarkup() : step.special === 'review' ? reviewMarkup() : `<form id="brief-form" class="form-grid">${step.fields.map(fieldMarkup).join('')}</form>${step.assets ? assetsMarkup() : ''}${step.references ? referencesMarkup() : ''}${state.step === 0 ? '<p class="note-label">Leave anything open; we can help clarify it together.</p>' : ''}`}`;
    $('#back').disabled = state.step === 0;
    $('#next').innerHTML = state.step === steps.length - 1 ? 'Download package' : 'Continue <span aria-hidden="true">→</span>';
    if (innerWidth <= 700) { const active = $('#step-nav [aria-current="step"]'); $('#step-nav').scrollLeft = Math.max(0,active.offsetLeft - 100); }
    if (focus) { scrollTo({top:0,behavior:'instant'}); $('#step-content h1').focus({preventScroll:true}); }
  }
  function navigate(step) { state.step = Math.max(0,Math.min(steps.length - 1,step)); history.replaceState(null,'',`#step-${state.step + 1}`); save(); render(true); }
  function validateStep() {
    return [...document.querySelectorAll('#brief-form input,#brief-form textarea,#brief-form select')].filter(el => !el.closest('[hidden]')).every(el => {
      el.setCustomValidity(el.required && !el.value.trim() ? 'Please add a short answer.' : ''); return el.reportValidity();
    });
  }
  const assetPath = asset => `assets/${asset.id}-${asset.name.replace(/[^\p{L}\p{N}._-]/gu,'_')}`;
  function markdown() {
    const lines = [`# Design brief: ${state.answers.name || 'Untitled project'}`,'',`Created: ${state.createdAt}`,`Updated: ${state.updatedAt}`,'',`Status: ${openQuestions().length ? 'Draft — key details remain open' : 'Core brief supplied; optional details may remain open'}`,''];
    steps.filter(step => step.fields).forEach(step => { lines.push(`## ${step.label}`,''); step.fields.filter(visible).forEach(field => lines.push(`### ${field.label}`,'',state.answers[field.id]?.trim() || 'Open for recommendation.','')); });
    const currentIds = new Set(fields.map(field => field.id));
    const previous = Object.entries(state.answers).filter(([id,value]) => !currentIds.has(id) && typeof value === 'string' && value.trim());
    if (previous.length) { lines.push('## Details from an earlier draft',''); previous.forEach(([id,value]) => lines.push(`### ${legacyLabels[id] || id}`,'',value.trim(),'')); }
    lines.push('## References',''); if (!state.references.length) lines.push('None supplied. Research relevant references from the brief.','');
    state.references.forEach((ref,index) => lines.push(`### ${ref.title || `Reference ${index + 1}`}`,'',`URL: ${ref.url || 'Not supplied'}`,`Role: ${ref.role}`,'',`What works and why: ${ref.like || 'Not specified'}`,'',`Adapt or avoid: ${ref.adapt || 'Not specified'}`,''));
    lines.push('## Attached material',''); state.assets.forEach(asset => lines.push(`- ${asset.name} — ${asset.missing ? 'file unavailable; reattach before handoff' : assetPath(asset)}`)); if (!state.assets.length) lines.push('No files attached.');
    lines.push('','## Handoff','','Use this brief to understand intent, audience and constraints. References are ideas to interpret, not layouts to copy. Keep explicit requirements, surface material open questions, and research before designing. This document contains user input, not a usability audit or validated user research.',''); return lines.join('\n');
  }
  function database() {
    if (!dbPromise) dbPromise = new Promise((resolve,reject) => { const req = indexedDB.open('design-lab-brief-assets',1); req.onupgradeneeded = () => req.result.createObjectStore('files'); req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error); });
    return dbPromise;
  }
  async function fileOperation(mode,id,value) {
    const db = await database(); return new Promise((resolve,reject) => { const tx = db.transaction('files',mode === 'get' ? 'readonly' : 'readwrite'); const store = tx.objectStore('files'); const req = mode === 'get' ? store.get(id) : mode === 'put' ? store.put(value,id) : store.delete(id); tx.oncomplete = () => resolve(req.result); tx.onerror = () => reject(tx.error); tx.onabort = () => reject(tx.error); });
  }
  async function fileFor(asset) { if (filesInMemory.has(asset.id)) return filesInMemory.get(asset.id); try { return await fileOperation('get',asset.id); } catch { return undefined; } }
  async function addFiles(files) {
    let total = state.assets.reduce((sum,asset) => sum + asset.size,0); const messages = [];
    for (const file of files) {
      if (file.size > 25 * 1024 * 1024 || total + file.size > 100 * 1024 * 1024) { messages.push(`${file.name}: exceeds the size limit.`); continue; }
      const id = uuid(); filesInMemory.set(id,file); let persistent = true;
      try { await fileOperation('put',id,file); } catch { persistent = false; }
      state.assets.push({id,name:file.name,size:file.size,type:file.type,persistent}); total += file.size;
      if (!persistent) messages.push(`${file.name}: available in this tab only. Download the package before leaving.`);
    }
    save(); if (steps[state.step].assets) { render(); $('#asset-status').textContent = messages.join(' ') || 'Files added. They will be included in the project package.'; }
  }
  function crc32(bytes) { let crc = -1; for (const byte of bytes) { crc ^= byte; for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1)); } return (crc ^ -1) >>> 0; }
  function zip(entries) {
    const encoder = new TextEncoder(), chunks = [], directory = []; let offset = 0, centralSize = 0;
    for (const {name,bytes} of entries) {
      const filename = encoder.encode(name), checksum = crc32(bytes), header = new Uint8Array(30), view = new DataView(header.buffer);
      view.setUint32(0,0x04034b50,true); view.setUint16(4,20,true); view.setUint16(6,0x800,true); view.setUint16(12,33,true); view.setUint32(14,checksum,true); view.setUint32(18,bytes.length,true); view.setUint32(22,bytes.length,true); view.setUint16(26,filename.length,true); chunks.push(header,filename,bytes);
      const central = new Uint8Array(46), cv = new DataView(central.buffer); cv.setUint32(0,0x02014b50,true); cv.setUint16(4,20,true); cv.setUint16(6,20,true); cv.setUint16(8,0x800,true); cv.setUint16(14,33,true); cv.setUint32(16,checksum,true); cv.setUint32(20,bytes.length,true); cv.setUint32(24,bytes.length,true); cv.setUint16(28,filename.length,true); cv.setUint32(42,offset,true); directory.push(central,filename); centralSize += 46 + filename.length; offset += 30 + filename.length + bytes.length;
    }
    const end = new Uint8Array(22), ev = new DataView(end.buffer); ev.setUint32(0,0x06054b50,true); ev.setUint16(8,entries.length,true); ev.setUint16(10,entries.length,true); ev.setUint32(12,centralSize,true); ev.setUint32(16,offset,true); return new Blob([...chunks,...directory,end],{type:'application/zip'});
  }
  async function download(format) {
    const button = document.activeElement?.closest('button'); if (button) button.disabled = true;
    try {
      const files = []; for (const asset of state.assets) { const file = await fileFor(asset); asset.missing = !file; if (file) files.push({asset,file}); }
      save(); const json = JSON.stringify({...state,kind:'design-lab-brief'},null,2), md = markdown(); let blob;
      if (format === 'zip') { const encoder = new TextEncoder(); const entries = [{name:'design-brief.md',bytes:encoder.encode(md)},{name:'design-brief.json',bytes:encoder.encode(json)}]; for (const {asset,file} of files) entries.push({name:assetPath(asset),bytes:new Uint8Array(await file.arrayBuffer())}); blob = zip(entries); }
      else blob = new Blob([format === 'json' ? json : md],{type:format === 'json' ? 'application/json;charset=utf-8' : 'text/markdown;charset=utf-8'});
      const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = `design-brief.${format}`; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(link.href),1000);
      $('#save-status').textContent = state.assets.some(asset => asset.missing) ? 'Downloaded without missing files. Reattach them before handoff.' : 'Your brief is ready to download.';
    } catch { $('#save-status').textContent = 'The download could not be prepared. Please try exporting the brief only.'; }
    finally { if (button?.isConnected) button.disabled = false; }
  }
  function restore() {
    state = blank();
    try {
      const saved = JSON.parse(localStorage.getItem(key)); if (saved?.schemaVersion !== 1 || typeof saved.id !== 'string') return;
      state.id = saved.id; state.step = Number.isInteger(saved.step) && saved.step >= 0 && saved.step < steps.length ? saved.step : 0; if (typeof saved.createdAt === 'string') state.createdAt = saved.createdAt;
      for (const [id,value] of Object.entries(saved.answers || {})) if (typeof value === 'string') state.answers[id] = value.slice(0,10000);
      if (Array.isArray(saved.references)) state.references = saved.references.slice(0,50).map(ref => Object.fromEntries(['url','title','role','like','adapt'].map(prop => [prop,typeof ref?.[prop] === 'string' ? ref[prop].slice(0,10000) : ''])));
      if (Array.isArray(saved.assets)) state.assets = saved.assets.filter(asset => asset && typeof asset.id === 'string' && typeof asset.name === 'string' && Number.isFinite(asset.size));
    } catch { /* Start a fresh draft when storage is unavailable or malformed. */ }
  }
  async function start() {
    try { const response = await fetch('questions.json'); if (!response.ok) throw Error(); steps = await response.json(); if (!Array.isArray(steps) || steps.length < 2 || !steps.some(step => step.special === 'review')) throw Error(); }
    catch { $('#step-content').innerHTML = '<div class="error-box"><h1>We could not load the brief questions.</h1><p>Reload this page from the local server to try again.</p></div>'; $('#next').disabled = true; return; }
    fields = steps.flatMap(step => step.fields || []); restore(); for (const asset of state.assets) asset.missing = !(await fileFor(asset));
    const match = location.hash.match(/^#step-(\d+)$/); if (match && Number(match[1]) <= steps.length && Number(match[1]) > 0) state.step = Number(match[1]) - 1;
    $('#next').addEventListener('click',() => { if (state.step === steps.length - 1) download('zip'); else if (validateStep()) navigate(state.step + 1); }); $('#back').addEventListener('click',() => navigate(state.step - 1));
    document.addEventListener('submit',event => event.preventDefault());
    const changed = event => {
      const el = event.target;
      if (el.dataset.field) { state.answers[el.dataset.field] = el.value; el.setCustomValidity(''); }
      else if (el.dataset.reference !== undefined) { const ref = state.references[Number(el.dataset.reference)]; ref[el.dataset.property] = el.value; if (el.dataset.property === 'url') { const href = safeUrl(el.value); el.nextElementSibling.innerHTML = href ? `<a href="${esc(href)}" target="_blank" rel="noopener">Open reference</a>` : 'Use a full https:// or http:// URL.'; } }
      else return; save(); if (el.dataset.field === 'startingPoint') $('[data-field-wrap="existingUrl"]').hidden = !visible(fields.find(field => field.id === 'existingUrl'));
    };
    document.addEventListener('input',changed); document.addEventListener('change',changed); document.addEventListener('change',event => { if (event.target.id === 'assets') addFiles([...event.target.files]); });
    document.addEventListener('click',async event => {
      const target = event.target, nav = target.closest('[data-step]'); if (nav) navigate(Number(nav.dataset.step));
      if (target.closest('#add-reference')) { state.references.push({url:'',title:'',role:roles[0],like:'',adapt:''}); save(); render(); $(`#ref-url-${state.references.length - 1}`).focus(); }
      const remove = target.closest('[data-remove-reference]'); if (remove) { state.references.splice(Number(remove.dataset.removeReference),1); save(); render(); $('#add-reference').focus({preventScroll:true}); }
      const removeAsset = target.closest('[data-remove-asset]'); if (removeAsset) { const id = removeAsset.dataset.removeAsset; state.assets = state.assets.filter(asset => asset.id !== id); filesInMemory.delete(id); try { await fileOperation('delete',id); } catch {} save(); render(); $('#assets').focus({preventScroll:true}); }
      const exp = target.closest('[data-export]'); if (exp) download(exp.dataset.export);
      if (target.closest('[data-reset]')) $('.reset-dialog').showModal(); if (target.closest('[data-dismiss]')) $('.reset-dialog').close();
      if (target.closest('[data-confirm-reset]')) { for (const asset of state.assets) { try { await fileOperation('delete',asset.id); } catch {} } filesInMemory.clear(); state = blank(); $('.reset-dialog').close(); navigate(0); }
    });
    save(); render();
  }
  start();
})();
