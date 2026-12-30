# CCAR-P diagnostic questions — source-driven gap analysis

Recorded December 30, 2026, for `CCAR-P-DIAG-001`–`035`
(`src/certifications/ccar-p/diagnostic-questions.ts`, added in #185). This is
the record `.agents/AGENTS.md` Phase 0 requires before practice questions are
added; it was written after #185 merged, in response to the open review
thread on that PR, and it only states evidence that already existed in the
repository or was counted from the bank on the recording date.

## Sources reviewed

| Source                                                                                                                                                                                                                    | Reviewed                                                                                                                    | Evidence examined                                                                                                                         | Limitation                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [CCAR-P Exam Guide, revised Version 1.1, effective December 7, 2026](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946420/Claude_Certified_Architect_-_Professional_Exam_Guide_Updated_Dec_7.pdf) | December 1, 2026 (see the [CCAR-P source register](../src/content/study/ccar-p/10-sources-and-evidence/source-register.md)) | Domain titles and revised weights: D1 18%, D2 13%, D3 21%, D4 17%, D5 16%, D6 7%, D7 8%; 70 items, 60 scored                              | Objective prose is not reproduced; weights bound the domain mix, they do not validate any single scenario |
| [December 2026 exam format audit](december-2026-exam-format.md)                                                                                                                                                           | December 9–10, 2026                                                                                                         | December practice targets per domain (largest-remainder allocation over 70 local items) and the December 10 recount of the Architect bank | Targets count items, not distinct assessed competencies                                                   |
| Existing CCAR-P bank inventory (`src/certifications/ccar-p/cpq/questions.ts`)                                                                                                                                             | Counted December 30, 2026                                                                                                   | 58 Cert Pro Quest items by domain; question texts compared against the 35 diagnostics (below)                                             | Third-party practice bank, not official exam content                                                      |
| Technical documentation in the source register (Anthropic Engineering, Claude Platform docs, MCP security best practices)                                                                                                 | December 1, 2026                                                                                                            | Architecture, tool-use, context, evaluation, and security concepts behind the scenarios                                                   | Targeted extraction, not a line-by-line audit; product behavior can change                                |

No live exam questions, gated lesson bodies, or third-party question banks
were used to author the diagnostics. All 35 scenarios are original Practice
Lab writing, attributed as such in each question's `source` field.

## Validated gap

Before #185 the bank held 58 items against a 70-item December practice
target, and six of seven domains sat below their target. The shortfall was
largest in the heaviest domains (D3 Integration, D1, D4, D5), so a
December-format mock could not be drawn without repeating items, and
per-domain diagnosis rested on as few as four items (D7).

| Domain                                              | December weight | Bank before | December target | Gap before | Diagnostics added | Bank after |
| --------------------------------------------------- | --------------: | ----------: | --------------: | ---------: | ----------------: | ---------: |
| D1 Solution Design & Architecture                   |             18% |          10 |              13 |         −3 |                 4 |         14 |
| D2 Claude Models, Prompting & Context Engineering   |             13% |           8 |               9 |         −1 |                 5 |         13 |
| D3 Integration                                      |             21% |          11 |              15 |         −4 |                 8 |         19 |
| D4 Evaluation, Testing & Optimization               |             17% |           9 |              12 |         −3 |                 7 |         16 |
| D5 Governance, Safety & Risk Management             |             16% |           8 |              11 |         −3 |                 5 |         13 |
| D6 Stakeholder Communication & Lifecycle Management |              7% |           8 |               5 |         +3 |                 3 |         11 |
| D7 Developer Productivity & Operational Enablement  |              8% |           4 |               5 |         −1 |                 3 |          7 |
| Total                                               |            100% |          58 |              70 |        −12 |                35 |         93 |

The diagnostic mix (D1 4, D2 5, D3 8, D4 7, D5 5, D6 3, D7 3) approximates
the revised December weights rather than only filling the numeric shortfall:
the set doubles as a standalone 35-question diagnostic, so every domain
needs enough items to read a per-domain signal, including D6, which was
already above its mock target. That diagnostic purpose is the explicit
justification for adding items beyond the −12 net gap.

## Question areas added, by domain

- **D1 (002, 006, 012, 028):** workflow-versus-agent pattern choice under
  changing rules, deployment inside an existing cloud boundary, parallel
  subagent exploration, and tasks that should stay human-led.
- **D2 (005, 015, 020, 025, 026):** model tiering for high-volume
  classification, conflicting prompt/example signals, context degradation in
  long sessions, prompt-cache invalidation by dynamic prefixes, and packaging
  rare procedures as skills.
- **D3 (001, 007, 008, 011, 016, 019, 027, 031):** least-privilege tool
  caps with human approval, idempotency after ambiguous timeouts, retrieval
  over a large changing corpus, tool-schema/context budgeting, API-versus-MCP
  integration boundaries, latency budgeting, downstream rate-limit controls,
  and MCP server authentication.
- **D4 (003, 009, 013, 014, 017, 023, 033):** eval sets that miss production
  failure modes, underpowered prompt comparisons, LLM-as-judge bias, model
  version upgrades, adversarial/edge eval coverage, failure analysis from
  traces, and cost-per-success optimization.
- **D5 (004, 010, 018, 024, 029):** prompt injection through retrieved
  content, reversibility-tiered approval, third-party plugin permissions,
  multi-tenant isolation boundaries, and bias source analysis.
- **D6 (021, 032, 035):** negotiating impossible requirements, honest ADR
  content, and production handoff completeness.
- **D7 (022, 030, 034):** standardizing Claude Code workflows across a team,
  permission modes on shared CI runners, and headless CI automation with
  human review.

## Overlap with existing Practice Lab questions

Counted December 30, 2026, against the 58 pre-existing CCAR-P items: no
diagnostic question text duplicates an existing item, and the closest
pairwise wording similarity (Jaccard over content words) is 0.15
(`CCAR-P-DIAG-017` vs `CPQ-ccarp-4.2`, `CCAR-P-DIAG-025` vs
`CPQ-ccarp-2.2`, `CCAR-P-DIAG-004` vs `CPQ-ccarp-5.5`) — same-domain
neighbours on related concepts, not rewordings. Concept-level overlap with
other certifications' study notes is inventoried in the source register's
gap-analysis table and was treated as a baseline, not as coverage of the
Architect blueprint.

## Limitations and follow-up

- Item counts above target do not establish objective-level coverage. The
  mock stays at 50 questions / 100 minutes until an objective-gap review
  supports the December 70-item format, as recorded in the
  [exam format audit](december-2026-exam-format.md).
- Scenario correctness rests on the concepts in the reviewed documentation
  above; recheck current Anthropic documentation before treating any item as
  deployment guidance.
- This record is retrospective for #185. Future question batches record
  their gap analysis before the PR opens, per Phase 0.
