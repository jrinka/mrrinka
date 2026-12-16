import { expect, test } from "@playwright/test";
import { publicCourse } from "../lib/content";

const base = process.env.IO_BASE_URL ?? "http://127.0.0.1:3000";

for (const [course, width, firstStage] of [
  ["literature", 390, "Work in translation: work as a whole"],
  ["language-literature", 1366, "Non-literary selection: body of work"],
] as const) {
  test(`IO map and timer agree in ${course} and stay locked until reset`, async ({ page }) => {
    const io = publicCourse(course).items.find(item => item.title === "Individual Oral")!;
    await page.setViewportSize({ width, height: width === 390 ? 844 : 768 });
    await page.clock.install();
    await page.goto(`${base}/courses/${course}/assessment/${io.id}#personal-preparation-tools`);
    const timer = page.getByRole("region", { name: "IO practice timer" });
    const map = page.locator("#structure-and-timing");
    const mode = timer.getByRole("combobox", { name: "Practice mode" });
    const first = { name: "First selection" };
    const order = { name: "Order within each selection" };
    await expect(timer.getByRole("timer")).toBeInViewport();
    await expect(timer.getByRole("button", { name: "Start" })).toBeInViewport();
    await timer.getByRole("link", { name: "View the timing map" }).click();
    await map.getByRole("combobox", first).selectOption("1");
    await map.getByRole("combobox", order).selectOption("whole-first");
    await expect(map.locator("ol li").nth(1)).toContainText(firstStage);
    await map.getByRole("link", { name: "practice timer" }).click();
    await expect(timer.getByRole("combobox", first)).toHaveValue("1");
    await expect(timer.getByRole("combobox", order)).toHaveValue("whole-first");
    await timer.getByRole("combobox", order).selectOption("whole-extract-extract-whole");
    await expect(map.getByRole("combobox", order)).toHaveValue("whole-extract-extract-whole");
    await timer.getByRole("button", { name: "Start" }).click();
    await expect(mode).toBeDisabled();
    await page.clock.fastForward(31_000);
    await expect(timer.getByRole("status")).toHaveText(firstStage);
    await timer.getByRole("button", { name: "Pause" }).click();
    await expect(mode).toBeDisabled();
    for (const scope of [map, timer]) {
      await expect(scope.getByRole("combobox", first)).toBeDisabled();
      await expect(scope.getByRole("combobox", order)).toBeDisabled();
    }
    await timer.getByRole("button", { name: "Reset" }).click();
    await expect(map.getByRole("combobox", order)).toBeEnabled();
    await expect(timer.getByRole("combobox", first)).toHaveValue("1");
    await mode.selectOption("section");
    await expect(timer.getByRole("timer")).toHaveAccessibleName("2:15 remaining");
  });
}
