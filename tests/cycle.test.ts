import test from "node:test";
import assert from "node:assert/strict";
import {cycleDates, defaultCalendarDate, publicationEnd, daySchedule, calendarClosures} from "../lib/cycle";

test("November preserves the rotation across PTC, PD, and holiday closures", () => {
  assert.equal(publicationEnd, "2027-06-17");
  assert.deepEqual(cycleDates.filter(day => day.date >= "2026-11-01" && day.date <= "2026-11-30").map(day => [day.date, day.cycleDay]), [
    ["2026-11-02",5],["2026-11-03",6],["2026-11-04",7],
    ["2026-11-09",8],["2026-11-10",1],["2026-11-11",2],["2026-11-12",3],["2026-11-13",4],
    ["2026-11-16",5],["2026-11-17",6],["2026-11-18",7],
    ["2026-11-23",8],["2026-11-24",1],["2026-11-25",2],["2026-11-26",3],["2026-11-27",4],["2026-11-30",5],
  ]);
  for (const date of Object.keys(calendarClosures)) assert.equal(cycleDates.find(day => day.date === date), undefined);
  for (let i=1; i<cycleDates.length; i++) assert.equal(cycleDates[i].cycleDay, cycleDates[i-1].cycleDay % 8 + 1);
  assert.equal(cycleDates.find(day => day.date === "2026-10-30")?.cycleDay, 4);
  assert.equal(cycleDates.filter(day => day.date < "2026-11-01").length, 52);
});

test("defaults advance across closures and stop after the new publication endpoint", () => {
  for (const [date, next] of [
    ["2026-10-24","2026-10-26"],["2026-09-25","2026-10-06"],
    ["2026-10-31","2026-11-02"],["2026-11-05","2026-11-09"],["2026-11-06","2026-11-09"],
    ["2026-11-19","2026-11-23"],["2026-11-20","2026-11-23"],["2026-11-30","2026-11-30"],
    ["2026-12-01","2026-12-01"],["2026-12-18","2026-12-18"],["2026-12-19","2027-01-11"],
    ["2026-12-21","2027-01-11"],["2027-01-08","2027-01-11"],["2027-01-11","2027-01-11"],
    ["2027-02-03","2027-02-15"],["2027-03-26","2027-04-06"],["2027-04-22","2027-04-26"],
    ["2027-05-01","2027-05-04"],["2027-06-09","2027-06-10"],["2027-06-17","2027-06-17"],
    ["2027-06-18",""],["2027-08-11",""],
  ]) assert.equal(defaultCalendarDate(date), next);
  assert.equal(cycleDates.at(-1)?.date, publicationEnd);
});

test("November Wednesdays retain early bells and omit mentoring", () => {
  for (const date of ["2026-11-04","2026-11-11","2026-11-18","2026-11-25"]) {
    const entry = cycleDates.find(day => day.date === date)!;
    const slots = daySchedule(entry.cycleDay, true);
    assert.equal(slots.some(slot => slot.period === "Mentoring"), false);
    if (entry.cycleDay === 2) assert.equal(slots.find(slot => slot.period === "P2")?.time, "09:40–11:00");
    else assert.equal(slots.find(slot => slot.period === "P3")?.time, "11:05–12:25");
  }
});

// Expected dates transcribed from the official ISB MS/HS rotation feed (calendar 310).
test("December matches every confirmed Semester 1 rotation date", () => {
  assert.deepEqual(cycleDates.filter(day => day.date.startsWith("2026-12")).map(day => [day.date, day.cycleDay]), [
    ["2026-12-01",6],["2026-12-02",7],["2026-12-03",8],["2026-12-04",1],
    ["2026-12-07",2],["2026-12-08",3],["2026-12-09",4],["2026-12-10",5],["2026-12-11",6],
    ["2026-12-14",7],["2026-12-15",8],["2026-12-16",1],["2026-12-17",2],["2026-12-18",3],
  ]);
});

test("both semesters end with a half day", () => {
  assert.deepEqual(cycleDates.filter(day => day.halfDay).map(day => [day.date, day.cycleDay]), [
    ["2026-12-18", 3], ["2027-06-17", 2],
  ]);
});

test("selected dates use the same Wednesday rule as the cycle map", () => {
  const wednesday = cycleDates.find(day => day.date === "2026-12-16")!;
  assert.equal(wednesday.wednesday, true);
  const schedule = daySchedule(wednesday.cycleDay, wednesday.wednesday);
  assert.equal(schedule.find(slot => slot.period === "P2")?.time, "09:40–11:00");
  assert.equal(schedule.some(slot => slot.period === "Mentoring"), false);
  assert.equal(cycleDates.find(day => day.date === "2026-12-17")?.wednesday, false);
  assert.equal(cycleDates.find(day => day.date === "2027-01-13")?.wednesday, true);
});

test("all 95 Semester 2 dates match the December 16 ISB MS/HS feed", () => {
  // Each row records the month, calendar dates, and corresponding cycle days.
  const feed: [string, number[], number[]][] = [
    ["2027-01", [11, 12, 13, 14, 15, 18, 19, 20, 21, 22, 25, 26, 27, 28, 29], [4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 6, 7, 8, 1, 2]],
    ["2027-02", [1, 2, 15, 16, 17, 18, 19, 22, 23, 24, 25, 26], [3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 6]],
    ["2027-03", [1, 2, 3, 4, 5, 8, 9, 10, 11, 12, 15, 16, 17, 18, 19, 22, 23, 24, 25], [7, 8, 1, 2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 6, 7, 8, 1]],
    ["2027-04", [6, 7, 8, 9, 12, 13, 14, 15, 16, 19, 20, 21, 26, 27, 28, 29, 30], [2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 6, 7, 8, 1, 2]],
    ["2027-05", [4, 5, 6, 7, 10, 11, 12, 13, 14, 17, 18, 19, 20, 21, 24, 25, 26, 27, 28, 31], [3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 6]],
    ["2027-06", [1, 2, 3, 4, 7, 8, 10, 11, 14, 15, 16, 17], [7, 8, 1, 2, 3, 4, 5, 6, 7, 8, 1, 2]],
  ];
  const expected = feed.flatMap(([month, dates, days]) => dates.map((d, i) => [
    `${month}-${String(d).padStart(2, "0")}`, days[i],
  ]));
  const generated = cycleDates.filter(day => day.date.startsWith("2027")).map(day => [day.date, day.cycleDay]);
  assert.equal(generated.length, 95);
  assert.deepEqual(generated, expected);
});
