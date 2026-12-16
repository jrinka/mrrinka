import ReferencePlate from "@/components/reference-plate";
import GlobalShell from "@/components/global-shell";
import CalendarExplorer from "@/components/calendar-explorer";
import { schoolBreaks, schoolCalendarUrl } from "@/lib/cycle";

export const metadata = { title: "My calendar" };

const monthDay = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", timeZone: "UTC" });
function shortDate(date: string) {
  return monthDay.format(new Date(`${date}T12:00:00Z`));
}

export default function Page() {
  return (
    <GlobalShell>
      <div className="reference-intro calendar-intro">
        <div className="global-page-head">
          <span className="mono">8-DAY ROTATING BLOCK SCHEDULE</span>
          <h1>My calendar</h1>
          <p>Classes rotate through eight school days. Weekends, holidays, conferences, and professional days pause the cycle. Wednesdays have different bell times.</p>
          <a className="button secondary" href="https://calendly.com/jrinka-isb/30min" target="_blank" rel="noreferrer">Schedule a meeting ↗</a>
        </div>
        <ReferencePlate kind="calendar" />
      </div>
      <CalendarExplorer />
      <details className="hint">
        <summary>School breaks and days without classes · 2026–27</summary>
        <ul>
          {schoolBreaks.map(({ start, end, label }) => (
            <li key={start}>{shortDate(start)}{end && `–${shortDate(end)}`} · {label}</li>
          ))}
        </ul>
        <a href={schoolCalendarUrl} target="_blank" rel="noreferrer">ISB school calendar (PDF) ↗</a>
      </details>
      <p className="hint">All class times use Beijing time. Calendly shows available meeting times separately.</p>
    </GlobalShell>
  );
}
