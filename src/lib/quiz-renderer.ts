import { safeSourceUrl } from "./progress/safe-source-url";

type SanitizerConstructor = new (options: { dataAttributes: boolean }) => unknown;

type SetHTMLCapableElement = HTMLElement & {
	setHTML?: (html: string, options: { sanitizer: unknown }) => void;
};

/**
 * Human-facing question ID for the question footer.
 *
 * Most banks store bare IDs (`D1-001`, `CPQ-ccarp-1.1`), so the
 * certification subtitle is prefixed for context (`CCDV-F-D1-001`).
 * IDs that already carry the subtitle (the CCAR-P diagnostics,
 * `CCAR-P-DIAG-011`) are shown as stored instead of doubling the prefix.
 * This is display-only: stored IDs, progress keys, and feedback targets
 * keep using the raw question ID.
 */
export function displayQuestionId(subtitle: string, questionId: string): string {
	return questionId.startsWith(`${subtitle}-`) ? questionId : `${subtitle}-${questionId}`;
}

export interface QuizRenderOptions {
	focusTarget?: string;
	onNavigatorToggle?: (expanded: boolean) => void;
}

export function renderQuizContent(
	app: HTMLElement,
	content: string,
	{ focusTarget, onNavigatorToggle }: QuizRenderOptions = {},
): void {
	const element = app as SetHTMLCapableElement;
	const sanitizerConstructor = (
		globalThis as typeof globalThis & { Sanitizer?: SanitizerConstructor }
	).Sanitizer;

	if (typeof element.setHTML === "function" && sanitizerConstructor) {
		try {
			element.setHTML(content, {
				sanitizer: new sanitizerConstructor({ dataAttributes: true }),
			});
		} catch {
			app.innerHTML = content;
		}
	} else {
		app.innerHTML = content;
	}
	for (const link of app.querySelectorAll<HTMLAnchorElement>("a[data-source-link]")) {
		const sourceUrl = safeSourceUrl(link.getAttribute("href") ?? "");
		if (sourceUrl) {
			link.href = sourceUrl;
		} else {
			link.removeAttribute("href");
			link.removeAttribute("target");
			link.removeAttribute("rel");
		}
	}

	if (focusTarget) {
		const target = app.querySelector<HTMLElement>(`[data-focus-target="${focusTarget}"]`);
		target?.focus();
	}

	const navigator = app.querySelector<HTMLDetailsElement>("details.examNavigator");
	if (navigator && onNavigatorToggle) {
		navigator.addEventListener("toggle", () => onNavigatorToggle(navigator.open));
	}
}

export function setQuizFocusMode(documentRef: Document, active: boolean): void {
	const shell = documentRef.querySelector<HTMLElement>(".pl-shell");
	shell?.setAttribute("data-exam-focus", active ? "true" : "false");
}

export function delegateQuizActions(
	app: HTMLElement,
	handler: (event: MouseEvent, element: HTMLElement) => unknown,
): () => void {
	const onClick = (event: MouseEvent) => {
		if (!(event.target instanceof Element)) return;
		const element = event.target.closest<HTMLElement>("[data-action]");
		if (!element || !app.contains(element)) return;
		void handler(event, element);
	};

	app.addEventListener("click", onClick);
	return () => app.removeEventListener("click", onClick);
}
