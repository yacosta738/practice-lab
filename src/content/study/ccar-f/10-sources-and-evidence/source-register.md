---
title: "CCAR-F Source Register"
aliases: []
type: moc
certification: CCAR-F
status: study-synthesis
source_kind: official-exam-guide-and-public-source-register
updated: '2026-12-01'
tags:
- certification/ccar-f
- type/source-register
- method/provenance
---

> This register records source provenance for original independent personal study. A link does not
> establish course completion, lesson review, or Anthropic authorship or endorsement.

## Guide of record and official weights

The source of record is the [Claude Certified Architect – Foundations Exam Guide, Version 1.1,
effective November 2026](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946250/Claude_Certified_Architect_-_Foundations_Exam_Guide.pdf).
The public PDF was retrieved and reviewed on **2026-12-01** through direct HTTPS PDF text extraction;
all **42 of 42 pages** were available. The PDF is linked, not stored in this archive.

| Domain | Official domain name | Official weight |
|---|---|---:|
| D1 | Agentic Architecture & Orchestration | 27% |
| D2 | Tool Design & MCP Integration | 18% |
| D3 | Claude Code Configuration & Workflows | 20% |
| D4 | Prompt Engineering & Structured Output | 20% |
| D5 | Context Management & Reliability | 15% |

These are official exam-guide weights. The local Practice Lab question mix is derived from the
question bank and is not an official exam allocation; the study-only display override does not
change quiz configuration or behavior.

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
adds no CCDV-F material. The matrix is an overlap baseline, not evidence that the Architect guide
has the same blueprint.

Existing CCDV-F notes cover implementation details in agents, tools/MCP, Claude Code, prompting, and
context. The new notes stay within the five official Architect domains and add concise architecture
decisions rather than copying the more detailed Developer implementation material.

| Architect domain | Existing Practice Lab overlap | Why this original Architect synthesis is retained |
|---|---|---|
| D1 | CCDV-F agent and workflow notes | Add an architecture-level choice among deterministic flow, bounded agent work, and orchestration. |
| D2 | CCDV-F tool and MCP notes | Emphasize capability boundaries, trust, and authorization decisions around integrations. |
| D3 | CCDV-F Claude Code notes | Focus on scope, team configuration, and workflow selection rather than a command reference. |
| D4 | CCDV-F prompt and structured-output notes | Connect prompt contracts and output shape to independent validation and architecture trade-offs. |
| D5 | CCDV-F context and reliability notes | Emphasize context budgeting, provenance, uncertainty handling, and safe resumption. |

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
| [Claude Architect learning path](https://anthropic-partners.skilljar.com/path/claude-architect) | D1–D5 track overview | `academy-guides/claude-architect.md`; public path overview and course list, captured 2026-11-27. No lesson text. |
| [CCAR-F certification page](https://anthropic-partners.skilljar.com/claude-certified-architect-foundations-certification); [exam-prep course directory](https://anthropic-partners.skilljar.com/page/claude-certification-exam-prep-courses) | Exam version, guide link, and course discovery | `academy-guides/claude-certified-architect-foundations-certification.md`; `academy-guides/claude-certification-exam-prep-courses.md`; public metadata only. Official weights were cross-checked against the PDF above. |
| [Claude Platform & Solution Design](https://anthropic-partners.skilljar.com/claude-platform-solution-design) | D1 | `public-course-pages/claude-platform-solution-design.md`; public description and learning-objective summary, not lesson text. |
| [Claude Platform & Model Foundations](https://anthropic-partners.skilljar.com/claude-platform-model-foundations) | D5 | `public-course-pages/claude-platform-model-foundations.md`; public description and learning-objective summary, not lesson text. |
| [Claude Platform 101](https://anthropic-partners.skilljar.com/claude-platform-101) | D2, D4, D5 | `public-course-pages/claude-platform-101.md`; public description and curriculum outline, not lesson text. |
| [Claude Code 101](https://anthropic-partners.skilljar.com/claude-code-101) | D3 | `public-course-pages/claude-code-101.md`; public description and curriculum outline, not lesson text. |
| [Introduction to Model Context Protocol](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol) | D2 | `public-course-pages/introduction-to-model-context-protocol.md`; public description and curriculum summary, not lesson text. |

Course names and domain associations are discovery metadata only. Public course descriptions do not
prove Academy lesson completion or objective-level course coverage. No Architect SCORM lesson or
completion evidence was available.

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

## Evidence exclusions and limitations

- No saved Architect SCORM lessons or Academy completion evidence were available. Course-page
  descriptions are not lesson-body evidence.
- A separate Module 5 paraphrase was reported as 8/9 checkpoints and 92% progress, not complete. It
  is not Architect Academy evidence and is not used as CCAR-F source material.
- The AI Capabilities and Limitations course has only lesson 1 of 14 paraphrased in a separate
  CCDV-F review; it is not Architect course evidence and is not used here.
- A separate AI Fluency Framework overview PDF has a CC BY-NC-SA 4.0 notice, but its direct asset URL
  and relation to that lesson are unverified. It was not used.
- No unrelated course or skill is presented as completed. Exam-guide objective/task wording and
  course page or lesson content are not reproduced in these notes.