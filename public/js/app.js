import { CONFIG } from './config.js';
import { COPY, localSubject } from './copy.js';
import { evaluate, nextCheck } from './engine.js';
import { SUBJECTS } from './subjects.js';
import { emptyWheel, esc, miniWheel, resultWheel, slicePath, storySVG, svgToPngBlob } from './wheel.js';

const STORE_KEY = 'lifewheel.journey.v1';
const PROFILE_KEY = 'lifewheel.profile.v1';
const BASE = `${location.origin}${location.pathname.replace(/[^/]*$/, '')}`;
const TELE_MANAS = '14416';
const PROMISE_MAX = 80;
const touch = window.matchMedia('(pointer: coarse)').matches;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const stage = document.getElementById('stage');
const byId = Object.fromEntries(SUBJECTS.map((s) => [s.id, s]));
const source = (new URLSearchParams(location.search).get('s') || '').replace(/[^\w-]/g, '').slice(0, 30);

// ───────────── Storage ─────────────
const store = {
  get(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  },
  set(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* private mode */ }
  },
};

const profile = store.get(PROFILE_KEY) || {};
const saveProfile = () => store.set(PROFILE_KEY, profile);

// The current attempt: { id, name, step, marks, status, focus, promise, attempt, source, prev }
// promise is { i: 0-2 } for a listed promise or { text } for their own.
let j = loadJourney();

function loadJourney() {
  const v = store.get(STORE_KEY);
  if (!v?.id || !v.marks) return null;
  if (v.status === 'complete') {
    try { evaluate(v.marks, SUBJECTS); } catch { return null; }
  }
  return v;
}
const persistLocal = () => store.set(STORE_KEY, j);

/** Send to the Google Sheet. Never waited for, and never an error for the person. */
function toSheet(payload) {
  if (!CONFIG.sheetUrl) return;
  fetch(CONFIG.sheetUrl, {
    method: 'POST',
    mode: 'no-cors',
    keepalive: true,
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ ...payload, page: BASE }),
  }).catch(() => {});
}

function newId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 15) | 64;
  b[8] = (b[8] & 63) | 128;
  return [...b].map((x, i) => ([4, 6, 8, 10].includes(i) ? '-' : '') + x.toString(16).padStart(2, '0')).join('');
}

// ───────────── Result link: first name, marks, focus and promise ─────────────
const b64url = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64url = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const encodeShare = (obj) => `j${b64url(new TextEncoder().encode(JSON.stringify(obj)))}`;

function decodeShare(code) {
  const d = JSON.parse(new TextDecoder().decode(unb64url(code.slice(1))));
  const marks = Object.fromEntries(SUBJECTS.map((s, i) => [s.id, d.m[i]]));
  const { tied } = evaluate(marks, SUBJECTS); // throws on bad marks
  if (!tied.includes(d.f)) throw new Error('bad focus');
  const p = d.p;
  const promise = Number.isInteger(p) && p >= 0 && p < 3 ? { i: p } : typeof p === 'string' && p ? { text: p.slice(0, PROMISE_MAX) } : null;
  return { name: String(d.n || '').slice(0, 40) || '-', marks, focus: d.f, promise };
}

const resultLink = () => `${BASE}#r=${encodeShare({
  n: j.name, m: SUBJECTS.map((s) => j.marks[s.id]), f: j.focus, p: j.promise ? j.promise.i ?? j.promise.text : null,
})}`;

// ───────────── Language ─────────────
let lang = COPY[profile.lang] ? profile.lang : CONFIG.defaultLang;
let t = COPY[lang];
let subjects = [];
const sub = (id) => subjects.find((s) => s.id === id);

function setLang(next) {
  lang = next;
  t = COPY[lang];
  subjects = SUBJECTS.map((s) => localSubject(s, lang));
  document.documentElement.lang = lang;
  const btn = document.getElementById('lang');
  btn.textContent = t.switchTo;
  btn.lang = lang === 'en' ? 'ta-Latn' : 'en';
}

// ───────────── Page helpers ─────────────
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove('show'), 2800);
}

let current = null;
let timers = [];
const later = (fn, ms) => timers.push(setTimeout(fn, ms));

/** Show a screen. `screen` returns its HTML; `after` runs once it is on the page. */
function render(screen, after) {
  timers.forEach(clearTimeout);
  timers = [];
  current = () => render(screen, after);
  stage.innerHTML = screen();
  stage.scrollTop = 0;
  window.scrollTo(0, 0);
  after?.();
  const h = stage.querySelector('h1, h2');
  h?.setAttribute('tabindex', '-1');
  h?.focus({ preventScroll: true });
}

const btn = (act, label, cls = 'btn-main') => `<button type="button" class="btn ${cls}" data-act="${act}">${label}</button>`;

/** Keep Tanglish words like "close-aa" on one line. */
const keep = (text) => text.replace(/[^\s-]+(-[^\s-]+)+/g, '<span class="nb">$&</span>');

// ───────────── 1 Landing ─────────────
function landing() {
  render(() => {
    const unfinished = j?.status === 'in_progress';
    const hasCard = j?.status === 'complete' || j?.prev;
    return `
    <section class="screen landing">
      <p class="label">${t.label}</p>
      <h1>${keep(t.landingTitle)}</h1>
      <div class="hero-wheel">${emptyWheel()}</div>
      <p class="lede">${keep(t.landingText)}</p>
      ${unfinished
        ? btn('resume', t.resume) + btn('new', t.fresh, 'btn-text') + (hasCard ? btn('view', t.seeCard, 'btn-text') : '')
        : hasCard ? btn('view', t.seeCard) + btn('new', t.again, 'btn-second') : btn('new', t.begin)}
      <p class="soft">${t.noWrong}</p>
      <p class="made">${t.madeBy} <a href="https://www.instagram.com/${CONFIG.handle.slice(1)}/">${CONFIG.handle}</a> · <a href="privacy.html">${t.privacy}</a></p>
    </section>`;
  });
}

// ───────────── 2 Name ─────────────
let draft = null;
function nameScreen() {
  draft = { name: profile.name || '', consent: !!profile.consent };
  render(() => `
    <section class="screen">
      <h2>${keep(t.nameTitle)}</h2>
      <form id="name-form" novalidate>
        <label class="field"><span>${t.nameField}</span>
          <input name="name" autocomplete="given-name" maxlength="40" required value="${esc(draft.name)}">
        </label>
        <label class="check"><input type="checkbox" name="consent" required${draft.consent ? ' checked' : ''}><span>${t.consent}</span></label>
        <p><a class="small-link" href="privacy.html" target="_blank" rel="noopener">${t.privacyLink}</a></p>
        <p class="error" id="form-error" role="alert"></p>
        <button class="btn btn-main">${t.start}</button>
        ${btn('home', t.back, 'btn-text')}
      </form>
    </section>`, () => {
    const form = document.getElementById('name-form');
    form.addEventListener('input', () => { draft = { name: form.elements.name.value, consent: form.elements.consent.checked }; });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = draft.name.replace(/\s+/g, ' ').trim();
      const err = document.getElementById('form-error');
      if (!name) { err.textContent = t.needName; form.elements.name.focus(); return; }
      if (!draft.consent) { err.textContent = t.needConsent; form.elements.consent.focus(); return; }
      Object.assign(profile, { name, consent: true });
      saveProfile();
      begin(name);
    });
  });
}

function begin(name) {
  // Keep the last finished card, so the new marks can be compared with it.
  const last = j?.status === 'complete'
    ? { id: j.id, name: j.name, marks: j.marks, focus: j.focus, promise: j.promise, attempt: j.attempt }
    : j?.prev || null;
  j = {
    id: newId(), name, step: 0, marks: {}, status: 'in_progress', focus: null, promise: null,
    attempt: (last?.attempt || 0) + 1, source: source || 'direct', prev: last,
  };
  persistLocal();
  toSheet({ type: 'start', id: j.id, name, email: '', optIn: false, consent: true, attempt: j.attempt, source: j.source });
  question();
}

// ───────────── 3 Eight subjects ─────────────
function question() {
  let locked = false;
  render(() => {
    const s = subjects[j.step];
    const mark = j.marks[s.id];
    return `
    <section class="screen question">
      <div class="progress"><span class="count">${j.step + 1} / ${SUBJECTS.length}</span>${miniWheel(SUBJECTS, j.marks)}</div>
      ${j.step === 4 ? `<p class="halfway">${t.halfway}</p>` : ''}
      <p class="subject"><span aria-hidden="true">${s.icon}</span> ${s.name}</p>
      <h2>${keep(s.q)}</h2>
      <div class="marks" role="group" aria-label="${t.pickMark}">
        ${Array.from({ length: 10 }, (_, i) => `<button type="button" data-mark="${i + 1}" aria-pressed="${mark === i + 1}">${i + 1}</button>`).join('')}
      </div>
      <div class="ends"><span><b>1</b> ${s.one}</span><span><b>10</b> ${s.ten}</span></div>
      ${btn('prev', t.back, 'btn-text')}
    </section>`;
  }, () => {
    stage.querySelector('.marks').addEventListener('click', (e) => {
      const b = e.target.closest('[data-mark]');
      if (!b || locked) return;
      locked = true;
      const i = j.step;
      const s = SUBJECTS[i];
      const mark = Number(b.dataset.mark);
      j.marks[s.id] = mark;
      stage.querySelectorAll('[data-mark]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      stage.querySelector(`.mini [data-s="${s.id}"]`).setAttribute('d', slicePath(i, mark));
      const last = i === SUBJECTS.length - 1;
      if (!last) j.step = i + 1;
      persistLocal();
      later(() => (last ? signing() : question()), 350);
    });
  });
}

document.addEventListener('keydown', (e) => {
  const move = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 5, ArrowUp: -5 }[e.key];
  const all = [...stage.querySelectorAll('[data-mark]')];
  if (!move || !all.length) return;
  e.preventDefault();
  const at = all.indexOf(document.activeElement);
  const start = all.findIndex((b) => b.getAttribute('aria-pressed') === 'true');
  const next = at < 0 ? Math.max(start, 0) : at + move;
  all[next]?.focus();
});

// ───────────── 4 Card being signed ─────────────
function signing() {
  const r = evaluate(j.marks, SUBJECTS);
  j.status = 'complete';
  j.focus = r.focus;
  persistLocal();
  toSheet({
    type: 'complete', id: j.id, name: j.name, email: '', optIn: false, marks: j.marks,
    total: r.total, focus: r.focus, attempt: j.attempt, source: j.source,
  });
  render(() => `
    <section class="screen signing">
      <div class="sign-card" aria-hidden="true"><i></i><i></i><i></i><svg viewBox="0 0 200 60"><path pathLength="1" d="M10 42c18-34 28-34 26-8s14 6 22-6 12 14 24 2 10-26 18-10 8 20 24 6 22 8 62-6"/></svg></div>
      <h2 class="pen" id="sign-line" aria-live="polite">${t.signing[0]}</h2>
    </section>`, () => {
    const line = document.getElementById('sign-line');
    later(() => { line.textContent = t.signing[1]; }, 700);
    later(() => { line.textContent = t.signing[2]; }, 1500);
    later(result, 2000);
  });
}

// ───────────── Tie ─────────────
function tie(tied) {
  render(() => `
    <section class="screen">
      <h2>${tied.length === 2 ? t.tie2 : tied.length === SUBJECTS.length ? t.tieAll : t.tieMany}</h2>
      <div class="tie-list">
        ${tied.map((id) => `<button type="button" class="choice" data-tie="${id}"><span aria-hidden="true">${byId[id].icon}</span> ${sub(id).name} <b class="pen">${j.marks[id]}/10</b></button>`).join('')}
      </div>
    </section>`);
}

// ───────────── 5 Result ─────────────
/** The promise in the language on screen. The Sheet always gets the Tanglish text. */
function promiseOf(view, s) {
  if (!view.promise) return null;
  return view.promise.text ? { text: view.promise.text, step: t.ownStep } : s.promises[view.promise.i];
}

function card(view, r) {
  return `
  <div class="card">
    <p class="card-title">${t.cardTitle}</p>
    <div class="card-meta"><span>${t.cardName}: <b class="pen">${esc(view.name)}</b></span><span>${t.cardYear}: <b class="pen">2027</b></span></div>
    <table>
      <thead><tr><th scope="col">${t.subject}</th><th scope="col">${t.mark}</th><th scope="col">${t.remark}</th></tr></thead>
      <tbody>${r.rows.map((row) => {
        const s = sub(row.id);
        const hot = row.id === view.focus;
        return `<tr class="${row.band}${hot ? ' hot' : ''}">
          <th scope="row">${s.name}${hot ? `<span class="tag">${t.focus}</span>` : ''}</th>
          <td class="mark pen">${row.mark}/10${hot ? '<svg viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M60 5C25 1 4 14 5 32s28 25 54 22 38-16 35-30S70 4 40 8"/></svg>' : ''}</td>
          <td class="remark pen">${s.remark[row.band]}</td></tr>`;
      }).join('')}</tbody>
    </table>
    <p class="total">${t.total}: <b class="pen">${r.total}/80</b></p>
    <p class="sign">${t.signature} <b class="pen">${t.signedBy}</b></p>
  </div>
  ${view.marks.mind <= 3 ? `<p class="note">${t.mindNote(`<a href="tel:${TELE_MANAS}">${TELE_MANAS}</a>`)}</p>` : ''}
  ${view.marks.health <= 3 ? `<p class="note">${t.healthNote}</p>` : ''}`;
}

function answer(view, r) {
  const s = sub(view.focus);
  return `
    <h2 class="answer-for">${esc(t.answerFor(view.name))}</h2>
    <p class="answer">${s.icon} ${s.name}</p>
    <p class="lede"><b class="pen">${view.marks[view.focus]}/10.</b> ${r.lowest >= 8 ? t.answerHigh : t.answerText}</p>`;
}

function compare(prev) {
  const id = prev.focus || evaluate(prev.marks, SUBJECTS).tied[0];
  const up = j.marks[id] > prev.marks[id];
  const line = (s) => `<li${s.id === id ? ' class="hot"' : ''}>${s.name}: <b class="pen">${prev.marks[s.id]} → ${j.marks[s.id]}</b></li>`;
  return `<div class="compare">
    <h3>${t.compareTitle}</h3>
    <p class="${up ? 'up' : ''}"><b>${sub(id).name}: ${prev.marks[id]} → ${j.marks[id]}</b><br>${up ? t.compareUp : t.compareSame}</p>
    <ul>${subjects.map(line).join('')}</ul>
  </div>`;
}

function result() {
  const r = evaluate(j.marks, SUBJECTS);
  if (!j.focus) return tie(r.tied);
  render(() => `
    <section class="screen result">
      ${answer(j, r)}
      ${j.prev ? compare(j.prev) : ''}
      ${resultWheel(subjects, j.marks, j.focus, { prev: j.prev?.marks, title: t.wheelTitle })}
      ${j.prev ? `<p class="soft">- - - ${t.compareKey}</p>` : ''}
      ${card(j, r)}
      <div id="promise"></div>
      <div id="share"></div>
      ${btn('new', t.again, 'btn-text')}
      <p class="made">${t.madeBy} <a href="https://www.instagram.com/${CONFIG.handle.slice(1)}/">${CONFIG.handle}</a> · <a href="privacy.html">${t.privacy}</a></p>
    </section>`, () => {
    writing = false;
    drawPromise();
    drawShare();
    prepareStory();
  });
}

// ───────────── 6 Promise ─────────────
let writing = false;
const checkDay = () => {
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  return nextCheck(CONFIG.checkDate, today);
};
const dayText = (iso, opts) => new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...opts }).format(new Date(`${iso}T12:00:00Z`));

function commitment(view, own) {
  const p = promiseOf(view, sub(view.focus));
  if (!p) return '';
  const day = checkDay();
  return `<div class="commit">
    <p><span>${t.myResolution}</span><b class="big">${esc(p.text)}</b></p>
    <p><span>${t.firstStep}</span>${esc(p.step)}</p>
    ${own ? `<p><span>${t.checkDay}</span>${dayText(day, { month: 'long', day: 'numeric' })}, ${dayText(day, { weekday: 'long' })}</p>
      <a class="small-link" href="${calendarUrl(day)}" target="_blank" rel="noopener">${t.calendar}</a>` : ''}
    <div class="stamp">${t.stamp}</div>
  </div>`;
}

function calendarUrl(day) {
  const next = new Date(`${day}T12:00:00Z`);
  next.setUTCDate(next.getUTCDate() + 1);
  const d = (iso) => iso.replace(/-/g, '');
  const q = new URLSearchParams({
    action: 'TEMPLATE', text: t.calendarTitle, details: BASE, dates: `${d(day)}/${d(next.toISOString().slice(0, 10))}`,
  });
  return `https://calendar.google.com/calendar/render?${q}`;
}

function drawPromise() {
  const s = sub(j.focus);
  const own = j.promise?.text;
  document.getElementById('promise').innerHTML = `
    <h3>${t.promiseTitle}</h3>
    <div class="promises">
      ${s.promises.map((p, i) => `<button type="button" class="choice" data-promise="${i}" aria-pressed="${j.promise?.i === i}">${p.text}</button>`).join('')}
      <button type="button" class="choice" data-act="write" aria-pressed="${!!own}" aria-expanded="${writing}">✏️ ${t.own}</button>
    </div>
    ${writing ? `<form id="own-form" class="own"><label class="field"><span>${t.ownHint}</span>
      <textarea name="own" rows="2" maxlength="${PROMISE_MAX}">${esc(own || '')}</textarea></label>
      <button class="btn btn-second">${t.ownOk}</button></form>` : ''}
    ${commitment(j, true)}`;
  document.getElementById('own-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = e.target.elements.own.value.replace(/\s+/g, ' ').trim().slice(0, PROMISE_MAX);
    if (!text) { toast(t.needOwn); return; }
    writing = false;
    choose({ text });
  });
}

function choose(promise) {
  j.promise = promise;
  persistLocal();
  toSheet({ type: 'promise', id: j.id, focus: j.focus, promise: promise.text || byId[j.focus].promises[promise.i].text });
  drawPromise();
  drawShare();
  prepareStory();
  document.querySelector('.commit').scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
}

// ───────────── 7 Share ─────────────
let mode = 'resolution';
let story = null; // { key, ready: Promise, file, url }

function drawShare() {
  const el = document.getElementById('share');
  if (!el) return;
  el.innerHTML = `
    ${j.promise ? `<h3>${t.shareTitle}</h3>
      <div class="modes" role="group" aria-label="${t.shareTitle}">
        <button type="button" data-mode="resolution" aria-pressed="${mode === 'resolution'}">${t.onlyResolution}</button>
        <button type="button" data-mode="all" aria-pressed="${mode === 'all'}">${t.allMarks}</button>
      </div>
      ${mode === 'all' ? `<p class="soft">${t.allHint}</p>` : ''}
      <button type="button" class="preview" id="preview" data-act="full" aria-label="${t.imageAlt}"></button>` : ''}
    ${btn('story', t.story)}
    ${btn('save', t.save, 'btn-second')}
    ${btn('friend', t.friend, 'btn-second')}
    ${btn('link', t.myLink, 'btn-text')}
    <p class="soft">${t.myLinkHint}</p>
    <div id="link-out"></div>`;
  showPreview();
}

function showPreview() {
  const el = document.getElementById('preview');
  if (el) el.innerHTML = story?.url ? `<img src="${story.url}" alt="">` : `<span>${t.preparing}</span>`;
}

const asDataUrl = (blob) => new Promise((resolve, reject) => {
  const fr = new FileReader();
  fr.onload = () => resolve(fr.result);
  fr.onerror = reject;
  fr.readAsDataURL(blob);
});

/** Make the PNG before anyone taps: phones block the share sheet if it opens long after the tap. */
function prepareStory() {
  if (!j.promise) return null;
  const s = sub(j.focus);
  const p = promiseOf(j, s);
  const day = checkDay();
  const key = JSON.stringify([j.id, lang, mode, p.text, day]);
  if (story?.key === key) return story;
  const mine = { key, file: null, url: null };
  story = mine;
  showPreview();
  mine.ready = (async () => {
    await Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 3000))]); // slow network: go on without them
    const svg = storySVG({
      subjects, marks: j.marks, focus: j.focus, name: j.name, promise: p.text, mode,
      text: { label: t.label, resolution: t.myResolution, check: t.storyCheck(dayText(day, { day: 'numeric' }) + ' ' + dayText(day, { month: 'short' })), cta: t.storyCta },
    });
    const blob = await svgToPngBlob(svg);
    const safe = j.name.replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'card';
    mine.file = new File([blob], `life-wheel-${safe}.png`, { type: 'image/png' });
    // A data URL, because long-press save in in-app browsers does not work on blob: images.
    mine.url = await asDataUrl(blob);
    if (story === mine) showPreview();
  })();
  mine.ready.catch(() => { if (story === mine) story = null; });
  return mine;
}

async function readyStory() {
  if (!j.promise) {
    toast(t.pickFirst);
    document.getElementById('promise').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    return null;
  }
  const s = prepareStory();
  if (!s.url) toast(t.preparing);
  try {
    await s.ready;
    return s;
  } catch {
    toast(t.imageFailed);
    return null;
  }
}

function download(s) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(s.file);
  a.download = s.file.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}

function fullScreen(s) {
  const d = document.getElementById('viewer');
  d.innerHTML = `<p><b>${t.longPress}</b><br>${t.longPressAlt}</p><img src="${s.url}" alt="${t.imageAlt}"><button type="button" class="btn btn-second">${t.close}</button>`;
  d.querySelector('button').onclick = () => d.close();
  d.showModal();
}

async function shareStory() {
  const s = await readyStory();
  if (!s) return;
  if (navigator.canShare?.({ files: [s.file] })) {
    try {
      await navigator.share({ files: [s.file] });
      return;
    } catch (err) {
      if (err.name === 'AbortError') return; // they closed the share sheet
    }
  }
  if (touch) fullScreen(s);
  else download(s);
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast(t.copied);
  } catch {
    document.getElementById('link-out').innerHTML = `<label class="field"><span>${t.copyFailed}</span><input readonly value="${esc(text)}"></label>`;
    document.querySelector('#link-out input').select();
  }
}

async function sendFriend() {
  if (navigator.share) {
    try {
      await navigator.share({ text: t.friendText, url: BASE });
      return;
    } catch (err) {
      if (err.name === 'AbortError') return;
    }
  }
  copy(`${t.friendText} ${BASE}`);
}

// ───────────── Opened from a result link ─────────────
function shared(view) {
  const r = evaluate(view.marks, SUBJECTS);
  render(() => `
    <section class="screen result">
      <p class="label">${esc(t.sharedBy(view.name))}</p>
      ${answer(view, r)}
      ${resultWheel(subjects, view.marks, view.focus, { title: t.wheelTitle })}
      ${card(view, r)}
      ${commitment(view, false)}
      ${btn('leave', t.sharedCta)}
    </section>`);
}

// ───────────── Taps ─────────────
const actions = {
  home: landing,
  leave: () => { history.replaceState(null, '', BASE); landing(); },
  new: nameScreen,
  resume: question,
  view: () => {
    if (j.status !== 'complete') { // leave the unfinished attempt and go back to the finished card
      j = { ...j.prev, status: 'complete', step: 7, source: j.source, prev: null };
      persistLocal();
    }
    result();
  },
  prev: () => {
    if (j.step === 0) return nameScreen();
    j.step -= 1;
    persistLocal();
    question();
  },
  write: () => {
    writing = !writing;
    drawPromise();
    document.querySelector('#own-form textarea')?.focus();
  },
  story: shareStory,
  save: async () => {
    const s = await readyStory();
    if (s) (touch ? fullScreen : download)(s);
  },
  full: async () => {
    const s = await readyStory();
    if (s) fullScreen(s);
  },
  friend: sendFriend,
  link: () => copy(resultLink()),
};

stage.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.act) actions[b.dataset.act]();
  else if (b.dataset.promise) { writing = false; choose({ i: Number(b.dataset.promise) }); }
  else if (b.dataset.mode) { mode = b.dataset.mode; drawShare(); prepareStory(); }
  else if (b.dataset.tie) {
    j.focus = b.dataset.tie;
    persistLocal();
    toSheet({ type: 'promise', id: j.id, focus: j.focus, promise: '' });
    result();
  }
});

document.getElementById('lang').addEventListener('click', () => {
  setLang(lang === 'en' ? 'ta-Latn' : 'en');
  profile.lang = lang;
  saveProfile();
  if (!stage.querySelector('.signing')) current();
});

// ───────────── Start ─────────────
function route() {
  if (location.hash.startsWith('#r=')) {
    try {
      shared(decodeShare(location.hash.slice(3)));
      return;
    } catch {
      history.replaceState(null, '', BASE);
      landing();
      toast(t.badLink);
      return;
    }
  }
  landing();
}

setLang(lang);
window.addEventListener('hashchange', route);
route();
