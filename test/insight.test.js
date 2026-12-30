import test from 'node:test';
import assert from 'node:assert/strict';
import { readingFor, weekFor } from '../public/js/insight.js';
import { ABOUT, LIKES } from '../public/js/questions.js';
import { SUBJECTS } from '../public/js/subjects.js';
const opts = (id) => ABOUT.find((a) => a.id === id).options.map((o) => o.id);
const flat = (n) => Object.fromEntries(SUBJECTS.map((s) => [s.id, n]));

test('every kind of person gets a reading and a week, in both languages', () => {
  const types = new Set();
  for (const day of opts('day')) for (const recharge of opts('recharge')) for (const likes of [...LIKES.map((x) => [x.id]), ['none']]) {
    for (const s of SUBJECTS) {
      const p = readingFor({ day, recharge, likes }, { ...flat(5), health: 2, [s.id]: 9 }, s.id === 'health' ? 'money' : 'health');
      types.add(p.type);
      assert.equal(p.strong, s.id);
      [...p.strongLine, ...p.time].forEach((x) => assert.ok(x));
    }
    const w = weekFor({ day, recharge, likes });
    [...w.day3, ...w.day7].forEach((x) => assert.ok(x && !/undefined/.test(x)));
  }
  assert.equal(types.size, 12);
});
test('no strength is claimed when all marks are low or equal', () => {
  const about = { day: 'rush', recharge: 'out', likes: ['none'] };
  assert.equal(readingFor(about, { ...flat(5), health: 2 }, 'health').strong, null);
  assert.equal(readingFor(about, flat(9), 'health').strong, null);
});
test('older cards without these taps get no reading', () => {
  assert.equal(readingFor(undefined, flat(5), 'health'), null);
  assert.equal(readingFor({ stage: 'job' }, flat(5), 'health'), null);
  assert.equal(weekFor({}), null);
});
