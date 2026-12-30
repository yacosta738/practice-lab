---
title: "CCAR-P Source Register"
aliases: []
type: moc
certification: CCAR-P
status: study-synthesis
source_kind: official-exam-guides-and-public-source-register
updated: '2026-12-01'
tags:
- certification/ccar-p
- type/source-register
- method/provenance
---

> This register records source provenance for original independent personal study. It does not
> establish Academy lesson completion, objective-level course coverage, or Anthropic authorship or
> endorsement.

## Guide records and separate weight sets

For exams through **2026-12-06**, the guide of record is the [Claude Certified Architect –
Professional Exam Guide, Version 1.1, effective November 2026](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946331/Claude_Certified_Architect_-_Professional_Exam_Guide.pdf).
It was retrieved and reviewed on **2026-12-01** through direct HTTPS PDF extraction; all **12 of 12
pages** were available.

For exams from **2026-12-07**, the guide of record is the revised [Claude Certified Architect –
Professional Exam Guide, Version 1.1, effective December 7, 2026](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946420/Claude_Certified_Architect_-_Professional_Exam_Guide_Updated_Dec_7.pdf).
It was also retrieved and reviewed on **2026-12-01** through direct HTTPS PDF extraction; all **17 of
17 pages** were available. The revised guide is a distinct, future-effective source at the review
date. It changes domain weights and objective headings. The revised objective wording is not
reproduced here.

The certification page states that the November guide applies to exams through **2026-12-06** and the
revised guide applies from **2026-12-07**; the November PDF itself does not print an end
date. The two sets below remain separate. The revised set must not be presented as current before
its effective date. For cross-version comparison, the table uses the November guide's domain titles
and keeps each weight set in a separate column. Neither PDF is stored in this archive.

| Domain | Version 1.1, effective November 2026 (exams through 2026-12-06) | Revised Version 1.1 (exams from 2026-12-07) |
|---|---|---|
| D1 — Solution Design & Architecture | 17% | 18% |
| D2 — Claude Models, Prompting & Context Engineering | 13% | 13% |
| D3 — Integration | 19% | 21% |
| D4 — Evaluation, Testing & Optimization | 16% | 17% |
| D5 — Governance, Safety & Risk Management | 14% | 16% |
| D6 — Stakeholder Communication & Lifecycle Management | 14% | 7% |
| D7 — Developer Productivity & Operational Enablement | 7% | 8% |

The study index and note pages use the November weights for builds through **2026-12-06** (UTC)
and show the revised weights in a separate preview. Builds from **2026-12-07** (UTC) use the
revised weights as the primary set. The quiz configuration remains independent and unchanged;
its domain distribution is derived from the local practice bank.

## Certification terms and exam policy

The public [Certification Terms and Conditions PDF](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F34hhd92iyp94a0gtbr15cy5jk%2Fpublic%2F1782870634%2FCertification+Terms+and+Conditions.pdf)
and [Anthropic Certification Exam Policy PDF](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F34hhd92iyp94a0gtbr15cy5jk%2Fpublic%2F1782870704%2FAnthropic+Certification+Exam+Policy.pdf)
were retrieved and reviewed on **2026-12-01** through direct HTTPS PDF extraction (HTTP 200; six
and three pages). The terms protect non-public information and Anthropic intellectual property in
courses and exams. The exam policy treats exam content as confidential and prohibits copying,
disclosure, or reconstruction. This study material uses published guide scope and weights plus
original synthesis; it contains no exam questions or lesson content. This is a source-boundary summary,
not legal advice.

## Source-driven gap analysis

The [CCDV-F 25-competency coverage matrix](../../ccdv-f/exam-blueprint-and-coverage/) was consulted
as an existing-material inventory. Its original cross-certification review found no new CCDV-F gap;
the separate 2026-12-01 Academy archive audit in `docs/certification-content-review.md` identifies
focused CCDV-F 5.1 and 5.4 enrichments. Those changes are separate from this Architect slice, which
adds no CCDV-F material.

The 35 original diagnostic questions added on 2026-12-30 (`CCAR-P-DIAG-001`–`035`) have their own
record: [CCAR-P diagnostic gap analysis](https://github.com/yacosta738/practice-lab/blob/main/docs/ccar-p-diagnostic-gap-analysis.md) lists
the sources reviewed, the per-domain gap against the December practice targets, the question
areas added, and the measured overlap with the pre-existing bank.

Existing CCDV-F, CCDV-P, and CCAO-F notes contain technical material that overlaps with parts of the
Architect track. They were treated as an overlap baseline, not as evidence that the official
Architect blueprint is interchangeable with another certification. These additions provide one
short, original architecture decision synthesis per official Architect domain and avoid reproducing
existing implementation notes.

| Architect domain | Existing Practice Lab overlap | Why this original Architect synthesis is retained |
|---|---|---|
| D1 | CCDV-P architecture and CCAO-F solution-design notes | Connect business outcomes and operating constraints to architecture choice and ownership. |
| D2 | CCDV-F/CCDV-P model, prompt, and context notes | Frame model and context choices as system-level trade-offs, not isolated techniques. |
| D3 | CCDV-F/CCDV-P integration notes | Focus on enterprise boundaries, identity, operations, and cross-system failure ownership. |
| D4 | CCDV-F evaluation and CCAO-F output-evaluation notes | Join task-specific quality checks to release decisions and operational optimization. |
| D5 | CCDV-F security and CCAO-F responsible-use notes | Center risk ownership, data paths, mitigations, and reassessment in the architecture. |
| D6 | CCAO-F workflow and communication material | Add lifecycle ownership, stakeholder alignment, and decision records for delivery. |
| D7 | CCDV-F/CCDV-P Claude Code and operations notes | Focus on team enablement, workflow outcomes, and operational ownership. |

## Public Architect path and course descriptions

The archive README and capture summary report that public course pages were captured on
**2026-11-27**. The local Markdown captures listed below were reviewed on **2026-12-01** for their
public titles, summaries, curriculum metadata, and links. No direct live request to these Skilljar
course pages was made during this review. The evidence does not include gated lesson bodies, slides,
videos, exercises, quizzes, or completion. The saved authenticated Module 1 and Module 5 HTML files
were not opened. Archive paths are relative to
`/Users/acosta/Documents/ChatGPT/Anthropic Certification ￼/Anthropic Partner Academy/`.

| Public source | Domain association for discovery | Local evidence reviewed 2026-12-01 and limitation |
|---|---|---|
| [Claude Architect learning path](https://anthropic-partners.skilljar.com/path/claude-architect) | D1–D7 track overview | `academy-guides/claude-architect.md`; public path overview and course list, captured 2026-11-27. No lesson text. |
| [CCAR-P certification page](https://anthropic-partners.skilljar.com/claude-certified-architect-professional-certification); [exam-prep course directory](https://anthropic-partners.skilljar.com/page/claude-certification-exam-prep-courses) | Exam version, guide links, and course discovery | `academy-guides/claude-certified-architect-professional-certification.md`; `academy-guides/claude-certification-exam-prep-courses.md`; public metadata only. The certification page identifies the two date-bound versions. |
| [Claude Platform & Solution Design](https://anthropic-partners.skilljar.com/claude-platform-solution-design) | D1 | `public-course-pages/claude-platform-solution-design.md`; public description and learning-objective summary, not lesson text. |
| [Workflow Integration & Solution Design](https://anthropic-partners.skilljar.com/workflow-integration-solution-design) | D1, D6 | `public-course-pages/workflow-integration-solution-design.md`; public description and learning-objective summary, not lesson text. |
| [Product Foundations](https://anthropic-partners.skilljar.com/product-foundations) | D1, D2 | `public-course-pages/product-foundations.md`; public description and curriculum metadata, not lesson text. |
| [Claude Platform & Model Foundations](https://anthropic-partners.skilljar.com/claude-platform-model-foundations) | D2 | `public-course-pages/claude-platform-model-foundations.md`; public description and learning-objective summary, not lesson text. |
| [Claude Platform 101](https://anthropic-partners.skilljar.com/claude-platform-101) | D2, D3 | `public-course-pages/claude-platform-101.md`; public description and curriculum outline, not lesson text. |
| [Claude Code 101](https://anthropic-partners.skilljar.com/claude-code-101) | D7 | `public-course-pages/claude-code-101.md`; public description and curriculum outline, not lesson text. |
| [Introduction to Model Context Protocol](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol) | D3 | `public-course-pages/introduction-to-model-context-protocol.md`; public description and curriculum summary, not lesson text. |
| [Deployment Architecture](https://anthropic-partners.skilljar.com/deployment-architecture) | D1, D3 | `public-course-pages/deployment-architecture.md`; public description and curriculum summary, not lesson text. |
| [Enterprise Integration & Production](https://anthropic-partners.skilljar.com/enterprise-integration-production) | D3 | `public-course-pages/enterprise-integration-production.md`; public description and learning-objective summary, not lesson text. |
| [Delivery Methodology](https://anthropic-partners.skilljar.com/delivery-methodology) | D1, D6 | `public-course-pages/delivery-methodology.md`; public description and curriculum summary, not lesson text. |
| [Team Enablement & Operational Productivity](https://anthropic-partners.skilljar.com/developer-productivity-enablement) | D7 | `public-course-pages/developer-productivity-enablement.md`; public description and learning-objective summary, not lesson text. |
| [Responsible AI, Safety & Risk for Architects](https://anthropic-partners.skilljar.com/responsible-ai-safety-risk-for-architects) | D5 | `public-course-pages/responsible-ai-safety-risk-for-architects.md`; public description and learning-objective summary, not lesson text. |
| [Production Engineering, Evals & Security](https://anthropic-partners.skilljar.com/production-engineering-evals-security) | D4, D5 | `public-course-pages/production-engineering-evals-security.md`; public description and learning-objective summary, not lesson text. |

The path and course pages are discovery evidence only. Domain associations do not establish lesson
review or course coverage. No Architect SCORM lessons or course-completion evidence were available.

## Technical documentation reviewed

Each page below was publicly accessed on **2026-12-01** (HTTP 200) and reviewed through targeted
text extraction. This was not a line-by-line audit. Product behavior, model availability, limits,
settings, and security recommendations can change; recheck current documentation before deployment.

| Source | Evidence examined | Limitation |
|---|---|---|
| [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) | General workflow and agent patterns and their trade-offs. | Used for general architecture only; product details may change. The URL currently resolves to Anthropic's research path. |
| [Claude Platform tool-use overview](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) | Tool definitions, model tool-use requests, application execution, and result handoff. | API details and availability can change. |
| [Claude Platform context management](https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-tool-context) | Public approaches to limit tool-context growth. | Feature support and behavior are version-sensitive. |
| [Claude Platform structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) | Schema-constrained output and refusal or incomplete-output limits. | Schema conformance does not establish truth; current feature constraints can change. |
| [Claude Platform evaluation guide](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) | Task-specific criteria, evaluation sets, and grader trade-offs. | Not a complete statistical evaluation standard. |
| [Claude Code settings](https://code.claude.com/docs/en/settings) | Settings scopes and precedence concepts. | Keys and runtime behavior are version-sensitive. |
| [MCP security best practices, specification 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28/basic/security_best_practices) | Authorization boundaries, token handling, request safety, and consent principles. | Versioned specification guidance; implementations need their own threat and control review. |

## Related evidence and exclusions

- A separate original Module 5 paraphrase was reported as reviewed with **8/9 checkpoints** and
  **92% progress**, not complete. It informed only the original high-level CCAR-P D7 synthesis. It
  is not Architect Academy lesson evidence and does not establish course completion.
- The AI Capabilities and Limitations course has only lesson **1 of 14** paraphrased in a separate
  CCDV-F source review. It is not Architect course evidence and was not used here.
- A separate AI Fluency Framework overview PDF has a **CC BY-NC-SA 4.0** notice, but its direct
  asset URL and relation to that lesson are unverified. It was not used in these notes.
- No saved Architect SCORM lessons or Academy completion evidence were available. No unrelated
  course or skill is presented as completed.
- Official objective/task prose and course page or lesson content are not reproduced in these notes.