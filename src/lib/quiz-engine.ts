// Core quiz engine logic — mode-agnostic, certification-agnostic

import type {
	CertificationConfig,
	Question,
	QuestionStats,
	QuizSession,
	ShuffledQuestionOptions,
} from "./quiz-types";

// --- Utilities ---

export function shuffle<T>(array: T[]): T[] {
	const a = [...array];
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
}

export function percent(n: number, t: number): number {
	return t ? Math.round((n / t) * 100) : 0;
}

// --- Option Shuffling ---

/** Shuffle a question's options and remap correctAnswers to the new positions. */
export function shuffleQuestionOptions(question: Question): ShuffledQuestionOptions {
	const indices = question.options.map((_, i) => i);
	const shuffled = shuffle(indices);
	const newOptions = shuffled.map((i) => question.options[i]);
	const newCorrect = question.correctAnswers.map((origIdx) => shuffled.indexOf(origIdx));
	const optionIds = shuffled.map((index) => `${question.id}:option:${index}`);
	return { options: newOptions, correctAnswers: newCorrect, optionIds };
}

/** Return the effective options and correct answers for a question, preferring session shuffled data. */
export function getQuestionOptions(
	question: Question,
	shuffledOptions?: Record<string, ShuffledQuestionOptions>,
	questionId?: string,
): { options: string[]; correctAnswers: number[] } {
	if (questionId && shuffledOptions?.[questionId]) {
		const so = shuffledOptions[questionId];
		return { options: so.options, correctAnswers: so.correctAnswers };
	}
	return { options: question.options, correctAnswers: question.correctAnswers };
}

const OPTION_RATIONALE_PREDICATES = new Set([
	"are",
	"can",
	"can't",
	"cannot",
	"could",
	"couldn't",
	"did",
	"didn't",
	"do",
	"does",
	"doesn't",
	"don't",
	"had",
	"hadn't",
	"has",
	"hasn't",
	"have",
	"haven't",
	"is",
	"isn't",
	"may",
	"might",
	"must",
	"should",
	"shouldn't",
	"was",
	"wasn't",
	"were",
	"weren't",
	"will",
	"won't",
	"would",
	"wouldn't",
]);

const OPTION_RATIONALE_ADVERBS = new Set([
	"barely",
	"incorrectly",
	"just",
	"marginally",
	"only",
	"silently",
	"simply",
	"still",
]);

function isAsciiLetter(char: string | undefined): boolean {
	if (char === undefined) return false;
	const code = char.charCodeAt(0);
	return (code >= 65 && code <= 90) || (code >= 97 && code <= 122);
}

function isOptionLabel(char: string | undefined): boolean {
	if (char === undefined) return false;
	const code = char.charCodeAt(0);
	return code >= 65 && code <= 69;
}

function isWordCharacter(char: string | undefined): boolean {
	if (char === undefined) return false;
	const code = char.charCodeAt(0);
	return (
		(code >= 65 && code <= 90) ||
		(code >= 97 && code <= 122) ||
		(code >= 48 && code <= 57) ||
		char === "_"
	);
}

function isWhitespace(char: string | undefined): boolean {
	return char !== undefined && /\s/.test(char);
}

function skipWhitespace(text: string, start: number): number {
	let index = start;
	while (isWhitespace(text[index])) index++;
	return index;
}

function readRationaleWord(
	text: string,
	start: number,
): { value: string; end: number } | undefined {
	if (!isAsciiLetter(text[start])) return undefined;

	let end = start;
	while (isAsciiLetter(text[end])) end++;
	if ((text[end] === "'" || text[end] === "’") && isAsciiLetter(text[end + 1])) {
		end++;
		while (isAsciiLetter(text[end])) end++;
	}
	while (text[end] === "-" && isAsciiLetter(text[end + 1])) {
		end++;
		while (isAsciiLetter(text[end])) end++;
	}
	if (isWordCharacter(text[end])) return undefined;
	return { value: text.slice(start, end), end };
}

function isOptionRationalePredicate(text: string, start: number): boolean {
	const firstWord = readRationaleWord(text, skipWhitespace(text, start));
	if (!firstWord) return false;
	if (
		firstWord.value.length >= 2 &&
		[...firstWord.value].every((char) => char >= "A" && char <= "Z")
	) {
		return false;
	}

	const word = firstWord.value.toLowerCase().replace("’", "'");
	if (
		OPTION_RATIONALE_PREDICATES.has(word) ||
		word.endsWith("s") ||
		word.endsWith("ed") ||
		word.endsWith("ing")
	) {
		return true;
	}
	if (!OPTION_RATIONALE_ADVERBS.has(word)) return false;

	const nextWord = readRationaleWord(text, skipWhitespace(text, firstWord.end));
	if (!nextWord) return false;
	const normalizedNextWord = nextWord.value.toLowerCase().replace("’", "'");
	return (
		OPTION_RATIONALE_PREDICATES.has(normalizedNextWord) ||
		normalizedNextWord.endsWith("s") ||
		normalizedNextWord.endsWith("ed") ||
		normalizedNextWord.endsWith("ing")
	);
}

function readNextOptionLabel(text: string, end: number): number | undefined {
	const separatorStart = skipWhitespace(text, end);
	if (text[separatorStart] === ",") {
		const labelStart = skipWhitespace(text, separatorStart + 1);
		if (isOptionLabel(text[labelStart])) return labelStart + 1;
	}
	if (text[separatorStart] === "&") {
		const labelStart = skipWhitespace(text, separatorStart + 1);
		if (isOptionLabel(text[labelStart])) return labelStart + 1;
	}

	let connectorStart = separatorStart;
	if (text[connectorStart] === ",") {
		connectorStart++;
		if (!isWhitespace(text[connectorStart])) return undefined;
		connectorStart = skipWhitespace(text, connectorStart);
	} else if (separatorStart === end) {
		return undefined;
	}

	let connectorEnd: number;
	if (text.startsWith("and", connectorStart)) {
		connectorEnd = connectorStart + 3;
	} else if (text.startsWith("or", connectorStart)) {
		connectorEnd = connectorStart + 2;
	} else {
		return undefined;
	}
	if (!isWhitespace(text[connectorEnd])) return undefined;

	const labelStart = skipWhitespace(text, connectorEnd);
	return isOptionLabel(text[labelStart]) ? labelStart + 1 : undefined;
}

function hasOptionLabelLookahead(text: string, end: number): boolean {
	const char = text[end];
	return char !== undefined && (isWhitespace(char) || ",.:;)—–'’-".includes(char));
}

function readOptionLabelGroup(
	text: string,
	start: number,
): { end: number; count: number } | undefined {
	if (!isOptionLabel(text[start])) return undefined;

	let end = start + 1;
	let count = 1;
	let matchingGroup = hasOptionLabelLookahead(text, end) ? { end, count } : undefined;
	while (true) {
		const nextEnd = readNextOptionLabel(text, end);
		if (nextEnd === undefined) break;
		end = nextEnd;
		count++;
		if (hasOptionLabelLookahead(text, end)) matchingGroup = { end, count };
	}
	return matchingGroup;
}

function findNextRationaleStart(text: string, start: number): number | undefined {
	for (let index = start; index < text.length; index++) {
		if (!";.!?".includes(text[index] ?? "") || !isWhitespace(text[index + 1])) continue;
		const candidateStart = skipWhitespace(text, index + 1);
		if (candidateStart < text.length) return candidateStart;
	}
	return undefined;
}

function remapOptionLabelText(
	text: string,
	start: number,
	end: number,
	remapLabel: (label: string) => string,
): string {
	const output: string[] = [];
	for (let index = start; index < end; index++) {
		const char = text[index];
		output.push(char !== undefined && isOptionLabel(char) ? remapLabel(char) : (char ?? ""));
	}
	return output.join("");
}

function hasSingleLabelRationale(text: string, labelEnd: number): boolean {
	const quote = text[labelEnd];
	const possessiveS = text[labelEnd + 1];
	if (
		(quote === "'" || quote === "’") &&
		possessiveS?.toLowerCase() === "s" &&
		!isWordCharacter(text[labelEnd + 2])
	) {
		return true;
	}

	const punctuation = text[skipWhitespace(text, labelEnd)];
	return (
		(punctuation !== undefined && ",.:;)—–-".includes(punctuation)) ||
		isOptionRationalePredicate(text, labelEnd)
	);
}

/** Return a question's rationale with explicit option labels aligned to the session order. */
export function getQuestionWhyNot(
	question: Question,
	shuffledOptions?: ShuffledQuestionOptions,
): string | undefined {
	const whyNot = question.whyNot;
	const optionIds = shuffledOptions?.optionIds;
	if (!whyNot || !optionIds?.length) return whyNot;

	const displayIndexByOptionId = new Map(optionIds.map((optionId, index) => [optionId, index]));
	const remapLabel = (label: string): string => {
		const originalIndex = label.charCodeAt(0) - 65;
		if (originalIndex < 0 || originalIndex >= question.options.length) return label;

		const displayIndex = displayIndexByOptionId.get(`${question.id}:option:${originalIndex}`);
		return displayIndex === undefined ? label : String.fromCharCode(65 + displayIndex);
	};

	const output: string[] = [];
	let copiedUntil = 0;
	let searchFrom = 0;
	let checkBeginning = true;

	while (checkBeginning || searchFrom < whyNot.length) {
		let labelStart: number;
		if (checkBeginning) {
			labelStart = 0;
			checkBeginning = false;
		} else {
			const nextStart = findNextRationaleStart(whyNot, searchFrom);
			if (nextStart === undefined) break;
			labelStart = nextStart;
		}

		const labels = readOptionLabelGroup(whyNot, labelStart);
		if (!labels) {
			searchFrom = labelStart;
			continue;
		}

		if (labels.count > 1 || hasSingleLabelRationale(whyNot, labels.end)) {
			output.push(whyNot.slice(copiedUntil, labelStart));
			output.push(remapOptionLabelText(whyNot, labelStart, labels.end, remapLabel));
			copiedUntil = labels.end;
		}
		searchFrom = labels.end;
	}

	if (output.length === 0) return whyNot;
	output.push(whyNot.slice(copiedUntil));
	return output.join("");
}

/** Build a shuffledOptions map for all questions in a session. */
export function buildShuffledOptions(
	ids: string[],
	byId: Record<string, Question>,
): Record<string, ShuffledQuestionOptions> {
	const result: Record<string, ShuffledQuestionOptions> = {};
	for (const id of ids) {
		result[id] = shuffleQuestionOptions(byId[id]);
	}
	return result;
}

// --- Session Creation ---

export function createSession(
	mode: "practice" | "exam" | "weak",
	config: CertificationConfig,
	questions: Question[],
	opts?: {
		domain?: string; // for practice mode
		amount?: number; // for practice mode
		weakStats?: Record<string, QuestionStats>; // for weak mode
	},
): QuizSession | null {
	let pool: Question[];

	if (mode === "exam") {
		// Build from exam blueprint
		const ids: string[] = [];
		for (const [domain, count] of Object.entries(config.examBlueprint)) {
			const domainQuestions = questions.filter((q) => q.domain === domain);
			ids.push(
				...shuffle(domainQuestions)
					.slice(0, count)
					.map((q) => q.id),
			);
		}
		const byId = new Map(questions.map((q) => [q.id, q]));
		pool = shuffle(ids)
			.map((id) => byId.get(id))
			.filter((q): q is Question => q !== undefined);
	} else if (mode === "weak") {
		const weakStats = opts?.weakStats;
		if (!weakStats) return null;
		pool = questions.filter((q) => weakStats[q.id]?.lastWrong === true);
		if (!pool.length) return null;
		pool = shuffle(pool);
	} else {
		// Practice mode
		pool = [...questions];
		if (opts?.domain && opts.domain !== "all") {
			pool = pool.filter((q) => q.domain === opts.domain);
		}
		const amount = opts?.amount ?? pool.length;
		pool = shuffle(pool).slice(0, amount);
	}

	if (!pool.length) return null;

	const sessionIds = pool.map((q) => q.id);
	const byIdRecord = Object.fromEntries(questions.map((q) => [q.id, q]));
	const shuffledOptions = buildShuffledOptions(sessionIds, byIdRecord);

	return {
		mode,
		ids: sessionIds,
		currentIndex: 0,
		answers: {},
		checked: {},
		flags: [],
		created: Date.now(),
		deadline: mode === "exam" ? Date.now() + (config.examMinutes ?? 120) * 60 * 1000 : null,
		submitted: false,
		shuffledOptions,
	};
}

// --- Answer Checking ---

export function isAnswerCorrect(question: Question, selected: number[]): boolean {
	return (
		selected.length === question.correctAnswers.length &&
		selected.every((k) => question.correctAnswers.includes(k))
	);
}

/** Check answer correctness using the effective correct answers (shuffled or original). */
export function isAnswerCorrectWithShuffle(
	question: Question,
	selected: number[],
	shuffledOptions?: Record<string, ShuffledQuestionOptions>,
	questionId?: string,
): boolean {
	const { correctAnswers } = getQuestionOptions(question, shuffledOptions, questionId);
	return (
		selected.length === correctAnswers.length && selected.every((k) => correctAnswers.includes(k))
	);
}

export function hasAnswered(session: QuizSession, questionId: string): boolean {
	return Array.isArray(session.answers[questionId]) && session.answers[questionId].length > 0;
}

// --- Session Restoration ---

/**
 * Validate and restore a saved session from localStorage.
 * Filters out question IDs that no longer exist in the question bank,
 * validates schema fields, and falls back defaults for missing data.
 * Returns null if the session is invalid or has no valid questions.
 */
export function restoreSession(raw: unknown, byId: Record<string, Question>): QuizSession | null {
	if (!raw || typeof raw !== "object") return null;
	const obj = raw as Record<string, unknown>;

	if (!["practice", "exam", "weak"].includes(obj.mode as string)) return null;
	if (!Array.isArray(obj.ids)) return null;

	// Filter to only question IDs that still exist in the bank
	const ids = (obj.ids as string[]).filter((id) => byId[id]);
	if (!ids.length) return null;

	const answers =
		obj.answers && typeof obj.answers === "object" ? (obj.answers as Record<string, number[]>) : {};
	const checked =
		obj.checked && typeof obj.checked === "object" ? (obj.checked as Record<string, boolean>) : {};
	const flags = Array.isArray(obj.flags) ? (obj.flags as string[]).filter((id) => byId[id]) : [];

	const index =
		Number.isInteger(obj.currentIndex) &&
		(obj.currentIndex as number) >= 0 &&
		(obj.currentIndex as number) < ids.length
			? (obj.currentIndex as number)
			: 0;

	// Restore shuffledOptions so saved answer indexes remain meaningful.
	// For legacy sessions without shuffledOptions, answers were recorded
	// against the original option order, so grading falls back to that.
	const shuffledOptions =
		obj.shuffledOptions && typeof obj.shuffledOptions === "object"
			? (obj.shuffledOptions as Record<string, ShuffledQuestionOptions>)
			: undefined;

	return {
		mode: obj.mode as "practice" | "exam" | "weak",
		ids,
		currentIndex: index,
		answers,
		checked,
		flags,
		created: Number.isFinite(obj.created as number) ? (obj.created as number) : Date.now(),
		deadline: Number.isFinite(obj.deadline as number) ? (obj.deadline as number) : null,
		submitted: obj.submitted === true,
		timedOut: obj.timedOut === true,
		finished: Number.isFinite(obj.finished as number) ? (obj.finished as number) : undefined,
		shuffledOptions,
	};
}

// --- Stats Update ---

export function updateStats(
	stats: Record<string, QuestionStats>,
	questionId: string,
	correct: boolean,
): Record<string, QuestionStats> {
	const existing = stats[questionId] || {
		attempts: 0,
		correct: 0,
		lastWrong: false,
	};
	existing.attempts++;
	if (correct) existing.correct++;
	existing.lastWrong = !correct;
	return { ...stats, [questionId]: existing };
}

// --- Results Calculation ---

export interface ResultsData {
	correctCount: number;
	totalCount: number;
	scorePercent: number;
	domainBreakdown: {
		domain: string;
		domainName: string;
		correct: number;
		total: number;
		percent: number;
	}[];
	missedIds: string[];
}

export function calculateResults(
	session: QuizSession,
	questions: Question[],
	domains: Record<string, { name: string }>,
): ResultsData {
	const byId = Object.fromEntries(questions.map((q) => [q.id, q]));
	const correctIds = session.ids.filter((id) => {
		if (!hasAnswered(session, id)) return false;
		const q = byId[id];
		const selected = session.answers[id] || [];
		return isAnswerCorrectWithShuffle(q, selected, session.shuffledOptions, id);
	});
	const correctCount = correctIds.length;
	const totalCount = session.ids.length;
	const scorePercent = percent(correctCount, totalCount);

	const domainBreakdown: ResultsData["domainBreakdown"] = [];
	for (const [domainId, domainInfo] of Object.entries(domains)) {
		const domainQuestionIds = session.ids.filter((id) => byId[id]?.domain === domainId);
		if (!domainQuestionIds.length) continue;
		const domainCorrect = domainQuestionIds.filter((id) => correctIds.includes(id)).length;
		domainBreakdown.push({
			domain: domainId,
			domainName: domainInfo.name,
			correct: domainCorrect,
			total: domainQuestionIds.length,
			percent: percent(domainCorrect, domainQuestionIds.length),
		});
	}

	const missedIds = session.ids.filter((id) => !correctIds.includes(id));

	return {
		correctCount,
		totalCount,
		scorePercent,
		domainBreakdown,
		missedIds,
	};
}

// --- Home Stats ---

export interface HomeStats {
	attempted: number;
	mastered: number;
	weak: number;
	domainCoverage: {
		domain: string;
		done: number;
		total: number;
	}[];
}

export function calculateHomeStats(
	stats: Record<string, QuestionStats>,
	questions: Question[],
	domains: Record<string, { name: string }>,
): HomeStats {
	const values = Object.values(stats);
	const attempted = values.filter((s) => s.attempts > 0).length;
	const mastered = values.filter((s) => s.attempts > 0 && !s.lastWrong).length;
	const weak = values.filter((s) => s.lastWrong).length;

	const domainCoverage: HomeStats["domainCoverage"] = [];
	for (const [domainId] of Object.entries(domains)) {
		const domainQuestions = questions.filter((q) => q.domain === domainId);
		const done = domainQuestions.filter((q) => stats[q.id]?.attempts > 0).length;
		domainCoverage.push({
			domain: domainId,
			done,
			total: domainQuestions.length,
		});
	}

	return { attempted, mastered, weak, domainCoverage };
}

// --- Exam Timer ---

export function formatTime(ms: number): string {
	const total = Math.max(0, Math.ceil(ms / 1000));
	const hours = String(Math.floor(total / 3600)).padStart(2, "0");
	const minutes = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
	const seconds = String(total % 60).padStart(2, "0");
	return `${hours}:${minutes}:${seconds}`;
}

export function isExamExpired(session: QuizSession): boolean {
	return session.mode === "exam" && session.deadline !== null && Date.now() >= session.deadline;
}

// --- Storage Key ---

export function getStorageKey(slug: string): string {
	return `${slug}-practice-lab-v2`;
}

// --- Get weak question count ---

export function getWeakCount(stats: Record<string, QuestionStats>): number {
	return Object.values(stats).filter((s) => s.lastWrong).length;
}
