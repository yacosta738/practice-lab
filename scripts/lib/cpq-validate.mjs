// Validation of the raw Cert Pro Quest exam objects.
//
// The scraper consumes data from a third-party bundle, so every assumption
// the generator relies on is checked here before anything is normalized:
// a question must reference a declared domain and its answer letters must
// be real option letters.

/**
 * @typedef {object} RawQuestion
 * @property {string} id
 * @property {string} domain
 * @property {string} text
 * @property {{id: string, text: string}[]} options
 * @property {string[]} answer
 * @property {string} rationale
 * @property {string} whyNot
 * @property {number} selectCount
 */

/**
 * @typedef {object} RawExam
 * @property {string} code
 * @property {string[]} domains
 * @property {RawQuestion[]} questions
 */

const OPTION_LETTER_PATTERN = /^[A-E]$/;
const DOMAIN_ID_PATTERN = /^D[1-9]\d*$/;
const MAX_SELECT_COUNT = 5;
const MAX_BLUEPRINT_COUNT = 50;

const SUPPORTED_EXAMS = Object.freeze({
	ccaof: "CCAO-F",
	ccdvf: "CCDV-F",
	ccarp: "CCAR-P",
	ccarf: "CCAR-F",
});

/**
 * Validate that a catalog contains every supported exam exactly once.
 *
 * @param {unknown} exams - raw exam catalog extracted from the portal bundle
 * @returns {string[]} list of human-readable validation errors
 */
export function validateExamCatalog(exams) {
	/** @type {string[]} */
	const errors = [];
	if (!Array.isArray(exams)) {
		return ["Exam catalog must be an array"];
	}

	const ids = new Set();
	const codes = new Set();
	for (let index = 0; index < exams.length; index++) {
		const exam = exams[index];
		if (!exam || typeof exam !== "object") {
			errors.push(`Catalog entry ${index} must be an object`);
			continue;
		}

		if (typeof exam.id !== "string") {
			errors.push(`Catalog entry ${index} has an invalid exam ID`);
		} else {
			if (ids.has(exam.id)) {
				errors.push(`Duplicate exam ID: ${JSON.stringify(exam.id)}`);
			}
			ids.add(exam.id);
			if (!Object.hasOwn(SUPPORTED_EXAMS, exam.id)) {
				errors.push(`Unsupported exam ID: ${JSON.stringify(exam.id)}`);
			}
		}

		if (typeof exam.code !== "string") {
			errors.push(`Catalog entry ${index} has an invalid exam code`);
		} else {
			if (codes.has(exam.code)) {
				errors.push(`Duplicate exam code: ${JSON.stringify(exam.code)}`);
			}
			codes.add(exam.code);
			if (!Object.values(SUPPORTED_EXAMS).includes(exam.code)) {
				errors.push(`Unsupported exam code: ${JSON.stringify(exam.code)}`);
			}
		}

		if (
			typeof exam.id === "string" &&
			typeof exam.code === "string" &&
			Object.hasOwn(SUPPORTED_EXAMS, exam.id) &&
			SUPPORTED_EXAMS[exam.id] !== exam.code
		) {
			errors.push(
				`Exam code ${JSON.stringify(exam.code)} does not match ID ${JSON.stringify(exam.id)}`,
			);
		}
	}

	for (const id of Object.keys(SUPPORTED_EXAMS)) {
		if (!ids.has(id)) {
			errors.push(`Missing supported exam ID: ${id}`);
		}
	}
	return errors;
}

/**
 * Validate the supported bank IDs and exact codes in a normalized snapshot.
 *
 * @param {unknown} snapshot - parsed CPQ raw snapshot
 * @returns {string[]} list of human-readable validation errors
 */
export function validateSnapshotCatalog(snapshot) {
	/** @type {string[]} */
	const errors = [];
	if (!snapshot || typeof snapshot !== "object" || Array.isArray(snapshot)) {
		return ["CPQ snapshot must be an object"];
	}
	if (!snapshot.banks || typeof snapshot.banks !== "object" || Array.isArray(snapshot.banks)) {
		return ["CPQ snapshot banks must be an object"];
	}

	const ids = Object.keys(snapshot.banks);
	const codes = new Set();
	for (const id of ids) {
		if (!Object.hasOwn(SUPPORTED_EXAMS, id)) {
			errors.push(`Unsupported snapshot bank ID: ${JSON.stringify(id)}`);
			continue;
		}

		const bank = snapshot.banks[id];
		if (!bank || typeof bank !== "object" || typeof bank.code !== "string") {
			errors.push(`Snapshot bank ${id} has an invalid exam code`);
			continue;
		}
		if (codes.has(bank.code)) {
			errors.push(`Duplicate snapshot exam code: ${JSON.stringify(bank.code)}`);
		}
		codes.add(bank.code);
		if (bank.code !== SUPPORTED_EXAMS[id]) {
			errors.push(`Snapshot exam code ${JSON.stringify(bank.code)} does not match ID ${id}`);
		}

		if (bank.questions !== undefined) {
			if (!Array.isArray(bank.questions)) {
				errors.push(`Snapshot bank ${id} has invalid questions`);
			} else {
				for (const [questionIndex, question] of bank.questions.entries()) {
					if (
						!question ||
						typeof question !== "object" ||
						Array.isArray(question) ||
						!Object.hasOwn(question, "selectCount")
					) {
						continue;
					}

					const optionCount = Array.isArray(question.options)
						? Math.min(question.options.length, MAX_SELECT_COUNT)
						: MAX_SELECT_COUNT;
					if (
						!Number.isSafeInteger(question.selectCount) ||
						question.selectCount < 1 ||
						question.selectCount > optionCount
					) {
						errors.push(`Snapshot bank ${id} question ${questionIndex} has an invalid selectCount`);
					}
				}
			}
		}

		if (bank.blueprint !== undefined) {
			if (!bank.blueprint || typeof bank.blueprint !== "object" || Array.isArray(bank.blueprint)) {
				errors.push(`Snapshot bank ${id} has an invalid blueprint`);
			} else {
				for (const [domainName, count] of Object.entries(bank.blueprint)) {
					if (!Number.isSafeInteger(count) || count < 0 || count > MAX_BLUEPRINT_COUNT) {
						errors.push(
							`Snapshot bank ${id} has an invalid blueprint count for ${JSON.stringify(domainName)}`,
						);
					}
				}
			}
		}

		if (bank.domainMap !== undefined) {
			if (!bank.domainMap || typeof bank.domainMap !== "object" || Array.isArray(bank.domainMap)) {
				errors.push(`Snapshot bank ${id} has an invalid domain map`);
			} else {
				for (const [domainName, domainId] of Object.entries(bank.domainMap)) {
					if (typeof domainId !== "string" || !DOMAIN_ID_PATTERN.test(domainId)) {
						errors.push(
							`Snapshot bank ${id} has an invalid domain ID for ${JSON.stringify(domainName)}`,
						);
					}
				}
			}
		}
	}

	for (const id of Object.keys(SUPPORTED_EXAMS)) {
		if (!Object.hasOwn(snapshot.banks, id)) {
			errors.push(`Missing supported snapshot bank: ${id}`);
		}
	}
	return errors;
}

/**
 * Validate every question of an exam.
 *
 * @param {RawExam} exam - raw exam object from the portal bundle
 * @returns {string[]} list of human-readable validation errors (empty when valid)
 */
export function validateExamQuestions(exam) {
	/** @type {string[]} */
	const errors = [];
	const declaredDomains = new Set(exam.domains ?? []);

	for (let i = 0; i < exam.questions.length; i++) {
		const q = exam.questions[i];
		const prefix = `${exam.code}[${i}]`;

		if (!q.id) {
			errors.push(`${prefix}: missing id`);
		}
		if (!q.domain) {
			errors.push(`${prefix}: missing domain`);
		} else if (!declaredDomains.has(q.domain)) {
			// An undeclared domain cannot be mapped to a config domain id, so
			// the generated bank would reference a domain the quiz UI lacks.
			errors.push(`${prefix}: domain "${q.domain}" is not declared by ${exam.code}`);
		}
		if (!q.text) {
			errors.push(`${prefix}: missing text`);
		}
		if (!Array.isArray(q.options) || q.options.length < 2) {
			errors.push(`${prefix}: invalid options`);
		}
		if (!Array.isArray(q.answer) || q.answer.length === 0) {
			errors.push(`${prefix}: missing answer`);
		}
		if (!q.rationale) {
			errors.push(`${prefix}: missing rationale`);
		}
		if (!q.whyNot) {
			errors.push(`${prefix}: missing whyNot`);
		}
		if (!q.selectCount) {
			errors.push(`${prefix}: missing selectCount`);
		} else if (Array.isArray(q.answer) && q.answer.length !== q.selectCount) {
			errors.push(
				`${prefix}: answer length ${q.answer.length} differs from selectCount ${q.selectCount}`,
			);
		}

		for (const letter of Array.isArray(q.answer) ? q.answer : []) {
			if (!OPTION_LETTER_PATTERN.test(letter)) {
				// An empty or multi-character token would otherwise become NaN
				// and serialize to null in the generated bank.
				errors.push(`${prefix}: answer letter "${letter}" is not a valid option letter`);
				continue;
			}
			const optionCount = Array.isArray(q.options) ? q.options.length : 0;
			const idx = letter.charCodeAt(0) - 65;
			if (idx < 0 || idx >= optionCount) {
				errors.push(
					`${prefix}: answer letter "${letter}" is out of range for ${optionCount} options`,
				);
			}
		}
	}

	return errors;
}
