// Saves Life Wheel submissions to this spreadsheet. Setup steps are in the README.

const SHEET_NAME = 'Submissions';
const HEADERS = [
  'Journey ID', 'Started at', 'Completed at', 'Status', 'Name', 'Email', 'Email opt-in',
  'Health', 'Kaasu', 'Velai', 'Family', 'Friends', 'Love', 'Hobby', 'Manasu',
  'Total', 'Focus', 'Promise', 'Attempt', 'Source', 'Site',
];
// Subject ids in column order, starting at the 'Health' column.
const SUBJECT_IDS = ['health', 'money', 'work', 'family', 'friends', 'love', 'fun', 'mind'];
const FIRST_MARK = 7;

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

  let marks = null;
  if (d.type === 'complete') {
    marks = SUBJECT_IDS.map((s) => (d.marks || {})[s]);
    if (!marks.every((m) => Number.isInteger(m) && m >= 1 && m <= 10)) return { ok: false, error: 'bad marks' };
  }
  const focusAt = SUBJECT_IDS.indexOf(d.focus);
  const focus = focusAt < 0 ? '' : HEADERS[FIRST_MARK + focusAt];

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
    row[20] = clean(d.page, 200);

    if (d.type !== 'promise') {
      row[4] = clean(d.name, 40);
      row[5] = email;
      row[6] = email && d.optIn ? 'yes' : 'no';
      row[18] = Math.min(Math.max(Math.floor(Number(d.attempt)) || 1, 1), 999);
      row[19] = clean(d.source, 30);
    }
    if (marks) {
      row[2] = now;
      row[3] = 'complete';
      marks.forEach((m, i) => { row[FIRST_MARK + i] = m; });
      row[15] = marks.reduce((a, b) => a + b, 0);
    }
    if (focus) row[16] = focus;
    if (d.type === 'promise' && d.promise) row[17] = clean(d.promise, 80);

    // Values read back from the sheet have lost the apostrophe that clean() adds, so add it again.
    [4, 5, 17, 19].forEach((i) => { row[i] = clean(row[i], 255); });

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
