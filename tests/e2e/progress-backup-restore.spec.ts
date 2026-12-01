import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

const SESSION_ID = "00000000-0000-4000-8000-000000000001";
const QUESTION_ID = "question-stable-id";
const MARKUP_DOMAIN_ID = "<span data-xss-marker>domain-X</span>";
const UNPAIRED_SURROGATE_DOMAIN_ID = "\uD800";

function backupWithStatus(domainId: string, status: "completed" | "in_progress") {
	return {
		format: "practice-lab-progress-export",
		version: 1,
		exportedAt: 200,
		certifications: [
			{
				certificationId: "ccdv-f",
				sessionHistory: [
					{
						session: {
							id: SESSION_ID,
							certificationId: "ccdv-f",
							mode: "practice",
							status,
							revision: 3,
							startedAt: 100,
							updatedAt: 150,
							...(status === "completed" ? { finishedAt: 150 } : {}),
							scoring: {
								revision: "scoring-v1",
								passingScore: 70,
								totalQuestions: 1,
								domainWeights: { [domainId]: 100 },
							},
							content: {
								bankRevision: "bank-v1",
								questions: [
									{
										questionId: QUESTION_ID,
										revision: "question-v1",
										contentHash: "sha256:question-v1",
										domainId,
										optionIds: ["option-a", "option-b"],
										optionTexts: ["Correct", "Incorrect"],
										displayOptionIds: ["option-a", "option-b"],
										correctOptionIds: ["option-a"],
										questionText: "Question text",
										domainName: "Domain A",
										explanation: "Explanation",
										sourceLabel: "Guide",
										sourceUrl: "https://example.test/guide",
										selectCount: 1,
									},
								],
							},
							checkpoint: {
								currentQuestionId: QUESTION_ID,
								deadlineAt: null,
								selectedOptionIdsByQuestion: { [QUESTION_ID]: ["option-b"] },
								checkedQuestionIds: [QUESTION_ID],
								flaggedQuestionIds: [],
							},
						},
						attempts: [
							{
								sessionId: SESSION_ID,
								questionId: QUESTION_ID,
								certificationId: "ccdv-f",
								domainId,
								questionRevision: "question-v1",
								selectedOptionIds: ["option-b"],
								outcome: "incorrect",
								scoreEarned: 0,
								scorePossible: 1,
								evaluatedAt: 150,
							},
						],
					},
				],
				questionProgress: [
					{
						certificationId: "ccdv-f",
						questionId: QUESTION_ID,
						attemptCount: 1,
						correctCount: 0,
						lastOutcome: "incorrect",
						lastEvaluatedAt: 150,
						lastAttemptSessionId: SESSION_ID,
						legacyBaseline: null,
					},
				],
			},
		],
	};
}

test("restores the current certification session from an exported JSON backup", async ({
	page,
}) => {
	const certificationUrl = "/practice-lab/certifications/ccdv-f/?mode=practice#session";
	await page.goto(certificationUrl);
	await page.selectOption("#amount", "10");
	await page.getByRole("button", { name: "Practice mode" }).click();
	await expect(page.locator("button.option").first()).toBeVisible();
	await page.locator("button.option").first().click();
	await expect(page.locator("button.option.selected")).toHaveCount(1);

	await page.goto(certificationUrl);
	await expect(page.getByRole("button", { name: /Resume practice/ })).toBeVisible();
	const backupDownload = page.waitForEvent("download");
	await page.getByRole("button", { name: "Download data backup" }).click();
	const backupPath = await (await backupDownload).path();
	if (!backupPath) throw new Error("Expected the progress backup download to be available.");
	const backupJson = await readFile(backupPath, "utf8");

	await page.getByRole("button", { name: "Reset progress" }).click();
	const resetDialog = page.getByRole("dialog");
	await expect(resetDialog).toBeVisible();
	await resetDialog.getByRole("button", { name: "Reset history" }).click();
	await expect(page.getByRole("button", { name: "Resume practice" })).toHaveCount(0);

	await page.locator("#progress-restore-file").setInputFiles({
		name: "practice-lab-progress.json",
		mimeType: "application/json",
		buffer: Buffer.from(backupJson),
	});
	const restoreDialog = page.getByRole("dialog");
	await expect(restoreDialog).toBeVisible();
	await expect(restoreDialog).toContainText(/replaces quiz progress and session history/i);
	await restoreDialog.getByRole("button", { name: "Restore progress" }).click();

	await expect(page.getByRole("button", { name: /Resume practice/ })).toBeVisible();
	await page.getByRole("button", { name: /Resume practice/ }).click();
	await expect(page.locator("button.option.selected")).toHaveCount(1);
});

test("renders a marked domain ID as inert text after restoring a completed backup", async ({
	page,
}) => {
	await page.addInitScript(() => {
		Object.defineProperty(Element.prototype, "setHTML", {
			configurable: true,
			value: undefined,
		});
		Object.defineProperty(window, "Sanitizer", {
			configurable: true,
			value: undefined,
		});
	});

	await page.goto("/practice-lab/certifications/ccdv-f/?mode=practice");
	await page.locator("#progress-restore-file").setInputFiles({
		name: "practice-lab-progress.json",
		mimeType: "application/json",
		buffer: Buffer.from(JSON.stringify(backupWithStatus(MARKUP_DOMAIN_ID, "completed"))),
	});
	const restoreDialog = page.getByRole("dialog");
	await expect(restoreDialog).toContainText(/replaces quiz progress and session history/i);
	await restoreDialog.getByRole("button", { name: "Restore progress" }).click();

	const restoredResult = page.locator(`[data-action="review-result"][data-id="${SESSION_ID}"]`);
	await expect(restoredResult).toBeVisible();
	await restoredResult.click();
	await expect(page.getByRole("heading", { name: "Practice session results" })).toBeVisible();

	const fallbackForced = await page.evaluate(
		() =>
			typeof Reflect.get(Element.prototype, "setHTML") === "undefined" &&
			typeof Reflect.get(window, "Sanitizer") === "undefined",
	);
	expect(fallbackForced).toBe(true);
	await expect(page.locator("[data-xss-marker]")).toHaveCount(0);
	await expect(page.locator(".domainGrid .domainRow > span > strong").first()).toHaveText(
		MARKUP_DOMAIN_ID,
	);
	await expect(page.locator(".review .badge").first()).toHaveText(MARKUP_DOMAIN_ID);
	await expect(page.locator(".review .pl-feedback-link").first()).toHaveAttribute(
		"data-feedback-domain",
		MARKUP_DOMAIN_ID,
	);
	await expect(page.locator(".domainGrid .domainRow a").first()).toHaveAttribute(
		"href",
		new RegExp(`#${encodeURIComponent(MARKUP_DOMAIN_ID)}$`),
	);
});

test("renders a marked domain ID as inert text after resuming an in-progress backup", async ({
	page,
}) => {
	await page.addInitScript(() => {
		Object.defineProperty(Element.prototype, "setHTML", {
			configurable: true,
			value: undefined,
		});
		Object.defineProperty(window, "Sanitizer", {
			configurable: true,
			value: undefined,
		});
	});

	await page.goto("/practice-lab/certifications/ccdv-f/?mode=practice");
	await page.locator("#progress-restore-file").setInputFiles({
		name: "practice-lab-progress.json",
		mimeType: "application/json",
		buffer: Buffer.from(JSON.stringify(backupWithStatus(MARKUP_DOMAIN_ID, "in_progress"))),
	});
	const restoreDialog = page.getByRole("dialog");
	await expect(restoreDialog).toContainText(/replaces quiz progress and session history/i);
	await restoreDialog.getByRole("button", { name: "Restore progress" }).click();

	const resumeButton = page.getByRole("button", { name: /Resume practice/ });
	await expect(resumeButton).toBeVisible();
	await resumeButton.click();
	await expect(page).toHaveURL(/resume=1/);

	const questionPanel = page.locator(".panel.question");
	await expect(questionPanel).toBeVisible();
	await expect(questionPanel.locator(".badge")).toHaveText(`${MARKUP_DOMAIN_ID} · Domain A`);
	await expect(page.locator("[data-xss-marker]")).toHaveCount(0);
	await expect(
		questionPanel.locator("script, iframe, object, embed, [onerror], [onload]"),
	).toHaveCount(0);
	await expect(
		questionPanel.getByRole("link", {
			name: `Read ${MARKUP_DOMAIN_ID} study notes →`,
		}),
	).toHaveAttribute("href", `/practice-lab/study/ccdv-f/#${encodeURIComponent(MARKUP_DOMAIN_ID)}`);

	const fallbackForced = await page.evaluate(
		() =>
			typeof Reflect.get(Element.prototype, "setHTML") === "undefined" &&
			typeof Reflect.get(window, "Sanitizer") === "undefined",
	);
	expect(fallbackForced).toBe(true);
});

test("keeps resumed question rendering available when a domain ID cannot be encoded", async ({
	page,
}) => {
	await page.goto("/practice-lab/certifications/ccdv-f/?mode=practice");
	await page.locator("#progress-restore-file").setInputFiles({
		name: "practice-lab-progress.json",
		mimeType: "application/json",
		buffer: Buffer.from(
			JSON.stringify(backupWithStatus(UNPAIRED_SURROGATE_DOMAIN_ID, "in_progress")),
		),
	});
	const restoreDialog = page.getByRole("dialog");
	await expect(restoreDialog).toContainText(/replaces quiz progress and session history/i);
	await restoreDialog.getByRole("button", { name: "Restore progress" }).click();

	await page.getByRole("button", { name: /Resume practice/ }).click();
	const questionPanel = page.locator(".panel.question");
	await expect(questionPanel).toBeVisible();
	const questionDomainText = await questionPanel.locator(".badge").textContent();
	expect([UNPAIRED_SURROGATE_DOMAIN_ID, "\uFFFD"]).toContain(questionDomainText?.slice(0, 1));
	expect(questionDomainText).toContain(" · Domain A");
	await expect(
		questionPanel.locator(".feedbackLinks a[data-action='go-to-site-home']"),
	).toHaveCount(0);
});

test("keeps completed results available when a domain ID cannot be encoded", async ({ page }) => {
	await page.goto("/practice-lab/certifications/ccdv-f/?mode=practice");
	await page.locator("#progress-restore-file").setInputFiles({
		name: "practice-lab-progress.json",
		mimeType: "application/json",
		buffer: Buffer.from(
			JSON.stringify(backupWithStatus(UNPAIRED_SURROGATE_DOMAIN_ID, "completed")),
		),
	});
	const restoreDialog = page.getByRole("dialog");
	await expect(restoreDialog).toContainText(/replaces quiz progress and session history/i);
	await restoreDialog.getByRole("button", { name: "Restore progress" }).click();

	const restoredResult = page.locator(`[data-action="review-result"][data-id="${SESSION_ID}"]`);
	await expect(restoredResult).toBeVisible();
	await restoredResult.click();
	await expect(page.getByRole("heading", { name: "Practice session results" })).toBeVisible();
	const resultDomainText = await page
		.locator(".domainGrid .domainRow > span")
		.first()
		.textContent();
	expect([UNPAIRED_SURROGATE_DOMAIN_ID, "\uFFFD"]).toContain(resultDomainText?.slice(0, 1));
	expect(resultDomainText).toContain(" · Domain A");
	await expect(page.locator(".domainGrid .domainRow a")).toHaveCount(0);
});
