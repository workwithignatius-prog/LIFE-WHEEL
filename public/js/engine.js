// Picks the resolution. No page code in here, so it can be tested on its own.
export function band(mark) {
  if (mark <= 4) return 'low';
  if (mark <= 7) return 'mid';
  return 'high';
}

export function evaluate(marks, subjects) {
  const rows = subjects.map((s) => {
    const mark = marks[s.id];
    if (!Number.isInteger(mark) || mark < 1 || mark > 10) throw new Error(`Bad mark: ${s.id}`);
    return { id: s.id, mark, band: band(mark) };
  });
  const lowest = Math.min(...rows.map((r) => r.mark));
  const tied = rows.filter((r) => r.mark === lowest).map((r) => r.id);
  return {
    rows,
    total: rows.reduce((sum, r) => sum + r.mark, 0), // out of 80
    lowest,
    tied,
    focus: tied.length === 1 ? tied[0] : null, // null: ask the person
  };
}

/** The launch check date, or two weeks from today once that date has arrived. Dates are 'YYYY-MM-DD'. */
export function nextCheck(checkDate, today) {
  if (today < checkDate) return checkDate;
  const d = new Date(`${today}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 14);
  return d.toISOString().slice(0, 10);
}

// ───────────── The personal part ─────────────
/** Does this entry apply to the person? No `when` means everyone. */
export const fits = (entry, about) =>
  Object.entries(entry.when || {}).every(([key, allowed]) => [about?.[key]].flat().some((v) => allowed.includes(v)));

/** Start with what is on their mind. Manasu comes last, unless it is the thing on their mind. */
export function orderFor(about, subjects) {
  const ids = subjects.map((s) => s.id);
  return ids.includes(about?.load) ? [about.load, ...ids.filter((id) => id !== about.load)] : ids;
}

export const questionFor = (id, about, questions) => questions[id].find((entry) => fits(entry, about)).q;

export const reasonsFor = (id, about, reasons) => reasons[id].filter((entry) => fits(entry, about)).slice(0, 5);

/** A small, steady number from the journey id, so a line does not change when the screen redraws. */
const seed = (text) => [...text].reduce((n, ch) => (n * 31 + ch.charCodeAt(0)) >>> 0, 7);

/** The line before a question. It answers the mark they just gave. */
export function bridgeFor({ journeyId, step, order, marks }, bridges) {
  if (step === 0) return { pair: bridges.first[0] };
  const subject = order[step - 1];
  const mark = marks[subject];
  const lines = bridges[band(mark)];
  return { pair: lines[(seed(journeyId) + step) % lines.length], subject, mark };
}

/** '98765 43210' → '+919876543210'. Other countries need +code. Returns null if it cannot be a mobile number. */
export function normPhone(text) {
  const raw = String(text ?? '').trim().replace(/[\s().-]/g, '').replace(/^00/, '+');
  const indian = raw.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  if (indian) return `+91${indian[1]}`;
  return /^\+(?!91)[1-9]\d{7,14}$/.test(raw) ? raw : null;
}

export const validEmail = (text) => text.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text);
