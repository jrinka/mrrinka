import test from "node:test";
import assert from "node:assert/strict";
import { ioStages, ioStageAt, ioModes, ioOrders, ioWholeLabel, type IOCourse } from "../lib/individual-oral";
import { publicCourse } from "../lib/content";
import { splitGuideSections } from "../lib/guide-sections";

test("IO routes protect all four 2:15 sections within ten minutes", () => {
  for (const course of ["literature", "language-literature"] as IOCourse[]) for (const { id: order } of ioOrders) {
    const stages = ioStages(course, order);
    assert.deepEqual(stages.map(stage => stage.end), [30, 165, 300, 435, 570, 600]);
    assert.deepEqual(stages.map(stage => stage.duration), [30, 135, 135, 135, 135, 30]);
    const first = ioWholeLabel(course, 0), second = ioWholeLabel(course, 1);
    const expected = {
      "extract-first": ["extract", first, "extract", second],
      "whole-first": [first, "extract", second, "extract"],
      "extract-whole-whole-extract": ["extract", first, second, "extract"],
      "whole-extract-extract-whole": [first, "extract", "extract", second],
    }[order];
    assert.deepEqual(stages.slice(1, 5).map(stage => stage.title.split(": ")[1]), expected);
    for (let i = 0; i < stages.length; i++) {
      assert.equal(ioStageAt(stages, stages[i].start), stages[i]);
      assert.equal(ioStageAt(stages, stages[i].end - 0.01), stages[i]);
    }
    assert.equal(ioStageAt(stages, 600), undefined);
  }
  assert.equal(ioModes.find(mode => mode.id === "section")?.seconds, 135);
});

test("the mixed orders follow the speaking sequence even when the body of work goes first", () => {
  const reversed = ioStages("language-literature", "whole-extract-extract-whole", 1);
  assert.deepEqual(reversed.slice(1, 5).map(stage => stage.title), [
    "Non-literary selection: body of work", "Non-literary selection: extract",
    "Literary work: extract", "Literary work: work as a whole",
  ]);
  assert.equal(ioStageAt(reversed, 165)?.title, "Non-literary selection: extract");
  assert.equal(ioStageAt(reversed, 300)?.title, "Literary work: extract");
  assert.deepEqual(ioStages("language-literature", "extract-whole-whole-extract", 1)
    .slice(1, 5).map(stage => stage.title), [
    "Non-literary selection: extract", "Non-literary selection: body of work",
    "Literary work: work as a whole", "Literary work: extract",
  ]);
});

test("Literature can start in translation with all four orders and no non-literary labels", () => {
  for (const { id } of ioOrders) {
    const stages = ioStages("literature", id, 1);
    assert.match(stages[1].title, /^Work in translation:/);
    assert.match(stages[3].title, /^Work originally in English:/);
    assert.doesNotMatch(JSON.stringify(stages), /body of work|non-literary/i);
    assert.deepEqual(stages.map(stage => stage.end), [30, 165, 300, 435, 570, 600]);
  }
});

test("Literature IO inherits editable canonical teaching and all tool sections", () => {
  const ll = publicCourse("language-literature").items.find(item => item.title === "Individual Oral")!;
  const lit = publicCourse("literature").items.find(item => item.title === "Individual Oral")!;
  assert.equal(lit.body, ll.body);
  const ids = splitGuideSections(ll.body).map(section => section.id);
  for (const id of ["structure-and-timing", "analysis-planning-sheets", "personal-preparation-tools", "learn-from-a-short-example", "find-and-test-a-global-issue"]) assert.ok(ids.includes(id));
  assert.doesNotMatch(ll.body, /\bscripts?\b/i);
  assert.match(ll.body, /watch or listen to a rehearsal/);
  assert.doesNotMatch(ll.body, /## Practice speaking|## Reflect on your rehearsal|Mini-IO/i);
});
