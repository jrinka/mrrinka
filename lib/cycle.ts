// Teaching slots and bell times from cycle-calendar.html (01 Current Inbox).
// Wednesday P2 09:40 confirmed by Jason, September 21, 2026.
export const courseColors = { "English 10": "english", "IB Literature": "lit", "IB Language & Literature": "lang", "Mentoring 11.4": "mentor" } as const;
const rotation: (string|null)[][] = [
 ["English 10.4","IB Literature","Mentoring 11.4","English 10.5",null],
 ["English 10.6","IB Language & Literature","Mentoring 11.4",null,null],
 [null,"English 10.5","Mentoring 11.4","IB Literature","English 10.4"],
 [null,null,"Mentoring 11.4","IB Language & Literature","English 10.6"],
 ["IB Literature","English 10.4","Mentoring 11.4",null,"English 10.5"],
 ["IB Language & Literature","English 10.6","Mentoring 11.4",null,null],
 ["English 10.5",null,"Mentoring 11.4","English 10.4","IB Literature"],
 [null,null,"Mentoring 11.4","English 10.6","IB Language & Literature"],
];
export const bellTimes = {
 regular: ["08:15–09:35","09:45–11:05","11:45–12:30","12:35–13:55","14:05–15:25"],
 wednesday: ["08:15–09:35","09:40–11:00","","11:05–12:25","13:05–14:25"],
} as const;
const periods=["P1","P2","Mentoring","P3","P4"];
export function courseColor(name:string){return name.startsWith("English 10")?"english":name==="IB Literature"?"lit":name==="IB Language & Literature"?"lang":"mentor";}
export function daySchedule(day:number,wednesday=false){
 return (rotation[day-1]??[]).flatMap((course,index)=>!course||(wednesday&&index===2)?[]:[{course,period:periods[index],time:bellTimes[wednesday?"wednesday":"regular"][index],color:courseColor(course)}]);
}
export const cycleDays=rotation.map((_,i)=>({day:i+1,parity:(i%2?"EVEN":"ODD") as "ODD"|"EVEN",classes:daySchedule(i+1).filter(x=>x.period!=="Mentoring").map(x=>x.course)}));

export const publicationStart = "2026-08-11";
export const publicationEnd = "2027-06-17";
export const semesterOneEnd = "2026-12-18";
export const publicationEndLabel = new Intl.DateTimeFormat("en-US", {
  month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
}).format(new Date(`${publicationEnd}T12:00:00Z`));

// ISB annual calendar and MS/HS rotation feed 310, checked December 16, 2026.
// https://www.isb.cn/fs/calendar-manager/events.ics?calendar_ids=310
export const schoolCalendarUrl = "https://www.isb.cn/fs/resource-manager/view/f4f84ce6-062a-49ad-bba2-4628f91f1327";
export const schoolBreaks: ReadonlyArray<{ start: string; end?: string; label: string }> = [
  { start: "2026-09-25", end: "2026-10-05", label: "Mid-Autumn Festival and fall break" },
  { start: "2026-11-05", end: "2026-11-06", label: "Parent-teacher conferences (PTC)" },
  { start: "2026-11-19", label: "Staff professional day" },
  { start: "2026-11-20", label: "School holiday" },
  { start: "2026-12-21", end: "2027-01-08", label: "Winter break" },
  { start: "2027-02-03", label: "Staff professional day" },
  { start: "2027-02-04", end: "2027-02-12", label: "Chinese New Year break" },
  { start: "2027-03-26", label: "Staff professional day" },
  { start: "2027-03-29", end: "2027-04-05", label: "Spring break" },
  { start: "2027-04-22", end: "2027-04-23", label: "Parent-teacher conferences (PTC)" },
  { start: "2027-05-01", end: "2027-05-03", label: "Labor Day break" },
  { start: "2027-06-09", label: "Dragon Boat Festival" },
];

function* calendarDays(start: string, end: string) {
  const day = new Date(`${start}T12:00:00Z`);
  while (day.toISOString().slice(0, 10) <= end) {
    yield day.toISOString().slice(0, 10);
    day.setUTCDate(day.getUTCDate() + 1);
  }
}

export const calendarClosures: Readonly<Record<string, string>> = Object.fromEntries(
  schoolBreaks.flatMap(({ start, end, label }) =>
    Array.from(calendarDays(start, end ?? start), date => [date, label])
  )
);

export type CycleDate = { date: string; cycleDay: number; parity: "ODD" | "EVEN"; wednesday: boolean; halfDay?: true };

export const cycleDates: CycleDate[] = (() => {
  const result: CycleDate[] = [];
  for (const date of calendarDays(publicationStart, publicationEnd)) {
    const weekday = new Date(`${date}T12:00:00Z`).getUTCDay();
    if (weekday === 0 || weekday === 6 || calendarClosures[date]) continue;
    const cycleDay = (result.length % 8) + 1;
    result.push({
      date, cycleDay, parity: cycleDay % 2 ? "ODD" : "EVEN", wednesday: weekday === 3,
      ...(date === semesterOneEnd || date === publicationEnd ? { halfDay: true as const } : {}),
    });
  }
  return result;
})();

// An expired publication window must never fall back to a past teaching day.
export function defaultCalendarDate(today: string) {
  return cycleDates.find(day => day.date >= today)?.date ?? "";
}
