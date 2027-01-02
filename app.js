(function () {
  'use strict';

  const PAGE = 24;
  const SHEET_CSV = 'https://docs.google.com/spreadsheets/d/1gvSuKOJV9yhQauLXgwOgxfuhmj1j6cGUp8B2hGkKuuM/gviz/tq?tqx=out:csv';
  const SHORT = {
    'Learning, Courses & Books': 'Learning',
    'Video, Audio & 3D AI': 'Video & Audio',
    'Design, Photo & Visuals': 'Design',
    'AI Assistants & Writing': 'AI & Writing',
    'Research & Academic': 'Research',
    'PDF & File Utilities': 'PDF & Files',
    'Productivity & Focus': 'Productivity',
    'Business, Life & Web Gems': 'Web Gems',
    'Career, Jobs & Resumes': 'Careers',
    'Interactive Fun & Games': 'Fun',
    'Exam Prep & Current Affairs': 'Exam Prep',
    'Coding & Tech Skills': 'Coding'
  };

  const state = { items: (window.VAULT || []).slice(), tab: 'all', cat: 'all', q: '', shown: PAGE };
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeUrl = (u) => (/^https?:\/\//i.test(u || '') ? u : '#');

  /* ---------- Theme ---------- */
  $('themeBtn').addEventListener('click', () => {
    const root = document.documentElement;
    const current = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = current === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('nb_theme', next); } catch (e) {}
  });

  /* ---------- Toast & copy ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2000);
  }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => toast('Copied to clipboard'), () => fallback());
    } else fallback();
    function fallback() {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast('Copied to clipboard'); } catch (e) { toast('Select the text and copy it manually'); }
      ta.remove();
    }
  }

  /* ---------- Filtering ---------- */
  function filtered() {
    const q = state.q.trim().toLowerCase();
    const reel = q.match(/^#?(\d{1,4})$/);
    let list = state.items.filter((x) => {
      if (state.tab !== 'all' && x.type !== state.tab) return false;
      if (state.cat !== 'all' && x.category !== state.cat) return false;
      if (!q) return true;
      if (reel) return x.igNumber === Number(reel[1]);
      return [x.title, x.description, x.domain, x.category, x.model, (x.tags || []).join(' ')].join(' ').toLowerCase().includes(q);
    });
    const rank = (x) => (x.pinned ? 3 : x.type === 'prompt' ? 2 : x.type === 'tutorial' ? 1 : 0);
    return list.sort((a, b) => rank(b) - rank(a) || (a.igNumber || 9999) - (b.igNumber || 9999));
  }

  function card(x) {
    const cat = SHORT[x.category] || x.category || '';
    const reel = x.igNumber ? `<span class="reel">Reel #${x.igNumber}</span>` : '';
    if (x.type === 'prompt') {
      return `<button type="button" class="card is-prompt" data-prompt="${esc(x.id)}">
        <div class="card-top"><span>Prompt · ${esc(x.model || 'Any AI')}</span>${reel}</div>
        <h3>${esc(x.title)}</h3>
        <p>${esc(x.description)}</p>
        <div class="card-foot"><span>${esc(cat)}</span><span class="go">Open prompt →</span></div>
      </button>`;
    }
    const label = x.type === 'tutorial' ? 'Watch ↗' : 'Visit ↗';
    return `<a class="card" href="${esc(safeUrl(x.url))}" target="_blank" rel="noopener">
      <div class="card-top"><span>${esc(x.type === 'tutorial' ? 'Tutorial' : cat)}</span>${reel}</div>
      <h3>${esc(x.title)}</h3>
      <p>${esc(x.description)}</p>
      <div class="card-foot"><span>${esc(x.domain || '')}</span><span class="go">${label}</span></div>
    </a>`;
  }

  function renderChips() {
    const counts = {};
    state.items.forEach((x) => { if (state.tab === 'all' || x.type === state.tab) counts[x.category] = (counts[x.category] || 0) + 1; });
    const cats = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
    if (state.cat !== 'all' && !counts[state.cat]) state.cat = 'all';
    $('chips').innerHTML = [`<button type="button" class="chip" data-cat="all" aria-pressed="${state.cat === 'all'}">All topics</button>`]
      .concat(cats.map((c) => `<button type="button" class="chip" data-cat="${esc(c)}" aria-pressed="${state.cat === c}">${esc(SHORT[c] || c)}</button>`))
      .join('');
  }

  function render() {
    document.querySelectorAll('.tabs button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === state.tab)));
    renderChips();
    const list = filtered();
    const shown = list.slice(0, state.shown);
    $('grid').innerHTML = shown.map(card).join('');
    $('empty').hidden = list.length > 0;
    $('moreBtn').parentElement.hidden = shown.length >= list.length;
    $('count').textContent = list.length
      ? `Showing ${shown.length} of ${list.length}`
      : '';
    $('statTotal').textContent = state.items.length;
  }

  /* ---------- Events ---------- */
  document.querySelector('.tabs').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-tab]'); if (!b) return;
    state.tab = b.dataset.tab; state.shown = PAGE; render();
  });
  $('chips').addEventListener('click', (e) => {
    const b = e.target.closest('.chip'); if (!b) return;
    state.cat = b.dataset.cat; state.shown = PAGE; render();
  });
  let qTimer;
  $('search').addEventListener('input', (e) => {
    clearTimeout(qTimer);
    qTimer = setTimeout(() => { state.q = e.target.value; state.shown = PAGE; render(); }, 120);
  });
  $('moreBtn').addEventListener('click', () => { state.shown += PAGE; render(); });
  $('resetBtn').addEventListener('click', () => {
    state.tab = 'all'; state.cat = 'all'; state.q = ''; state.shown = PAGE; $('search').value = ''; render();
  });
  document.querySelectorAll('[data-jump]').forEach((a) => a.addEventListener('click', () => {
    state.tab = a.dataset.jump; state.cat = 'all'; state.shown = PAGE; render();
  }));
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) {
      e.preventDefault(); $('search').focus();
    }
  });

  /* ---------- Prompt dialog ---------- */
  let baseText = '';
  $('grid').addEventListener('click', (e) => {
    const b = e.target.closest('[data-prompt]'); if (!b) return;
    const x = state.items.find((i) => i.id === b.dataset.prompt); if (!x) return;
    baseText = x.promptText || '';
    $('pdModel').textContent = x.model || 'AI prompt';
    $('pdTitle').textContent = x.title;
    $('pdDesc').textContent = x.description || '';
    $('pdText').value = baseText;
    const tokens = Array.from(new Set(baseText.match(/\[[^\[\]\n]{2,48}\]/g) || []));
    const vars = $('pdVars');
    vars.hidden = tokens.length === 0;
    vars.innerHTML = tokens.map((t) => `<label>${esc(t.slice(1, -1))}<input data-token="${esc(t)}" placeholder="${esc(t.slice(1, -1))}" /></label>`).join('');
    $('promptDialog').showModal();
  });
  $('pdVars').addEventListener('input', () => {
    let txt = baseText;
    $('pdVars').querySelectorAll('input').forEach((inp) => {
      const v = inp.value.trim();
      if (v) txt = txt.split(inp.dataset.token).join(v);
    });
    $('pdText').value = txt;
  });
  $('pdCopy').addEventListener('click', () => copy($('pdText').value));
  $('promptDialog').addEventListener('click', (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });

  /* ---------- Live Google Sheet sync (new rows appear automatically) ---------- */
  function parseCSV(text) {
    const rows = []; let row = [], cur = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i], n = text[i + 1];
      if (q) {
        if (c === '"' && n === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(cur); cur = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && n === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; }
      else cur += c;
    }
    if (cur || row.length) { row.push(cur); rows.push(row); }
    return rows;
  }
  const norm = (u) => (u || '').toLowerCase().replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  fetch(SHEET_CSV).then((r) => (r.ok ? r.text() : '')).then((csv) => {
    if (!csv) return;
    const seen = new Set(state.items.map((x) => norm(x.url)).filter(Boolean));
    let added = 0;
    parseCSV(csv).slice(1).forEach((r, i) => {
      const title = (r[0] || '').trim(), desc = (r[1] || '').trim();
      let u = (r[2] || '').trim();
      if (!title || !u || !u.includes('.') || /not in caption/i.test(u)) return;
      if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
      const n = norm(u); if (seen.has(n)) return; seen.add(n);
      state.items.unshift({ id: 'sheet-' + i, type: 'website', igNumber: null, title, url: u, domain: n.split('/')[0],
        category: 'Business, Life & Web Gems', tags: ['New'], pricing: /free/i.test(desc) ? 'Free' : 'Freemium', description: desc || title });
      added++;
    });
    if (added) render();
  }).catch(() => {});

  /* ---------- Work: showcase and full index ---------- */
  const projects = window.PROJECTS || [];
  const showcase = window.SHOWCASE || [];
  if (!projects.length) $('projects').hidden = true;
  $('labCount').textContent = projects.length;

  const ext = (url, cls, inner) => `<a class="${cls}" href="${esc(safeUrl(url))}" target="_blank" rel="noopener">${inner}<span class="sr-only"> (opens in a new tab)</span></a>`;

  $('showcase').innerHTML = showcase.map((w, i) => `<article class="piece piece-${i + 1}">
      <div class="piece-media">
        <a href="${esc(safeUrl(w.url))}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">${w.video
          ? `<video id="film" src="${esc(w.video)}" poster="${esc(w.image)}" muted loop playsinline preload="none"></video>`
          : `<img src="${esc(w.image)}" alt="" loading="lazy" />`}</a>
      </div>
      <div class="piece-text">
        <div><h3>${esc(w.name)}</h3><p>${esc(w.line)}</p></div>
        ${w.facts ? `<ul class="piece-facts">${w.facts.map((f) => `<li><b>${esc(f[0])}</b> ${esc(f[1])}</li>`).join('')}</ul>` : ''}
        <div class="piece-links">${ext(w.url, 'piece-open', esc(w.open))}${w.story ? `<a class="piece-story" href="${esc(w.story)}">How I built it<span class="sr-only">: ${esc(w.name)}</span></a>` : ''}${w.video ? '<button type="button" id="filmBtn" class="film-btn">Play film</button>' : ''}</div>
      </div>
    </article>`).join('');

  const film = $('film');
  if (film) {
    const btn = $('filmBtn');
    let paused = matchMedia('(prefers-reduced-motion: reduce)').matches || !!(navigator.connection && navigator.connection.saveData);
    film.muted = true;
    const label = () => { btn.textContent = film.paused ? 'Play film' : 'Pause film'; };
    film.addEventListener('play', label);
    film.addEventListener('pause', label);
    btn.addEventListener('click', () => { paused = !film.paused; if (paused) film.pause(); else film.play().catch(() => {}); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([en]) => {
        if (!en.isIntersecting) film.pause();
        else if (!paused) film.play().catch(() => {});
      }, { threshold: 0.25 }).observe(film);
    }
  }

  const ORDER = ['Games', 'Creators', 'Design', 'Education', 'Productivity', 'Careers', 'Utilities'];
  const cats = ['All', ...ORDER.filter((c) => projects.some((p) => (p.categories || []).includes(c)))];
  const lab = { cat: 'All', q: '' };
  const newest = projects.map((p, i) => ({ ...p, no: i + 1 })).reverse();
  const firstLine = (t) => (String(t).match(/^.*?[.!?](?=\s|$)/) || [t])[0].replace(/\.$/, '');

  $('labCats').innerHTML = cats.map((c) => `<button type="button" data-cat="${esc(c)}" aria-pressed="${c === lab.cat}">${esc(c)}</button>`).join('');

  const renderLab = () => {
    const q = lab.q.trim().toLowerCase();
    const list = newest.filter((p) =>
      (lab.cat === 'All' || (p.categories || []).includes(lab.cat)) &&
      (!q || [p.name, p.title, p.description, ...(p.chips || []), ...(p.tags || []), ...(p.categories || [])].join(' ').toLowerCase().includes(q)));
    $('projectList').innerHTML = list.map((p) => `<li>${ext(p.url, 'entry', `
        <span class="entry-no" aria-hidden="true">${String(p.no).padStart(2, '0')}</span>
        <img src="${esc(p.image)}" alt="" width="128" height="80" loading="lazy" />
        <span class="entry-text"><b>${esc(p.name || p.title)}</b><span>${esc(firstLine(p.description))}</span></span>
        <svg class="entry-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>`)}</li>`).join('');
    $('labEmpty').hidden = list.length > 0;
  };
  $('labCats').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    lab.cat = b.dataset.cat;
    $('labCats').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    renderLab();
  });
  $('labSearch').addEventListener('input', (e) => { lab.q = e.target.value; renderLab(); });
  renderLab();

  /* ---------- Top YouTube videos: slides play in place, one at a time ---------- */
  const videos = window.VIDEOS || [];
  const track = $('vidTrack');
  if (track && videos.length) {
    const poster = (v) => `<button type="button" class="vid-play" aria-label="Play: ${esc(v.title)}">
          <img src="https://i.ytimg.com/vi/${esc(v.id)}/maxresdefault.jpg" alt="" width="1280" height="720" loading="lazy" draggable="false" />
          <span class="vid-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z"/></svg></span>
          <span class="vid-len">${esc(v.length)}</span>
        </button>`;
    track.innerHTML = videos.map((v) => `<li class="vid">
        <div class="vid-screen">${poster(v)}</div>
        <h3>${esc(v.title)}</h3>
        <p class="vid-meta">${esc(v.views)} views · ${ext(`https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}`, '', 'Watch on YouTube')}</p>
      </li>`).join('') + `<li class="vid-all">${ext('https://www.youtube.com/@nishtek/videos', '', 'See every video on YouTube <span class="btn-dot" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg></span>')}</li>`;

    const slides = [...track.querySelectorAll('.vid')];
    const screen = (i) => slides[i].querySelector('.vid-screen');
    let current = 0;
    let playing = -1;
    const stop = () => {
      if (playing < 0) return;
      screen(playing).innerHTML = poster(videos[playing]);
      playing = -1;
    };
    const play = (i) => {
      stop();
      playing = i;
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videos[i].id)}?autoplay=1&playsinline=1&rel=0`;
      f.title = videos[i].title;
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin'; // YouTube refuses to play without a referrer
      screen(i).replaceChildren(f);
      f.focus();
    };
    const left = (i) => slides[i].offsetLeft - slides[0].offsetLeft;
    const go = (i) => track.scrollTo({ left: left(i), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    const update = () => {
      const x = track.scrollLeft;
      current = slides.reduce((best, s, i) => (Math.abs(left(i) - x) < Math.abs(left(best) - x) ? i : best), 0);
      $('vidCount').textContent = `${current + 1} of ${slides.length}`;
      $('vidPrev').disabled = current === 0;
      $('vidNext').disabled = current === slides.length - 1;
      // Stop a video once it has been slid out of view
      if (playing >= 0 && !document.fullscreenElement && Math.abs(left(playing) - x) > slides[playing].offsetWidth * 0.6) stop();
    };
    track.addEventListener('click', (e) => {
      const b = e.target.closest('.vid-play');
      if (!b) return;
      const i = slides.indexOf(b.closest('.vid'));
      play(i);
      go(i);
    });
    $('vidPrev').addEventListener('click', () => { stop(); go(Math.max(0, current - 1)); });
    $('vidNext').addEventListener('click', () => { stop(); go(Math.min(slides.length - 1, current + 1)); });
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  $('year').textContent = new Date().getFullYear();
  render();
})();
