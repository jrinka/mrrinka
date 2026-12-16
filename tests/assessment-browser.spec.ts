import { expect, test } from "@playwright/test";
import { publicCourse } from "../lib/content";

const base = process.env.ASSESSMENT_BASE_URL ?? "http://127.0.0.1:3000";

for (const course of ["language-literature", "literature"] as const) {
  test(`HL Essay links to the right examples and inquiry fields for ${course}`, async ({ page }) => {
    const langLit = course === "language-literature";
    await page.setViewportSize(langLit ? { width: 390, height: 844 } : { width: 1366, height: 768 });
    const essay = publicCourse(course).items.find(item => item.title === "Higher Level Essay")!;
    await page.goto(`${base}/courses/${course}/assessment`);
    await page.getByRole("link", { name: /Higher Level Essay/ }).click();
    await expect(page).toHaveURL(`${base}/courses/${course}/assessment/${essay.id}`);
    const campaign = page.locator('#briefing a[href*="example=campaign"]');
    if (langLit) {
      await campaign.click();
      await expect(page.locator("#campaign-title")).toHaveText("Before Dawn");
      await page.goBack();
    } else {
      await expect(campaign).toHaveCount(0);
    }
    await page.locator("#practice h2 button").click();
    await page.locator('#practice a[href*="refineries/line-of-inquiry"]').click();
    const courseSelector = page.locator(".inquiry-setup select");
    await expect(courseSelector).toHaveValue(course);
    await expect(page.locator(".inquiry-evidence")).toContainText(langLit ? "framing" : "stage direction");
    await courseSelector.selectOption(langLit ? "literature" : "language-literature");
    await expect(page.locator(".inquiry-evidence")).toContainText(langLit ? "stage direction" : "framing");
  });
}

for (const width of [375, 390, 430]) {
  test(`Paper 2 shortcut reveals the draw button and retains planning at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`${base}/practice`);
    await page.getByRole("link", { name: "Draw a Paper 2 question" }).click();
    const draw = page.getByRole("button", { name: "Draw a question", exact: true });
    await expect(page.locator("#paper-two-practice-title")).toBeFocused();
    await expect(draw).toBeInViewport({ ratio: 1 });
    await expect(page.locator(".p2-export")).toBeHidden();
    await draw.click();
    const field = page.locator(".p2-draft textarea").first();
    await field.fill("First idea");
    await page.getByRole("button", { name: "Draw another question" }).click();
    await expect(field).toHaveValue("");
    await page.locator(".p2-return select").selectOption({ index: 0 });
    await expect(field).toHaveValue("First idea");
  });
}
