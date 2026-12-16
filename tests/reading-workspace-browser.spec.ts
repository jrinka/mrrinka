import { expect, test, type Page } from "@playwright/test";

const base = process.env.READING_BASE_URL ?? "http://127.0.0.1:3000";
const austen = `${base}/courses/literature/text-types/197e1470-54d4-470b-a22a-414e4d4d00b9?view=example&example=northanger-abbey`;
const chatbot = `${base}/courses/language-literature/text-types/9860d817-e8b4-4a15-b499-b0df6b780f28?view=example&example=chatbot`;

async function checkQuestion(page: Page) {
  const heading = page.locator(".advertisement-reading-section:not([hidden]) > h2");
  await expect(heading).toBeFocused();
  await expect(heading).toBeInViewport({ ratio: 0.95 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
}

for (const width of [390, 768]) {
  for (const [example, url, start] of [
    ["Austen", austen, "Continue to the walkthrough"],
    ["Chatbot friendship", chatbot, "Work through the example"],
  ] as const) {
    test(`${example} keeps the active question in sight at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: width === 390 ? 844 : 1024 });
      await page.goto(url);
      const view = page.getByRole("button", { name: "View passage" });
      const back = page.getByRole("button", { name: "Back to question" });
      await expect(back).toBeHidden();
      await page.getByRole("button", { name: start }).click();
      await checkQuestion(page);
      const firstUrl = page.url();
      const field = page.locator("#literary-first-reading");
      await field.fill("My first impression");
      await view.click();
      await expect(page.locator(".advertisement-viewer")).toBeFocused();
      await expect(back).toBeInViewport();
      await back.click();
      await checkQuestion(page);
      await expect(page).toHaveURL(firstUrl);

      const pager = page.getByRole("navigation", { name: "Reading controls" });
      const next = pager.getByRole("button", { name: /Next:/ });
      await next.click();
      await expect(page).not.toHaveURL(firstUrl);
      await checkQuestion(page);
      await pager.getByRole("button", { name: /Previous/ }).click();
      await checkQuestion(page);
      await next.click();
      await page.goBack();
      await expect(page).toHaveURL(firstUrl);
      await checkQuestion(page);
      await expect(field).toHaveValue("My first impression");

      await page.locator(".advertisement-reader-progress").getByRole("button", { name: "My notes" }).click();
      await expect(page.locator("#literary-contrast")).toBeFocused();
      await expect(page.locator("#literary-contrast")).toBeInViewport();
      await expect(page.locator(".advertisement-reading-section:not([hidden])")).toContainText("My first impression");
    });
  }
}

test("a laptop shows the passage beside the active question", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto(austen);
  await page.getByRole("button", { name: "Continue to the walkthrough" }).click();
  await checkQuestion(page);
  await expect(page.getByRole("button", { name: "View passage" })).toBeHidden();
  await expect(page.locator(".advertisement-viewer")).toBeInViewport();
  const source = await page.locator(".advertisement-viewer").boundingBox();
  const question = await page.locator(".advertisement-analysis").boundingBox();
  expect(source!.x + source!.width).toBeLessThan(question!.x);
});

test("an illustrated step offers a round trip to the source on phones", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${base}/courses/language-literature/text-types/cf482e4c-3555-4e12-afca-b63396aec3ea?view=example`);
  await page.getByRole("navigation", { name: "Reading controls" }).getByRole("button", { name: /Next:/ }).click();
  await checkQuestion(page);
  await page.getByRole("button", { name: "View source", exact: true }).click();
  await expect(page.locator("#advertisement-source")).toBeFocused();
  await page.getByRole("button", { name: "Back to question" }).click();
  await checkQuestion(page);
});
