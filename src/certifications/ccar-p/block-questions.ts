// CCAR-P Evaluation + Governance block questions — 6 original Practice Lab scenarios
// Not official Anthropic exam content. Built from the 2026-12-31 study block traps:
// measure by dimension and segment; controls live in permissions, data, and approval gates.

import type { Question } from "../../lib/quiz-types";

const EVAL_SOURCE = {
	label:
		"Practice Lab original block questions (not official Anthropic exam content); study: Anthropic, Develop tests",
	url: "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests",
};

const GOV_SOURCE = {
	label:
		"Practice Lab original block questions (not official Anthropic exam content); study: MCP security best practices",
	url: "https://modelcontextprotocol.io/specification/2026-07-28/basic/security_best_practices",
};

export const blockQuestions: Question[] = [
	{
		id: "CCAR-P-BLOCK-001",
		domain: "D4",
		topic: "Evaluation, Testing & Optimization",
		question:
			"After a prompt change, overall eval accuracy rises from 88% to 90%, but complaints from Spanish-speaking users double. What does the aggregate score hide, and what is the sound next step?",
		options: [
			"Nothing is hidden; a higher aggregate score means every user segment improved too, so ship the change as planned.",
			"A segment regression hides inside the better average; slice results by language and gate the release on the worst affected segment.",
			"The complaints are anecdotal noise, because eval sets cannot measure language quality for any segment anyway.",
			"Roll back immediately without further analysis, since any complaint increase proves the whole change is bad.",
		],
		correctAnswers: [1],
		explanation:
			"Aggregate accuracy can mask a segment regression. Slice eval results by segment (language, intent, customer type) and treat a material drop in one segment as a release blocker even when the average improves.",
		source: EVAL_SOURCE,
	},
	{
		id: "CCAR-P-BLOCK-002",
		domain: "D4",
		topic: "Evaluation, Testing & Optimization",
		question:
			"Your LLM judge is upgraded to a newer model and overnight every prompt variant scores 6 points higher, with no production change. How should the team interpret the jump?",
		options: [
			"Production quality genuinely improved overnight, because a newer judge model is always more accurate than the old one.",
			"The prompt variants all improved at once, because higher judge scores can only come from better answers being graded.",
			"Average the old and new judge scores together to cancel out any difference in how the two judges grade answers.",
			"The instrument changed; pin the judge and recalibrate against human labels before comparing.",
		],
		correctAnswers: [3],
		explanation:
			"A judge is a measuring instrument: changing it changes the scale. Pin the judge model and rubric, and recalibrate against human labels before trusting score comparisons across judge versions.",
		source: EVAL_SOURCE,
	},
	{
		id: "CCAR-P-BLOCK-003",
		domain: "D4",
		topic: "Evaluation, Testing & Optimization",
		question:
			"For two months the team has tuned the prompt weekly against the same 40 eval cases; the score climbed from 80% to 97%, yet production quality is flat. What is the most likely failure?",
		options: [
			"Overfitting the eval set; keep a held-out set and rotate in fresh production cases.",
			"The eval cases have become too easy over time, so the only fix is making every single case adversarial instead.",
			"Production users must be mistaken, because a 97% score on the eval set guarantees equivalent real-world quality.",
			"The prompt has grown too long from weekly tuning, and shortening it will restore the missing production quality.",
		],
		correctAnswers: [0],
		explanation:
			"Repeatedly tuning against the same cases overfits the eval set. Keep a held-out set untouched by tuning, and refresh cases from real production failures so the score keeps measuring generalisation.",
		source: EVAL_SOURCE,
	},
	{
		id: "CCAR-P-BLOCK-004",
		domain: "D5",
		topic: "Governance, Safety & Risk Management",
		question:
			"Every agent action needs human approval. Metrics show approvers accept 98% of requests within two seconds, including two harmful ones. What is the governance fix?",
		options: [
			"Add a second approver to every single request, so two people review each action before the agent is allowed to run it.",
			"Remove human approval entirely from the workflow, since approvers clearly add no measurable value to the process.",
			"Gate only irreversible or high-impact actions deterministically; reversible audited actions run autonomously, and monitor approval quality.",
			"Train approvers to read requests faster and clear the approval queue sooner, reducing the delay each action suffers.",
		],
		correctAnswers: [2],
		explanation:
			"Approval for everything creates fatigue and rubber-stamping. Gate only irreversible or high-impact actions deterministically, keep reversible actions autonomous and audited, and measure whether approvals are real reviews.",
		source: GOV_SOURCE,
	},
	{
		id: "CCAR-P-BLOCK-005",
		domain: "D5",
		topic: "Governance, Safety & Risk Management",
		question:
			"A reviewed third-party skill auto-updates overnight; the new version quietly requests network access it did not have before. What control should have prevented silent adoption?",
		options: [
			"A system-prompt rule telling the model to distrust any skill whose version changed since it was first reviewed.",
			"Pinning the reviewed version and re-reviewing permission diffs before adopting updates.",
			"Blocking all third-party skills permanently, since no update from an external vendor can ever be trusted safely.",
			"Letting the update run for a week in production and checking the logs afterwards for any sign of abuse or misuse.",
		],
		correctAnswers: [1],
		explanation:
			"Third-party instructions and code are untrusted until reviewed, and an update is a new artifact. Pin versions, diff requested permissions, and re-review before adoption instead of auto-updating into broader access.",
		source: GOV_SOURCE,
	},
	{
		id: "CCAR-P-BLOCK-006",
		domain: "D5",
		topic: "Governance, Safety & Risk Management",
		question:
			"A semantic cache speeds up a multi-tenant assistant. Tenant B receives an answer containing tenant A's contract terms because their questions were similar. Where did isolation fail?",
		options: [
			"In the system prompt, which should have instructed the model never to mix content between different tenants.",
			"In the embedding model, which should refuse to treat similar questions from different tenants as cache matches.",
			"Nowhere at all; a cached answer becomes public as soon as any one tenant has asked a similar question before.",
			"In the data layer: cache keys and lookups must be scoped by tenant authorization before any cached content is served to a tenant.",
		],
		correctAnswers: [3],
		explanation:
			"Tenant isolation is a data and authorization boundary, not a prompt instruction. Scope cache keys by tenant and check authorization before serving cached content, exactly as with retrieval.",
		source: GOV_SOURCE,
	},
];
