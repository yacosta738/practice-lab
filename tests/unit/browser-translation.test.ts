import { describe, expect, it, vi } from "vitest";
import {
	browserTranslator,
	splitTranslationText,
	translateStudyText,
} from "../../src/lib/translation/browser-translator";

describe("browser translation", () => {
	it("requires an actual translator capability", () => {
		expect(browserTranslator({})).toBeUndefined();
		expect(browserTranslator({ Translator: { availability: () => "available" } })).toBeUndefined();
	});

	it("splits long prose without damaging Unicode or losing text", () => {
		const text = `${"a".repeat(999)}😀 ${"next word ".repeat(200)}`;
		const chunks = splitTranslationText(text);
		expect(chunks.join("")).toBe(text);
		expect(chunks.every((chunk) => chunk.length <= 1_000)).toBe(true);
		expect(chunks.some((chunk) => chunk.includes("😀"))).toBe(true);
	});

	it("preserves whitespace and backtick code and translates only prose", async () => {
		const translate = vi.fn(async (value: string) => value.toUpperCase());
		await expect(translateStudyText("  Run `cargo test` now.\n", translate)).resolves.toBe(
			"  RUN `cargo test` NOW.\n",
		);
		expect(translate.mock.calls.map(([text]) => text)).toEqual(["Run", "now."]);
	});

	it("does not accept an empty result as translated text", async () => {
		await expect(translateStudyText("Keep this", async () => "  ")).rejects.toThrow(
			"Empty translation",
		);
	});
});
