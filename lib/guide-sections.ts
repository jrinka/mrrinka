const legacySectionIds: Record<string, string> = {
  "humor-irony-and-the-argument": "humour-irony-and-the-argument",
  "make-divided-attention-recognizable": "make-divided-attention-recognisable",
  "keep-the-hero-recognizably-human": "keep-the-hero-recognisably-human",
  "sound-rhythm-and-meter": "sound-rhythm-and-metre",
  "practice": "practise",
  "read-the-warning-under-caveat": "follow-the-early-qualification",
  "compare-a-rant-with-a-polite-request": "read-the-change-from-anger-to-a-request",
  "why-does-yamasaki-keep-making-videos": "read-the-turning-point-in-the-profile",
  "what-does-with-add-to-the-headline": "identify-the-adult-in-the-headline",
  "compare-the-verbs-in-the-headings": "compare-the-instructions-before-and-after-the-turn",
  "what-can-one-family-story-show": "test-the-reach-of-a-family-anecdote",
  "why-is-mrs-morland-s-good-health-a-surprise": "what-is-wrong-with-having-healthy-parents",
  "why-call-catherine-s-abilities-extraordinary": "test-the-verdict-on-catherine-s-lessons",
  "compare-profligacy-with-what-catherine-does": "read-the-last-judgment-against-the-last-image",
  "how-does-the-wind-slow-the-walkers": "compare-the-wind-s-actions-with-the-walkers-reactions",
  "what-does-reasonable-promise": "listen-to-the-sign-s-last-word",
  "write-and-revise-a-paragraph": "practice-and-transfer"
};

export type GuideSection = { id: string; title: string; body: string };

// Keep short explanations visible; collapse only sustained sections of reading.
export function isLongGuideSection(body: string): boolean {
  const words = body.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").trim().split(/\s+/);
  return words.length >= 280;
}

export function splitGuideSections(body: string): GuideSection[] {
  const sections: GuideSection[] = [];
  const heading = /^## (.+)\r?$/gm;
  const matches = [...body.matchAll(heading)];
  const lead = body.slice(0, matches[0]?.index ?? body.length).trim();
  if (lead) sections.push({ id: "introduction", title: "Introduction", body: lead });
  matches.forEach((match, index) => {
    const title = match[1].trim();
    const base = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const stableBase = legacySectionIds[base] ?? base;
    let id = stableBase;
    let suffix = 2;
    while (sections.some(section => section.id === id)) id = `${stableBase}-${suffix++}`;
    sections.push({ id, title, body: body.slice(match.index! + match[0].length, matches[index + 1]?.index ?? body.length).trim() });
  });
  return sections;
}
