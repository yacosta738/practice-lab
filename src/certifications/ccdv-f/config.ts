// CCDV-F certification configuration

import type { CertificationConfig } from "../../lib/quiz-types";

export const config: CertificationConfig = {
	slug: "ccdv-f",
	title: "Claude Developer Foundations",
	subtitle: "CCDV-F",
	description:
		"Practice all 8 Claude Developer Foundations exam domains with source-linked questions, detailed explanations, and timed mock exams.",
	theme: {
		brand: "#e76f51",
		brand2: "#d45a3d",
		brandSoft: "rgba(231, 111, 81, 0.08)",
	},
	domains: {
		D1: { id: "D1", name: "Agents & Workflows", weight: 17 },
		D2: { id: "D2", name: "Applications & Integration", weight: 20 },
		D3: { id: "D3", name: "Claude Code", weight: 8 },
		D4: { id: "D4", name: "Evals, Testing & Debugging", weight: 10 },
		D5: { id: "D5", name: "Model Selection & Optimization", weight: 12 },
		D6: { id: "D6", name: "Prompt & Context Engineering", weight: 15 },
		D7: { id: "D7", name: "Security & Safety", weight: 8 },
		D8: { id: "D8", name: "Tools & MCPs", weight: 10 },
	},
	examBlueprint: {
		D1: 12,
		D2: 14,
		D3: 6,
		D4: 7,
		D5: 8,
		D6: 10,
		D7: 6,
		D8: 7,
	},
	passingScore: 720,
	totalQuestions: 70,
	examMinutes: 120,
	examGuideNote:
		"The December 7, 2026 official exam has 70 items in 120 minutes (60 scored, 10 unscored) and a passing scaled score of 720/1,000. This independent mock uses 70 questions in 120 minutes, with a rounded mix based on the December domain weights. It scores all 70; raw accuracy is not the official scaled score.",
	// Official domain weights; the local mock counts above round them to 70 items.
	blueprintSource: "official",
};
