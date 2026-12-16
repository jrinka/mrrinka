"use client";

import { useEffect, useState } from "react";
import {
  calendarClosures, courseColors, cycleDates, cycleDays, daySchedule, defaultCalendarDate,
  publicationStart, publicationEnd, publicationEndLabel, semesterOneEnd,
} from "@/lib/cycle";
import styles from "./calendar-explorer.module.css";

const beijingDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit",
});
const dateTitle = new Intl.DateTimeFormat("en-US", {
  weekday: "long", day: "numeric", month: "long", timeZone: "UTC",
});

function Schedule({ day, wednesday }: { day: number; wednesday: boolean }) {
  return (
    <ul className="schedule-list">
      {daySchedule(day, wednesday).map(slot => (
        <li className={`course-${slot.color}`} key={slot.period}>
          <span className="mono">{slot.period} · {slot.time}</span>
          <strong>{slot.course}</strong>
        </li>
      ))}
    </ul>
  );
}

export default function CalendarExplorer() {
  const [today, setToday] = useState("");
  const [date, setDate] = useState("");
  const [comparison, setComparison] = useState<boolean | null>(null);
  useEffect(() => {
    const parts = beijingDate.formatToParts(new Date());
    const now = ["year", "month", "day"].map(type => parts.find(p => p.type === type)?.value).join("-");
    setToday(now);
    setDate(defaultCalendarDate(now));
  }, []);

  const expired = today > publicationEnd;
  const entry = cycleDates.find(day => day.date === date);
  const wednesday = entry?.wednesday ?? false;
  const gridWednesday = comparison ?? wednesday;

  return <>
    <div className="notice" role="status">
      <strong>Schedule published through {publicationEndLabel}.</strong>
      {expired && <p>The published schedule has expired. No current schedule is available. Choose a past date below to view its published schedule.</p>}
    </div>
    <section className="calendar-picker">
      <label className="field">Choose a date
        <input type="date" min={publicationStart} max={publicationEnd} value={date}
          onChange={e => { setDate(e.target.value); setComparison(null); }} />
      </label>
      <div className="calendar-selected" aria-live="polite">
        {entry ? <>
          {expired && <p className="hint">Past published schedule · not the current schedule</p>}
          <span className="mono">DAY {entry.cycleDay} · {entry.parity} · BEIJING TIME</span>
          <h2>{dateTitle.format(new Date(`${date}T12:00:00Z`))}</h2>
          {date === semesterOneEnd ? <>
            <p><strong>Half day</strong> · End of Semester 1 · No regular classes</p>
            <ul className="schedule-list">
              <li><span className="mono">08:15–10:00</span><strong>Homeroom</strong></li>
              <li><span className="mono">10:00</span><strong>Move to the theater</strong></li>
              <li><span className="mono">10:15–11:30</span><strong>End of Semester &amp; Leavers’ Assembly</strong></li>
              <li><span className="mono">11:30</span><strong>Dismissal</strong></li>
              <li><span className="mono">11:45</span><strong>Student buses depart</strong></li>
            </ul>
          </> : entry.halfDay ? (
            <p><strong>Half day</strong> · Last day of Semester 2. Class and dismissal times will be shown once confirmed.</p>
          ) : <>
            <p className="hint">{wednesday ? "Wednesday bell times · no mentoring" : "Regular bell times"}</p>
            <Schedule day={entry.cycleDay} wednesday={wednesday} />
          </>}
        </> : calendarClosures[date] ? (
          <p>{calendarClosures[date]}. No classes. The cycle resumes on the next teaching day.</p>
        ) : date ? (
          <p>No teaching day is published for this date.</p>
        ) : <p>{today ? "Choose a published date to view its schedule." : "Loading the next school day…"}</p>}
      </div>
    </section>
    <div className="course-legend" aria-label="Course colors">
      {Object.entries(courseColors).map(([name, color]) => <span className={`course-${color}`} key={name}>{name}</span>)}
    </div>
    {!entry?.halfDay && <section className="cycle-grid-section">
      <div className="landing-section-label">
        <span className="mono">CYCLE MAP / D1—D8</span>
        <p>Course rotation</p>
      </div>
      <fieldset className="inquiry-start">
        <legend>Show bell times</legend>
        <button className="button secondary" type="button" aria-pressed={!gridWednesday} onClick={() => setComparison(false)}>Mon / Tue / Thu / Fri</button>
        <button className="button secondary" type="button" aria-pressed={gridWednesday} onClick={() => setComparison(true)}>Wednesday</button>
      </fieldset>
      {entry && gridWednesday !== wednesday && <p className="hint" aria-live="polite">
        You’re comparing bell times. The selected date uses the {wednesday ? "Wednesday" : "regular"} schedule shown above.
      </p>}
      <div className="cycle-grid">
        {cycleDays.map(day => {
          const selected = entry?.cycleDay === day.day;
          return (
            <article className={selected ? `cycle-card ${styles.selected}` : "cycle-card"} key={day.day} aria-current={selected || undefined}>
              <div><strong>D{day.day}</strong><span>{selected && <>SELECTED<br /></>}{day.parity}</span></div>
              <Schedule day={day.day} wednesday={gridWednesday} />
            </article>
          );
        })}
      </div>
    </section>}
  </>;
}
