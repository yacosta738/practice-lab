// CCAO-F certification configuration

import type { CertificationConfig } from "../../lib/quiz-types";

export const config: CertificationConfig = {
	slug: "ccao-f",
	title: "Claude Certified Associate — Foundations",
	subtitle: "CCAO-F",
	description:
		"Practice questions covering business-user fundamentals: prompting, output evaluation, product selection, governance, and troubleshooting.",
	theme: {
		brand: "#4a90d9",
		brand2: "#3a7bc8",
		brandSoft: "rgba(74, 144, 217, 0.08)",
	},
	domains: {
		D1: { id: "D1", name: "Prompting and Task Execution", weight: 14 },
		D2: { id: "D2", name: "Output Evaluation and Validation", weight: 21 },
		D3: { id: "D3", name: "Product and Model Selection", weight: 12 },
		D4: { id: "D4", name: "Workflow Integration and Solution Design", weight: 16 },
		D5: { id: "D5", name: "Configuration and Knowledge Management", weight: 12 },
		D6: { id: "D6", name: "Governance, Risk, and Responsible Use", weight: 15 },
		D7: { id: "D7", name: "Troubleshooting and Optimization", weight: 10 },
	},
	// D7 remains available for targeted practice; it is not a December mock domain.
	examBlueprint: {
		D1: 11,
		D2: 14,
		D3: 10,
		D4: 13,
		D5: 10,
		D6: 12,
	},
	totalQuestions: 70,
	examMinutes: 120,
	passingScore: 720,
	blueprintSource: "derived",
	examGuideNote:
		"The December 7, 2026 official exam has 70 items in 120 minutes (60 scored, 10 unscored) and a passing scaled score of 720/1,000. It has six domains. This independent mock uses 70 questions in 120 minutes, with a rounded mix based on the six current domains. Troubleshooting remains available in targeted practice. The mock scores all 70; raw accuracy is not the official scaled score.",
};
