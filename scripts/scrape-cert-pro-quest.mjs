#!/usr/bin/env node
/**
 * scrape-cert-pro-quest.mjs
 *
 * Resilient scraper for https://cert-pro-quest.lovable.app/
 *
 * 1. Fetches the portal HTML and discovers the current hashed JS data asset
 *    (does NOT hardcode the asset hash).
 * 2. Parses the bundle AST and extracts only literal catalog data.
 * 3. Validates all 4 banks and question fields.
 * 4. Writes a deterministic raw snapshot to tmp/cpq-raw-snapshot.json.
 *
 * Usage:
 *   node scripts/scrape-cert-pro-quest.mjs [--output tmp/cpq-raw-snapshot.json]
 */

import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { extractExamCatalog } from "./lib/cpq-extract.mjs";
import {
	buildDomainMap,
	CCARP_DOMAIN_MAP,
	deriveBlueprint,
	normalizeQuestion,
} from "./lib/cpq-normalize.mjs";
import { writeCpqSnapshot } from "./lib/cpq-snapshot.mjs";
import { validateExamCatalog, validateExamQuestions } from "./lib/cpq-validate.mjs";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

const PORTAL_URL = "https://cert-pro-quest.lovable.app/";
const REQUEST_TIMEOUT_MS = 30_000;
const DEFAULT_OUTPUT = resolve(projectRoot, "tmp", "cpq-raw-snapshot.json");

// Parse CLI args
const args = process.argv.slice(2);
const outputFlagIdx = args.indexOf("--output");
const OUTPUT = outputFlagIdx >= 0 ? args[outputFlagIdx + 1] : DEFAULT_OUTPUT;

// ---------------------------------------------------------------------------
// Step 1: Fetch HTML and discover the exams JS asset
// ---------------------------------------------------------------------------

console.log("Fetching portal HTML…");
const htmlRes = await fetch(PORTAL_URL, {
	signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
});
if (!htmlRes.ok) {
	throw new Error(`Portal returned ${htmlRes.status}: ${htmlRes.statusText}`);
}
const html = await htmlRes.text();

// Find all JS asset references in the HTML (both src= and href= for modulepreload)
const assetRegex = /(?:src|href)="\/assets\/([^"]+\.js)"/g;
const assets = [];
let match;
/* biome-ignore lint/suspicious/noAssignInExpressions: assignment in while condition is the standard pattern for regex exec */
while ((match = assetRegex.exec(html)) !== null) {
	assets.push(match[1]);
}

// The exams asset contains "exams" in the name
const examsAsset = assets.find((a) => a.startsWith("exams-"));
if (!examsAsset) {
	throw new Error(`Could not find exams JS asset. Found assets: ${JSON.stringify(assets)}`);
}
console.log(`Discovered exams asset: ${examsAsset}`);

// ---------------------------------------------------------------------------
// Step 2: Fetch and parse the exams bundle as data (never execute it)
// ---------------------------------------------------------------------------

console.log("Fetching exams bundle…");
const bundleUrl = `${PORTAL_URL}assets/${examsAsset}`;
const bundleRes = await fetch(bundleUrl, {
	signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
});
if (!bundleRes.ok) {
	throw new Error(`Bundle returned ${bundleRes.status}: ${bundleRes.statusText}`);
}
const bundleText = await bundleRes.text();
console.log(`Bundle size: ${bundleText.length} bytes`);

// Extract literal catalog data from bundle syntax. Never evaluate downloaded code.
console.log("Extracting exam catalog from bundle syntax…");
const exams = extractExamCatalog(bundleText);

console.log("\nValidating exam banks…");
const catalogErrors = validateExamCatalog(exams);
if (catalogErrors.length > 0) {
	throw new Error(`Invalid exam catalog: ${catalogErrors.join("; ")}`);
}

const validationErrors = [];
for (const exam of exams) {
	console.log(`  ${exam.code}: ${exam.questions.length} questions, ${exam.domains.length} domains`);

	validationErrors.push(...validateExamQuestions(exam));
}
if (validationErrors.length > 0) {
	console.error("\nValidation errors:");
	for (const e of validationErrors.slice(0, 20)) {
		console.error(`  ${e}`);
	}
	if (validationErrors.length > 20) {
		console.error(`  … and ${validationErrors.length - 20} more`);
	}
	throw new Error(`${validationErrors.length} validation error(s)`);
}

console.log("  ✓ All validations passed");

// ---------------------------------------------------------------------------
// Step 5: Build normalized data
// ---------------------------------------------------------------------------

console.log("\nNormalizing question banks…");

// Build domain maps for each cert (D1, D2, … in site order)
const certDomainMaps = {};
for (const exam of exams) {
	certDomainMaps[exam.id] = buildDomainMap(exam.domains);

	// For CCDV-F, override with the canonical mapping
	if (exam.id === "ccdvf") {
		// Use the built-in CCDV-F mapping from cpq-normalize
		const ccdvfMap = {
			"Agents and Workflows": "D1",
			"Applications and Integration": "D2",
			"Claude Code": "D3",
			"Eval, Testing, and Debugging": "D4",
			"Model Selection and Optimization": "D5",
			"Prompt and Context Engineering": "D6",
			"Security and Safety": "D7",
			"Tools and MCPs": "D8",
		};
		certDomainMaps[exam.id] = ccdvfMap;
	}

	// CCAR-P diagnostic questions hard-code domain IDs, so pin the canonical
	// name-to-ID mapping instead of deriving IDs from upstream domain order.
	if (exam.id === "ccarp") {
		certDomainMaps[exam.id] = { ...CCARP_DOMAIN_MAP };
	}
}

const normalizedBanks = {};
for (const exam of exams) {
	const domainMap = certDomainMaps[exam.id];
	const questions = exam.questions.map((q) => normalizeQuestion(exam.id, q, domainMap));

	// Derive blueprint
	const domainCounts = {};
	for (const q of exam.questions) {
		domainCounts[q.domain] = (domainCounts[q.domain] || 0) + 1;
	}
	const blueprint = deriveBlueprint(domainCounts, Math.min(50, exam.questions.length));

	normalizedBanks[exam.id] = {
		code: exam.code,
		title: exam.title,
		blurb: exam.blurb,
		domains: exam.domains,
		domainMap,
		blueprint,
		questions,
		totalQuestions: questions.length,
	};

	console.log(`  ${exam.code}: ${questions.length} normalized questions`);
}

// ---------------------------------------------------------------------------
// Step 6: Write snapshot
// ---------------------------------------------------------------------------

const snapshot = {
	version: 1,
	source: {
		url: PORTAL_URL,
		label: "Cert Pro Quest — practice bank by Matthew Purcell (not official exam content)",
		scrapedAt: new Date().toISOString(),
		asset: examsAsset,
	},
	banks: normalizedBanks,
};

writeCpqSnapshot(OUTPUT, snapshot);
console.log(`\n✓ Snapshot written to ${OUTPUT}`);

// Print summary
console.log("\n--- Summary ---");
for (const [id, bank] of Object.entries(normalizedBanks)) {
	console.log(`${bank.code} (${id}):`);
	console.log(`  Questions: ${bank.totalQuestions}`);
	console.log(`  Domains: ${bank.domains.length}`);
	console.log(`  Blueprint: ${JSON.stringify(bank.blueprint)}`);
}
console.log(
	`\nTotal questions: ${Object.values(normalizedBanks).reduce((s, b) => s + b.totalQuestions, 0)}`,
);
