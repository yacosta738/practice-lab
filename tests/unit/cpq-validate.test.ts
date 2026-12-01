import { describe, expect, it } from "vitest";
import {
	validateExamCatalog,
	validateExamQuestions,
	validateSnapshotCatalog,
} from "../../scripts/lib/cpq-validate.mjs";

// ---------------------------------------------------------------------------
// validateExamQuestions
// ---------------------------------------------------------------------------

const baseExam = {
	code: "CCAR-P",
	domains: ["Solution Design & Architecture"],
	questions: [
		{
			id: "1.1",
			domain: "Solution Design & Architecture",
			text: "Which option is correct?",
			options: [
				{ id: "A", text: "First" },
				{ id: "B", text: "Second" },
			],
			answer: ["A"],
			rationale: "Because…",
			whyNot: "B is wrong because…",
			selectCount: 1,
		},
	],
};

const supportedCatalog = [
	{ id: "ccaof", code: "CCAO-F" },
	{ id: "ccdvf", code: "CCDV-F" },
	{ id: "ccarp", code: "CCAR-P" },
	{ id: "ccarf", code: "CCAR-F" },
];

const supportedSnapshot = {
	banks: Object.fromEntries(supportedCatalog.map(({ id, code }) => [id, { code }])),
};

describe("validateExamCatalog", () => {
	it("accepts the complete supported exam catalog", () => {
		expect(validateExamCatalog(supportedCatalog)).toEqual([]);
	});

	it.each([
		{
			name: "an unsupported exam ID",
			catalog: [...supportedCatalog, { id: "ccarx", code: "CCAR-X" }],
		},
		{
			name: "an unsupported exam code",
			catalog: supportedCatalog.map((exam) =>
				exam.id === "ccarf" ? { ...exam, code: `CCAR-F${String.fromCharCode(10)}*/` } : exam,
			),
		},
		{
			name: "a code that does not match its exam ID",
			catalog: supportedCatalog.map((exam) =>
				exam.id === "ccarf" ? { ...exam, code: "CCAR-P" } : exam,
			),
		},
		{
			name: "a duplicate exam ID",
			catalog: [...supportedCatalog, { id: "ccarf", code: "CCAR-F" }],
		},
		{
			name: "a duplicate exam code",
			catalog: supportedCatalog.map((exam) =>
				exam.id === "ccarf" ? { ...exam, code: "CCAR-P" } : exam,
			),
		},
		{
			name: "a missing supported exam",
			catalog: supportedCatalog.slice(0, -1),
		},
	])("rejects $name", ({ catalog }) => {
		expect(validateExamCatalog(catalog)).not.toEqual([]);
	});
});

describe("validateSnapshotCatalog", () => {
	it("accepts snapshot banks with the exact supported IDs and codes", () => {
		expect(validateSnapshotCatalog(supportedSnapshot)).toEqual([]);
	});

	it.each([
		{
			name: "an unexpected bank ID",
			snapshot: {
				banks: { ...supportedSnapshot.banks, "ccar-x": { code: "CCAR-X" } },
			},
		},
		{
			name: "a code that does not match its bank ID",
			snapshot: {
				banks: { ...supportedSnapshot.banks, ccarf: { code: "CCAR-P" } },
			},
		},
		{
			name: "duplicate bank codes",
			snapshot: {
				banks: { ...supportedSnapshot.banks, ccarf: { code: "CCAR-P" } },
			},
		},
		{
			name: "a missing supported bank",
			snapshot: {
				banks: Object.fromEntries(Object.entries(supportedSnapshot.banks).slice(0, -1)),
			},
		},
	])("rejects $name", ({ snapshot }) => {
		expect(validateSnapshotCatalog(snapshot)).not.toEqual([]);
	});
});

describe("validateExamQuestions", () => {
	it("accepts a well-formed exam", () => {
		expect(validateExamQuestions(baseExam)).toEqual([]);
	});

	it("rejects a question whose domain is not declared by the exam", () => {
		// An undeclared domain used to reach normalization, which invented a
		// domain id absent from the certification config and broke the quiz UI.
		const errors = validateExamQuestions({
			...baseExam,
			questions: [{ ...baseExam.questions[0], domain: "Brand New Domain" }],
		});
		expect(errors.join(" ")).toMatch(/domain "Brand New Domain" is not declared/i);
	});

	it("rejects an empty answer letter", () => {
		const errors = validateExamQuestions({
			...baseExam,
			questions: [{ ...baseExam.questions[0], answer: [""] }],
		});
		expect(errors.join(" ")).toMatch(/answer letter ""/i);
	});

	it("rejects an answer letter outside A–E", () => {
		const errors = validateExamQuestions({
			...baseExam,
			questions: [{ ...baseExam.questions[0], answer: ["Z"] }],
		});
		expect(errors.join(" ")).toMatch(/answer letter "Z"/i);
	});

	it("rejects an answer letter outside the option range", () => {
		const errors = validateExamQuestions({
			...baseExam,
			questions: [{ ...baseExam.questions[0], answer: ["C"] }],
		});
		expect(errors.join(" ")).toMatch(/out of range/i);
	});

	it("reports a missing answer", () => {
		const errors = validateExamQuestions({
			...baseExam,
			questions: [{ ...baseExam.questions[0], answer: [] }],
		});
		expect(errors.join(" ")).toMatch(/missing answer/i);
	});

	it("reports a missing selectCount", () => {
		const errors = validateExamQuestions({
			...baseExam,
			questions: [{ ...baseExam.questions[0], selectCount: 0 }],
		});
		expect(errors.join(" ")).toMatch(/missing selectCount/i);
	});
	it.each([
		{ answer: ["A"], selectCount: 2 },
		{ answer: ["A", "B"], selectCount: 1 },
	])("rejects an answer count mismatch: %o", (change) => {
		expect(
			validateExamQuestions({ ...baseExam, questions: [{ ...baseExam.questions[0], ...change }] }),
		).toEqual([
			`CCAR-P[0]: answer length ${change.answer.length} differs from selectCount ${change.selectCount}`,
		]);
	});

	it("accepts matching multi-select counts", () => {
		expect(
			validateExamQuestions({
				...baseExam,
				questions: [{ ...baseExam.questions[0], answer: ["A", "B"], selectCount: 2 }],
			}),
		).toEqual([]);
	});
});
