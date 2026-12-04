import { expect, type Page, test } from "@playwright/test";

const NOTE = "/practice-lab/study/ccao-f/prompt-design-and-task-decomposition/";
const DIAGRAM_NOTE = "/practice-lab/study/ccdv-f/agent-sdk-and-deployment-choices/";
const QUIZ = "/practice-lab/certifications/ccdv-f/?mode=assess#session";

async function installTranslator(
	page: Page,
	mode: "available" | "unavailable" | "downloadable" | "failing" | "slow",
): Promise<void> {
	await page.addInitScript((featureMode) => {
		const state = { created: 0, requests: 0, aborted: 0, finishDownload: () => {} };
		Object.assign(window, { translationTestState: state });
		Object.defineProperty(window, "Translator", {
			configurable: true,
			value: {
				availability: async () =>
					featureMode === "failing" || featureMode === "slow" ? "available" : featureMode,
				async create({ monitor }: { monitor: (eventTarget: EventTarget) => void }) {
					state.created += 1;
					if (featureMode === "failing") throw new Error("No model");
					if (featureMode === "downloadable") {
						const target = new EventTarget();
						monitor(target);
						const progress = Object.assign(new Event("downloadprogress"), { loaded: 0.5 });
						target.dispatchEvent(progress);
						await new Promise<void>((resolve) => {
							state.finishDownload = resolve;
						});
					}
					return {
						destroy() {},
						async translate(text: string, options?: { signal: AbortSignal }) {
							state.requests += 1;
							if (featureMode === "slow") {
								await new Promise((resolve) => setTimeout(resolve, 300));
								if (options?.signal.aborted) {
									state.aborted += 1;
									throw new Error("Cancelled");
								}
							}
							return `ES: ${text}`;
						},
					};
				},
			},
		});
	}, mode);
}

async function startExam(page: Page): Promise<void> {
	await page.goto(QUIZ);
	await page.getByRole("button", { name: "Start mock exam" }).click();
	await expect(page.locator(".question h2")).toBeVisible();
}

test("unavailable language pairs leave the original page unchanged", async ({ page }) => {
	await installTranslator(page, "unavailable");
	await page.goto(NOTE);
	await expect(page.getByRole("button", { name: "Traducir al español" })).toHaveCount(0);
	await expect(page.locator("#study-reading-content")).toHaveAttribute("lang", "en");
});

test("notes translate after permission to download a pack and retain structure", async ({
	page,
}) => {
	await installTranslator(page, "downloadable");
	await page.goto(NOTE);
	const note = page.locator("#study-reading-content");
	const original = await note.textContent();
	const headingIds = await note.locator("h2").evaluateAll((nodes) => nodes.map((node) => node.id));
	const links = await note
		.locator("a[href]")
		.evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href")));
	const code = await note.locator("code").allTextContents();
	await page.getByRole("button", { name: "Traducir al español" }).click();
	await expect(page.locator("[data-translation-status]")).toHaveText(
		"Downloading translation pack… 50%",
	);
	await page.evaluate(() => {
		const browser = window as unknown as { translationTestState: { finishDownload(): void } };
		browser.translationTestState.finishDownload();
	});
	await expect(note).toHaveAttribute("lang", "es");
	await expect(note.locator("h2").first()).toContainText("ES: ");
	expect(await note.locator("h2").evaluateAll((nodes) => nodes.map((node) => node.id))).toEqual(
		headingIds,
	);
	expect(
		await note
			.locator("a[href]")
			.evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href"))),
	).toEqual(links);
	expect(await note.locator("code").allTextContents()).toEqual(code);
	await page.getByRole("button", { name: "Show original" }).click();
	await expect(note).toHaveAttribute("lang", "en");
	expect(await note.textContent()).toBe(original);
});

test("keeps Spanish learning diagram prose out of note translation", async ({ page }) => {
	await installTranslator(page, "available");
	await page.goto(DIAGRAM_NOTE);
	const note = page.locator("#study-reading-content");
	const diagram = note.locator(".learningDiagram");
	const dialog = note.locator(".learningDiagramDialog");
	const originalDiagramText = await diagram.textContent();
	const originalDialogText = await dialog.textContent();

	await page.getByRole("button", { name: "Traducir al español" }).click();
	await expect(note).toHaveAttribute("lang", "es");
	await expect(diagram).toHaveAttribute("lang", "es");
	await expect(dialog).toHaveAttribute("lang", "es");
	expect(await diagram.textContent()).toBe(originalDiagramText);
	expect(await dialog.textContent()).toBe(originalDialogText);
});

test("a failed translation falls back to original content", async ({ page }) => {
	await installTranslator(page, "failing");
	await page.goto(NOTE);
	await page.getByRole("button", { name: "Traducir al español" }).click();
	await expect(page.locator("[data-translation-status]")).toContainText("Original text is shown");
	await expect(page.locator("#study-reading-content")).toHaveAttribute("lang", "en");
	await expect(page.getByRole("button", { name: "Traducir al español" })).toBeVisible();
});

test("mock exam translates presentation without changing answer identities or exposing feedback", async ({
	page,
}) => {
	await installTranslator(page, "available");
	await startExam(page);
	const stem = page.locator(".question h2");
	const previous = await stem.textContent();
	const options = page.locator("button.option");
	const optionIds = await options.evaluateAll((nodes) =>
		nodes.map((node) => node.getAttribute("data-value")),
	);
	await page.getByRole("button", { name: "Traducir al español" }).click();
	await expect(stem).toHaveAttribute("lang", "es");
	await expect(stem).toContainText("ES: ");
	expect(
		await options.evaluateAll((nodes) => nodes.map((node) => node.getAttribute("data-value"))),
	).toEqual(optionIds);
	await expect(page.locator(".question .feedback")).toHaveCount(0);
	await options.first().click();
	await expect(options.first()).toHaveAttribute("aria-pressed", "true");
	await expect(stem).toHaveAttribute("lang", "es");
	await page.getByRole("button", { name: "Show original" }).click();
	expect(await stem.textContent()).toBe(previous);
	await expect(options.first()).toHaveAttribute("aria-pressed", "true");
});

test("changing questions cancels obsolete translation results", async ({ page }) => {
	await installTranslator(page, "slow");
	await startExam(page);
	const stem = page.locator(".question h2");
	const previous = await stem.textContent();
	await page.getByRole("button", { name: "Traducir al español" }).click();
	await expect(page.locator("[data-translation-status]")).toContainText("Translating");
	await page.getByRole("button", { name: "Next →", exact: true }).click();
	await expect(stem).toHaveAttribute("lang", "es");
	expect(await stem.textContent()).not.toContain(previous);
	const state = await page.evaluate(
		() =>
			(window as unknown as { translationTestState: { created: number; aborted: number } })
				.translationTestState,
	);
	expect(state.created).toBe(1);
	expect(state.aborted).toBeGreaterThan(0);
});
