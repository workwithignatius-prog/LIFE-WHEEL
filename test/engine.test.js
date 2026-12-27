import { test } from 'node:test';
import assert from 'node:assert/strict';
import { band, evaluate, nextCheck } from '../public/js/engine.js';
import { SUBJECTS } from '../public/js/subjects.js';
import { SUBJECTS_EN, COPY } from '../public/js/copy.js';
import { slicePath, wrapTo } from '../public/js/wheel.js';

const all = (n, over = {}) => ({ ...Object.fromEntries(SUBJECTS.map((s) => [s.id, n])), ...over });

test('one clear lowest mark gives that focus', () => {
  const r = evaluate(all(7, { health: 2 }), SUBJECTS);
  assert.equal(r.focus, 'health');
  assert.equal(r.total, 51);
});
test('two tied lowest marks give focus null and both ids', () => {
  const r = evaluate(all(7, { money: 3, mind: 3 }), SUBJECTS);
  assert.equal(r.focus, null);
  assert.deepEqual(r.tied, ['money', 'mind']);
});
test('all eight equal gives eight tied ids', () => {
  assert.equal(evaluate(all(5), SUBJECTS).tied.length, 8);
});
test('all 10s gives a total of 80', () => {
  assert.equal(evaluate(all(10), SUBJECTS).total, 80);
});
test('a missing mark, 0, 11, 5.5 or text throws', () => {
  for (const bad of [undefined, null, 0, 11, 5.5, '5']) assert.throws(() => evaluate(all(5, { love: bad }), SUBJECTS), /love/);
});
test('marks 4, 5, 7, 8 are low, mid, mid, high', () => {
  assert.deepEqual([4, 5, 7, 8].map(band), ['low', 'mid', 'mid', 'high']);
});
test('check date is 12 January until it arrives, then two weeks on', () => {
  assert.equal(nextCheck('2027-01-12', '2026-12-28'), '2027-01-12');
  assert.equal(nextCheck('2027-01-12', '2027-01-12'), '2027-01-26');
});
test('every subject has English for everything it says', () => {
  for (const s of SUBJECTS) {
    const en = SUBJECTS_EN[s.id];
    assert.ok(en.one && en.ten && en.remark.low && en.remark.mid && en.remark.high);
    assert.equal(en.promises.length, s.promises.length);
  }
  assert.deepEqual(Object.keys(COPY.en), Object.keys(COPY['ta-Latn']));
});
test('a full slice reaches the outer ring', () => {
  assert.match(slicePath(0, 10), /^M 200 200 L 200\.00 50\.00 A 150 150/);
});
test('text wrapping never overflows, even with one long word', () => {
  const lines = wrapTo(`hi ${'x'.repeat(40)} there`, 12, (s) => s.length);
  assert.ok(lines.every((l) => l.length <= 12));
  assert.equal(lines.join('').replace(/ /g, ''), `hi${'x'.repeat(40)}there`);
});
