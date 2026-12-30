import test from 'node:test';
import assert from 'node:assert/strict';
import { orderFor } from '../public/js/engine.js';
import { ABOUT, LIKE_BY_ID, QUESTIONS, REASONS, REASON_BY_ID } from '../public/js/questions.js';
import { SUBJECTS } from '../public/js/subjects.js';
import { FOLLOW_UPS, HUNCHES, MARK_HUNCHES, PULLS, WHY_ASKED, ask, confirmed, firstGuess, likelyReasons, marksBefore, pullFor, reorder, secondGuess } from '../public/js/think.js';

const ids = SUBJECTS.map((s) => s.id);
const opts = (id) => ABOUT.find((a) => a.id === id).options.map((o) => o.id);
const people = [];
for (const stage of opts('stage')) for (const bond of opts('bond')) for (const place of opts('place')) for (const day of opts('day')) for (const recharge of opts('recharge')) for (const likes of [['music'], ['travel'], ['none']]) for (const load of ids) people.push({ stage, bond, place, day, recharge, likes, load });

// The same random numbers on every run.
function dice(seed) {
  let n = seed;
  return (max) => { n = (n * 1103515245 + 12345) % 2147483648; return Math.floor((n / 2147483648) * max); };
}

/** Goes through all eight subjects the way the app does. */
function walk(about, mark, a) {
  const guesses = { first: { id: firstGuess(about).id, a } };
  const state = (order, step, marks) => ({ about, guesses, marks: marksBefore(order, step, marks) });
  const marks = {};
  let order = orderFor(about, SUBJECTS);
  order = reorder(order, 0, state(order, 0, marks));
  order = [about.load, ...order.filter((id) => id !== about.load)];
  const seen = [];
  for (let step = 0; step < 8; step += 1) {
    const id = order[step];
    seen.push({ id, ...ask(id, state(order, step, marks), QUESTIONS) });
    marks[id] = mark(id);
    order = reorder(order, step + 1, state(order, step + 1, marks));
    if (step === 3) guesses.second = { id: secondGuess(marksBefore(order, 4, marks), about).id, a };
  }
  return { order, seen, marks, guesses };
}

test('everyone gets a first guess, and every guess is used by someone', () => {
  const seen = new Set(people.map((p) => firstGuess(p).id));
  assert.deepEqual([...seen].sort(), HUNCHES.map((h) => h.id).sort());
});
test('a guess never says something that does not fit the taps', () => {
  for (const p of people) {
    const { id } = firstGuess(p);
    if (id === 'owner') assert.equal(p.stage, 'biz');
    if (id === 'sunday') assert.equal(p.stage, 'job');
    if (id === 'far') assert.equal(p.place, 'away');
    if (id === 'nightme') assert.equal(p.day, 'night');
  }
});
test('the second guess fits the marks, and every one can appear', () => {
  const roll = dice(7);
  const seen = new Set();
  for (let n = 0; n < 20000; n += 1) {
    const four = [...ids].sort(() => roll(3) - 1).slice(0, 4);
    const base = roll(3) * 3;
    const marks = Object.fromEntries(four.map((id) => [id, Math.min(10, 1 + base + roll(10 - base))]));
    const stage = opts('stage')[roll(5)];
    const g = secondGuess(marks, { stage });
    if (g.when) assert.ok(g.when.stage.includes(stage));
    seen.add(g.id);
    if (g.low) assert.ok(marks[g.low] <= 4 && marks[g.low] === Math.min(...Object.values(marks)));
    if (g.high) assert.ok(marks[g.high] >= 8);
    if (g.id === 'proud') assert.ok(Object.values(marks).every((m) => m >= 7));
    if (g.id === 'comfy') assert.ok(Object.values(marks).every((m) => m > 4));
  }
  assert.equal(seen.size, MARK_HUNCHES.length);
});
test('every person, with any marks, gets eight different subjects and questions', () => {
  const roll = dice(3);
  const used = new Set();
  for (const p of people) for (const a of ['yes', 'no']) {
    const w = walk(p, () => 1 + roll(10), a);
    assert.deepEqual([...w.order].sort(), [...ids].sort());
    assert.equal(w.order[0], p.load);
    if (p.load !== 'mind') assert.equal(w.order[7], 'mind');
    assert.equal(new Set(w.seen.map((s) => s.q[1])).size, 8);
    w.seen.forEach((s) => {
      used.add(s.q);
      if (s.why === 'mark') assert.ok(w.order.indexOf(s.from) < w.order.indexOf(s.id), 'built on a mark they already gave');
      if (a === 'no') assert.notEqual(s.why, 'hunch');
    });
    // Asking again with all marks in must give what they saw: this is what the Sheet stores.
    w.order.forEach((id, k) => assert.deepEqual(ask(id, { about: p, guesses: w.guesses, marks: marksBefore(w.order, k, w.marks) }, QUESTIONS).q, w.seen[k].q));
  }
  for (const f of Object.values(FOLLOW_UPS).flat()) assert.ok(used.has(f.q), f.q[1]);
  for (const h of HUNCHES) for (const q of Object.values(h.ask)) assert.ok(used.has(q), q[1]);
});
test('questions never assume a life they do not have', () => {
  const roll = dice(11);
  for (const p of people) {
    const all = walk(p, () => 1 + roll(10), 'yes').seen.map((s) => s.q[1]).join(' ');
    if (p.stage !== 'biz') assert.doesNotMatch(all, /business|profit/);
    if (p.stage !== 'job') assert.doesNotMatch(all, /your pay|your job|salary|Monday/);
    if (p.stage === 'student') assert.doesNotMatch(all, /\bwork\b/i);
    if (p.stage !== 'student') assert.doesNotMatch(all, /studies|studying/i);
    if (p.stage === 'search') assert.doesNotMatch(all, /your work gets|Busy at work|After work/);
    if (p.bond !== 'parent') assert.doesNotMatch(all, /children|kids/);
    if (p.likes[0] === 'none') assert.doesNotMatch(all, /\{like\}/);
  }
});
test('the same taps with different marks lead to different questions', () => {
  const p = { stage: 'job', bond: 'single', place: 'with', day: 'steady', recharge: 'out', likes: ['music'], load: 'money' };
  const a = walk(p, () => 3, 'no').seen.map((s) => s.q[1]);
  const b = walk(p, () => 9, 'no').seen.map((s) => s.q[1]);
  assert.ok(a.filter((q) => !b.includes(q)).length >= 4);
});
test('only confirmed guesses are kept, and they bring their reasons to the top', () => {
  const about = { stage: 'job', bond: 'single', place: 'with', day: 'night', recharge: 'out', likes: ['none'], load: 'fun' };
  const yes = { first: { id: 'nightme', a: 'yes' } };
  assert.equal(confirmed(yes).length, 1);
  assert.equal(confirmed({ first: { id: 'nightme', a: 'no' } }).length, 0);
  assert.equal(confirmed(undefined).length, 0);
  assert.equal(likelyReasons('mind', about, { first: { id: 'giver', a: 'yes' } }, REASONS)[0].id, 'c-alone');
  assert.equal(likelyReasons('health', about, yes, REASONS)[0].id, 'h-sleep');
  assert.ok(likelyReasons('work', about, undefined, REASONS).length >= 3);
  [...HUNCHES, ...MARK_HUNCHES].flatMap((h) => h.hint || []).forEach((id) => assert.ok(REASON_BY_ID[id], id));
});
test('the link between two subjects appears only when both are weak', () => {
  const flat = (n) => Object.fromEntries(ids.map((id) => [id, n]));
  assert.equal(pullFor({ ...flat(9), health: 2 }, 'health'), null);
  assert.equal(pullFor({ ...flat(9), health: 2, mind: 4 }, 'health').id, 'mind');
  assert.equal(pullFor(flat(8), 'health'), null);
  for (const [f, m] of Object.entries(PULLS)) for (const id of Object.keys(m)) assert.ok(ids.includes(id) && id !== f);
});
test('every new text has both languages and fits, and the Sheet cell can hold it', () => {
  const qs = [...HUNCHES.flatMap((h) => Object.values(h.ask)), ...Object.values(FOLLOW_UPS).flat().map((f) => f.q)];
  const all = [...qs, ...HUNCHES.map((h) => h.guess), ...MARK_HUNCHES.map((h) => h.guess), ...Object.values(PULLS).flatMap(Object.values), ...Object.values(WHY_ASKED).flat()];
  all.forEach((p) => assert.ok(p.length === 2 && p[0] && p[1], String(p)));
  qs.forEach((p) => p.forEach((q) => assert.ok(q.length <= 52, `${q.length}: ${q}`)));
  const roll = dice(5);
  let longest = 0;
  for (const p of people) {
    const w = walk(p, () => 1 + roll(10), 'yes');
    const like = LIKE_BY_ID[p.likes[0]]?.word[0] || '';
    const g = Object.values(w.guesses).map((x) => `Guess (${x.a}): ${[...HUNCHES, ...MARK_HUNCHES].find((h) => h.id === x.id).guess[0]}`);
    const text = [...g, ...w.seen.map((s) => `${SUBJECTS.find((x) => x.id === s.id).name}: ${s.q[0].replace('{like}', like)}`)].join(' | ');
    longest = Math.max(longest, text.length);
  }
  assert.ok(longest <= 900, `longest ${longest}`);
});
