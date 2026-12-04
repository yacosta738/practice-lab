import { expect, test } from "@playwright/test";

const BASE_PATH = "/practice-lab";

test("study library cards keep their text readable at desktop width", async ({ page }) => {
	await page.setViewportSize({ width: 1200, height: 862 });
	await page.goto(`${BASE_PATH}/study/`);

	const cardContents = page.locator(".certCard > div");
	await expect(cardContents).toHaveCount(5);

	for (const cardContent of await cardContents.all()) {
		const contentWidth = await cardContent.evaluate(
			(element) => element.getBoundingClientRect().width,
		);
		expect(contentWidth).toBeGreaterThan(200);
	}
});

test("CCAO-F study note exposes its domain-filtered practice quiz", async ({ page }) => {
	await page.goto(`${BASE_PATH}/study/ccao-f/prompt-design-and-task-decomposition/`);

	await expect(
		page.getByRole("heading", { name: "Prompt Design and Task Decomposition" }),
	).toBeVisible();
	await expect(page.locator(".studyPracticeCta a")).toHaveAttribute(
		"href",
		/\/certifications\/ccao-f\/\?mode=practice&domain=D1#session/,
	);
});

test("CCDV-F runtime note exposes an accessible diagram and active-recall exercise", async ({
	page,
}) => {
	await page.goto(`${BASE_PATH}/study/ccdv-f/agent-sdk-and-deployment-choices/`);

	const diagram = page.locator(".learningDiagram").first();
	const openButton = diagram.getByRole("button", { name: /ampliar diagrama/i });
	await expect(openButton).toBeVisible();
	await expect(diagram.getByRole("img").first()).toHaveAttribute(
		"alt",
		/La primera pregunta es quién debe controlar el bucle/i,
	);
	await expect(diagram.getByRole("link", { name: "Claude Managed Agents overview" })).toBeVisible();

	const dialog = page.getByRole("dialog", { name: /diagrama ampliado/i });
	await openButton.click();
	await expect(dialog).toBeVisible();
	const closeButton = dialog.getByRole("button", { name: /cerrar ampliación/i });
	await expect(closeButton).toBeVisible();
	await closeButton.click();
	await expect(dialog).not.toBeVisible();

	await openButton.click();
	await page.keyboard.press("Escape");
	await expect(dialog).not.toBeVisible();

	const exercise = page.locator(".learningDiagramExercise").first();
	await expect(exercise.getByText(/revelar respuesta/i)).toBeVisible();
	await expect(
		exercise.getByText(/Messages API con un bucle propio da al equipo control directo/i),
	).not.toBeVisible();
	await exercise.getByText(/revelar respuesta/i).click();
	await expect(
		exercise.getByText(/Messages API con un bucle propio da al equipo control directo/i),
	).toBeVisible();
});

test("keeps diagram styles and dialog code off study notes without diagrams", async ({ page }) => {
	await page.goto("/practice-lab/study/ccdv-f/agent-architecture-design-workshop/");

	const hasDiagramStyles = await page.evaluate(() =>
		Array.from(document.styleSheets).some((styleSheet) => {
			try {
				return Array.from(styleSheet.cssRules).some((rule) =>
					rule.cssText.includes(".learningDiagram"),
				);
			} catch {
				return false;
			}
		}),
	);
	expect(hasDiagramStyles).toBe(false);

	const scriptSources = await page
		.locator("script[src]")
		.evaluateAll((scripts) =>
			scripts
				.map((script) => script.getAttribute("src"))
				.filter((src): src is string => src !== null),
		);
	const loadedScripts = await Promise.all(
		scriptSources.map(async (src) => {
			const response = await page.request.get(new URL(src, page.url()).toString());
			return response.text();
		}),
	);
	expect(loadedScripts.join("\n")).not.toContain("data-learning-diagram-open");
});

test("diagram images follow the system theme and the manual theme override", async ({ page }) => {
	await page.emulateMedia({ colorScheme: "light" });
	await page.addInitScript(() => localStorage.removeItem("practice-lab-theme"));
	await page.goto(`${BASE_PATH}/study/ccdv-f/agent-sdk-and-deployment-choices/`);
	await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute("content", "light dark");

	const lightImage = page.locator(".learningDiagramImage--light").first();
	const darkImage = page.locator(".learningDiagramImage--dark").first();
	await lightImage.scrollIntoViewIfNeeded();
	await expect
		.poll(() => lightImage.evaluate((image: HTMLImageElement) => image.naturalWidth))
		.toBeGreaterThan(0);
	await expect(lightImage).toBeVisible();
	await expect(darkImage).not.toBeVisible();

	await page.getByRole("button", { name: /theme: toggle/i }).click();
	await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute("content", "dark");
	await expect(darkImage).toBeVisible();
	await expect(lightImage).not.toBeVisible();
});

test("dark system preference renders the dark SVG and manual light mode can override it", async ({
	page,
}) => {
	await page.emulateMedia({ colorScheme: "dark" });
	await page.addInitScript(() => localStorage.removeItem("practice-lab-theme"));
	await page.goto(`${BASE_PATH}/study/ccdv-f/agent-sdk-and-deployment-choices/`);
	await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute("content", "light dark");

	const lightImage = page.locator(".learningDiagramImage--light").first();
	const darkImage = page.locator(".learningDiagramImage--dark").first();
	await darkImage.scrollIntoViewIfNeeded();
	await expect
		.poll(() => darkImage.evaluate((image: HTMLImageElement) => image.naturalWidth))
		.toBeGreaterThan(0);
	await expect(darkImage).toBeVisible();
	await expect(lightImage).not.toBeVisible();

	await page.getByRole("button", { name: /theme: toggle/i }).click();
	await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute("content", "light");
	await expect
		.poll(() => lightImage.evaluate((image: HTMLImageElement) => image.naturalWidth))
		.toBeGreaterThan(0);
	await expect(lightImage).toBeVisible();
	await expect(darkImage).not.toBeVisible();
});

test("learning diagram and modal fit a narrow viewport", async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 812 });
	await page.goto(`${BASE_PATH}/study/ccdv-f/agent-sdk-and-deployment-choices/`);

	const diagram = page.locator(".learningDiagram").first();
	const lightImage = diagram.locator(".learningDiagramImage--light").first();
	await lightImage.scrollIntoViewIfNeeded();
	await expect
		.poll(() => lightImage.evaluate((image: HTMLImageElement) => image.naturalWidth))
		.toBeGreaterThan(0);

	const diagramBox = await diagram.boundingBox();
	expect(diagramBox).not.toBeNull();
	if (!diagramBox) throw new Error("The learning diagram has no rendered bounds.");
	expect(diagramBox.x).toBeGreaterThanOrEqual(0);
	expect(diagramBox.x + diagramBox.width).toBeLessThanOrEqual(375);

	await diagram.getByRole("button", { name: /ampliar diagrama/i }).click();
	const dialog = page.getByRole("dialog", { name: /diagrama ampliado/i });
	await expect(dialog).toBeVisible();
	const diagramCanvas = dialog.getByRole("link", {
		name: /abrir el SVG original/i,
	});
	await expect(diagramCanvas).toBeVisible();
	await expect
		.poll(() =>
			diagramCanvas.evaluate((element: HTMLElement) => element.scrollWidth - element.clientWidth),
		)
		.toBeGreaterThan(0);
	const dialogBox = await dialog.boundingBox();
	expect(dialogBox).not.toBeNull();
	if (!dialogBox) throw new Error("The learning diagram dialog has no rendered bounds.");
	expect(dialogBox.width).toBeLessThanOrEqual(375);
	expect(dialogBox.height).toBeLessThanOrEqual(812);
});

test("CCDV-P study note exposes its domain-filtered practice quiz", async ({ page }) => {
	await page.goto(`${BASE_PATH}/study/ccdv-p/architecture-and-orchestration/`);

	await expect(
		page.getByRole("heading", { name: "Advanced Agent Architecture and Orchestration" }),
	).toBeVisible();
	await expect(page.locator(".studyPracticeCta a")).toHaveAttribute(
		"href",
		/\/certifications\/ccdv-p\/\?mode=practice&domain=D1#session/,
	);
});
