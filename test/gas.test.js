// Runs Code.gs in a sandbox with stand-ins for the Google services.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const CODE = readFileSync(new URL('../google-apps-script/Code.gs', import.meta.url), 'utf8');
const ID = '123e4567-e89b-42d3-a456-426614174000';
const marks = { health: 2, money: 5, work: 6, family: 7, friends: 8, love: 4, fun: 3, mind: 9 };

function backend() {
  const grid = [];
  let columns = 26;
  // Like a real sheet: a leading apostrophe is swallowed, a leading = would become a formula.
  const cell = (v) => {
    if (typeof v !== 'string') return v;
    assert.ok(!/^[=+\-@]/.test(v), `formula reached the sheet: ${v}`);
    return v.replace(/^'/, '');
  };
  const sheet = {
    getLastRow: () => grid.length,
    setFrozenRows() {},
    getMaxColumns: () => columns,
    insertColumnsAfter: (_, n) => { columns += n; },
    appendRow: (r) => grid.push([...r].map(cell)),
    getRange: (r, c, nr = 1, nc = 1) => {
      assert.ok(c + nc - 1 <= columns, 'past the edge of the sheet');
      const range = {
        getValues: () => grid.slice(r - 1, r - 1 + nr).map((x) => x.slice(c - 1, c - 1 + nc)),
        setValues: (rows) => { [...rows].forEach((x, i) => { grid[r - 1 + i] = [...x].map(cell); }); return range; },
        setFontWeight: () => range,
        createTextFinder: (id) => ({ matchEntireCell: () => ({ findNext: () => {
          const i = grid.findIndex((x, k) => k >= r - 1 && x[0] === id);
          return i < 0 ? null : { getRow: () => i + 1 };
        } }) }),
      };
      return range;
    },
  };
  const ctx = vm.createContext({
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: () => sheet }) },
    ContentService: { MimeType: {}, createTextOutput: (s) => ({ setMimeType: () => JSON.parse(s) }) },
  });
  vm.runInContext(CODE, ctx);
  const post = (d) => ctx.doPost({ postData: { contents: JSON.stringify({ id: ID, ...d }) } });
  const row = () => Object.fromEntries(grid[0].map((h, i) => [h, grid[1]?.[i]]));
  return { grid, post, row };
}

test('start, complete and promise fill one row', () => {
  const b = backend();
  assert.ok(b.post({ type: 'start', name: 'Meena', email: '', source: 'reel28', attempt: 1 }).ok);
  assert.equal(b.row().Status, 'in progress');
  assert.ok(b.post({ type: 'complete', name: 'Meena', email: '', marks, focus: 'health', source: 'reel28', attempt: 1 }).ok);
  assert.ok(b.post({ type: 'promise', focus: 'health', promise: 'Dhinam 15 nimisham nadappen' }).ok);
  assert.equal(b.grid.length, 2);
  const r = b.row();
  assert.deepEqual([r.Status, r.Health, r.Manasu, r.Total, r.Focus, r.Promise, r.Source], ['complete', 2, 9, 44, 'Health', 'Dhinam 15 nimisham nadappen', 'reel28']);
});
test('messages in the wrong order lose nothing', () => {
  const b = backend();
  b.post({ type: 'promise', focus: 'fun', promise: 'P' });
  b.post({ type: 'complete', name: 'M', marks, focus: null });
  b.post({ type: 'start', name: 'M' });
  const r = b.row();
  assert.deepEqual([b.grid.length, r.Status, r.Focus, r.Promise, r.Name], [2, 'complete', 'Hobby', 'P', 'M']);
});
test('settling a tie does not wipe a promise', () => {
  const b = backend();
  b.post({ type: 'promise', focus: 'fun', promise: 'P' });
  b.post({ type: 'promise', focus: 'fun', promise: '' });
  assert.equal(b.row().Promise, 'P');
});
test('bad marks, ids, types and emails are refused', () => {
  const b = backend();
  for (const bad of [0, 11, 5.5, '5', undefined]) assert.equal(b.post({ type: 'complete', marks: { ...marks, love: bad } }).error, 'bad marks');
  assert.equal(b.post({ type: 'start', id: 'x' }).error, 'bad id');
  assert.equal(b.post({ type: 'other' }).error, 'bad type');
  assert.equal(b.post({ type: 'start', email: 'nope' }).error, 'bad email');
  assert.equal(b.grid.length, 0);
});
test('formulas stay text, also when the row is rewritten', () => {
  const b = backend();
  b.post({ type: 'start', name: '=IMPORTXML("x")' });
  b.post({ type: 'promise', focus: 'fun', promise: '+1' }); // the fake sheet asserts on every write
  b.post({ type: 'promise', focus: 'fun', promise: '' });
  assert.equal(b.row().Name, '=IMPORTXML("x")');
});
test('contact details, the four taps and the reason land in their own columns', () => {
  const b = backend();
  const who = { name: 'Meena', email: 'Meena@Example.com', phone: '+919876543210', optIn: true };
  b.post({ type: 'start', ...who });
  b.post({ type: 'complete', ...who, marks, focus: 'health', about: { stage: 'job', bond: 'parent', place: 'away', day: 'rush', recharge: 'out', likes: ['music', 'tech', '=HACK()'], load: 'fun' } });
  b.post({ type: 'promise', focus: 'health', reason: 'Thookam sariyaa illa', promise: '' });
  b.post({ type: 'promise', focus: 'health', promise: 'P' });
  const r = b.row();
  assert.deepEqual([r.Email, r.Mobile, r['Updates OK'], r.Does, r.Relationship, r.Lives, r.Days, r['Recharges by'], r.Enjoys, r['On their mind'], r.Reason, r.Promise, r.Total],
    ['meena@example.com', '+919876543210', 'yes', 'Job', 'Has children', 'Away from family', 'Always rushing', 'Going out', 'music, tech', 'Hobby', 'Thookam sariyaa illa', 'P', 44]);
});
test('a bad phone is refused, and made-up answers are not stored', () => {
  const b = backend();
  assert.equal(b.post({ type: 'start', phone: '12' }).error, 'bad phone');
  assert.equal(b.post({ type: 'start', phone: '=1+1' }).error, 'bad phone');
  b.post({ type: 'complete', marks, about: { stage: '=X', bond: 'zzz', load: 'nope' } });
  const r = b.row();
  assert.deepEqual([r.Does, r.Relationship, r['On their mind']], ['', '', '']);
});
test('the result page is saved: type, strength, first step, link, questions, language', () => {
  const b = backend();
  const link = 'https://workwithignatius-prog.github.io/LIFE-WHEEL/#r=jeyJuIjoi_x-1';
  b.post({ type: 'complete', name: 'M', marks, focus: 'health', lang: 'ta', resultType: 'Late-night Thinker', strength: 'mind', link, questions: 'Health: Udambu eppadi irukku?' });
  b.post({ type: 'promise', focus: 'health', promise: 'P', step: 'S', lang: 'en', link: 'https://lifewheel.itsigni.com/#r=jabc' });
  const r = b.row();
  assert.deepEqual([r['Result type'], r.Strength, r['First step'], r['Result link'], r['Questions asked'], r.Language],
    ['Late-night Thinker', 'Manasu', 'S', 'https://lifewheel.itsigni.com/#r=jabc', 'Health: Udambu eppadi irukku?', 'English']);
});
test('links to other sites are never saved', () => {
  const b = backend();
  for (const link of ['https://evil.example/#r=jabc', 'https://itsigni.com.evil.example/#r=jabc', 'javascript:alert(1)#r=j', 'https://evilitsigni.com/#r=jabc']) b.post({ type: 'promise', focus: 'fun', promise: 'P', link });
  assert.equal(b.row()['Result link'], '');
});
