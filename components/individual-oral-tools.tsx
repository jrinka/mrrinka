"use client";

import InteractivePracticeLabel from "./interactive-practice-label";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { ioClock, ioModes, ioOrders, ioSelections, ioStageAt, ioStages, type IOCourse, type IOFirstSelection, type IOMode, type IOOrder } from "@/lib/individual-oral";
import styles from "./individual-oral.module.css";

function useTimingPlan(course: IOCourse) {
  const [first, setFirst] = useState<IOFirstSelection>(0);
  const [order, setOrder] = useState<IOOrder>("extract-first");
  const [locked, setLocked] = useState(false);
  return { course, first, setFirst, order, setOrder, locked, setLocked, stages: ioStages(course, order, first) };
}

const TimingContext = createContext<ReturnType<typeof useTimingPlan> | null>(null);

export function IOTimingProvider({ course, children }: { course: IOCourse; children: ReactNode }) {
  const plan = useTimingPlan(course);
  return <TimingContext.Provider value={plan}>{children}</TimingContext.Provider>;
}

function useTiming() {
  const plan = useContext(TimingContext);
  if (!plan) throw new Error("IO timing controls need a timing provider.");
  return plan;
}

function OrderControls() {
  const { course, first, setFirst, order, setOrder, locked } = useTiming();
  return <>
    <label className={styles.selectLabel}>First selection
      <select value={first} disabled={locked} onChange={event => setFirst(event.target.value === "1" ? 1 : 0)}>
        {ioSelections(course).map((label, index) => <option key={label} value={index}>{label}</option>)}
      </select>
    </label>
    <label className={styles.selectLabel}>Order within each selection
      <select value={order} disabled={locked} onChange={event => setOrder(event.target.value as IOOrder)}>
        {ioOrders.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
      </select>
    </label>
  </>;
}

function OrderNote() {
  const { course } = useTiming();
  return course === "language-literature" ? <>For the non-literary selection, “whole work” means the body of work. </> : null;
}

export function IOTimingMap() {
  const { stages, locked } = useTiming();
  return <div className={styles.tool}>
    <InteractivePracticeLabel />
    <h3>Plan your 10 minutes</h3>
    <div className={styles.controls}><OrderControls /></div>
    <p className={styles.note}><OrderNote />{locked
      ? <>Reset the <a href="#personal-preparation-tools">practice timer</a> to change the order.</>
      : <>The <a href="#personal-preparation-tools">practice timer</a> follows this order.</>}</p>
    <ol className={styles.timeline}>{stages.map(stage => <li key={stage.title}>
      <span className={styles.time}>{ioClock(stage.start)}–{ioClock(stage.end)}<small>{ioClock(stage.duration)}</small></span>
      <div><strong>{stage.title}</strong><p>{stage.purpose}</p></div>
    </li>)}</ol>
    <p className={styles.note}>Your teacher’s questions follow the 10-minute oral and last 5 minutes.</p>
  </div>;
}

export function IOPracticeTimer() {
  const [mode, setMode] = useState<IOMode>("full");
  const { stages, locked, setLocked } = useTiming();
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const accumulated = useRef(0);
  const startedAt = useRef(0);
  const total = ioModes.find(item => item.id === mode)!.seconds;
  const complete = elapsed >= total;
  const stage = mode === "full" ? ioStageAt(stages, elapsed) : undefined;
  const status = complete ? "Practice complete" : stage?.title ?? ioModes.find(item => item.id === mode)!.title;
  useEffect(() => {
    if (!running) return;
    function tick() {
      const next = Math.min(total, accumulated.current + (Date.now() - startedAt.current) / 1000);
      setElapsed(next);
      if (next >= total) { accumulated.current = total; setRunning(false); }
    }
    const timer = window.setInterval(tick, 100);
    const sync = () => tick();
    document.addEventListener("visibilitychange", sync);
    return () => { window.clearInterval(timer); document.removeEventListener("visibilitychange", sync); };
  }, [running, total]);
  function reset() { setRunning(false); accumulated.current = 0; setElapsed(0); setLocked(false); }
  function toggle() {
    if (running) {
      accumulated.current = Math.min(total, accumulated.current + (Date.now() - startedAt.current) / 1000);
      setElapsed(accumulated.current); setRunning(false);
    } else { startedAt.current = Date.now(); setLocked(true); setRunning(true); }
  }
  return <section className={styles.tool} aria-label="IO practice timer">
    <InteractivePracticeLabel />
    <h3>Practice timer</h3>
    <div className={styles.controls}>
      <label className={styles.selectLabel}>Practice mode<select value={mode} disabled={locked} onChange={event => setMode(event.target.value as IOMode)}>
        {ioModes.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
      </select></label>
      {mode === "full" && <OrderControls />}
    </div>
    <p className={styles.note}>{mode === "full" && <OrderNote />}{locked
      ? "Select Reset to change the practice mode or order."
      : <>Choose your settings before you start. <a href="#structure-and-timing">View the timing map</a>.</>}</p>
    <p className={styles.timerStatus} role="status">{status}</p>
    <div className={styles.clock} role="timer" aria-label={`${ioClock(Math.ceil(total - elapsed))} remaining`}>{ioClock(Math.ceil(total - elapsed))}<span>remaining</span></div>
    <p>{ioClock(elapsed)} elapsed{stage ? ` · This section ends at ${ioClock(stage.end)}` : ""}</p>
    <progress className={styles.progress} aria-label="Practice progress" value={elapsed} max={total} />
    <div className={styles.controls}><button className="button" onClick={toggle} disabled={complete}>{running ? "Pause" : elapsed > 0 ? "Resume" : "Start"}</button><button className="button secondary" onClick={reset}>Reset</button></div>
    <p className={styles.note}>The timer stops at zero. Press Pause to take a break. Leaving or reloading the page resets the timer. No audio is recorded or uploaded.</p>
  </section>;
}


export function IORehearsalNotes({ course }: { course: IOCourse }) {
  const [notes, setNotes] = useState("");
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState(false);
  const key = `mrrinka:io-rehearsal-notes:${course}`;
  useEffect(() => {
    try { setNotes(localStorage.getItem(key) ?? ""); setSaved(true); }
    catch { setSaved(false); }
    setReady(true);
  }, [key]);
  function update(value: string) {
    setNotes(value);
    try { localStorage.setItem(key, value); setSaved(true); }
    catch { setSaved(false); }
  }
  function download() {
    const url = URL.createObjectURL(new Blob(["IO rehearsal notes\n\n" + notes], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url; link.download = `io-rehearsal-notes-${course}.txt`; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <div className={styles.tool} aria-label="Rehearsal notes">
    <InteractivePracticeLabel />
    <h3>My rehearsal notes</h3>
    <label className={styles.notesLabel} htmlFor="io-rehearsal-notes">What did you notice, and what will you try next?</label>
    <p id="io-notes-help">Record a section or timestamp, the problem you noticed, and one change to test. Add a date when you return so you can track what improves.</p>
    <textarea id="io-rehearsal-notes" className={styles.notesInput} rows={8} value={notes} disabled={!ready} onChange={event => update(event.target.value)} aria-describedby="io-notes-help io-notes-storage" placeholder={"At 3:20 I’m speaking too fast. Next time: pause after the claim and explain fewer examples more fully.\n\nMy analysis of the second selection as a whole is thin. Next time: choose a precise moment beyond the extract and explain what it adds to my interpretation."} />
    <p id="io-notes-storage" className={styles.note} role="status">{!ready ? "Loading your notes…" : saved ? "Saved in this browser on this device. These notes are not sent to your teacher or uploaded. Download a copy to keep them if browser data is cleared." : "This browser could not save your notes. Keep this page open and download a copy before leaving."}</p>
    <button className="button secondary" onClick={download} disabled={!ready || !notes.trim()}>Download my notes</button>
  </div>;
}
