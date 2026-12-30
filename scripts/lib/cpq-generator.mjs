import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "acorn";
import { applyCpqCorrections } from "./cpq-corrections.mjs";
import { CCARP_DOMAIN_MAP } from "./cpq-normalize.mjs";
import { validateSnapshotCatalog } from "./cpq-validate.mjs";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const biomeBin = resolve(projectRoot, "node_modules", ".bin", "biome");

const certMeta = {
	ccaof: {
		slug: "ccao-f",
		title: "Claude Certified Associate — Foundations",
		subtitle: "CCAO-F",
		description:
			"Practice questions covering business-user fundamentals: prompting, output evaluation, product selection, governance, and troubleshooting.",
		brand: "#4a90d9",
		brand2: "#3a7bc8",
		brandSoft: "rgba(74, 144, 217, 0.08)",
		minutesPerQuestion: 2,
	},
	ccdvf: {
		slug: "ccdv-f",
		title: "Claude Certified Developer — Foundations (CPQ additions)",
		subtitle: "CCDV-F",
		description:
			"Additional practice questions from Cert Pro Quest for the CCDV-F exam. Combined with 122 hand-authored questions.",
		brand: "#e76f51",
		brand2: "#d45a3d",
		brandSoft: "rgba(231, 111, 81, 0.08)",
		minutesPerQuestion: 2,
	},
	ccarp: {
		slug: "ccar-p",
		title: "Claude Certified Architect — Professional",
		subtitle: "CCAR-P",
		description:
			"Practice questions covering solution design, integration, evaluation, governance, stakeholder communication, and operational enablement.",
		brand: "#7b68ee",
		brand2: "#6a5acd",
		brandSoft: "rgba(123, 104, 238, 0.08)",
		minutesPerQuestion: 2,
	},
	ccarf: {
		slug: "ccar-f",
		title: "Claude Certified Architect — Foundations",
		subtitle: "CCAR-F",
		description:
			"Practice questions covering agentic architecture, tool design and MCP integration, Claude Code workflows, prompt engineering, and context reliability.",
		brand: "#20b2aa",
		brand2: "#1a9e97",
		brandSoft: "rgba(32, 178, 170, 0.08)",
		minutesPerQuestion: 2,
	},
};

function hasDollarCurly(s) {
	return typeof s === "string" && s.includes("${");
}

function generateQuestionsFile(bank, importPath) {
	const lines = [
		"// Generated CPQ question bank",
		"",
		`import type { Question } from "${importPath}";`,
		"",
		"export const questions: Question[] = [",
	];

	for (const q of bank.questions) {
		lines.push("\t{");
		lines.push(`\t\tid: ${JSON.stringify(q.id)},`);
		lines.push(`\t\tdomain: ${JSON.stringify(q.domain)},`);
		if (hasDollarCurly(q.question)) {
			lines.push(
				"\t\t// biome-ignore lint/suspicious/noTemplateCurlyInString: literal content from source bank",
			);
		}
		lines.push(`\t\tquestion: ${JSON.stringify(q.question)},`);
		lines.push("\t\toptions: [");
		for (const opt of q.options) {
			if (hasDollarCurly(opt)) {
				lines.push(
					"\t\t\t// biome-ignore lint/suspicious/noTemplateCurlyInString: literal content from source bank",
				);
			}
			lines.push(`\t\t\t${JSON.stringify(opt)},`);
		}
		lines.push("\t\t],");
		lines.push(`\t\tcorrectAnswers: ${JSON.stringify(q.correctAnswers)},`);
		if (hasDollarCurly(q.explanation)) {
			lines.push("\t\texplanation:");
			lines.push(
				"\t\t// biome-ignore lint/suspicious/noTemplateCurlyInString: literal content from source bank",
			);
			lines.push(`\t\t${JSON.stringify(q.explanation)},`);
		} else {
			lines.push(`\t\texplanation: ${JSON.stringify(q.explanation)},`);
		}
		lines.push("\t\tsource: {");
		lines.push(`\t\t\tlabel: ${JSON.stringify(q.source.label)},`);
		lines.push(`\t\t\turl: ${JSON.stringify(q.source.url)},`);
		lines.push("\t\t},");
		if (q.whyNot) {
			if (hasDollarCurly(q.whyNot)) {
				lines.push(
					"\t\t// biome-ignore lint/suspicious/noTemplateCurlyInString: literal content from source bank",
				);
			}
			lines.push(`\t\twhyNot: ${JSON.stringify(q.whyNot)},`);
		}
		if (q.selectCount) {
			lines.push(`\t\tselectCount: ${q.selectCount},`);
		}
		lines.push("\t},");
	}

	lines.push("];");
	lines.push("");

	return lines.join("\n");
}

function generateConfigFile(certId, bank, importPath) {
	const meta = certMeta[certId];
	const domainsObj = {};
	bank.domains.forEach((name, idx) => {
		const domainId = bank.domainMap[name] || `D${idx + 1}`;
		domainsObj[domainId] = {
			id: domainId,
			name,
			weight:
				Math.round(
					(bank.questions.filter((q) => q.domain === domainId).length / bank.totalQuestions) * 1000,
				) / 10,
		};
	});

	const examBlueprint = {};
	for (const [domainName, count] of Object.entries(bank.blueprint)) {
		const domainId = bank.domainMap[domainName] || "D1";
		examBlueprint[domainId] = count;
	}

	const lines = [
		"// Generated CPQ certification configuration",
		"",
		`import type { CertificationConfig } from "${importPath}";`,
		"",
		"export const config: CertificationConfig = {",
		`\tslug: ${JSON.stringify(meta.slug)},`,
		`\ttitle: ${JSON.stringify(meta.title)},`,
		`\tsubtitle: ${JSON.stringify(meta.subtitle)},`,
		`\tdescription: ${JSON.stringify(meta.description)},`,
		"\ttheme: {",
		`\t\tbrand: ${JSON.stringify(meta.brand)},`,
		`\t\tbrand2: ${JSON.stringify(meta.brand2)},`,
		`\t\tbrandSoft: ${JSON.stringify(meta.brandSoft)},`,
		"\t},",
		"\tdomains: {",
	];

	for (const [id, domain] of Object.entries(domainsObj)) {
		lines.push(
			`\t\t${JSON.stringify(id)}: { id: ${JSON.stringify(id)}, name: ${JSON.stringify(
				domain.name,
			)}, weight: ${domain.weight} },`,
		);
	}

	lines.push("\t},");
	lines.push("\texamBlueprint: {");
	for (const [id, count] of Object.entries(examBlueprint)) {
		lines.push(`\t\t${JSON.stringify(id)}: ${count},`);
	}
	lines.push("\t},");
	lines.push(`\ttotalQuestions: ${Math.min(50, bank.totalQuestions)},`);
	lines.push(`\texamMinutes: ${meta.minutesPerQuestion * Math.min(50, bank.totalQuestions)},`);
	lines.push('\tblueprintSource: "derived",');
	lines.push("};");
	lines.push("");

	return lines.join("\n");
}

function formatWithBiome(paths) {
	if (!paths.length) {
		return;
	}
	if (!existsSync(biomeBin)) {
		console.warn(
			"⚠ Biome not found at node_modules/.bin/biome — generated files were NOT formatted.",
		);
		console.warn(`  Please run: pnpm exec biome format --write ${paths.join(" ")}`);
		return;
	}
	try {
		execFileSync(biomeBin, ["format", "--write", ...paths], {
			cwd: projectRoot,
			stdio: "inherit",
		});
	} catch (_error) {
		throw new Error(
			"Biome formatting failed — generated files may not pass `pnpm exec biome check .`.",
		);
	}
}

function rejectDuplicateObjectKeys(node) {
	if (node.type === "ObjectExpression") {
		const keys = new Set();
		for (const property of node.properties) {
			const key = property.key.name ?? property.key.value;
			if (keys.has(key)) {
				throw new Error(`Duplicate snapshot object key: ${JSON.stringify(key)}`);
			}
			keys.add(key);
			rejectDuplicateObjectKeys(property.value);
		}
		return;
	}
	if (node.type === "ArrayExpression") {
		for (const element of node.elements) {
			if (element) {
				rejectDuplicateObjectKeys(element);
			}
		}
	}
}

function parseSnapshot(snapshotText) {
	let expression;
	try {
		expression = parse(`(${snapshotText})`, { ecmaVersion: "latest" }).body[0].expression;
	} catch (error) {
		throw new Error(`Invalid CPQ snapshot JSON: ${error.message}`);
	}
	rejectDuplicateObjectKeys(expression);
	try {
		return JSON.parse(snapshotText);
	} catch (error) {
		throw new Error(`Invalid CPQ snapshot JSON: ${error.message}`);
	}
}

export function generateCpqBanks(snapshot, sourceDir, { format = true } = {}) {
	const parsedSnapshot = typeof snapshot === "string" ? parseSnapshot(snapshot) : snapshot;
	const validationErrors = validateSnapshotCatalog(parsedSnapshot);
	if (validationErrors.length > 0) {
		throw new Error(`Invalid CPQ snapshot catalog: ${validationErrors.join("; ")}`);
	}

	const banks = Object.fromEntries(
		Object.entries(parsedSnapshot.banks).map(([certId, bank]) => [
			certId,
			applyCpqCorrections(
				bank,
				certId.replace(/^(ccar|ccdv)f$/, (id) => (id === "ccarf" ? "ccar-f" : "ccdv-f")),
			),
		]),
	);
	const generatedFiles = [];

	for (const certId of ["ccaof", "ccarf"]) {
		const bank = banks[certId];
		const meta = certMeta[certId];
		const dir = resolve(sourceDir, meta.slug);
		generatedFiles.push(
			{
				path: resolve(dir, "questions.ts"),
				content: generateQuestionsFile(bank, "../../lib/quiz-types"),
			},
			{
				path: resolve(dir, "config.ts"),
				content: generateConfigFile(certId, bank, "../../lib/quiz-types"),
			},
		);
	}

	// CCAR-P combines the generated CPQ bank with hand-maintained original
	// diagnostic questions in ../diagnostic-questions.ts, merged by the
	// hand-maintained ../questions.ts wrapper. Regeneration must only replace
	// the CPQ slice and the config, never the wrapper or the diagnostic set.
	const ccarpBank = banks.ccarp;
	// The diagnostic questions hard-code CCAR-P domain IDs. Refuse to
	// regenerate the config from a snapshot whose domain map would relabel
	// those IDs (e.g. one scraped before the canonical mapping was pinned).
	for (const [name, id] of Object.entries(CCARP_DOMAIN_MAP)) {
		if (ccarpBank.domains.includes(name) && ccarpBank.domainMap[name] !== id) {
			throw new Error(
				`CCAR-P domain "${name}" maps to "${ccarpBank.domainMap[name]}" in the snapshot, ` +
					`but the diagnostic questions hard-code "${id}". Re-scrape with the canonical domain map.`,
			);
		}
	}
	generatedFiles.push(
		{
			path: resolve(sourceDir, "ccar-p", "cpq", "questions.ts"),
			content: generateQuestionsFile(ccarpBank, "../../../lib/quiz-types"),
		},
		{
			path: resolve(sourceDir, "ccar-p", "config.ts"),
			content: generateConfigFile("ccarp", ccarpBank, "../../lib/quiz-types"),
		},
	);

	const ccdvfBank = banks.ccdvf;
	generatedFiles.push({
		path: resolve(sourceDir, "ccdv-f", "cpq", "questions.ts"),
		content: generateQuestionsFile(ccdvfBank, "../../../lib/quiz-types"),
	});

	for (const file of generatedFiles) {
		mkdirSync(dirname(file.path), { recursive: true });
		writeFileSync(file.path, file.content, "utf-8");
		console.log(`Generated ${file.path}`);
	}

	if (format) {
		console.log("\nFormatting generated files with Biome…");
		formatWithBiome(generatedFiles.map(({ path }) => path));
	}

	console.log("\n✓ Generation complete");
	return generatedFiles.map(({ path }) => path);
}
