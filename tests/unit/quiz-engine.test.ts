import { describe, expect, it, vi } from "vitest";
import { questions as ccaoQuestions } from "../../src/certifications/ccao-f/questions";
import { questions as ccarfQuestions } from "../../src/certifications/ccar-f/questions";
import { questions as ccarpQuestions } from "../../src/certifications/ccar-p/questions";
import { questions as ccdvfCpqQuestions } from "../../src/certifications/ccdv-f/cpq/questions";
import { questions as ccdvfQuestions } from "../../src/certifications/ccdv-f/questions";
import { questions as ccdvpQuestions } from "../../src/certifications/ccdv-p/questions";
import {
	buildShuffledOptions,
	calculateHomeStats,
	calculateResults,
	createSession,
	formatTime,
	getQuestionOptions,
	getQuestionWhyNot,
	getStorageKey,
	getWeakCount,
	hasAnswered,
	isAnswerCorrect,
	isAnswerCorrectWithShuffle,
	isExamExpired,
	percent,
	restoreSession,
	shuffle,
	shuffleQuestionOptions,
	updateStats,
} from "../../src/lib/quiz-engine";
import type {
	CertificationConfig,
	Question,
	QuestionStats,
	ShuffledQuestionOptions,
} from "../../src/lib/quiz-types";

function shuffledOptionsInOrder(question: Question, order: number[]): ShuffledQuestionOptions {
	return {
		options: order.map((index) => {
			const option = question.options[index];
			if (option === undefined) throw new Error(`Option ${index} is missing from ${question.id}.`);
			return option;
		}),
		correctAnswers: question.correctAnswers.map((index) => order.indexOf(index)),
		optionIds: order.map((index) => `${question.id}:option:${index}`),
	};
}

function question(id: string, domain = "domain-a"): Question {
	return {
		id,
		domain,
		topic: "Topic",
		question: `Question ${id}?`,
		options: ["A", "B", "C"],
		correctAnswers: [0],
		explanation: "Because.",
		source: { label: "Docs", url: "https://example.com" },
	};
}

const config: CertificationConfig = {
	slug: "ccdv-f",
	title: "Certified",
	subtitle: "Cert",
	description: "Description",
	theme: { brand: "#000", brand2: "#111", brandSoft: "#222" },
	domains: {
		"domain-a": { id: "domain-a", name: "Domain A", weight: 60 },
		"domain-b": { id: "domain-b", name: "Domain B", weight: 40 },
	},
	examBlueprint: { "domain-a": 2, "domain-b": 1 },
	totalQuestions: 3,
};

const questions: Question[] = [
	question("q1", "domain-a"),
	question("q2", "domain-a"),
	question("q3", "domain-a"),
	question("q4", "domain-b"),
	question("q5", "domain-b"),
];

describe("percent", () => {
	it("returns the rounded ratio", () => {
		expect(percent(1, 3)).toBe(33);
		expect(percent(2, 4)).toBe(50);
	});

	it("returns 0 when the total is 0", () => {
		expect(percent(5, 0)).toBe(0);
	});
});

describe("shuffle", () => {
	it("keeps every element exactly once", () => {
		const input = [1, 2, 3, 4, 5];
		const output = shuffle(input);

		expect(output).toHaveLength(input.length);
		expect([...output].sort((a, b) => a - b)).toEqual(input);
	});

	it("does not mutate the input", () => {
		const input = [1, 2, 3];
		shuffle(input);

		expect(input).toEqual([1, 2, 3]);
	});
});

describe("isAnswerCorrect", () => {
	it("requires the same amount of answers as correct options", () => {
		expect(isAnswerCorrect(question("q1"), [0])).toBe(true);
		expect(isAnswerCorrect(question("q1"), [0, 1])).toBe(false);
		expect(isAnswerCorrect(question("q1"), [])).toBe(false);
	});

	it("requires every selected option to be correct", () => {
		const multi = { ...question("q1"), correctAnswers: [0, 2] };

		expect(isAnswerCorrect(multi, [0, 2])).toBe(true);
		expect(isAnswerCorrect(multi, [2, 0])).toBe(true);
		expect(isAnswerCorrect(multi, [0, 1])).toBe(false);
	});
});

describe("createSession", () => {
	it("returns null for practice mode without questions", () => {
		expect(createSession("practice", config, [])).toBeNull();
	});

	it("limits practice mode to the requested amount", () => {
		const session = createSession("practice", config, questions, { amount: 2 });

		expect(session?.ids).toHaveLength(2);
		expect(session?.mode).toBe("practice");
		expect(session?.deadline).toBeNull();
	});

	it("limits practice mode to a single domain", () => {
		const session = createSession("practice", config, questions, { domain: "domain-b" });

		expect(session?.ids).toHaveLength(2);
		expect(session?.ids.every((id) => id === "q4" || id === "q5")).toBe(true);
	});

	it("returns null for an unknown domain", () => {
		const session = createSession("practice", config, questions, { domain: "nope" });

		expect(session).toBeNull();
	});

	it("follows the exam blueprint per domain and sets a deadline", () => {
		const session = createSession("exam", config, questions);

		expect(session?.ids).toHaveLength(3);
		expect(session?.ids.filter((id) => id === "q4" || id === "q5")).toHaveLength(1);
		expect(session?.deadline).not.toBeNull();
		expect(session?.deadline).toBeGreaterThan(Date.now());
	});

	it("returns null for weak mode without weak stats", () => {
		expect(createSession("weak", config, questions)).toBeNull();
	});

	it("returns only questions answered incorrectly for weak mode", () => {
		const weakStats: Record<string, QuestionStats> = {
			q1: { attempts: 1, correct: 0, lastWrong: true },
			q2: { attempts: 1, correct: 1, lastWrong: false },
		};

		const session = createSession("weak", config, questions, { weakStats });

		expect(session?.ids).toEqual(["q1"]);
	});

	it("returns null for weak mode when nothing was answered wrong", () => {
		const weakStats: Record<string, QuestionStats> = {
			q1: { attempts: 1, correct: 1, lastWrong: false },
		};

		expect(createSession("weak", config, questions, { weakStats })).toBeNull();
	});
});

describe("updateStats", () => {
	it("counts an attempt and the correctness", () => {
		const stats = updateStats({}, "q1", true);

		expect(stats.q1).toEqual({ attempts: 1, correct: 1, lastWrong: false });
	});

	it("marks the question as wrong and keeps the previous attempt count", () => {
		const first = updateStats({}, "q1", true);
		const second = updateStats(first, "q1", false);

		expect(second.q1).toEqual({ attempts: 2, correct: 1, lastWrong: true });
	});

	it("updates an existing question record in place", () => {
		const original: Record<string, QuestionStats> = {
			q1: { attempts: 1, correct: 1, lastWrong: false },
		};

		updateStats(original, "q1", false);

		expect(original.q1).toEqual({ attempts: 2, correct: 1, lastWrong: true });
	});
});

describe("calculateResults", () => {
	const session = {
		mode: "practice" as const,
		ids: ["q1", "q2", "q3"],
		currentIndex: 0,
		answers: { q1: [0], q2: [1], q3: [] },
		checked: {},
		flags: [],
		created: 0,
		deadline: null,
		submitted: false,
	};

	it("scores only answered and correct questions", () => {
		const results = calculateResults(session, questions, config.domains);

		expect(results.correctCount).toBe(1);
		expect(results.totalCount).toBe(3);
		expect(results.scorePercent).toBe(33);
		expect(results.missedIds).toEqual(["q2", "q3"]);
	});

	it("breaks the score down per domain", () => {
		const results = calculateResults(session, questions, config.domains);
		const domainA = results.domainBreakdown.find((d) => d.domain === "domain-a");

		expect(domainA?.total).toBe(3);
		expect(domainA?.correct).toBe(1);
		expect(domainA?.percent).toBe(33);
	});
});

describe("calculateHomeStats", () => {
	it("counts attempted, mastered and weak questions", () => {
		const stats: Record<string, QuestionStats> = {
			q1: { attempts: 2, correct: 2, lastWrong: false },
			q2: { attempts: 1, correct: 0, lastWrong: true },
		};

		const home = calculateHomeStats(stats, questions, config.domains);

		expect(home.attempted).toBe(2);
		expect(home.mastered).toBe(1);
		expect(home.weak).toBe(1);
		expect(home.domainCoverage.find((d) => d.domain === "domain-a")?.done).toBe(2);
		expect(home.domainCoverage.find((d) => d.domain === "domain-b")?.done).toBe(0);
	});
});

describe("formatTime", () => {
	it("formats milliseconds as hh:mm:ss", () => {
		expect(formatTime(0)).toBe("00:00:00");
		expect(formatTime(61_000)).toBe("00:01:01");
		expect(formatTime(3_661_000)).toBe("01:01:01");
	});

	it("never returns a negative duration", () => {
		expect(formatTime(-5_000)).toBe("00:00:00");
	});
});

describe("isExamExpired", () => {
	const base = {
		mode: "exam" as const,
		ids: ["q1"],
		currentIndex: 0,
		answers: {},
		checked: {},
		flags: [],
		created: 0,
		deadline: null,
		submitted: false,
	};

	it("is false for practice sessions", () => {
		expect(isExamExpired({ ...base, mode: "practice" })).toBe(false);
	});

	it("is false while the deadline is in the future", () => {
		expect(isExamExpired({ ...base, deadline: Date.now() + 60_000 })).toBe(false);
	});

	it("is true once the deadline passed", () => {
		expect(isExamExpired({ ...base, deadline: Date.now() - 1 })).toBe(true);
	});
});

describe("hasAnswered", () => {
	it("returns true when the question has a non-empty answer array", () => {
		const session = {
			mode: "practice" as const,
			ids: ["q1"],
			currentIndex: 0,
			answers: { q1: [0] },
			checked: {},
			flags: [],
			created: 0,
			deadline: null,
			submitted: false,
		};

		expect(hasAnswered(session, "q1")).toBe(true);
	});

	it("returns false when the answer array is empty", () => {
		const session = {
			mode: "practice" as const,
			ids: ["q1"],
			currentIndex: 0,
			answers: { q1: [] },
			checked: {},
			flags: [],
			created: 0,
			deadline: null,
			submitted: false,
		};

		expect(hasAnswered(session, "q1")).toBe(false);
	});

	it("returns false when the question has no answer key", () => {
		const session = {
			mode: "practice" as const,
			ids: ["q1"],
			currentIndex: 0,
			answers: {},
			checked: {},
			flags: [],
			created: 0,
			deadline: null,
			submitted: false,
		};

		expect(hasAnswered(session, "q1")).toBe(false);
	});

	it("returns false when the answer value is not an array", () => {
		const session = {
			mode: "practice" as const,
			ids: ["q1"],
			currentIndex: 0,
			answers: { q1: "not-an-array" as unknown as number[] },
			checked: {},
			flags: [],
			created: 0,
			deadline: null,
			submitted: false,
		};

		expect(hasAnswered(session, "q1")).toBe(false);
	});
});

describe("calculateResults edge cases", () => {
	it("returns 100% when all answers are correct", () => {
		const session = {
			mode: "practice" as const,
			ids: ["q1", "q2"],
			currentIndex: 0,
			answers: { q1: [0], q2: [0] },
			checked: {},
			flags: [],
			created: 0,
			deadline: null,
			submitted: false,
		};

		const results = calculateResults(session, questions, config.domains);

		expect(results.correctCount).toBe(2);
		expect(results.totalCount).toBe(2);
		expect(results.scorePercent).toBe(100);
		expect(results.missedIds).toEqual([]);
	});

	it("returns 0% when no answers are correct", () => {
		const session = {
			mode: "practice" as const,
			ids: ["q1", "q2"],
			currentIndex: 0,
			answers: { q1: [1], q2: [2] },
			checked: {},
			flags: [],
			created: 0,
			deadline: null,
			submitted: false,
		};

		const results = calculateResults(session, questions, config.domains);

		expect(results.correctCount).toBe(0);
		expect(results.scorePercent).toBe(0);
		expect(results.missedIds).toEqual(["q1", "q2"]);
	});

	it("includes domainBreakdown only for domains with session questions", () => {
		const session = {
			mode: "practice" as const,
			ids: ["q1"],
			currentIndex: 0,
			answers: { q1: [0] },
			checked: {},
			flags: [],
			created: 0,
			deadline: null,
			submitted: false,
		};

		const results = calculateResults(session, questions, config.domains);

		expect(results.domainBreakdown).toHaveLength(1);
		expect(results.domainBreakdown[0].domain).toBe("domain-a");
	});
});

describe("storage helpers", () => {
	it("derives the storage key from the certification slug", () => {
		expect(getStorageKey("ccdv-f")).toBe("ccdv-f-practice-lab-v2");
	});

	it("counts the questions that still need review", () => {
		const stats: Record<string, QuestionStats> = {
			q1: { attempts: 1, correct: 0, lastWrong: true },
			q2: { attempts: 1, correct: 1, lastWrong: false },
			q3: { attempts: 1, correct: 0, lastWrong: true },
		};

		expect(getWeakCount(stats)).toBe(2);
	});

	it("returns 0 when there are no stats", () => {
		expect(getWeakCount({})).toBe(0);
	});
});

describe("shuffleQuestionOptions", () => {
	it("keeps CPQ-ccarp-3.6 rationale labels tied to option identities", () => {
		const q = ccarpQuestions.find(({ id }) => id === "CPQ-ccarp-3.6");
		expect(q).toBeDefined();
		if (!q) throw new Error("CPQ-ccarp-3.6 is missing from the active question bank.");

		const random = vi
			.spyOn(Math, "random")
			.mockReturnValueOnce(0.6)
			.mockReturnValueOnce(0.5)
			.mockReturnValueOnce(0);
		const shuffled = shuffleQuestionOptions(q);
		random.mockRestore();

		const displayedWhyNot = getQuestionWhyNot(q, shuffled);
		expect(shuffled.optionIds).toEqual([
			`${q.id}:option:3`,
			`${q.id}:option:0`,
			`${q.id}:option:1`,
			`${q.id}:option:2`,
		]);
		expect(displayedWhyNot).toBe(
			"C is dogma, not analysis; D fragments behaviour arbitrarily; A defers a decision the data already supports.",
		);
	});

	it("remaps grouped labels from active CCDV-F CPQ rationales", () => {
		const q = ccdvfCpqQuestions.find(({ id }) => id === "CPQ-ccdvf-1.1");
		expect(q).toBeDefined();
		if (!q) throw new Error("CPQ-ccdvf-1.1 is missing from the active question bank.");

		const shuffled = shuffledOptionsInOrder(q, [3, 0, 1, 2]);

		expect(getQuestionWhyNot(q, shuffled)).toBe(
			"B and A add autonomous planning overhead a fully known process does not need; C adds multi-agent coordination complexity with no distinct specialisations to justify it.",
		);
	});

	it("remaps comma-delimited labels from active CCDV-F CPQ rationales", () => {
		const q = ccdvfCpqQuestions.find(({ id }) => id === "CPQ-ccdvf-1.5");
		expect(q).toBeDefined();
		if (!q) throw new Error("CPQ-ccdvf-1.5 is missing from the active question bank.");

		const shuffled = shuffledOptionsInOrder(q, [3, 0, 1, 2]);

		expect(getQuestionWhyNot(q, shuffled)).toBe(
			"B, the SDKs ship with retry logic built in, and immediate tight-loop retries worsen rate limiting rather than resolving it; D, a 429 is a transient throttling response, not a session-invalidating error; the same conversation can be retried; A, retry behaviour is a client SDK feature, not a Batch API feature; migrating to batch changes the delivery model entirely and is not a retry mechanism.",
		);
	});

	it("remaps Oxford-comma label groups from active question banks", () => {
		const q = ccaoQuestions.find(({ id }) => id === "CPQ-ccaof-2.12");
		expect(q).toBeDefined();
		if (!q) throw new Error("CPQ-ccaof-2.12 is missing from the active question bank.");

		const shuffled = shuffledOptionsInOrder(q, [4, 3, 2, 1, 0]);

		expect(getQuestionWhyNot(q, shuffled)).toBe(
			"E, C, and B are presentation qualities — they carry no information about accuracy in either direction.",
		);
	});

	it("remaps option labels before apostrophes in active rationales", () => {
		const q = ccarpQuestions.find(({ id }) => id === "CPQ-ccarp-2.2");
		expect(q).toBeDefined();
		if (!q) throw new Error("CPQ-ccarp-2.2 is missing from the active question bank.");

		const shuffled = shuffledOptionsInOrder(q, [3, 0, 1, 2]);

		expect(getQuestionWhyNot(q, shuffled)).toBe(
			"C is not a real caching restriction; D misstates how caching applies; A wouldn’t zero the hit rate.",
		);
	});

	it("remaps possessive option labels in active rationales", () => {
		const q = ccaoQuestions.find(({ id }) => id === "claude-generated-026");
		expect(q).toBeDefined();
		if (!q) throw new Error("claude-generated-026 is missing from the active question bank.");

		const shuffled = shuffledOptionsInOrder(q, [3, 0, 1, 2]);

		expect(getQuestionWhyNot(q, shuffled)).toBe(
			"B's first claims may not be representative; C can miss urgent risks later in the report; D relies on confidence that is not a substitute for checking evidence.",
		);
	});

	it("remaps labels before curly can’t contractions in active rationales", () => {
		const q = ccarpQuestions.find(({ id }) => id === "CPQ-ccarp-4.3");
		expect(q).toBeDefined();
		if (!q) throw new Error("CPQ-ccarp-4.3 is missing from the active question bank.");

		const shuffled = shuffledOptionsInOrder(q, [3, 0, 1, 2]);

		expect(getQuestionWhyNot(q, shuffled)).toBe(
			"C can’t score novel copy; D doesn’t scale; A abandons a measurable requirement.",
		);
	});

	it("preserves narrative text that starts with an article-like A", () => {
		const q = {
			...question("narrative"),
			whyNot: "A model can produce fluent text without verifying its claims.",
		};
		const shuffled = shuffledOptionsInOrder(q, [2, 0, 1]);

		expect(getQuestionWhyNot(q, shuffled)).toBe(q.whyNot);

		for (const id of ["D1-023", "D2-041"]) {
			const activeQuestion = ccdvfQuestions.find((item) => item.id === id);
			expect(activeQuestion).toBeDefined();
			if (!activeQuestion) throw new Error(`${id} is missing from the active question bank.`);

			expect(
				getQuestionWhyNot(
					activeQuestion,
					shuffledOptionsInOrder(
						activeQuestion,
						activeQuestion.options.map((_, index) => activeQuestion.options.length - index - 1),
					),
				),
			).toBe(activeQuestion.whyNot);
		}
	});

	it("preserves an uppercase acronym after an article-like A in active content", () => {
		const q = ccdvfQuestions.find(({ whyNot }) => whyNot?.startsWith("A TLS protects"));
		expect(q).toBeDefined();
		if (!q) throw new Error("The active TLS rationale is missing from the CCDV-F bank.");

		const shuffled = shuffledOptionsInOrder(
			q,
			q.options.map((_, index) => q.options.length - index - 1),
		);

		expect(getQuestionWhyNot(q, shuffled)).toBe(
			"A TLS protects the connection but does not validate the browser origin. C does not replace the transport check with authentication. B exposes credentials and does not authorize the origin.",
		);
	});

	it("remaps a long repetitive rationale with stable sentence boundaries", () => {
		const whyNot = "A is incorrect; B is unsupported. ".repeat(100);
		const q = { ...question("repetitive-rationale"), whyNot };
		const shuffled = shuffledOptionsInOrder(q, [2, 0, 1]);

		expect(getQuestionWhyNot(q, shuffled)).toBe("B is incorrect; C is unsupported. ".repeat(100));
	});

	it("remaps labels after a leading punctuation boundary", () => {
		const q = { ...question("leading-boundary"), whyNot: "; A is incorrect." };
		const shuffled = shuffledOptionsInOrder(q, [2, 0, 1]);

		expect(getQuestionWhyNot(q, shuffled)).toBe("; B is incorrect.");
	});

	it("keeps bundled rationales within the backup validation limit", () => {
		const bundledQuestions = [
			...ccaoQuestions,
			...ccarfQuestions,
			...ccarpQuestions,
			...ccdvfCpqQuestions,
			...ccdvfQuestions,
			...ccdvpQuestions,
		];
		const overlongRationales = bundledQuestions
			.filter(({ whyNot }) => (whyNot?.length ?? 0) > 4096)
			.map(({ id }) => id);

		expect(overlongRationales).toEqual([]);
	});

	it("falls back to the original rationale when legacy session options have no IDs", () => {
		const q = ccarpQuestions.find(({ id }) => id === "CPQ-ccarp-3.6");
		expect(q).toBeDefined();
		if (!q) throw new Error("CPQ-ccarp-3.6 is missing from the active question bank.");

		expect(
			getQuestionWhyNot(q, {
				options: [q.options[3], q.options[0], q.options[1], q.options[2]],
				correctAnswers: [1],
			}),
		).toBe(q.whyNot);
	});

	it("returns all options in a shuffled order", () => {
		const q = question("q1");
		const result = shuffleQuestionOptions(q);

		expect(result.options).toHaveLength(q.options.length);
		expect(result.options.sort()).toEqual(q.options.sort());
	});

	it("remaps correctAnswers to the new positions", () => {
		const q = { ...question("q1"), correctAnswers: [0, 2] };
		const result = shuffleQuestionOptions(q);

		expect(result.correctAnswers).toHaveLength(2);
		// The correct answers should point to the positions of the original correct options
		expect(result.options[result.correctAnswers[0]]).toBe(q.options[0]);
		expect(result.options[result.correctAnswers[1]]).toBe(q.options[2]);
	});

	it("does not mutate the original question", () => {
		const q = question("q1");
		const origOptions = [...q.options];
		const origCorrect = [...q.correctAnswers];
		shuffleQuestionOptions(q);

		expect(q.options).toEqual(origOptions);
		expect(q.correctAnswers).toEqual(origCorrect);
	});
});

describe("getQuestionOptions", () => {
	it("returns original options when no shuffled data is provided", () => {
		const q = question("q1");
		const result = getQuestionOptions(q, undefined, "q1");

		expect(result.options).toBe(q.options);
		expect(result.correctAnswers).toBe(q.correctAnswers);
	});

	it("returns shuffled options when available", () => {
		const q = question("q1");
		const shuffled = { options: ["C", "B", "A"], correctAnswers: [2] };
		const result = getQuestionOptions(q, { q1: shuffled }, "q1");

		expect(result.options).toEqual(["C", "B", "A"]);
		expect(result.correctAnswers).toEqual([2]);
	});

	it("falls back to original when shuffled entry is missing for the id", () => {
		const q = question("q1");
		const shuffled = { q2: { options: ["X"], correctAnswers: [0] } };
		const result = getQuestionOptions(q, shuffled, "q1");

		expect(result.options).toBe(q.options);
		expect(result.correctAnswers).toBe(q.correctAnswers);
	});
});

describe("buildShuffledOptions", () => {
	it("builds shuffled options for all given ids", () => {
		const byId: Record<string, Question> = { q1: question("q1"), q2: question("q2") };
		const result = buildShuffledOptions(["q1", "q2"], byId);

		expect(result).toHaveProperty("q1");
		expect(result).toHaveProperty("q2");
		expect(result.q1.options).toHaveLength(3);
		expect(result.q2.options).toHaveLength(3);
	});
});

describe("isAnswerCorrectWithShuffle", () => {
	it("uses shuffled correct answers when available", () => {
		const q = question("q1");
		const shuffled = { q1: { options: ["C", "B", "A"], correctAnswers: [2] } };

		// In the shuffled order, index 2 is "A" which was originally index 0 (correct)
		expect(isAnswerCorrectWithShuffle(q, [2], shuffled, "q1")).toBe(true);
		expect(isAnswerCorrectWithShuffle(q, [0], shuffled, "q1")).toBe(false);
	});

	it("falls back to original correct answers when no shuffle", () => {
		const q = question("q1");
		expect(isAnswerCorrectWithShuffle(q, [0], undefined, "q1")).toBe(true);
		expect(isAnswerCorrectWithShuffle(q, [1], undefined, "q1")).toBe(false);
	});
});

describe("restoreSession", () => {
	const byId: Record<string, Question> = {
		q1: question("q1"),
		q2: question("q2"),
	};

	it("returns null for invalid input", () => {
		expect(restoreSession(null, byId)).toBeNull();
		expect(restoreSession(undefined, byId)).toBeNull();
		expect(restoreSession("not an object", byId)).toBeNull();
		expect(restoreSession({ mode: "invalid" }, byId)).toBeNull();
		expect(restoreSession({ mode: "practice" }, byId)).toBeNull(); // no ids
	});

	it("filters out question ids that no longer exist", () => {
		const raw = {
			mode: "practice",
			ids: ["q1", "q2", "q_deleted"],
			currentIndex: 0,
			answers: {},
			checked: {},
			flags: [],
			created: Date.now(),
			deadline: null,
			submitted: false,
		};
		const result = restoreSession(raw, byId);

		expect(result).not.toBeNull();
		expect(result?.ids).toEqual(["q1", "q2"]);
	});

	it("returns null when all ids are missing from the bank", () => {
		const raw = {
			mode: "practice",
			ids: ["q_deleted"],
			currentIndex: 0,
			answers: {},
			checked: {},
			flags: [],
			created: Date.now(),
			deadline: null,
			submitted: false,
		};
		expect(restoreSession(raw, byId)).toBeNull();
	});

	it("validates currentIndex and falls back to 0", () => {
		const raw = {
			mode: "practice",
			ids: ["q1", "q2"],
			currentIndex: 99, // out of range
			answers: {},
			checked: {},
			flags: [],
			created: Date.now(),
			deadline: null,
			submitted: false,
		};
		const result = restoreSession(raw, byId);

		expect(result?.currentIndex).toBe(0);
	});

	it("preserves shuffledOptions when present", () => {
		const shuffledOptions = { q1: { options: ["C", "B", "A"], correctAnswers: [2] } };
		const raw = {
			mode: "exam",
			ids: ["q1"],
			currentIndex: 0,
			answers: { q1: [2] },
			checked: {},
			flags: [],
			created: Date.now(),
			deadline: Date.now() + 60000,
			submitted: false,
			shuffledOptions,
		};
		const result = restoreSession(raw, byId);

		expect(result).not.toBeNull();
		expect(result?.shuffledOptions).toEqual(shuffledOptions);
	});

	it("filters flags to only existing question ids", () => {
		const raw = {
			mode: "exam",
			ids: ["q1", "q2"],
			currentIndex: 0,
			answers: {},
			checked: {},
			flags: ["q1", "q_deleted"],
			created: Date.now(),
			deadline: null,
			submitted: false,
		};
		const result = restoreSession(raw, byId);

		expect(result?.flags).toEqual(["q1"]);
	});
});

describe("createSession with shuffledOptions", () => {
	it("includes shuffledOptions in the created session", () => {
		const session = createSession("practice", config, questions, { amount: 2 });

		expect(session).not.toBeNull();
		expect(session?.shuffledOptions).toBeDefined();
		for (const id of session?.ids ?? []) {
			expect(session?.shuffledOptions?.[id]).toBeDefined();
		}
	});

	it("uses config.examMinutes for exam deadline", () => {
		const customConfig: CertificationConfig = {
			...config,
			examMinutes: 60,
		};
		const session = createSession("exam", customConfig, questions);
		const now = Date.now();

		expect(session).not.toBeNull();
		expect(session?.deadline).not.toBeNull();
		// Deadline should be approximately 60 minutes from now (allow 2s tolerance for execution time)
		expect(session?.deadline).toBeGreaterThanOrEqual(now + 59 * 60 * 1000);
		expect(session?.deadline).toBeLessThanOrEqual(now + 61 * 60 * 1000);
	});

	it("defaults to 120 minutes when examMinutes is not set", () => {
		const session = createSession("exam", config, questions);

		expect(session).not.toBeNull();
		expect(session?.deadline).not.toBeNull();
		const now = Date.now();
		expect(session?.deadline).toBeGreaterThanOrEqual(now + 119 * 60 * 1000);
		expect(session?.deadline).toBeLessThanOrEqual(now + 121 * 60 * 1000);
	});
});

describe("calculateResults with shuffledOptions", () => {
	it("scores correctly when session has shuffledOptions", () => {
		const shuffledOptions = {
			q1: { options: ["C", "B", "A"], correctAnswers: [2] },
			q2: { options: ["A", "B", "C"], correctAnswers: [0] },
		};
		const session = {
			mode: "practice" as const,
			ids: ["q1", "q2"],
			currentIndex: 0,
			answers: { q1: [2], q2: [0] }, // both correct in shuffled order
			checked: {},
			flags: [],
			created: 0,
			deadline: null,
			submitted: false,
			shuffledOptions,
		};

		const results = calculateResults(session, questions, config.domains);

		expect(results.correctCount).toBe(2);
		expect(results.scorePercent).toBe(100);
	});

	it("scores incorrectly when answers don't match shuffled correct", () => {
		const shuffledOptions = {
			q1: { options: ["C", "B", "A"], correctAnswers: [2] },
		};
		const session = {
			mode: "practice" as const,
			ids: ["q1"],
			currentIndex: 0,
			answers: { q1: [0] }, // wrong in shuffled order
			checked: {},
			flags: [],
			created: 0,
			deadline: null,
			submitted: false,
			shuffledOptions,
		};

		const results = calculateResults(session, questions, config.domains);

		expect(results.correctCount).toBe(0);
		expect(results.scorePercent).toBe(0);
	});
});
