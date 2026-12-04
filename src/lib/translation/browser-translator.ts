export type Availability = "unavailable" | "downloadable" | "downloading" | "available";

export interface LanguagePair {
	sourceLanguage: string;
	targetLanguage: string;
}

export interface BrowserTranslation {
	translate(text: string, options?: { signal?: AbortSignal }): Promise<string>;
	destroy(): void;
}

export interface BrowserTranslator {
	availability(pair: LanguagePair): Promise<Availability>;
	create(
		options: LanguagePair & { signal: AbortSignal; monitor: (target: EventTarget) => void },
	): Promise<BrowserTranslation>;
}

/** Detect the API shape, not the browser brand. Pair support is checked separately. */
export function browserTranslator(scope: { Translator?: unknown }): BrowserTranslator | undefined {
	const api = scope.Translator as Partial<BrowserTranslator> | undefined;
	return typeof api?.availability === "function" && typeof api.create === "function"
		? (api as BrowserTranslator)
		: undefined;
}

const CHUNK_SIZE = 1_000;

/** Use bounded inputs, preferring whitespace and never splitting a Unicode surrogate pair. */
export function splitTranslationText(text: string): string[] {
	const chunks: string[] = [];
	let remaining = text;
	while (remaining.length > CHUNK_SIZE) {
		const window = remaining.slice(0, CHUNK_SIZE);
		const whitespace = window.search(/\s\S*$/);
		const split =
			whitespace > CHUNK_SIZE / 2
				? whitespace + 1
				: /[\uD800-\uDBFF]$/.test(window)
					? CHUNK_SIZE - 1
					: CHUNK_SIZE;
		chunks.push(remaining.slice(0, split));
		remaining = remaining.slice(split);
	}
	if (remaining) chunks.push(remaining);
	return chunks;
}

/** Preserve whitespace and raw Markdown code spans in otherwise plain quiz text. */
export async function translateStudyText(
	text: string,
	translate: (prose: string) => Promise<string>,
): Promise<string> {
	const result: string[] = [];
	const pieces = text.split(/(`+[^`]+`+)/g);
	for (const [index, piece] of pieces.entries()) {
		if (index % 2 === 1) {
			result.push(piece);
			continue;
		}
		for (const chunk of splitTranslationText(piece)) {
			const trimmed = chunk.trim();
			if (!trimmed) {
				result.push(chunk);
				continue;
			}
			const translated = (await translate(trimmed)).trim();
			if (!translated) throw new Error("Empty translation");
			const start = chunk.indexOf(trimmed);
			result.push(chunk.slice(0, start), translated, chunk.slice(start + trimmed.length));
		}
	}
	return result.join("");
}
