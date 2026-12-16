import {test, expect} from "@playwright/test";
const calendarUrl = `${process.env.CALENDAR_BASE_URL ?? "http://127.0.0.1:3000"}/calendar`;

for (const [instant, expired] of [
  ["2027-06-17T15:59:00Z", false],
  ["2027-06-17T16:00:00Z", true],
  ["2027-06-21T04:00:00Z", true],
] as const) {
  test(`calendar publication state at ${instant}`, async ({page}) => {
    await page.clock.setFixedTime(new Date(instant));
    await page.goto(calendarUrl);
    const picker = page.getByLabel("Choose a date");
    const selected = page.locator(".calendar-selected");
    await expect(page.getByRole("status")).toContainText("June 17, 2027");
    await expect(picker).toHaveAttribute("max", "2027-06-17");
    if (expired) {
      await expect(page.getByRole("status")).toContainText("No current schedule is available");
      await expect(picker).toHaveValue("");
      await expect(selected.locator(".schedule-list")).toHaveCount(0);
      await picker.fill("2026-11-30");
      await expect(selected).toContainText("Past published schedule · not the current schedule");
      await expect(selected.locator(".schedule-list")).toBeVisible();
      await expect(page.getByRole("status")).toContainText("No current schedule is available");
      await picker.fill("");
      await expect(selected).toContainText("Choose a published date");
      await expect(selected).not.toContainText("Loading");
    } else {
      await expect(picker).toHaveValue("2027-06-17");
      await expect(selected).toContainText("Half day");
      await expect(page.locator(".schedule-list")).toHaveCount(0);
      await expect(page.getByRole("status")).not.toContainText("expired");
    }
    await page.setViewportSize({width:390,height:844});
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

for (const [today, next] of [["2026-10-31","2026-11-02"],["2026-11-05","2026-11-09"],["2026-11-06","2026-11-09"],["2026-11-19","2026-11-23"],["2026-11-20","2026-11-23"],
  ["2026-12-21","2027-01-11"],["2027-02-03","2027-02-15"],["2027-03-26","2027-04-06"],["2027-04-22","2027-04-26"],
  ["2027-05-03","2027-05-04"],["2027-06-09","2027-06-10"]]) {
  test(`next school day on ${today}`, async ({page}) => {
    await page.clock.setFixedTime(new Date(`${today}T04:00:00Z`));
    await page.goto(calendarUrl);
    await expect(page.getByLabel("Choose a date")).toHaveValue(next);
    await expect(page.getByRole("status")).not.toContainText("expired");
  });
}

test("navigate from October through November, inspect closures and Wednesday bells", async ({page}) => {
  await page.clock.setFixedTime(new Date("2026-10-30T04:00:00Z"));
  await page.goto(calendarUrl);
  const picker = page.getByLabel("Choose a date");
  const selected = page.locator(".calendar-selected");
  await expect(picker).toHaveValue("2026-10-30");
  for (const [date, day] of [["2026-11-02",5],["2026-11-04",7],["2026-11-09",8],["2026-11-23",8],["2026-11-30",5]] as const) {
    await picker.fill(date);
    await expect(selected).toContainText(`DAY ${day} ·`);
    await expect(selected.locator(".schedule-list")).toBeVisible();
  }
  for (const [date, label] of [["2026-11-05","Parent-teacher conferences"],["2026-11-06","Parent-teacher conferences"],["2026-11-19","Staff professional day"],["2026-11-20","School holiday"]]) {
    await picker.fill(date);
    await expect(selected).toContainText(label);
    await expect(selected).toContainText("No classes");
    await expect(selected.locator(".schedule-list")).toHaveCount(0);
  }
  await picker.fill("2026-11-11");
  await expect(selected).toContainText("P2 · 09:40–11:00");
  await expect(selected.locator(".schedule-list")).not.toContainText("Mentoring");
  await page.setViewportSize({width:390,height:844});
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

for (const width of [1440, 390]) {
  test(`December rotation and half-day display at ${width}px`, async ({page}) => {
    await page.setViewportSize({width, height:900});
    await page.clock.setFixedTime(new Date("2026-12-01T04:00:00Z"));
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(calendarUrl);
    const picker = page.getByLabel("Choose a date");
    const selected = page.locator(".calendar-selected");
    for (const [date, day] of [["01",6],["02",7],["03",8],["04",1],["07",2],["08",3],["09",4],["10",5],["11",6],["14",7],["15",8],["16",1],["17",2],["18",3]] as const) {
      await picker.fill(`2026-12-${date}`);
      await expect(selected).toContainText(`DAY ${day} ·`);
      if (date !== "18") await expect(selected.locator(".schedule-list")).toBeVisible();
    }
    await expect(selected).toContainText("Half day");
    await expect(selected.getByRole("listitem")).toHaveText([
      "08:15–10:00Homeroom", "10:00Move to the theater",
      "10:15–11:30End of Semester & Leavers’ Assembly", "11:30Dismissal", "11:45Student buses depart"
    ]);
    await expect(page.locator(".cycle-grid-section")).toHaveCount(0);
    await expect(selected).not.toContainText("Regular bell times");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await picker.fill("2026-12-16");
    await expect(selected).toContainText("P2 · 09:40–11:00");
    await expect(selected.locator(".schedule-list")).not.toContainText("Mentoring");
    await expect(page.locator(".cycle-grid-section")).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test("the grid follows the selected date and clears manual comparisons", async ({page}) => {
  await page.clock.setFixedTime(new Date("2026-12-16T04:00:00Z"));
  await page.goto(calendarUrl);
  const picker = page.getByLabel("Choose a date");
  const selected = page.locator(".calendar-selected");
  const active = page.locator('.cycle-card[aria-current="true"]');
  const regular = page.getByRole("button", {name: "Mon / Tue / Thu / Fri"});
  const wednesday = page.getByRole("button", {name: "Wednesday"});
  await expect(active).toContainText("D1");
  await expect(active).toContainText("09:40–11:00");
  await expect(active).not.toContainText("Mentoring");
  await expect(wednesday).toHaveAttribute("aria-pressed", "true");

  await regular.click();
  await expect(active).toContainText("09:45–11:05");
  await expect(selected).toContainText("09:40–11:00");
  await expect(page.getByText(/comparing bell times/)).toBeVisible();

  await picker.fill("2027-01-13");
  await expect(active).toContainText("D6");
  await expect(active).toContainText("09:40–11:00");
  await expect(wednesday).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText(/comparing bell times/)).toHaveCount(0);
  await picker.fill("2027-01-14");
  await expect(active).toContainText("D7");
  await expect(active).toContainText("Mentoring");
  await expect(regular).toHaveAttribute("aria-pressed", "true");
  await picker.fill("2027-02-04");
  await expect(active).toHaveCount(0);
  await expect(selected).toContainText("Chinese New Year break");
});
