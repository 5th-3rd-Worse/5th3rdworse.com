import { readFileSync } from "node:fs";

// Every figure on the site is derived from transfers.json, so prose and
// tables cannot drift apart. That file holds dates and amounts only.
const REPORTED = "2026-10-20";
const POA = "2026-11-09";

const sum = (rows) => rows.reduce((n, r) => n + r.cents, 0);
const total = (rows) => ({ count: rows.length, cents: sum(rows) });
const byDate = (rows) =>
  [...new Set(rows.map((r) => r.date))].sort().map((date) => {
    const day = rows.filter((r) => r.date === date);
    return { date, ...total(day), items: day.map((r) => r.cents) };
  });

// A function, so the dev server re-reads the data on every rebuild.
export default () => {
  const t = JSON.parse(readFileSync(new URL("./transfers.json", import.meta.url)));
  const before = t.sent.filter((r) => r.date < REPORTED);
  const after = t.sent.filter((r) => r.date > REPORTED);

  return {
    sent: total(t.sent),
    before: { ...total(before), days: byDate(before) },
    after: { ...total(after), days: byDate(after) },
    poaDate: POA,
    afterPoa: total(t.sent.filter((r) => r.date > POA)),
    october: total(before.filter((r) => r.date >= "2026-10-01")),
    returned: total(t.returned),
    receivedBack: total(t.receivedBack),
    net: sum(t.sent) - sum(t.returned) - sum(t.receivedBack),
    credited: { ...total(t.credited), days: byDate(t.credited) },
    reversed: { ...total(t.reversed), days: byDate(t.reversed) },
  };
};
