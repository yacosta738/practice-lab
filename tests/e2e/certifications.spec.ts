import { expect, test } from "@playwright/test";

const BASE_PATH = "/practice-lab";

// Test each certification page loads correctly
const CERTIFICATIONS = [
	{ slug: "ccdv-f", heading: /Know the platform/i },
	{ slug: "ccdv-p", heading: /Know the platform/i },
	{ slug: "ccao-f", heading: /Know the platform/i },
	{ slug: "ccar-p", heading: /Know the platform/i },
	{ slug: "ccar-f", heading: /Know the platform/i },
];

for (const { slug, heading } of CERTIFICATIONS) {
	test(`${slug} certification page loads and shows heading`, async ({ page }) => {
		await page.goto(`${BASE_PATH}/certifications/${slug}/`);
		await page.waitForLoadState("networkidle");

		// Verify the heading is visible
		await expect(page.getByRole("heading", { name: heading })).toBeVisible();

		// Verify the amount selector is present
		await expect(page.locator("#amount")).toBeVisible();

		// Verify Practice mode button is present
		await expect(page.getByRole("button", { name: "Practice mode" })).toBeVisible();

		// Assess opens a distinct, explicit mock exam setup
		const assessLink = page.locator('.pl-sidebar [data-workspace-mode="assess"]');
		await expect(assessLink).toHaveAttribute("href", /mode=assess/);
		await assessLink.click();
		await expect(page.getByRole("heading", { name: "Mock exam setup" })).toBeVisible();
		await expect(page.getByRole("button", { name: "Start mock exam" })).toBeVisible();
	});
}

test("server-rendered certification settings and progress links are hidden without JavaScript", async ({
	browser,
}) => {
	const context = await browser.newContext({ javaScriptEnabled: false });
	const page = await context.newPage();

	try {
		await page.goto(`${BASE_PATH}/certifications/ccdv-f/`);

		const settingsLink = page.locator('#app .ctaRow a[href="#session"]');
		const progressLink = page.locator('#app .ctaRow a[href="#coverage"]');
		await expect(settingsLink).toBeHidden();
		await expect(progressLink).toBeHidden();
		await expect(settingsLink).toHaveAttribute("data-focus-target", "settings");
		await expect(progressLink).toHaveAttribute("href", "#coverage");
	} finally {
		await context.close();
	}
});

test("server-rendered certification readiness is unavailable without JavaScript", async ({
	browser,
}) => {
	const context = await browser.newContext({ javaScriptEnabled: false });
	const page = await context.newPage();

	try {
		await page.goto(`${BASE_PATH}/certifications/ccdv-f/`);

		const readiness = page.locator("#app .readinessBar");
		await expect(readiness).toHaveText(
			"Saved progress is unavailable until browser storage is read.",
		);
		await expect(readiness.locator("progress")).toHaveCount(0);
	} finally {
		await context.close();
	}
});

test("client-rendered certification readiness keeps its values after progress loads", async ({
	page,
}) => {
	await page.goto(`${BASE_PATH}/certifications/ccdv-f/`);
	await page.waitForLoadState("networkidle");

	const readiness = page.locator("#app .readinessBar");
	await expect(readiness).toContainText(/Last attempt correct · 0 of \d+ questions/);
	await expect(readiness.locator("strong.mono")).toHaveText("0%");
	await expect(readiness.locator("progress")).toHaveAttribute("value", "0");
});

test("client-rendered certification links keep their destinations and do not auto-focus settings", async ({
	page,
}) => {
	await page.goto(`${BASE_PATH}/certifications/ccdv-f/`);
	await page.waitForLoadState("networkidle");

	const settingsLink = page.locator('#app .ctaRow a[href="#session"]');
	const progressLink = page.locator('#app .ctaRow a[href="#coverage"]');
	await expect(settingsLink).toBeVisible();
	await expect(settingsLink).toHaveAttribute("data-focus-target", "settings");
	await expect(progressLink).toBeVisible();
	await expect(progressLink).toHaveAttribute("href", "#coverage");
	await expect(settingsLink).not.toBeFocused();
});

test("certification home restores settings focus only when it had focus before invalidation", async ({
	page,
	context,
}) => {
	await page.goto(`${BASE_PATH}/certifications/ccdv-f/`);
	await page.waitForLoadState("networkidle");

	const settingsLink = page.locator('#app .ctaRow a[href="#session"]');
	const secondTab = await context.newPage();
	await secondTab.goto(`${BASE_PATH}/certifications/ccdv-f/`);
	await secondTab.waitForLoadState("networkidle");

	const resetProgressFromSecondTab = () =>
		secondTab.evaluate(async () => {
			const service = window.practiceLabProgressService;
			if (!service) throw new Error("The browser progress service is unavailable.");
			await service.resetProgress();
		});
	const waitForSettingsLinkReplacement = () =>
		page.evaluate(() => {
			const app = document.getElementById("app");
			const currentLink = app?.querySelector('[data-focus-target="settings"]');
			if (!app || !currentLink) throw new Error("The settings link is unavailable.");

			return new Promise<void>((resolve) => {
				const observer = new MutationObserver(() => {
					const nextLink = app.querySelector('[data-focus-target="settings"]');
					if (nextLink && nextLink !== currentLink) {
						observer.disconnect();
						resolve();
					}
				});
				observer.observe(app, { childList: true, subtree: true });
			});
		});

	await expect(settingsLink).toBeVisible();
	await expect(settingsLink).not.toBeFocused();
	let rerendered = waitForSettingsLinkReplacement();
	await resetProgressFromSecondTab();
	await rerendered;
	await expect(
		page.getByRole("alert").filter({ hasText: "Progress changed elsewhere." }),
	).toBeVisible();
	await expect(settingsLink).not.toBeFocused();

	await settingsLink.focus();
	await expect(settingsLink).toBeFocused();
	rerendered = waitForSettingsLinkReplacement();
	await resetProgressFromSecondTab();
	await rerendered;
	await expect(
		page.getByRole("alert").filter({ hasText: "Progress changed elsewhere." }),
	).toBeVisible();
	await expect(settingsLink).toBeFocused();
});

test("exam guide note renders as text with native and fallback HTML renderers", async ({
	browser,
}) => {
	const note = '<img data-injected src="/not-an-image"> & "quoted" \'single\'';

	for (const renderer of ["setHTML", "innerHTML"] as const) {
		const context = await browser.newContext();
		const page = await context.newPage();

		await page.addInitScript(
			({ renderer, note }) => {
				const originalParse = JSON.parse;
				JSON.parse = function (text, reviver) {
					const parsed = originalParse.call(this, text, reviver);
					if (parsed?.cfg?.slug === "ccdv-f") parsed.cfg.examGuideNote = note;
					return parsed;
				};

				Object.defineProperty(globalThis, "__setHTMLCalled", {
					configurable: true,
					value: false,
					writable: true,
				});
				if (renderer === "setHTML") {
					Object.defineProperty(Element.prototype, "setHTML", {
						configurable: true,
						value(html: string) {
							(globalThis as typeof globalThis & { __setHTMLCalled: boolean }).__setHTMLCalled =
								true;
							this.innerHTML = html;
						},
					});
					Object.defineProperty(globalThis, "Sanitizer", {
						configurable: true,
						value: class {},
					});
				} else {
					Reflect.deleteProperty(Element.prototype, "setHTML");
					Reflect.deleteProperty(globalThis, "Sanitizer");
				}
			},
			{ renderer, note },
		);

		await page.goto(`${BASE_PATH}/certifications/ccdv-f/`);
		await page.waitForLoadState("networkidle");

		const lead = page.locator(".hero .lead");
		const examGuideNote = page.locator("[data-exam-guide-note]");
		await expect(examGuideNote).toContainText(note);
		await expect(examGuideNote.locator("img[data-injected]")).toHaveCount(0);
		await expect(lead).not.toContainText(note);
		await expect(lead.locator("strong")).toContainText("Claude Developer Foundations");
		if (renderer === "setHTML") {
			expect(
				await page.evaluate(
					() =>
						(
							globalThis as typeof globalThis & {
								__setHTMLCalled: boolean;
							}
						).__setHTMLCalled,
				),
			).toBe(true);
		}

		await page.selectOption("#amount", { label: "10" });
		await page.getByRole("button", { name: "Practice mode" }).click();
		const firstOption = page.locator("button.option").first();
		await expect(firstOption).toBeVisible();
		await expect(firstOption).toHaveAttribute("aria-pressed", "false");
		await context.close();
	}
});

test("certification exam notes are separate from practice summaries", async ({ page }) => {
	for (const slug of ["ccdv-f", "ccdv-p", "ccao-f"]) {
		await page.goto(`${BASE_PATH}/certifications/${slug}/`);
		const lead = page.locator(".hero .lead");
		const examGuideNote = page.locator("[data-exam-guide-note]");

		await expect(lead).toBeVisible();
		await expect(lead).not.toContainText(/mapped to/i);
		await expect(examGuideNote).toBeVisible();
		await expect(examGuideNote).not.toContainText(/mapped to/i);
	}
});

test("shared document head serves self-hosted fonts without external Google Fonts requests", async ({
	page,
}) => {
	await page.goto(`${BASE_PATH}/`);

	await expect(
		page.locator('head link[rel="stylesheet"][href*="fonts.googleapis.com"]'),
	).toHaveCount(0);
	await expect(
		page.locator('head link[rel="preconnect"][href*="fonts.googleapis.com"]'),
	).toHaveCount(0);
	await expect(page.locator('head link[rel="preconnect"][href*="fonts.gstatic.com"]')).toHaveCount(
		0,
	);

	const preloadedFonts = page.locator('head link[rel="preload"][as="font"][type="font/woff2"]');
	expect(await preloadedFonts.count()).toBeGreaterThanOrEqual(1);
});

test("CCAO-F practice mode starts and renders questions", async ({ page }) => {
	await page.goto(`${BASE_PATH}/certifications/ccao-f/`);
	await page.waitForLoadState("networkidle");

	// Wait for the home page to render
	await page.waitForSelector("#amount", { state: "visible", timeout: 10000 });

	// Select 10 questions
	await page.selectOption("#amount", { label: "10" });

	// Start practice mode
	await page.getByRole("button", { name: "Practice mode" }).click();

	// Wait for the first question to render
	await page.waitForSelector("button.option", { state: "visible", timeout: 10000 });

	// Verify the question text is rendered
	const questionText = await page.locator("h2").first().textContent();
	expect(questionText?.length).toBeGreaterThan(0);

	// Verify option buttons are present
	const optionButtons = page.locator("button.option");
	const optionCount = await optionButtons.count();
	expect(optionCount).toBeGreaterThanOrEqual(2);
});

test("CCAR-P practice mode starts and renders questions", async ({ page }) => {
	await page.goto(`${BASE_PATH}/certifications/ccar-p/`);
	await page.waitForLoadState("networkidle");

	// Wait for the home page to render
	await page.waitForSelector("#amount", { state: "visible", timeout: 10000 });

	// Select 10 questions
	await page.selectOption("#amount", { label: "10" });

	// Start practice mode
	await page.getByRole("button", { name: "Practice mode" }).click();

	// Wait for the first question to render
	await page.waitForSelector("button.option", { state: "visible", timeout: 10000 });

	// Verify the question text is rendered
	const questionText = await page.locator("h2").first().textContent();
	expect(questionText?.length).toBeGreaterThan(0);
});

test("CCAR-F practice mode starts and renders questions", async ({ page }) => {
	await page.goto(`${BASE_PATH}/certifications/ccar-f/`);
	await page.waitForLoadState("networkidle");

	// Wait for the home page to render
	await page.waitForSelector("#amount", { state: "visible", timeout: 10000 });

	// Select 10 questions
	await page.selectOption("#amount", { label: "10" });

	// Start practice mode
	await page.getByRole("button", { name: "Practice mode" }).click();

	// Wait for the first question to render
	await page.waitForSelector("button.option", { state: "visible", timeout: 10000 });

	// Verify the question text is rendered
	const questionText = await page.locator("h2").first().textContent();
	expect(questionText?.length).toBeGreaterThan(0);
});

test("homepage lists all certifications", async ({ page }) => {
	await page.goto(`${BASE_PATH}/`);
	await page.waitForLoadState("networkidle");

	// Verify all certification cards are present (using config titles)
	await expect(
		page.getByRole("link", { name: /Claude Certified Associate/i }).first(),
	).toBeVisible();
	await expect(
		page.getByRole("link", { name: /Claude Certified Architect/i }).first(),
	).toBeVisible();
	await expect(page.getByRole("link", { name: /Claude Developer Foundations/i })).toBeVisible();
});

test("homepage shows study-note counts for each certification", async ({ page }) => {
	await page.goto(`${BASE_PATH}/`);
	await page.waitForLoadState("networkidle");

	for (const [slug, count] of [
		["ccdv-f", 123],
		["ccdv-p", 9],
		["ccao-f", 8],
		["ccar-p", 8],
		["ccar-f", 6],
	] as const) {
		const certificationCard = page.locator(
			`a.wsCertRow[href="${BASE_PATH}/certifications/${slug}"]`,
		);
		await expect(certificationCard).toContainText(`${count} study notes`);
	}
});

test("homepage has Start practicing link", async ({ page }) => {
	await page.goto(`${BASE_PATH}/`);
	await page.waitForLoadState("networkidle");

	// Verify the Start practicing link exists
	const startPracticing = page.getByRole("link", { name: "Start practicing" });
	await expect(startPracticing).toBeVisible();

	// Verify it points to the CCDV-F certification
	await expect(startPracticing).toHaveAttribute(
		"href",
		new RegExp(`${BASE_PATH}/certifications/ccdv-f`),
	);
});

test("study index page lists certifications with study notes", async ({ page }) => {
	await page.goto(`${BASE_PATH}/study/`);
	await page.waitForLoadState("networkidle");

	// Verify the study index heading
	await expect(
		page.getByRole("heading", { name: /Study notes, organised by certification/i }),
	).toBeVisible();
});

test("study certification page shows sections", async ({ page }) => {
	await page.goto(`${BASE_PATH}/study/ccdv-f/`);
	await page.waitForLoadState("networkidle");

	// Verify the certification heading
	await expect(page.getByRole("heading", { name: "Claude Developer Foundations" })).toBeVisible();

	// Verify section headings are visible (D1, D2, etc.)
	const sectionHeadings = page.getByRole("heading", { level: 2 });
	const headingCount = await sectionHeadings.count();
	expect(headingCount).toBeGreaterThan(0);
});
