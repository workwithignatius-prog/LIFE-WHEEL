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
