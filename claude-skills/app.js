(function () {
  'use strict';
  const { items, CATS, LEVELS, PACKS, JOBS, checked } = window.LIB;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const byRepo = new Map(items.map((x) => [x.r, x]));
  items.forEach((x) => { if (!x.n) x.n = x.r.split('/')[1]; x.url = 'https://github.com/' + x.r; });

  const COLORS = { edit: '#FF6A13', clip: '#E11D48', cap: '#CA8A04', motion: '#3446FF', explain: '#7C3AED', anim: '#0EA5A4', voice: '#9333EA', dub: '#059669', record: '#DC2626', editor: '#2563EB', convert: '#475569', enhance: '#0891B2', gen: '#DB2777', analyse: '#65A30D', dev: '#334155', lists: '#B45309' };
  const KIND = { s: 'Claude skill', t: 'Tool', l: 'List' };
  const LC = ['var(--l0)', 'var(--l1)', 'var(--l2)', 'var(--l3)'];
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.5 2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9z"/></svg>';
  const BOOKMARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v16l-5-3.5L7 20z"/></svg>';
  const fmt = (n) => (n >= 10000 ? Math.round(n / 1000) + 'k' : n >= 1000 ? (n / 1000).toFixed(1).replace('.0', '') + 'k' : String(n));

  /* ---------- Category pictures (one small drawing per type of work) ---------- */
  const G = {
    edit: '<rect x="8" y="14" width="46" height="14" rx="4" fill="currentColor" opacity=".3" stroke="none"/><rect x="62" y="14" width="24" height="14" rx="4" fill="currentColor" opacity=".3" stroke="none"/><rect x="94" y="14" width="30" height="14" rx="4" fill="currentColor" opacity=".3" stroke="none"/><rect x="8" y="34" width="78" height="10" rx="4" fill="currentColor" opacity=".16" stroke="none"/><g class="mv"><path d="M58 6v48" stroke-dasharray="3 4"/><circle cx="58" cy="6" r="3" fill="currentColor"/></g>',
    clip: '<rect x="10" y="16" width="52" height="30" rx="5" fill="currentColor" opacity=".18" stroke="none"/><rect x="10" y="16" width="52" height="30" rx="5"/><path class="mv" d="M70 31h14m-5-5 5 5-5 5"/><rect x="98" y="6" width="26" height="48" rx="5" fill="currentColor" opacity=".3" stroke="none"/><rect x="98" y="6" width="26" height="48" rx="5"/>',
    cap: '<rect x="14" y="6" width="104" height="48" rx="7" fill="currentColor" opacity=".12" stroke="none"/><rect x="14" y="6" width="104" height="48" rx="7"/><rect x="28" y="34" width="26" height="8" rx="3" fill="currentColor" stroke="none"/><rect class="mv" x="58" y="34" width="18" height="8" rx="3" fill="currentColor" opacity=".45" stroke="none"/><rect x="82" y="34" width="12" height="8" rx="3" fill="currentColor" opacity=".25" stroke="none"/>',
    motion: '<path d="M10 48C40 48 44 12 74 12s30 30 48 30" /><rect x="6" y="44" width="8" height="8" transform="rotate(45 10 48)" fill="currentColor" stroke="none"/><rect x="70" y="8" width="8" height="8" transform="rotate(45 74 12)" fill="currentColor" stroke="none"/><circle class="mv" cx="40" cy="30" r="5" fill="currentColor" opacity=".5" stroke="none"/>',
    explain: '<circle cx="28" cy="18" r="9"/><path d="M28 27v16m0-10-10 7m10-7 10 7m-10 3-8 10m8-10 8 10"/><rect x="58" y="10" width="62" height="34" rx="7" fill="currentColor" opacity=".14" stroke="none"/><path class="mv" d="M68 22h34M68 32h22"/>',
    anim: '<circle cx="40" cy="30" r="18" opacity=".3"/><circle cx="58" cy="30" r="18" opacity=".55"/><circle class="mv" cx="76" cy="30" r="18" fill="currentColor" fill-opacity=".2"/>',
    voice: '<g class="mv"><path d="M14 30v0M24 22v16M34 12v36M44 20v20M54 26v8M64 8v44M74 18v24M84 24v12M94 14v32M104 22v16M114 28v4" stroke-width="5"/></g>',
    dub: '<rect x="10" y="8" width="52" height="34" rx="9" fill="currentColor" opacity=".16" stroke="none"/><text x="36" y="33" text-anchor="middle" font-size="22" font-weight="700" fill="currentColor" stroke="none" font-family="system-ui">A</text><rect x="70" y="18" width="52" height="34" rx="9" fill="currentColor" opacity=".32" stroke="none"/><text class="mv" x="92" y="43" text-anchor="middle" font-size="21" font-weight="700" fill="currentColor" stroke="none" font-family="system-ui">अ</text>',
    record: '<rect x="20" y="6" width="92" height="40" rx="6" fill="currentColor" opacity=".12" stroke="none"/><rect x="20" y="6" width="92" height="40" rx="6"/><path d="M50 54h32"/><circle class="mv" cx="34" cy="18" r="5" fill="currentColor" stroke="none"/>',
    editor: '<rect x="8" y="8" width="60" height="9" rx="3" fill="currentColor" opacity=".35" stroke="none"/><rect x="74" y="8" width="38" height="9" rx="3" fill="currentColor" opacity=".2" stroke="none"/><rect x="26" y="24" width="48" height="9" rx="3" fill="currentColor" opacity=".5" stroke="none"/><rect x="80" y="24" width="44" height="9" rx="3" fill="currentColor" opacity=".25" stroke="none"/><rect x="8" y="40" width="96" height="9" rx="3" fill="currentColor" opacity=".18" stroke="none"/><path class="mv" d="M50 2v56"/>',
    convert: '<rect x="12" y="14" width="36" height="32" rx="6" fill="currentColor" opacity=".16" stroke="none"/><rect x="12" y="14" width="36" height="32" rx="6"/><path class="mv" d="M56 30h18m-6-6 6 6-6 6"/><rect x="88" y="18" width="30" height="24" rx="6" fill="currentColor" opacity=".32" stroke="none"/><rect x="88" y="18" width="30" height="24" rx="6"/>',
    enhance: '<rect x="14" y="26" width="24" height="20" rx="4" stroke-dasharray="3 4"/><rect x="56" y="8" width="56" height="44" rx="7" fill="currentColor" opacity=".16" stroke="none"/><rect x="56" y="8" width="56" height="44" rx="7"/><path class="mv" d="M84 20v20M74 30h20"/>',
    gen: '<path d="M44 8l5 15 15 5-15 5-5 15-5-15-15-5 15-5z" fill="currentColor" fill-opacity=".2"/><path class="mv" d="M92 22l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="currentColor"/>',
    analyse: '<rect x="10" y="12" width="28" height="36" rx="4" opacity=".4"/><rect x="44" y="12" width="28" height="36" rx="4" opacity=".4"/><g class="mv"><circle cx="86" cy="28" r="14" fill="currentColor" fill-opacity=".16"/><path d="m96 38 12 12"/></g>',
    dev: '<path d="m46 14-18 16 18 16M86 14l18 16-18 16"/><path class="mv" d="m72 8-12 44"/>',
    lists: '<rect x="16" y="8" width="100" height="11" rx="4" fill="currentColor" opacity=".35" stroke="none"/><rect class="mv" x="16" y="25" width="78" height="11" rx="4" fill="currentColor" opacity=".22" stroke="none"/><rect x="16" y="42" width="90" height="11" rx="4" fill="currentColor" opacity=".14" stroke="none"/>'
  };
  const glyph = (c) => `<svg viewBox="0 0 132 60" aria-hidden="true">${G[c] || G.lists}</svg>`;

  /* ---------- Toast and copy ---------- */
  let toastT;
  function toast(msg) {
    const t = $('toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 1900);
  }
  function copy(text, done) {
    const ok = () => toast(done || 'Copied');
    const fb = () => {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); ok(); } catch (e) { toast('Select the text and copy it by hand'); }
      ta.remove();
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, fb); else fb();
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.copy'); if (!b) return;
    copy(b.dataset.text || b.parentElement.querySelector('code').textContent, b.dataset.done);
  });

  /* ---------- Saved stack ---------- */
  let stack = [];
  try { stack = JSON.parse(localStorage.getItem('csl_stack') || '[]').filter((r) => byRepo.has(r)); } catch (e) {}
  const saveStack = () => { try { localStorage.setItem('csl_stack', JSON.stringify(stack)); } catch (e) {} $('stackBtn').hidden = !stack.length; $('stackN').textContent = stack.length; };
  function toggleSave(r) {
    const i = stack.indexOf(r);
    if (i < 0) { stack.push(r); toast('Saved to My stack'); } else { stack.splice(i, 1); toast('Removed from My stack'); }
    saveStack();
    document.querySelectorAll('.save').forEach((b) => { if (b.dataset.r === r) b.setAttribute('aria-pressed', String(stack.includes(r))); });
  }

  /* ---------- Prompts ---------- */
  const promptFor = (x) => x.k === 's' || x.k === 'l'
    ? `Install the Claude skill "${x.n}" from ${x.url}. First read its README and SKILL.md and tell me in plain words what it does, what it will run on my computer and what it needs (FFmpeg, Python, Node, API keys). Then install it into my personal skills folder, check that it shows up, and give me one example prompt to try it on a video.`
    : `Help me set up ${x.n} (${x.url}). Check what is already installed on my computer, install it the way its README recommends, then show me one simple example on a video file in this folder.`;
  const promptForMany = (title, list) => `Set up this video editing kit for me: ${title}.\n\n${list.map((x, i) => `${i + 1}. ${x.n}: ${x.url}`).join('\n')}\n\nGo one at a time. For each, read the README (and SKILL.md if it is a skill), tell me what it does and what it needs, ask before installing, then install it and confirm it works. Skip anything that needs a paid key unless I say yes. At the end, list what is installed and give me one prompt to try on a video.`;

  /* ---------- Library state ---------- */
  const PAGE = 24;
  const state = { q: '', kind: 'all', level: 'all', cat: 'all', k1: false, sort: 'feat', view: 'cards', shown: PAGE };
  const match = (x, skip) => {
    if (skip !== 'kind' && state.kind !== 'all' && x.k !== state.kind) return false;
    if (skip !== 'level' && state.level !== 'all' && x.l !== +state.level) return false;
    if (skip !== 'cat' && state.cat !== 'all' && x.c !== state.cat) return false;
    if (state.k1 && x.s < 1000) return false;
    const q = state.q.trim().toLowerCase();
    if (!q) return true;
    const hay = [x.n, x.r, x.d, CATS[x.c], KIND[x.k], LEVELS[x.l].name, x.need, x.note].join(' ').toLowerCase();
    return q.split(/\s+/).every((w) => hay.includes(w));
  };
  const RANK = { s: 0, t: 1, l: 2 };
  const sorted = (list) => list.slice().sort((a, b) =>
    state.sort === 'az' ? a.n.localeCompare(b.n) : state.sort === 'feat' ? RANK[a.k] - RANK[b.k] || b.s - a.s : state.sort === 'easy' ? a.l - b.l || b.s - a.s : b.s - a.s);

  const pill = (x) => `<span class="pill" style="--lc:${LC[x.l]}">${LEVELS[x.l].name}</span>`;
  const stars = (x) => `<span class="stars${x.s < 1000 ? ' low' : ''}" title="${x.s.toLocaleString('en-IN')} GitHub stars">${STAR}${fmt(x.s)}</span>`;

  const card = (x) => `<article class="card" style="--c:${COLORS[x.c]}">
    <button class="card-open" type="button" data-open="${esc(x.r)}">
      <div class="thumb">${glyph(x.c)}</div>
      <div class="card-main"><h3>${esc(x.n)}</h3><p class="repo">${esc(x.r)}</p><p class="desc">${esc(x.d)}</p></div>
      <div class="card-foot">${stars(x)}${pill(x)}<span class="kind">${KIND[x.k]}</span></div>
    </button>
    <button class="save" type="button" data-r="${esc(x.r)}" aria-pressed="${stack.includes(x.r)}" aria-label="Save ${esc(x.n)} to My stack">${BOOKMARK}</button>
  </article>`;

  const spine = (x) => {
    const h = Math.round(112 + (Math.log10(Math.max(x.s, 10)) - 1) * 21);
    return `<button class="spine${x.k === 's' ? ' is-skill' : ''}" type="button" data-open="${esc(x.r)}" style="--c:${COLORS[x.c]};--h:${h}px" title="${esc(x.n)}: ${esc(CATS[x.c])}, ${fmt(x.s)} stars"><em></em><span>${esc(x.n)}</span><small>${fmt(x.s)}</small></button>`;
  };

  function renderChips() {
    const counts = {}; let total = 0;
    items.forEach((x) => { if (match(x, 'cat')) { counts[x.c] = (counts[x.c] || 0) + 1; total++; } });
    $('chips').innerHTML = `<button type="button" class="chip" data-cat="all" aria-pressed="${state.cat === 'all'}">All types <small>${total}</small></button>` +
      Object.keys(CATS).filter((c) => counts[c] || state.cat === c).map((c) =>
        `<button type="button" class="chip" data-cat="${c}" style="--c:${COLORS[c]}" aria-pressed="${state.cat === c}"><i></i>${CATS[c]} <small>${counts[c] || 0}</small></button>`).join('');
  }

  function paint() {
    renderChips();
    const nf = (state.kind !== 'all') + (state.level !== 'all') + state.k1;
    $('filterN').hidden = !nf; $('filterN').textContent = nf;
    const list = sorted(items.filter((x) => match(x)));
    const el = $('results');
    $('empty').hidden = list.length > 0;
    if (!list.length) { el.innerHTML = ''; $('count').textContent = ''; return; }
    if (state.view === 'shelf') {
      el.innerHTML = '<div class="legend"><span><i class="sk"></i>Claude skill</span><span><i></i>Tool or app</span><span>Taller spine, more GitHub stars. Colour shows the type of work.</span></div>' +
        LEVELS.map((L, i) => {
          if (state.level !== 'all' && +state.level !== i) return '';
          const row = list.filter((x) => x.l === i);
          return `<section class="shelf" style="--lc:${LC[i]}"><div class="shelf-head"><h3><i></i>${L.name}</h3><p>${L.what} ${row.length} here.</p></div>
            <div class="shelf-row">${row.length ? row.map(spine).join('') : '<p class="shelf-empty">Nothing at this level with these filters.</p>'}</div></section>`;
        }).join('');
      $('count').textContent = `${list.length} on the shelves`;
    } else if (state.view === 'list') {
      el.innerHTML = '<div class="rows">' + list.map((x) =>
        `<button class="row" type="button" data-open="${esc(x.r)}" style="--c:${COLORS[x.c]}"><b><i></i>${esc(x.n)}</b><span class="d">${esc(x.d)}</span>${stars(x)}<span class="lv">${pill(x)}</span></button>`).join('') + '</div>';
      $('count').textContent = `${list.length} results`;
    } else {
      const shown = list.slice(0, state.shown);
      el.innerHTML = '<div class="grid">' + shown.map(card).join('') + '</div>' +
        (shown.length < list.length ? `<div class="more"><button class="btn ghost" type="button" id="moreBtn">Show ${Math.min(PAGE, list.length - shown.length)} more</button></div>` : '');
      $('count').textContent = `Showing ${shown.length} of ${list.length}`;
    }
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function render() {
    if (document.startViewTransition && !reduce) document.startViewTransition(paint); else paint();
  }

  /* ---------- Segmented controls with a sliding thumb ---------- */
  function syncSeg(seg) {
    const b = seg.querySelector('[aria-pressed="true"]'); if (!b) return;
    seg.style.setProperty('--x', b.offsetLeft + 'px'); seg.style.setProperty('--w', b.offsetWidth + 'px');
  }
  function setSeg(seg, v) {
    seg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === String(v))));
    syncSeg(seg);
    const b = seg.querySelector('[aria-pressed="true"]');
    if (b && seg.scrollWidth > seg.clientWidth) seg.scrollTo({ left: b.offsetLeft - 40, behavior: 'smooth' });
  }
  function bindSeg(id, fn) {
    const seg = $(id);
    seg.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; setSeg(seg, b.dataset.v); fn(b.dataset.v); });
    syncSeg(seg);
  }
  const allSegs = () => document.querySelectorAll('.seg').forEach(syncSeg);
  addEventListener('resize', allSegs);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(allSegs);

  bindSeg('kindSeg', (v) => { state.kind = v; state.shown = PAGE; render(); });
  bindSeg('levelSeg', (v) => { state.level = v; state.shown = PAGE; render(); });
  bindSeg('viewSeg', (v) => { state.view = v; render(); });
  bindSeg('osSeg', (v) => document.querySelectorAll('[data-os]').forEach((n) => { n.hidden = n.dataset.os !== v; }));
  if (/Win/i.test(navigator.platform || navigator.userAgent)) { setSeg($('osSeg'), 'win'); document.querySelectorAll('[data-os]').forEach((n) => { n.hidden = n.dataset.os !== 'win'; }); }

  $('chips').addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (!b) return; state.cat = b.dataset.cat; state.shown = PAGE; render(); });
  $('k1').addEventListener('change', (e) => { state.k1 = e.target.checked; state.shown = PAGE; render(); });
  $('sort').addEventListener('change', (e) => { state.sort = e.target.value; render(); });
  let qT;
  const onSearch = (e) => {
    const other = e.target.id === 'q' ? $('q2') : $('q'); other.value = e.target.value;
    clearTimeout(qT);
    qT = setTimeout(() => { state.q = e.target.value; state.shown = PAGE; paint(); }, 110);
  };
  $('q').addEventListener('input', onSearch); $('q2').addEventListener('input', onSearch);
  $('filterBtn').addEventListener('click', () => {
    const open = !$('filters').classList.contains('open');
    $('filters').classList.toggle('open', open); $('filterBtn').setAttribute('aria-expanded', String(open));
    if (open) allSegs();
  });
  $('q').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('library').scrollIntoView(); });
  function reset() {
    Object.assign(state, { q: '', kind: 'all', level: 'all', cat: 'all', k1: false, shown: PAGE });
    $('q').value = ''; $('q2').value = ''; $('k1').checked = false; setSeg($('kindSeg'), 'all'); setSeg($('levelSeg'), 'all'); render();
  }
  $('resetBtn').addEventListener('click', reset);
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); $('q').focus(); }
    if (e.key === 'Escape') closeSheet();
  });

  /* ---------- Sheet ---------- */
  const sheet = $('sheet'), scrim = $('scrim');
  let lastFocus = null, closeT;
  function showSheet(html, hash) {
    clearTimeout(closeT);
    if (sheet.hidden) lastFocus = document.activeElement;
    $('sheetBody').innerHTML = html; $('sheetBody').scrollTop = 0;
    sheet.hidden = false; scrim.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => { sheet.classList.add('on'); scrim.classList.add('on'); }));
    document.documentElement.style.overflow = 'hidden';
    $('sheetClose').focus({ preventScroll: true });
    if (hash) history.replaceState(null, '', '#' + hash);
  }
  function closeSheet() {
    if (sheet.hidden) return;
    sheet.classList.remove('on'); scrim.classList.remove('on');
    document.documentElement.style.overflow = '';
    closeT = setTimeout(() => { sheet.hidden = true; scrim.hidden = true; }, 420);
    if (/^#(item|pack|stack)/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }
  $('sheetClose').addEventListener('click', closeSheet);
  scrim.addEventListener('click', closeSheet);
  sheet.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = sheet.querySelectorAll('button, a[href]'); if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  // Swipe down on a phone to close
  let ty = null;
  sheet.addEventListener('touchstart', (e) => { ty = $('sheetBody').scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
  sheet.addEventListener('touchend', (e) => { if (ty != null && e.changedTouches[0].clientY - ty > 110 && innerWidth <= 640) closeSheet(); ty = null; }, { passive: true });

  function openItem(r) {
    const x = byRepo.get(r); if (!x) return;
    const packs = PACKS.filter((p) => p.steps.some((s) => s[0] === r));
    const showPrompt = x.k !== 't' || x.l > 0;
    showSheet(`
      <div class="sheet-thumb" style="--c:${COLORS[x.c]}">${glyph(x.c)}</div>
      <h2 id="sheetTitle">${esc(x.n)}</h2>
      <p class="repo">github.com/${esc(x.r)}</p>
      <div class="meta"><span id="liveStars">${stars(x)}</span>${pill(x)}<span>${KIND[x.k]}</span><span>${esc(CATS[x.c])}</span></div>
      <p class="desc">${esc(x.d)}</p>
      <dl class="kv">
        <div><dt>Level</dt><dd>${LEVELS[x.l].name}. ${LEVELS[x.l].what}</dd></div>
        ${x.need ? `<div><dt>Needs</dt><dd>${esc(x.need)}</dd></div>` : ''}
        ${x.note ? `<div><dt>Good to know</dt><dd>${esc(x.note)}</dd></div>` : ''}
        ${x.s < 1000 ? '<div><dt>Stars</dt><dd>Under 1,000. A smaller project, listed because it fills a gap. Read it before you install.</dd></div>' : ''}
      </dl>
      ${x.i ? `<h4>Install</h4><div class="cmd"><pre><code>${esc(x.i)}</code></pre><button type="button" class="copy">Copy</button></div>` : ''}
      ${showPrompt ? `<h4>${x.i ? 'Or let Claude do it' : 'Install with Claude'}</h4><p class="plain">${x.i ? '' : 'Install steps differ by project, so the safest route is to let Claude Code read the README and do it. '}Paste this into Claude Code.</p>
      <div class="cmd"><pre><code style="white-space:pre-wrap">${esc(promptFor(x))}</code></pre><button type="button" class="copy" data-done="Prompt copied">Copy</button></div>` : '<p class="plain">This is an app. Download it from the project page.</p>'}
      <div class="actions">
        <a class="btn" href="${esc(x.url)}" target="_blank" rel="noopener">Open on GitHub</a>
        <button class="btn ghost save-wide" type="button" data-r="${esc(x.r)}">${stack.includes(r) ? 'Remove from My stack' : 'Save to My stack'}</button>
      </div>
      ${packs.length ? `<h4>Used in these packs</h4><div class="in-packs">${packs.map((p) => `<button type="button" data-pack="${p.id}">${esc(p.name)}</button>`).join('')}</div>` : ''}
    `, 'item=' + r);
    liveStars(x);
  }

  function liveStars(x) {
    const key = 'csl_s_' + x.r;
    const put = (n) => { const el = $('liveStars'); if (el && n > 0) el.innerHTML = stars(Object.assign({}, x, { s: n })); };
    try { const c = sessionStorage.getItem(key); if (c) return put(+c); } catch (e) {}
    fetch('https://api.github.com/repos/' + x.r).then((r) => (r.ok ? r.json() : null)).then((j) => {
      if (!j || typeof j.stargazers_count !== 'number') return;
      try { sessionStorage.setItem(key, j.stargazers_count); } catch (e) {}
      if (location.hash === '#item=' + x.r) put(j.stargazers_count);
    }).catch(() => {});
  }

  const flow = (list) => `<ol class="flow">${list.map(([x, why]) => `<li><button type="button" data-open="${esc(x.r)}" style="--c:${COLORS[x.c]}"><div><b>${esc(x.n)}</b><small>${LEVELS[x.l].name}, ${fmt(x.s)} stars</small><span>${esc(why)}</span></div></button></li>`).join('')}</ol>`;

  function openPack(id) {
    const p = PACKS.find((q) => q.id === id); if (!p) return;
    const list = p.steps.map(([r, why]) => [byRepo.get(r), why]).filter((s) => s[0]);
    const prompt = promptForMany(p.name, list.map((s) => s[0]));
    showSheet(`
      <div class="pack-top" style="--c:${p.color}"><h2 id="sheetTitle">${esc(p.name)}</h2><p>${esc(p.for)}</p></div>
      <h4>The workflow, in order</h4>
      ${flow(list)}
      <h4>Set up the whole pack</h4>
      <p class="plain">Paste this into Claude Code. It installs one at a time and asks before each.</p>
      <div class="cmd"><pre><code style="white-space:pre-wrap">${esc(prompt)}</code></pre><button type="button" class="copy" data-done="Pack prompt copied">Copy</button></div>
    `, 'pack=' + id);
  }

  function openStack() {
    const list = stack.map((r) => byRepo.get(r)).filter(Boolean);
    showSheet(`
      <div class="pack-top"><h2 id="sheetTitle">My stack</h2><p>${list.length ? 'Saved on this device only.' : 'Nothing saved yet. Tap the bookmark on any card.'}</p></div>
      ${list.length ? flow(list.map((x) => [x, x.d])) + `<h4>Install everything</h4><p class="plain">Paste this into Claude Code.</p>
      <div class="cmd"><pre><code style="white-space:pre-wrap">${esc(promptForMany('my saved stack', list))}</code></pre><button type="button" class="copy" data-done="Stack prompt copied">Copy</button></div>
      <div class="actions"><button class="btn ghost" type="button" id="clearStack">Clear my stack</button></div>` : ''}
    `, 'stack');
  }
  $('stackBtn').addEventListener('click', openStack);

  // One listener for every open, save and pack button on the page
  document.addEventListener('click', (e) => {
    const s = e.target.closest('.save'); if (s) return toggleSave(s.dataset.r);
    const sw = e.target.closest('.save-wide'); if (sw) { toggleSave(sw.dataset.r); sw.textContent = stack.includes(sw.dataset.r) ? 'Remove from My stack' : 'Save to My stack'; return; }
    const o = e.target.closest('[data-open]'); if (o) return openItem(o.dataset.open);
    const p = e.target.closest('[data-pack]'); if (p) return openPack(p.dataset.pack);
    if (e.target.closest('#moreBtn')) { state.shown += PAGE; paint(); return; }
    if (e.target.closest('#clearStack')) { stack = []; saveStack(); paint(); openStack(); return; }
    const tl = e.target.closest('.tl-label'); if (tl) { state.cat = tl.dataset.cat; state.shown = PAGE; render(); $('library').scrollIntoView(); }
  });

  /* ---------- Hero timeline ---------- */
  const TRACKS = [['edit', 'Cut'], ['cap', 'Captions'], ['motion', 'Motion'], ['explain', 'Explain'], ['voice', 'Voice']];
  let ci = 0;
  $('tlTracks').innerHTML = TRACKS.map(([c, label], t) => {
    const top = items.filter((x) => x.c === c).sort((a, b) => b.s - a.s).slice(0, 4);
    if (t % 2) top.reverse();
    return `<div class="tl-track"><button type="button" class="tl-label" data-cat="${c}" title="Show all ${esc(CATS[c])}">${label}</button><div class="tl-clips">${top.map((x) =>
      `<button type="button" class="tl-clip" data-open="${esc(x.r)}" style="--c:${COLORS[c]};--i:${ci++};flex:${(Math.log10(x.s) - 2).toFixed(2)} 1 0"><b>${esc(x.n)}</b><span>${fmt(x.s)} stars</span></button>`).join('')}</div></div>`;
  }).join('');
  requestAnimationFrame(() => $('timeline').classList.add('play'));

  /* ---------- Packs and jobs ---------- */
  $('packGrid').innerHTML = PACKS.map((p) => `<button class="pack" type="button" data-pack="${p.id}" style="--c:${p.color}">
    <h3>${esc(p.name)}</h3><p>${esc(p.for)}</p><span class="n">${p.steps.length} steps</span>
    <div class="pack-spines" aria-hidden="true">${p.steps.map((s, k) => `<i style="--k:${k};--j:${(k * 7 + p.id.length) % 4}"></i>`).join('')}</div>
  </button>`).join('');

  $('jobs').innerHTML = JOBS.map(([q, picks, note]) => `<details class="job"><summary>${esc(q)}</summary><div class="job-body">
    ${note ? `<p class="job-note">${esc(note)}</p>` : ''}
    ${picks.map((r) => { const x = byRepo.get(r); return x ? `<button type="button" class="pick" data-open="${esc(r)}" style="--c:${COLORS[x.c]}"><i></i><b>${esc(x.n)}</b><span>${LEVELS[x.l].name}</span></button>` : ''; }).join('')}
  </div></details>`).join('');

  /* ---------- Nav, theme, facts ---------- */
  document.querySelectorAll('[data-shelf]').forEach((a) => a.addEventListener('click', () => {
    state.view = 'shelf'; setSeg($('viewSeg'), 'shelf'); render();
  }));
  const links = [...document.querySelectorAll('.nav a')];
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id && !a.hasAttribute('data-shelf')));
    }), { rootMargin: '-45% 0px -50% 0px' });
    ['library', 'packs', 'guide', 'install'].forEach((id) => io.observe($(id)));
  }
  const nSkill = items.filter((x) => x.k === 's').length, nTool = items.filter((x) => x.k === 't').length, n1k = items.filter((x) => x.s >= 1000).length;
  $('facts').innerHTML = `<b>${nSkill}</b> Claude skills, <b>${nTool}</b> tools and apps, <b>${PACKS.length}</b> packs. <b>${n1k}</b> have 1,000 or more GitHub stars.`;

  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith('item=')) openItem(h.slice(5));
    else if (h.startsWith('pack=')) openPack(h.slice(5));
    else if (h === 'stack') openStack();
    else if (h === 'levels') { state.view = 'shelf'; setSeg($('viewSeg'), 'shelf'); paint(); }
  }
  saveStack(); paint(); route();
  addEventListener('hashchange', route);
})();
