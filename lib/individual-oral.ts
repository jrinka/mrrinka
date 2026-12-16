export type IOCourse = "language-literature" | "literature";
export const ioOrders = [
  { id: "extract-first", title: "Extract first for both", extractFirst: [true, true] },
  { id: "whole-first", title: "Whole work first for both", extractFirst: [false, false] },
  { id: "extract-whole-whole-extract", title: "1. Extract · 2. Whole work", extractFirst: [true, false] },
  { id: "whole-extract-extract-whole", title: "1. Whole work · 2. Extract", extractFirst: [false, true] },
] as const;
export type IOOrder = typeof ioOrders[number]["id"];
export type IOFirstSelection = 0 | 1;
export type IOMode = "full" | "section" | "short" | "questions";
export type IOStage = { title: string; duration: number; start: number; end: number; purpose: string };
export const ioModes: { id: IOMode; title: string; seconds: number }[] = [
  { id: "full", title: "Full oral · 10:00", seconds: 600 },
  { id: "section", title: "One analytical section · 2:15", seconds: 135 },
  { id: "short", title: "One explanation · 1:00", seconds: 60 },
  { id: "questions", title: "Teacher questions · 5:00", seconds: 300 },
];
export function ioSelections(course: IOCourse) {
  return course === "literature" ? ["Work originally in English", "Work in translation"] : ["Literary work", "Non-literary body of work"];
}
export function ioWholeLabel(course: IOCourse, index: number) {
  return course === "language-literature" && index === 1 ? "body of work" : "work as a whole";
}
export function ioStages(course: IOCourse, order: IOOrder, first: IOFirstSelection = 0): IOStage[] {
  const rows = [{ title: "Introduction", duration: 30, purpose: "Name the issue and both selections. Explain what you will explore." }];
  const selections = ioSelections(course);
  const { extractFirst } = ioOrders.find(item => item.id === order)!;
  // The order follows the speaking sequence. The label belongs to the original selection.
  [first, 1 - first].forEach((index, position) => {
    const selection = course === "language-literature" && index === 1 ? "Non-literary selection" : selections[index];
    const close = { title: `${selection}: extract`, duration: 135, purpose: "Explain precise choices in the extract and their relevance to the issue." };
    const wide = { title: `${selection}: ${ioWholeLabel(course, index)}`, duration: 135, purpose: "Develop the reading through specific choices beyond the extract." };
    rows.push(...(extractFirst[position] ? [close, wide] : [wide, close]));
  });
  rows.push({ title: "Conclusion", duration: 30, purpose: "State what the analysis has established. Bring the discussion to a close." });
  let start = 0;
  return rows.map(row => { const stage = { ...row, start, end: start + row.duration }; start = stage.end; return stage; });
}
export function ioClock(seconds: number) {
  const value = Math.max(0, Math.floor(seconds));
  return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`;
}
export function ioStageAt(stages: IOStage[], elapsed: number) {
  return stages.find(stage => elapsed >= stage.start && elapsed < stage.end);
}
export const ioLegacyAnchors: Record<string, string> = {
  "what-is-the-io": "briefing", "prepare-your-analysis": "method", "avoid-common-problems": "avoid",
  "practice-speaking": "practice", "analysis-planning-sheets": "field-tools", "learn-from-a-short-example": "models",
};
