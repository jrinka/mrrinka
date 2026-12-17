import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import PassagePractice, { formatOfflineWriting } from "../components/passage-practice";

test("Passage Practice defaults to Word and offers PDF and Markdown without TXT", () => {
  const html = renderToStaticMarkup(createElement(PassagePractice, {
    provider: { name: "Test", host: "Test host", disclosure: "Test provider" },
  }));
  assert.match(html, /<option value="docx" selected="">Word/);
  assert.match(html, /<option value="pdf">PDF/);
  assert.match(html, /<option value="md">Markdown/);
  assert.doesNotMatch(html, /<option value="txt"/);
});

test("offline writing exports omit an empty revision and preserve existing writing", () => {
  const draft = "  My unfinished analysis\n\nA second observation.";
  for (const revision of ["", " \n "]) {
    assert.equal(formatOfflineWriting(draft, revision), `Your analysis\n${draft}`);
  }
  assert.equal(formatOfflineWriting("", ""), "Your analysis\n(No analysis written)");
  const revision = "  My revised analysis\n";
  assert.equal(formatOfflineWriting(draft, revision), `Your analysis\n${draft}\n\nYour revision\n${revision}`);
});

test("passage practice presents the teacher-review path before AI feedback", () => {
  const html = renderToStaticMarkup(createElement(PassagePractice, {
    provider: { name: "Test", host: "Test host", disclosure: "Test provider" },
  }));
  assert.match(html, /AI feedback is optional\./);
  assert.match(html, /AI feedback is optional\. Save your passage and writing to discuss with your teacher\./);
  for (const label of ["Download passage", "Download my writing", "Download passage + writing"]) {
    assert.ok(html.includes(`>${label}</button>`));
  }
  assert.ok(html.indexOf("AI feedback is optional.") < html.indexOf("Get feedback on this paragraph"));
  assert.match(html, /This site doesn’t save your writing or send it to your teacher\./);
  assert.equal(html.match(/AI can be wrong/g)?.length, 1);
  assert.equal(html.match(/Test via Test host/g)?.length, 1);
});
