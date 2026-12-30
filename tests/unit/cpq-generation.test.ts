import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { generateCpqBanks } from "../../scripts/lib/cpq-generator.mjs";

const tempDirectories: string[] = [];
const EXAMS = [
	{ id: "ccaof", code: "CCAO-F" },
	{ id: "ccdvf", code: "CCDV-F" },
	{ id: "ccarp", code: "CCAR-P" },
	{ id: "ccarf", code: "CCAR-F" },
];

function createTempDirectory() {
	const directory = mkdtempSync(join(tmpdir(), "cpq-generator-test-"));
	tempDirectories.push(directory);
	return directory;
}

type SnapshotBank = {
	code: string;
	domains: string[];
	domainMap: Record<string, string>;
	blueprint: Record<string, number>;
	totalQuestions: number;
	questions: Array<Record<string, unknown>>;
};

function createSnapshot(): {
	version: number;
	source: { label: string };
	banks: Record<string, SnapshotBank>;
} {
	return {
		version: 1,
		source: { label: "*/\n// injected snapshot metadata" },
		banks: Object.fromEntries(
			EXAMS.map(({ id, code }) => [
				id,
				{
					code,
					domains: ["Domain"],
					domainMap: { Domain: "D1" },
					blueprint: { Domain: 1 },
					totalQuestions: 1,
					questions: [
						{
							id: `question-${id}`,
							domain: "D1",
							question: "A question?",
							options: ["Yes", "No"],
							correctAnswers: [0, 1],
							selectCount: 2,
							explanation: "A reason.",
							source: { label: "Fixture source", url: "https://example.test/" },
						},
					],
				},
			]),
		),
	};
}

afterEach(() => {
	for (const directory of tempDirectories.splice(0)) {
		rmSync(directory, { recursive: true, force: true });
	}
});

describe("generateCpqBanks", () => {
	it("rejects duplicate bank IDs in serialized snapshots before creating output", () => {
		const root = createTempDirectory();
		const output = join(root, "generated");
		const snapshot = `{
			"banks": {
				"ccaof": { "code": "CCAO-F" },
				"ccdvf": { "code": "CCDV-F" },
				"ccarp": { "code": "CCAR-P" },
				"ccarf": { "code": "CCAR-F" },
				"ccaof": { "code": "CCAO-F" }
			}
		}`;

		expect(() => generateCpqBanks(snapshot, output, { format: false })).toThrow(
			/duplicate.*ccaof/i,
		);
		expect(existsSync(output)).toBe(false);
	});

	it.each([
		{
			name: "a duplicate exam code",
			mutate(snapshot: ReturnType<typeof createSnapshot>) {
				snapshot.banks.ccarf.code = "CCAR-P";
			},
		},
		{
			name: "an unexpected bank ID",
			mutate(snapshot: ReturnType<typeof createSnapshot>) {
				snapshot.banks["ccar-x"] = snapshot.banks.ccarf;
			},
		},
	])("rejects $name before creating any generated output", ({ mutate }) => {
		const root = createTempDirectory();
		const output = join(root, "generated");
		const snapshot = createSnapshot();
		mutate(snapshot);

		expect(() => generateCpqBanks(snapshot, output, { format: false })).toThrow(/catalog|code|ID/i);
		expect(existsSync(output)).toBe(false);
	});

	it.each([
		{
			name: "a code-like selectCount string",
			mutate(snapshot: ReturnType<typeof createSnapshot>) {
				Object.assign(snapshot.banks.ccaof.questions[0], { selectCount: "1, marker: true" });
			},
		},
		{
			name: "a non-numeric selectCount",
			mutate(snapshot: ReturnType<typeof createSnapshot>) {
				Object.assign(snapshot.banks.ccaof.questions[0], { selectCount: Number.NaN });
			},
		},
		{
			name: "a selectCount larger than its options list",
			mutate(snapshot: ReturnType<typeof createSnapshot>) {
				Object.assign(snapshot.banks.ccaof.questions[0], { selectCount: 3 });
			},
		},
		{
			name: "a code-like blueprint count",
			mutate(snapshot: ReturnType<typeof createSnapshot>) {
				Object.assign(snapshot.banks.ccaof.blueprint, { Domain: "1, marker: true" });
			},
		},
		{
			name: "a non-numeric blueprint count",
			mutate(snapshot: ReturnType<typeof createSnapshot>) {
				Object.assign(snapshot.banks.ccaof.blueprint, { Domain: Number.NaN });
			},
		},
		{
			name: "a blueprint count above the exam limit",
			mutate(snapshot: ReturnType<typeof createSnapshot>) {
				Object.assign(snapshot.banks.ccaof.blueprint, { Domain: 51 });
			},
		},
		{
			name: "a malformed domain-map ID",
			mutate(snapshot: ReturnType<typeof createSnapshot>) {
				Object.assign(snapshot.banks.ccaof.domainMap, { Domain: "D1: marker" });
			},
		},
		{
			name: "a non-string domain-map ID",
			mutate(snapshot: ReturnType<typeof createSnapshot>) {
				Object.assign(snapshot.banks.ccaof.domainMap, { Domain: 1 });
			},
		},
	])("rejects $name before creating any generated output", ({ mutate }) => {
		const root = createTempDirectory();
		const output = join(root, "generated");
		const snapshot = createSnapshot();
		mutate(snapshot);

		let error: unknown;
		try {
			generateCpqBanks(snapshot, output, { format: false });
		} catch (caught) {
			error = caught;
		}

		expect({ rejected: error instanceof Error, outputCreated: existsSync(output) }).toEqual({
			rejected: true,
			outputCreated: false,
		});
	});

	it("generates valid banks without copying snapshot metadata into comments", () => {
		const root = createTempDirectory();
		const output = join(root, "generated");
		const snapshot = createSnapshot();

		const generatedPaths = generateCpqBanks(snapshot, output, { format: false });
		const generatedFiles = generatedPaths.map((path) => readFileSync(path, "utf-8"));
		const generatedTsFiles = readdirSync(output, { recursive: true }).filter(
			(path): path is string => typeof path === "string" && path.endsWith(".ts"),
		);

		expect(generatedPaths).toHaveLength(7);
		expect(generatedTsFiles).toHaveLength(7);
		// CCAR-P regeneration replaces only the CPQ slice and config; the
		// hand-maintained wrapper and diagnostic questions must survive.
		expect(generatedPaths).toContain(join(output, "ccar-p", "cpq", "questions.ts"));
		expect(generatedPaths).toContain(join(output, "ccar-p", "config.ts"));
		expect(generatedPaths).not.toContain(join(output, "ccar-p", "questions.ts"));
		expect(generatedPaths).not.toContain(join(output, "ccar-p", "diagnostic-questions.ts"));
		expect(generatedFiles.join("\n")).not.toContain("injected snapshot metadata");
		expect(generatedFiles.join("\n")).not.toContain("// Source:");
		expect(generatedFiles.join("\n")).toContain('question: "A question?"');
		expect(generatedFiles.join("\n")).toContain("selectCount: 2,");
	});

	it("refuses to regenerate CCAR-P when the snapshot domain map relabels diagnostic domain IDs", () => {
		const root = createTempDirectory();
		const output = join(root, "generated");
		const snapshot = createSnapshot();
		// Simulate a snapshot scraped with order-based IDs after an upstream
		// domain reorder: canonical names, swapped IDs.
		snapshot.banks.ccarp.domains = [
			"Claude Models, Prompting & Context Engineering",
			"Solution Design & Architecture",
		];
		snapshot.banks.ccarp.domainMap = {
			"Claude Models, Prompting & Context Engineering": "D1",
			"Solution Design & Architecture": "D2",
		};
		snapshot.banks.ccarp.blueprint = {
			"Claude Models, Prompting & Context Engineering": 1,
		};

		expect(() => generateCpqBanks(snapshot, output, { format: false })).toThrow(
			/CCAR-P domain .* hard-code/,
		);
	});
});
