import { CONFIG } from './config.js';
import { COPY, localSubject } from './copy.js';
import { bridgeFor, evaluate, nextCheck, normPhone, orderFor, validEmail } from './engine.js';
import { readingFor, weekFor } from './insight.js';
import { ABOUT, BRIDGES, LIKES, LIKE_BY_ID, NO_LIKE, QUESTIONS, REASONS, REASON_BY_ID, likePromise, scaleFor } from './questions.js';
import { SUBJECTS } from './subjects.js';
import { ask, confirmed, firstGuess, guessText, likelyReasons, marksBefore, pullFor, reorder, secondGuess, whyLine } from './think.js';
import { heroWheel, esc, liveWheel, resultWheel, slicePath, storySVG, svgToPngBlob } from './wheel.js';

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

// The current attempt: { id, name, about, order, step, marks, status, focus, reason, signed, promise, attempt, source, prev }
// promise is { r: reason id } for the one that fits their reason, { l: like id } for one built from what they enjoy,
// { i: 0-2 } for a general one, or { text } for their own.
// reason is '' when they chose not to say.
// guesses is { first, second }, each { id, a: 'yes' | 'no' }: what we guessed about them and what they said.
let j = loadJourney();

function loadJourney() {
  const v = store.get(STORE_KEY);
  if (!v?.id || !v.marks) return null;
  if (v.status === 'complete') {
    try { evaluate(v.marks, SUBJECTS); } catch { return null; }
  } else if (!v.about) { // begun before the personal questions existed
    return v.prev ? { ...v.prev, status: 'complete', step: 7, prev: null } : null;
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
    body: JSON.stringify({ ...payload, lang: lang === 'en' ? 'en' : 'ta', page: BASE }),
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
  const promise = REASON_BY_ID[p?.r] ? { r: p.r } : LIKE_BY_ID[p?.l] && likePromise(d.f, p.l) ? { l: p.l, pair: p.b === 1 } : Number.isInteger(p) && p >= 0 && p < 3 ? { i: p } : typeof p === 'string' && p ? { text: p.slice(0, PROMISE_MAX) } : null;
  return { name: String(d.n || '').slice(0, 40) || '-', marks, focus: d.f, promise };
}

const resultLink = () => `${BASE}#r=${encodeShare({
  n: j.name, m: SUBJECTS.map((s) => j.marks[s.id]), f: j.focus, p: j.promise ? j.promise.i ?? j.promise.text ?? (j.promise.l ? { l: j.promise.l, b: j.promise.pair ? 1 : 0 } : { r: j.promise.r }) : null,
})}`;

// ───────────── Language ─────────────
let lang = COPY[profile.lang] ? profile.lang : CONFIG.defaultLang;
let t = COPY[lang];
let subjects = [];
const sub = (id) => subjects.find((s) => s.id === id);
/** The text of a [Tanglish, English] pair. */
const say = (pair) => pair[lang === 'en' ? 1 : 0];

function setLang(next) {
  lang = next;
  t = COPY[lang];
  subjects = SUBJECTS.map((s) => localSubject(s, lang));
  document.documentElement.lang = lang;
  const btn = document.getElementById('lang');
  btn.querySelector('span').textContent = t.switchTo;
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

const capital = (text) => text.charAt(0).toUpperCase() + text.slice(1);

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
      <div class="hero-wheel">${heroWheel(SUBJECTS)}</div>
      <p class="lede">${keep(t.landingText)}</p>
      ${unfinished
        ? btn('resume', t.resume) + btn('new', t.fresh, 'btn-text') + (hasCard ? btn('view', t.seeCard, 'btn-text') : '')
        : hasCard ? btn('view', t.seeCard) + btn('new', t.again, 'btn-second') : btn('new', t.begin)}
      <p class="soft">${t.noWrong}</p>
      <p class="made">${t.madeBy} <a href="https://www.instagram.com/${CONFIG.handle.slice(1)}/">${CONFIG.handle}</a> · <a href="privacy.html">${t.privacy}</a></p>
    </section>`;
  });
}

// ───────────── 2 Name, email, mobile ─────────────
let draft = null;
function nameScreen() {
  draft = { name: profile.name || '', email: profile.email || '', phone: profile.phone || '', consent: false, optIn: !!profile.optIn };
  render(() => `
    <section class="screen">
      <h2>${keep(t.nameTitle)}</h2>
      <form id="name-form" novalidate>
        <label class="field"><span>${t.nameField}</span>
          <input name="name" autocomplete="given-name" maxlength="40" required value="${esc(draft.name)}">
        </label>
        <label class="field"><span>${t.emailField}</span>
          <input name="email" type="email" inputmode="email" autocomplete="email" maxlength="254" required placeholder="name@gmail.com" value="${esc(draft.email)}">
        </label>
        <label class="field"><span>${t.phoneField}</span>
          <input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="22" required placeholder="98765 43210" value="${esc(draft.phone)}">
        </label>
        <label class="check"><input type="checkbox" name="consent" required${draft.consent ? ' checked' : ''}><span>${t.consent}</span></label>
        <label class="check"><input type="checkbox" name="optIn"${draft.optIn ? ' checked' : ''}><span>${t.optIn}</span></label>
        <p><a class="small-link" href="privacy.html" target="_blank" rel="noopener">${t.privacyLink}</a></p>
        <p class="error" id="form-error" role="alert"></p>
        <button class="btn btn-main">${t.start}</button>
        ${btn('home', t.back, 'btn-text')}
      </form>
    </section>`, () => {
    const form = document.getElementById('name-form');
    const f = form.elements;
    form.addEventListener('input', () => {
      draft = { name: f.name.value, email: f.email.value, phone: f.phone.value, consent: f.consent.checked, optIn: f.optIn.checked };
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = draft.name.replace(/\s+/g, ' ').trim();
      const email = draft.email.trim().toLowerCase();
      const phone = normPhone(draft.phone);
      const fail = (field, msg) => {
        document.getElementById('form-error').textContent = msg;
        form.querySelectorAll('[aria-invalid]').forEach((x) => x.removeAttribute('aria-invalid'));
        f[field].setAttribute('aria-invalid', 'true');
        f[field].focus();
      };
      if (!name) return fail('name', t.needName);
      if (!validEmail(email)) return fail('email', t.needEmail);
      if (!phone) return fail('phone', t.needPhone);
      if (!draft.consent) return fail('consent', t.needConsent);
      Object.assign(profile, { name, email, phone, optIn: draft.optIn });
      saveProfile();
      begin(name);
    });
  });
}

/** What the result page shows, for the Sheet. In Tanglish, like the rest of the Sheet. */
function outcome() {
  if (!j.focus) return {};
  const p = readingFor(j.about, j.marks, j.focus);
  return { resultType: p?.type || '', strength: p?.strong || '', link: resultLink() };
}

/** What is asked in a subject, and why. It only uses the marks given before it, so going back never changes a question. */
function asked(id) {
  const marks = marksBefore(j.order, j.order.indexOf(id), j.marks);
  const like = LIKE_BY_ID[j.about.likes?.[0]];
  const a = ask(id, { about: j.about, marks, guesses: j.guesses }, QUESTIONS);
  return { ...a, q: a.q.map((q, i) => capital(q.replace('{like}', like ? like.word[i] : ''))) };
}

/** For the Sheet: our guesses and what they said, then the questions in the order they saw them. */
const asksForSheet = () => [
  ...Object.values(j.guesses || {}).map((g) => `Guess (${g.a}): ${guessText(g.id)[0]}`),
  ...j.order.map((id) => `${byId[id].name}: ${asked(id).q[0]}`),
].join(' | ');

/** Contact details go to the Sheet only: never into the result link or the image. */
const contact = () => ({ name: j.name, email: profile.email || '', phone: profile.phone || '', optIn: !!profile.optIn });

function begin(name) {
  if (j?.status === 'in_progress' && !Object.keys(j.marks).length) {
    j.name = name; // came back to fix the form: same attempt
  } else {
    // Keep the last finished card, so the new marks can be compared with it.
    const last = j?.status === 'complete' ? { ...j, prev: null } : j?.prev || null;
    j = {
      id: newId(), name, about: {}, order: null, step: 0, marks: {}, status: 'in_progress', focus: null, promise: null,
      attempt: (last?.attempt || 0) + 1, source: source || 'direct', prev: last,
    };
  }
  persistLocal();
  toSheet({ type: 'start', id: j.id, ...contact(), consent: true, attempt: j.attempt, source: j.source });
  about(0);
}

// ───────────── 3 Quick taps about them ─────────────
function about(i) {
  const a = ABOUT[i];
  let locked = false;
  aboutAt = i;
  const next = () => {
    const done = i === ABOUT.length - 1;
    if (done) {
      j.order = orderFor(j.about, SUBJECTS);
      j.step = 0;
    }
    persistLocal();
    later(() => (done ? known() : about(i + 1)), 250);
  };
  const picked = () => [j.about[a.id] || []].flat();
  render(() => {
    const list = a.id === 'likes' ? [...LIKES, NO_LIKE] : a.options;
    const options = list
      ? list.map((o) => ({ ...o, label: say(o.text) }))
      : subjects.map((s) => ({ id: s.id, icon: s.icon, label: s.name }));
    return `
    <section class="screen about">
      <p class="label">${t.aboutLabel} <span class="dots" role="img" aria-label="${i + 1} / ${ABOUT.length}">${ABOUT.map((_, k) => `<i${k <= i ? ' class="on"' : ''}></i>`).join('')}</span></p>
      ${i === 0 ? `<p class="lede">${keep(esc(t.aboutHello(j.name)))}</p>` : ''}
      <h2>${keep(say(a.q))}</h2>
      ${a.max ? `<p>${t.pickUpTo(a.max)}</p>` : ''}
      <div class="options tiles">
        ${options.map((o) => `<button type="button" class="choice" data-about="${o.id}" aria-pressed="${picked().includes(o.id)}"><span class="pic" aria-hidden="true">${o.icon}</span>${o.label}</button>`).join('')}
      </div>
      ${a.max ? `<button type="button" class="btn btn-main sticky" id="likes-ok"${picked().length ? '' : ' disabled'}>${t.next}</button>` : ''}
      ${btn('aboutBack', t.back, 'btn-text')}
    </section>`;
  }, () => {
    const show = () => stage.querySelectorAll('[data-about]').forEach((x) => x.setAttribute('aria-pressed', String(picked().includes(x.dataset.about))));
    stage.querySelector('.options').addEventListener('click', (e) => {
      const b = e.target.closest('[data-about]');
      if (!b || locked) return;
      const id = b.dataset.about;
      if (!a.max) {
        locked = true;
        j.about[a.id] = id;
        show();
        next();
        return;
      }
      let now = picked();
      if (now.includes(id)) now = now.filter((x) => x !== id);
      else if (id === NO_LIKE.id) now = [id];
      else {
        now = now.filter((x) => x !== NO_LIKE.id);
        if (now.length >= a.max) { toast(t.pickUpTo(a.max)); return; }
        now = [...now, id];
      }
      j.about[a.id] = now;
      persistLocal();
      show();
      document.getElementById('likes-ok').disabled = !now.length;
    });
    document.getElementById('likes-ok')?.addEventListener('click', () => {
      if (locked) return;
      locked = true;
      next();
    });
  });
}
let aboutAt = 0;

/** A guess about them, with two answers. The answer decides what is asked next. */
const guessBox = (g, slot) => `
      <div class="guess">
        <p class="label">${t.guessLabel}</p>
        <blockquote>${keep(say(g.guess))}</blockquote>
        <p class="guess-ask">${t.guessAsk}</p>
        <div class="guess-answers" role="group" aria-label="${t.guessAsk}">
          ${['yes', 'no'].map((a) => `<button type="button" class="choice" data-guess="${a}" aria-pressed="${j.guesses?.[slot]?.id === g.id && j.guesses[slot].a === a}">${a === 'yes' ? t.guessYes : t.guessNo}</button>`).join('')}
        </div>
        <p class="guess-reply" aria-live="polite"></p>
      </div>`;

function onGuess(g, slot, then) {
  let locked = false;
  stage.querySelector('.guess-answers').addEventListener('click', (e) => {
    const b = e.target.closest('[data-guess]');
    if (!b || locked) return;
    locked = true;
    const a = b.dataset.guess;
    j.guesses = { ...j.guesses, [slot]: { id: g.id, a } };
    if (slot === 'first') j.order = reorder(j.order, 0, { about: j.about, marks: {}, guesses: j.guesses });
    // What is on their mind still comes first.
    if (slot === 'first') j.order = [j.about.load, ...j.order.filter((id) => id !== j.about.load)];
    persistLocal();
    stage.querySelectorAll('[data-guess]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    stage.querySelector('.guess-reply').textContent = a === 'no' ? t.guessWrong : slot === 'first' ? t.guessRight : t.guessRight2;
    later(then, 1300);
  });
}

/** Halfway: a second guess, from the marks. */
function halfway() {
  const g = secondGuess(marksBefore(j.order, j.step, j.marks), j.about);
  if (j.guesses?.second?.id === g.id) return question();
  render(() => `
    <section class="screen">
      <p class="bridge">${keep(t.halfway)}</p>
      <h2>${keep(t.guessAgain)}</h2>
      ${guessBox(g, 'second')}
      ${btn('prev', t.back, 'btn-text')}
    </section>`, () => onGuess(g, 'second', question));
}

/** Show them what was understood, and make the first guess, before asking for marks. */
function known() {
  const g = firstGuess(j.about);
  render(() => {
    const chips = ABOUT.flatMap((a) => [j.about[a.id]].flat().map((id) => {
      if (a.id === 'load') return `${byId[id].icon} ${sub(id).name}`;
      const o = (a.id === 'likes' ? LIKES : a.options).find((x) => x.id === id);
      return o && o.id !== 'na' ? `${o.icon} ${say(o.text)}` : '';
    })).filter(Boolean);
    return `
    <section class="screen known">
      <p class="label">${t.knownLabel}</p>
      <h2>${keep(esc(t.knownTitle(j.name)))}</h2>
      <ul class="chips">${chips.map((c, k) => `<li style="--i:${k}">${c}</li>`).join('')}</ul>
      ${guessBox(g, 'first')}
      ${btn('knownBack', t.back, 'btn-text')}
    </section>`;
  }, () => onGuess(g, 'first', question));
}

function resume() {
  const missing = ABOUT.findIndex((a) => !j.about[a.id]?.length);
  if (missing >= 0 || !j.order) about(Math.max(missing, 0));
  else if (!j.step && !j.guesses?.first) known();
  else if (j.step === HALF) halfway();
  else question();
}

// ───────────── 4 Eight subjects, in their order and in their words ─────────────
const HALF = SUBJECTS.length / 2;
function question() {
  let locked = false;
  const id = j.order[j.step];
  const wheelAt = SUBJECTS.findIndex((s) => s.id === id);
  const now = asked(id);
  const bridge = now.why === 'mark' ? { pair: whyLine('mark', j.step), subject: now.from, mark: j.marks[now.from] }
    : now.why === 'hunch' && j.step > 0 ? { pair: whyLine('hunch', j.step) }
      : bridgeFor({ journeyId: j.id, step: j.step, order: j.order, marks: j.marks }, BRIDGES);
  render(() => {
    const s = sub(id);
    const mark = j.marks[id];
    const [low, high] = t.ends[scaleFor(now.q)];
    const line = say(bridge.pair).replace('{s}', bridge.subject ? sub(bridge.subject).name : '').replace('{m}', bridge.mark);
    return `
    <section class="screen question" style="--c:${SUBJECTS[wheelAt].color}">
      <div class="progress"><span class="count">${j.step + 1} / ${SUBJECTS.length}</span><span class="bar"><i style="width:${(j.step / SUBJECTS.length) * 100}%"></i></span></div>
      <div class="live-box">${liveWheel(SUBJECTS, j.marks, id)}</div>
      <p class="bridge">${keep(line)}</p>
      <p class="subject"><span aria-hidden="true">${s.icon}</span> ${s.name}</p>
      <h2>${keep(say(now.q))}</h2>
      <div class="marks" role="group" aria-label="${t.pickMark}">
        ${Array.from({ length: 10 }, (_, i) => `<button type="button" data-mark="${i + 1}" aria-pressed="${mark === i + 1}">${i + 1}</button>`).join('')}
      </div>
      <div class="ends"><span><b>1</b> ${low}</span><span><b>10</b> ${high}</span></div>
      ${btn('prev', t.back, 'btn-text')}
    </section>`;
  }, () => {
    stage.querySelector('.marks').addEventListener('click', (e) => {
      const b = e.target.closest('[data-mark]');
      if (!b || locked) return;
      locked = true;
      const mark = Number(b.dataset.mark);
      j.marks[id] = mark;
      stage.querySelectorAll('[data-mark]').forEach((x) => {
        x.setAttribute('aria-pressed', String(x === b));
        x.classList.toggle('filled', Number(x.dataset.mark) < mark);
      });
      stage.querySelector(`.live [data-s="${id}"]`).setAttribute('d', slicePath(wheelAt, mark));
      const last = j.step === SUBJECTS.length - 1;
      if (last) finish();
      else {
        j.step += 1;
        j.order = reorder(j.order, j.step, { about: j.about, marks: marksBefore(j.order, j.step, j.marks), guesses: j.guesses });
      }
      persistLocal();
      later(() => (last ? openCard() : j.step === HALF ? halfway() : question()), 520);
    });
  });
}

/** All eight marks are in. Save them now, in case the person leaves before the last taps. */
function finish() {
  const r = evaluate(j.marks, SUBJECTS);
  j.status = 'complete';
  j.focus = r.focus;
  toSheet({
    type: 'complete', id: j.id, ...contact(), about: j.about, marks: j.marks,
    total: r.total, focus: r.focus, attempt: j.attempt, source: j.source,
    questions: asksForSheet(), ...outcome(),
  });
}

/** The next thing a finished person should see: tie, reason, signing or the card. */
function openCard() {
  const r = evaluate(j.marks, SUBJECTS);
  if (!j.focus) return tie(r.tied);
  if (j.about && j.reason === undefined && r.lowest < 8) return why();
  if (j.about && !j.signed) return signing();
  return result();
}

// ───────────── 5 What is holding them back ─────────────
function why() {
  render(() => `
    <section class="screen">
      <p class="subject"><span aria-hidden="true">${byId[j.focus].icon}</span> ${sub(j.focus).name} <b class="pen">${j.marks[j.focus]}/10</b></p>
      <h2>${keep(t.whyTitle(j.marks[j.focus]))}</h2>
      <div class="options">
        ${likelyReasons(j.focus, j.about, j.guesses, REASONS).map((x) => `<button type="button" class="choice" data-why="${x.id}">${keep(say(x.r))}</button>`).join('')}
      </div>
      ${btn('noWhy', t.whySkip, 'btn-text')}
    </section>`);
}

function because(reason) {
  j.reason = reason;
  persistLocal();
  toSheet({ type: 'promise', id: j.id, focus: j.focus, ...outcome(), reason: reason ? REASON_BY_ID[reason].r[0] : '', promise: '' });
  openCard();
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

// ───────────── 6 Card being signed ─────────────
function signing() {
  j.signed = true;
  persistLocal();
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

// ───────────── 7 Result ─────────────
/** The promise in the language on screen. The Sheet always gets the Tanglish text. */
function promiseOf(view, s) {
  if (!view.promise) return null;
  const fit = REASON_BY_ID[view.promise.r];
  if (fit) return { text: say(fit.p), step: say(fit.s) };
  if (view.promise.l) {
    const like = likePromise(view.focus, view.promise.l, { bond: view.promise.pair ? 'love' : 'na' });
    return { text: say(like.p), step: say(like.s) };
  }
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

function reading() {
  const p = readingFor(j.about, j.marks, j.focus);
  if (!p) return '';
  const pull = pullFor(j.marks, j.focus);
  const said = confirmed(j.guesses);
  return `<div class="reading">
    <p class="label">${t.readingLabel}</p>
    <h3>${p.icon} ${t.readingType(p.type)}</h3>
    ${said.length ? `<p class="said-label">${t.readingSaid}</p>${said.map((x) => `<blockquote>${keep(say(x))}</blockquote>`).join('')}` : ''}
    <dl>
      ${pull ? `<div><dt>🔗 ${sub(j.focus).name} <b class="pen">${j.marks[j.focus]}/10</b> + ${sub(pull.id).name} <b class="pen">${j.marks[pull.id]}/10</b></dt><dd>${keep(say(pull.line))}</dd></div>` : ''}
      ${p.strong ? `<div><dt>${byId[p.strong].icon} ${t.readingStrong}: ${sub(p.strong).name} <b class="pen">${j.marks[p.strong]}/10</b></dt><dd>${keep(say(p.strongLine))}</dd></div>` : ''}
      <div><dt>⏰ ${t.readingTime}</dt><dd>${keep(say(p.time))}</dd></div>
    </dl>
  </div>`;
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
  render(() => `
    <section class="screen result">
      ${answer(j, r)}
      ${j.reason ? `<p class="because">${t.youSaid} <b class="pen">${keep(say(REASON_BY_ID[j.reason].r))}</b></p>` : ''}
      ${j.prev ? compare(j.prev) : ''}
      ${resultWheel(subjects, j.marks, j.focus, { prev: j.prev?.marks, title: t.wheelTitle })}
      ${j.prev ? `<p class="soft">- - - ${t.compareKey}</p>` : ''}
      ${reading()}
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

// ───────────── 8 Promise ─────────────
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
  const week = own && weekFor(view.about);
  return `<div class="commit">
    <p><span>${t.myResolution}</span><b class="big">${esc(p.text)}</b></p>
    <p><span>${t.firstStep}</span>${esc(p.step)}</p>
    ${week ? `<p><span>${t.day3}</span>${keep(say(week.day3))}</p><p><span>${t.day7}</span>${keep(say(week.day7))}</p>` : ''}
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

/** The first thing they enjoy that gives a sensible promise for this subject. */
function likeFor(focus) {
  for (const id of j.about?.likes || []) {
    const made = likePromise(focus, id, j.about);
    if (made) return { id, ...made };
  }
  return null;
}

function drawPromise() {
  const s = sub(j.focus);
  const own = j.promise?.text;
  const fit = REASON_BY_ID[j.reason];
  const liked = likeFor(j.focus);
  // Health's first promise is a plain walk: skip it when the one from their interest already is a walk or exercise.
  const general = s.promises.map((p, i) => ({ ...p, i })).slice(liked && j.focus === 'health' ? 1 : 0).slice(0, 3 - !!fit - !!liked);
  document.getElementById('promise').innerHTML = `
    <h3>${t.promiseTitle}</h3>
    <div class="promises">
      ${fit ? `<button type="button" class="choice for-you" data-promise="r" aria-pressed="${!!j.promise?.r}"><small>${t.forYou}</small>${keep(say(fit.p))}</button>` : ''}
      ${liked ? `<button type="button" class="choice for-you" data-promise="l" aria-pressed="${!!j.promise?.l}"><small>${LIKE_BY_ID[liked.id].icon} ${t.fromLike}</small>${keep(say(liked.p))}</button>` : ''}
      ${general.map((p) => `<button type="button" class="choice" data-promise="${p.i}" aria-pressed="${j.promise?.i === p.i}">${keep(p.text)}</button>`).join('')}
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
  const pick = (x) => ({ text: x.p[0], step: x.s[0] });
  const chosen = promise.text ? { text: promise.text, step: COPY['ta-Latn'].ownStep }
    : promise.r ? pick(REASON_BY_ID[promise.r]) : promise.l ? pick(likeFor(j.focus)) : byId[j.focus].promises[promise.i];
  j.promise = promise;
  persistLocal();
  toSheet({ type: 'promise', id: j.id, focus: j.focus, ...outcome(), promise: chosen.text, step: chosen.step });
  drawPromise();
  drawShare();
  prepareStory();
  document.querySelector('.commit').scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
}

// ───────────── 9 Share ─────────────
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
  resume,
  knownBack: () => about(ABOUT.length - 1),
  aboutBack: () => (aboutAt ? about(aboutAt - 1) : nameScreen()),
  noWhy: () => because(''),
  view: () => {
    if (j.status !== 'complete') { // leave the unfinished attempt and go back to the finished card
      j = { ...j.prev, status: 'complete', step: 7, source: j.source, prev: null };
      persistLocal();
    }
    openCard();
  },
  prev: () => {
    if (j.step === 0) return about(ABOUT.length - 1);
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
  else if (b.dataset.promise) { writing = false; choose(b.dataset.promise === 'r' ? { r: j.reason } : b.dataset.promise === 'l' ? { l: likeFor(j.focus).id, pair: ['love', 'married'].includes(j.about.bond) } : { i: Number(b.dataset.promise) }); }
  else if (b.dataset.why) because(b.dataset.why);
  else if (b.dataset.mode) { mode = b.dataset.mode; drawShare(); prepareStory(); }
  else if (b.dataset.tie) {
    j.focus = b.dataset.tie;
    persistLocal();
    toSheet({ type: 'promise', id: j.id, focus: j.focus, ...outcome(), promise: '' });
    openCard();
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
