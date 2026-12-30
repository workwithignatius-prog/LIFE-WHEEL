// Saves Life Wheel submissions to this spreadsheet. Setup steps are in the README.

const SHEET_NAME = 'Submissions';
const HEADERS = [
  'Journey ID', 'Started at', 'Completed at', 'Status', 'Name', 'Email', 'Mobile', 'Updates OK',
  'Health', 'Kaasu', 'Velai', 'Family', 'Friends', 'Love', 'Hobby', 'Manasu',
  'Total', 'Focus', 'Result type', 'Strength', 'Reason', 'Promise', 'First step', 'Result link',
  'Does', 'Relationship', 'Lives', 'Days', 'Recharges by', 'Enjoys', 'On their mind', 'Questions asked', 'Language',
  'Attempt', 'Source', 'Site',
];
const COL = {};
HEADERS.forEach((h, i) => { COL[h] = i; });
// Everything a visitor can type or send as text. These cells are cleaned on every write.
const TEXT = ['Name', 'Email', 'Mobile', 'Result type', 'Reason', 'Promise', 'First step', 'Result link', 'Questions asked', 'Source', 'Site'];
// Result links are only saved when they point to this app.
const OWN_LINK = /^https:\/\/(workwithignatius-prog\.github\.io|([\w-]+\.)?itsigni\.com)\/[\w\/-]*#r=[\w-]+$/;
const ABOUT = {
  stage: ['Does', { student: 'Studying', job: 'Job', biz: 'Business', search: 'Looking for work', home: 'Home' }],
  bond: ['Relationship', { single: 'Single', love: 'In a relationship', married: 'Married', parent: 'Has children', na: 'Not said' }],
  place: ['Lives', { with: 'With family', away: 'Away from family' }],
  day: ['Days', { rush: 'Always rushing', steady: 'Balanced', night: 'Night owl', slow: 'Free but bored' }],
  recharge: ['Recharges by', { people: 'Talking to people', alone: 'Being alone', out: 'Going out' }],
};
// Subject ids in column order, starting at the 'Health' column.
const SUBJECT_IDS = ['health', 'money', 'work', 'family', 'friends', 'love', 'fun', 'mind'];
const LIKES = ['music', 'movies', 'sports', 'travel', 'cooking', 'books', 'gaming', 'content', 'art', 'dance', 'faith', 'tech', 'none'];
const FIRST_MARK = COL.Health;

function doPost(e) {
  let d;
  try {
    d = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ ok: false, error: 'bad json' });
  }
  if (!d || typeof d !== 'object') return reply({ ok: false, error: 'bad json' });
  const id = clean(d.id, 40);
  if (!/^[0-9a-f-]{36}$/i.test(id)) return reply({ ok: false, error: 'bad id' });
  if (['start', 'complete', 'promise'].indexOf(d.type) < 0) return reply({ ok: false, error: 'bad type' });
  return reply(saveRow(d, id));
}

// Open the web-app URL in a browser to check it is live.
function doGet() {
  return reply({ ok: true, message: 'LIFE WHEEL backend is running.' });
}

function saveRow(d, id) {
  const email = clean(d.email, 254).toLowerCase();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { ok: false, error: 'bad email' };
  const phone = clean(d.phone, 17).replace(/^'/, '');
  if (phone && !/^\+[1-9]\d{7,14}$/.test(phone)) return { ok: false, error: 'bad phone' };

  let marks = null;
  if (d.type === 'complete') {
    marks = SUBJECT_IDS.map((s) => (d.marks || {})[s]);
    if (!marks.every((m) => Number.isInteger(m) && m >= 1 && m <= 10)) return { ok: false, error: 'bad marks' };
  }
  const subjectName = (s) => (SUBJECT_IDS.indexOf(s) < 0 ? '' : HEADERS[FIRST_MARK + SUBJECT_IDS.indexOf(s)]);
  const focus = subjectName(d.focus);

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sheet = getSheet();
    const rowIndex = findRow(sheet, id);
    // Messages can arrive in any order, so each one only fills in what it knows.
    const row = rowIndex ? sheet.getRange(rowIndex, 1, 1, HEADERS.length).getValues()[0] : new Array(HEADERS.length).fill('');
    const now = new Date();

    row[0] = id;
    row[1] = row[1] || now;
    row[3] = row[3] || 'in progress';
    row[COL.Site] = clean(d.page, 200);

    if (d.type !== 'promise') {
      row[COL.Name] = clean(d.name, 40);
      row[COL.Email] = email || row[COL.Email];
      row[COL.Mobile] = phone || row[COL.Mobile];
      row[COL['Updates OK']] = d.optIn === true ? 'yes' : 'no';
      row[COL.Attempt] = Math.min(Math.max(Math.floor(Number(d.attempt)) || 1, 1), 999);
      row[COL.Source] = clean(d.source, 30);
    }
    if (d.about && typeof d.about === 'object') {
      Object.keys(ABOUT).forEach((k) => { row[COL[ABOUT[k][0]]] = ABOUT[k][1][d.about[k]] || ''; });
      row[COL.Enjoys] = LIKES.filter((x) => [].concat(d.about.likes || []).indexOf(x) >= 0).join(', ');
      row[COL['On their mind']] = subjectName(d.about.load);
    }
    if (marks) {
      row[2] = now;
      row[3] = 'complete';
      marks.forEach((m, i) => { row[FIRST_MARK + i] = m; });
      row[COL.Total] = marks.reduce((a, b) => a + b, 0);
    }
    if (focus) row[COL.Focus] = focus;
    if (d.resultType) row[COL['Result type']] = clean(d.resultType, 60);
    if (d.type !== 'start' && d.strength !== undefined) row[COL.Strength] = subjectName(d.strength);
    if (d.step) row[COL['First step']] = clean(d.step, 120);
    if (OWN_LINK.test(String(d.link || ''))) row[COL['Result link']] = clean(d.link, 1500);
    if (d.questions) row[COL['Questions asked']] = clean(d.questions, 900);
    if (d.lang === 'ta' || d.lang === 'en') row[COL.Language] = d.lang === 'en' ? 'English' : 'Tanglish';
    if (d.type === 'promise' && d.reason) row[COL.Reason] = clean(d.reason, 80);
    if (d.type === 'promise' && d.promise) row[COL.Promise] = clean(d.promise, 80);

    // Values read back from the sheet have lost the apostrophe that clean() adds, so add it again.
    TEXT.forEach((h) => { row[COL[h]] = clean(row[COL[h]], 1500); });

    if (rowIndex) sheet.getRange(rowIndex, 1, 1, HEADERS.length).setValues([row]);
    else sheet.appendRow(row);
    return { ok: true };
  } finally {
    lock.releaseLock();
  }
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  // A new sheet has 26 columns. Writing past its edge fails, so widen it first.
  const missing = HEADERS.length - sheet.getMaxColumns();
  if (missing > 0) sheet.insertColumnsAfter(sheet.getMaxColumns(), missing);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function findRow(sheet, id) {
  const last = sheet.getLastRow();
  if (last < 2) return 0;
  const hit = sheet.getRange(2, 1, last - 1, 1).createTextFinder(id).matchEntireCell(true).findNext();
  return hit ? hit.getRow() : 0;
}

// Trim, limit length and stop spreadsheet formula injection.
function clean(v, max) {
  let s = v == null ? '' : String(v).replace(/\s+/g, ' ').trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
