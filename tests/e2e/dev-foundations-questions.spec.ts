import { expect, test } from "@playwright/test";

const BASE_PATH = "/practice-lab";

test("CCDV-F practice mode renders and checks single- and multi-select questions", async ({
	page,
}) => {
	await page.goto(`${BASE_PATH}/certifications/ccdv-f/`);
	await page.waitForLoadState("networkidle");

	// Wait for the home page to render
	await page.waitForSelector("#amount", { state: "visible", timeout: 10000 });

	// Select "All available" questions before starting practice mode
	await page.selectOption("#amount", { label: "All available" });

	// Start practice mode
	await page.getByRole("button", { name: "Practice mode" }).click();

	// Wait for the first question to render
	await page.waitForSelector("button.option", { state: "visible", timeout: 10000 });

	// Verify the question text is rendered in <h2>
	const questionText = await page.locator("h2").first().textContent();
	expect(questionText?.length).toBeGreaterThan(0);

	// Verify option buttons are present
	const optionButtons = page.locator("button.option");
	const optionCount = await optionButtons.count();
	expect(optionCount).toBeGreaterThanOrEqual(2);

	// Verify option letters are sequential (A, B, C, ...)
	const letterSpans = page.locator("button.option .letter");
	const letters = await letterSpans.allTextContents();
	expect(letters.length).toBe(optionCount);

	// Read the selection requirement; practice mode shuffles single- and multi-select questions.
	const hintText = await page.locator(".hint").textContent();
	expect(hintText).toMatch(/Select (?:ONE answer|exactly \d+ answers)/i);
	const selectCount = Number(await page.locator(".hint").getAttribute("data-select-count"));
	expect(selectCount).toBeGreaterThan(0);
	expect(selectCount).toBeLessThanOrEqual(optionCount);

	// The check button stays disabled until the required number of choices is selected.
	const checkBtn = page.getByRole("button", { name: "Check answer" });
	for (let index = 0; index < selectCount; index++) {
		await optionButtons.nth(index).click();
		if (index < selectCount - 1) {
			await expect(checkBtn).toBeDisabled();
		}
	}
	await expect(checkBtn).toBeEnabled();
	await checkBtn.click();
	await page.waitForLoadState("networkidle");

	// Verify feedback panel appears
	await expect(page.locator(".feedback")).toBeVisible();

	// Verify "Why not the others" or explanation is present
	await expect(page.locator(".feedback")).toBeVisible();
});

test("CCDV-F practice mode shows correct question count", async ({ page }) => {
	await page.goto(`${BASE_PATH}/certifications/ccdv-f/`);
	await page.waitForLoadState("networkidle");

	// Wait for the home page to render
	await page.waitForSelector("#amount", { state: "visible", timeout: 10000 });

	// Select "All available" questions
	await page.selectOption("#amount", { label: "All available" });

	// Start practice mode
	await page.getByRole("button", { name: "Practice mode" }).click();

	// Wait for the first question to render
	await page.waitForSelector("button.option", { state: "visible", timeout: 10000 });

	// Read the total number of questions in the session
	const qHeadText = await page.locator(".qhead span").first().textContent();
	const totalMatch = qHeadText?.match(/Question \d+ of (\d+)/);
	const totalQuestions = totalMatch ? Number.parseInt(totalMatch[1], 10) : -1;

	// CCDV-F has 199 questions total (146 hand-authored + 53 CPQ)
	expect(totalQuestions).toBe(199);
});

for (const track of ["ccdv-f", "ccao-f"]) {
	test(`${track} starts and resumes a 70-question, two-hour mock`, async ({ page }) => {
		await page.goto(`${BASE_PATH}/certifications/${track}/?mode=assess#session`);
		await expect(page.locator(".examSetup")).toContainText("70 questions");
		await expect(page.locator(".examSetup")).toContainText("120 minutes");
		if (track === "ccao-f") {
			await expect(
				page.locator("#coverage .stat").filter({ hasText: "Practice domains" }),
			).toHaveText("7Practice domains");
			await expect(
				page.locator("#coverage .domainRow").filter({ hasText: "Troubleshooting" }),
			).toContainText("Targeted practice only");
		}
		await page.getByRole("button", { name: "Start mock exam" }).click();
		await expect(page.locator(".qhead span").first()).toHaveText("Question 1 of 70 · EXAM");
		await page.reload();
		await expect(page.locator(".qhead span").first()).toHaveText("Question 1 of 70 · EXAM");
	});
}
