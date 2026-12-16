"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import styles from "./reading-workspace.module.css";

type WorkspaceRef = RefObject<HTMLDivElement | null>;

function revealQuestion(workspace: HTMLElement | null, hash?: string) {
  const heading = workspace?.querySelector<HTMLElement>(".advertisement-reading-section:not([hidden]) > h2");
  if (!workspace || !heading || (hash && hash !== heading.id)) return;

  // The wrappers have no box in the split layout. Scroll both columns together there.
  const panel = heading.closest<HTMLElement>("[data-questions]");
  const target = panel?.offsetWidth ? panel : workspace;
  heading.focus({ preventScroll: true });
  target.scrollIntoView({ block: "start", behavior: "instant" });
}

export function focusReadingStep(workspace: WorkspaceRef) {
  // Wait for the reader to update its source and unhide the selected question.
  requestAnimationFrame(() => revealQuestion(workspace.current));
}

export default function ReadingWorkspace({ workspaceRef, children: [source, analysis], textOnly }: {
  workspaceRef: WorkspaceRef;
  children: [ReactNode, ReactNode];
  textOnly?: boolean;
}) {
  const sourcePanel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // A copied link or history traversal may target a step hidden when the browser first scrolls.
    let frame: number;
    function restoreStep() {
      cancelAnimationFrame(frame);
      const id = window.location.hash.slice(1);
      if (id) frame = requestAnimationFrame(() => revealQuestion(workspaceRef.current, id));
    }
    restoreStep();
    window.addEventListener("popstate", restoreStep);
    window.addEventListener("hashchange", restoreStep);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("popstate", restoreStep);
      window.removeEventListener("hashchange", restoreStep);
    };
  }, [workspaceRef]);

  function viewSource() {
    sourcePanel.current?.querySelector<HTMLElement>(".advertisement-viewer")?.focus({ preventScroll: true });
    sourcePanel.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }

  return <div className="advertisement-reading-workspace" ref={workspaceRef}>
    <div className={styles.panel} ref={sourcePanel}>
      {!textOnly && <button type="button" className={styles.jump} onClick={() => revealQuestion(workspaceRef.current)}>
        Back to question <span aria-hidden="true">↓</span>
      </button>}
      {source}
    </div>
    <div className={styles.panel} data-questions="" hidden={textOnly}>
      <button type="button" className={styles.jump} onClick={viewSource}>
        <span aria-hidden="true">↑</span> {textOnly === undefined ? "View source" : "View passage"}
      </button>
      {analysis}
    </div>
  </div>;
}
