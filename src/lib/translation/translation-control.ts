import {
	type BrowserTranslation,
	browserTranslator,
	type LanguagePair,
	translateStudyText,
} from "./browser-translator";

const EXCLUDED = "pre, code, kbd, samp, var, svg, math, script, style, textarea, [translate=no]";
const CACHE_LIMIT = 256;

interface TextSnapshot {
	node: Text;
	text: string;
}

function readText(root: HTMLElement): TextSnapshot[] {
	const documentRef = root.ownerDocument;
	const walker = documentRef.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
		acceptNode(node) {
			return node.textContent?.trim() && !node.parentElement?.closest(EXCLUDED)
				? NodeFilter.FILTER_ACCEPT
				: NodeFilter.FILTER_REJECT;
		},
	});
	const text: TextSnapshot[] = [];
	for (let node = walker.nextNode(); node; node = walker.nextNode()) {
		text.push({ node: node as Text, text: node.textContent ?? "" });
	}
	return text;
}

/** Enhance rendered text without changing question data, scores, or the source Markdown. */
export async function mountTranslationControl(control: HTMLElement): Promise<void> {
	const api = browserTranslator(globalThis as { Translator?: unknown });
	const { translationTarget, sourceLanguage, targetLanguage, translationSelector } =
		control.dataset;
	if (!api || !translationTarget || !sourceLanguage || !targetLanguage) return;
	const scope = control.ownerDocument.getElementById(translationTarget);
	const button = control.querySelector<HTMLButtonElement>("button");
	const status = control.querySelector<HTMLElement>("[data-translation-status]");
	if (!scope || !button || !status) return;
	const pair: LanguagePair = { sourceLanguage, targetLanguage };

	try {
		const availability = await api.availability(pair);
		if (!["available", "downloadable", "downloading"].includes(availability)) return;
	} catch {
		return;
	}

	const originalLabel = button.textContent?.trim() || "Translate";
	const currentRoots = () =>
		translationSelector ? [...scope.querySelectorAll<HTMLElement>(translationSelector)] : [scope];
	let active = false;
	let session: BrowserTranslation | undefined;
	let sessionSetup: AbortController | undefined;
	let render: AbortController | undefined;
	let originals: Array<{
		root: HTMLElement;
		language: string | null;
		snapshots: TextSnapshot[];
	}> = [];
	const cache = new Map<string, string>();

	function restore(): void {
		for (const { root, language, snapshots } of originals) {
			for (const { node, text } of snapshots) node.data = text;
			if (language === null) root.removeAttribute("lang");
			else root.setAttribute("lang", language);
		}
		originals = [];
	}

	const stop = (message = ""): void => {
		active = false;
		render?.abort();
		sessionSetup?.abort();
		restore();
		button.textContent = originalLabel;
		status.textContent = message;
	};

	const translateCurrent = async (): Promise<void> => {
		render?.abort();
		const operation = new AbortController();
		render = operation;
		const roots = currentRoots();
		control.hidden = roots.length === 0;
		restore();
		if (!active || !session || roots.length === 0) return;
		const translator = session;
		const translate = async (text: string) => {
			operation.signal.throwIfAborted();
			const cached = cache.get(text);
			if (cached !== undefined) return cached;
			const result = await translator.translate(text, { signal: operation.signal });
			operation.signal.throwIfAborted();
			if (result.trim()) {
				if (cache.size >= CACHE_LIMIT) {
					const oldest = cache.keys().next().value;
					if (oldest !== undefined) cache.delete(oldest);
				}
				cache.set(text, result);
			}
			return result;
		};

		status.textContent = "Translating on this device…";
		try {
			const ready = [];
			for (const root of roots) {
				const snapshots = readText(root);
				const translated = [];
				for (const { text } of snapshots) {
					translated.push(await translateStudyText(text, translate));
				}
				ready.push({ root, language: root.getAttribute("lang"), snapshots, translated });
			}
			if (
				operation.signal.aborted ||
				ready.some(({ root }) => root !== scope && !scope.contains(root))
			)
				return;
			originals = ready;
			for (const { root, snapshots, translated } of ready) {
				root.lang = pair.targetLanguage;
				for (const [index, { node, text }] of snapshots.entries()) {
					node.data = translated[index] ?? text;
				}
			}
			status.textContent = "Machine translation. The original is available at any time.";
		} catch {
			if (!operation.signal.aborted) {
				stop("Translation could not finish. Original text is shown. Try again if you like.");
			}
		}
	};

	const observer = translationSelector
		? new MutationObserver(() => void translateCurrent())
		: undefined;
	observer?.observe(scope, { childList: true });
	void translateCurrent();

	button.addEventListener("click", async () => {
		if (active) {
			stop();
			return;
		}
		active = true;
		button.textContent = "Show original";
		if (!session) {
			const setup = new AbortController();
			sessionSetup = setup;
			status.textContent = "Preparing on-device translation…";
			try {
				// Call create in the click's user-activation context, before awaiting anything.
				const created = await api.create({
					...pair,
					signal: setup.signal,
					monitor(monitor) {
						monitor.addEventListener("downloadprogress", (event) => {
							if (setup.signal.aborted || sessionSetup !== setup) return;
							const { loaded } = event as ProgressEvent;
							status.textContent = `Downloading translation pack… ${Math.round(loaded * 100)}%`;
						});
					},
				});
				if (setup.signal.aborted) {
					created.destroy();
					return;
				}
				session = created;
			} catch {
				if (!setup.signal.aborted) {
					stop("Translation unavailable. Original text is shown.");
				}
				return;
			} finally {
				if (sessionSetup === setup) sessionSetup = undefined;
			}
		}
		await translateCurrent();
	});

	window.addEventListener("pagehide", (event) => {
		if (event.persisted) return;
		observer?.disconnect();
		render?.abort();
		sessionSetup?.abort();
		session?.destroy();
	});
}
