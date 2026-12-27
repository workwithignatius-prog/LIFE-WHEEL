import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bridgeFor, normPhone, orderFor, questionFor, reasonsFor, validEmail } from '../public/js/engine.js';
import { ABOUT, BRIDGES, QUESTIONS, REASONS, REASON_BY_ID } from '../public/js/questions.js';
import { SUBJECTS } from '../public/js/subjects.js';

const ids = SUBJECTS.map((s) => s.id);
const opts = (id) => ABOUT.find((a) => a.id === id).options.map((o) => o.id);
const people = [];
for (const stage of opts('stage')) for (const bond of opts('bond')) for (const place of opts('place')) for (const load of ids) people.push({ stage, bond, place, load });

test('every kind of person gets a question and at least three reasons in every subject', () => {
  assert.equal(people.length, 400);
  for (const p of people) for (const id of ids) {
    assert.equal(questionFor(id, p, QUESTIONS).length, 2);
    assert.ok(reasonsFor(id, p, REASONS).length >= 3, `${id} ${JSON.stringify(p)}`);
  }
});
test('every question and every reason can be reached', () => {
  const seen = new Set();
  for (const p of people) for (const id of ids) {
    seen.add(questionFor(id, p, QUESTIONS));
    reasonsFor(id, p, REASONS).forEach((r) => seen.add(r));
  }
  for (const id of ids) {
    QUESTIONS[id].forEach((x) => assert.ok(seen.has(x.q), x.q[0]));
    REASONS[id].forEach((x) => assert.ok(seen.has(x), x.id));
  }
});
test('a different life gives different questions', () => {
  const set = (p) => ids.map((id) => questionFor(id, p, QUESTIONS)[0]);
  const a = set({ stage: 'student', bond: 'single', place: 'away' });
  const b = set({ stage: 'biz', bond: 'parent', place: 'with' });
  assert.equal(a.filter((q, i) => q === b[i]).length, 0);
});
test('questions match the life they are about', () => {
  for (const p of people) {
    const all = ids.map((id) => questionFor(id, p, QUESTIONS)[1]).join(' ');
    if (p.bond !== 'parent') assert.doesNotMatch(all, /children/);
    if (p.stage !== 'job') assert.doesNotMatch(all, /payday|home from work/);
    if (p.stage !== 'student') assert.doesNotMatch(all, /studying|exams/i);
  }
});
test('the order starts with what is on their mind and has all eight once', () => {
  assert.deepEqual(orderFor({ load: 'mind' }, SUBJECTS)[0], 'mind');
  for (const load of ids) assert.deepEqual([...orderFor({ load }, SUBJECTS)].sort(), [...ids].sort());
});
test('the line before a question answers the last mark and stays the same on redraw', () => {
  const at = { journeyId: 'abc', step: 1, order: ids, marks: { health: 2 } };
  const b = bridgeFor(at, BRIDGES);
  assert.ok(BRIDGES.low.includes(b.pair));
  assert.deepEqual(bridgeFor(at, BRIDGES), b);
  assert.deepEqual([b.subject, b.mark], ['health', 2]);
});
test('every text has both languages, and promises fit on the card', () => {
  const pairs = [...ABOUT.flatMap((a) => [a.q, ...(a.options || []).map((o) => o.text)]), ...Object.values(BRIDGES).flat(), ...Object.values(QUESTIONS).flat().map((x) => x.q)];
  const reasons = Object.values(REASONS).flat();
  reasons.forEach((x) => pairs.push(x.r, x.p, x.s));
  pairs.forEach((p) => assert.ok(p.length === 2 && p[0] && p[1], String(p)));
  reasons.forEach((x) => x.p.forEach((p) => assert.ok(p.length <= 80, p)));
  assert.equal(Object.keys(REASON_BY_ID).length, reasons.length, 'reason ids are unique');
});
test('mobile numbers', () => {
  for (const ok of ['9876543210', '98765 43210', '098765-43210', '+91 98765 43210', '919876543210', '0091 9876543210']) assert.equal(normPhone(ok), '+919876543210', ok);
  assert.equal(normPhone('+65 9123 4567'), '+6591234567');
  for (const bad of ['', '12345', '1234567890', '98765432101', '+91 12345 67890', 'abcdefghij', null]) assert.equal(normPhone(bad), null, String(bad));
});
test('email addresses', () => {
  assert.ok(validEmail('a@b.co'));
  for (const bad of ['', 'a', 'a@b', 'a b@c.com', `${'x'.repeat(250)}@b.com`]) assert.ok(!validEmail(bad));
});
