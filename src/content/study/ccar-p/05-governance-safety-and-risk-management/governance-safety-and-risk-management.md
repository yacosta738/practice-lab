---
title: "Governance, Safety, and Risk Management"
aliases: []
type: atomic-note
certification: CCAR-P
domain: D5
domain_name: Governance, Safety & Risk Management
status: study-synthesis
source_kind: exam-guide-and-public-documentation-synthesis
updated: '2026-12-30'
tags:
- certification/ccar-p
- domain/governance-safety-risk-management
- type/concept
---

> Safety is a system property: define who can act, what can go wrong, and how the organization detects and responds.

**Official blueprint area:** D5 — Governance, Safety & Risk Management (14% in the Version 1.1
guide effective November 2026, current through 2026-12-06). A separate revision effective
2026-12-07 is recorded in the [source register](../source-register/).

## Risk review checklist

- Identify intended and prohibited uses, affected people, sensitive data, and accountable owners.
- Trace data from collection through model input, tools, storage, output, and deletion.
- Threat-model prompt injection, confused authority, excessive tool access, credential exposure, and
  unsafe downstream actions.
- Apply least privilege, user consent, application-side checks, and human review at consequential
  boundaries.
- Keep an incident path for containment, escalation, evidence preservation, and recovery.
- Reassess risk when a model, tool, data source, workflow, or user population changes.
- Record the residual risk and the person or group that accepts it.

## Decision guidance

- Do not use model refusals or prompt text as the only control for a prohibited action.
- Restrict capabilities before deployment when a task does not require them.
- Add a review or stop condition when impact is high, evidence is weak, or the action is difficult to
  reverse.
- Treat a policy statement as incomplete until controls, owners, and monitoring are identified.

## Trap patterns

| If an option says… | Problem | What usually wins |
| --- | --- | --- |
| "The retrieved document instructs the agent" | Retrieved content is untrusted data | Treat it as data; permissions and approval are the real control |
| "Human approval for everything" | Bottleneck and approval fatigue; rubber-stamping | Deterministic HITL for irreversible or high-impact actions; low-risk, reversible actions autonomous and audited |
| "Third-party skill with broad permissions" | Untrusted code and instructions until reviewed | Review, least-privilege grants, pinned versions, re-review permission diffs on update |
| "The prompt says do not mix tenants" | A prompt is not a security boundary | Tenant isolation in the data and authorization layer, including cache keys |
| "There is bias, tweak the prompt" | The bias type is undiagnosed | Distinguish data, framing, and eval-design bias before changing anything |

Rule of thumb: **controls live in permissions, data, and deterministic approval — never in the
prompt alone.** Practice: `CCAR-P-BLOCK-004`–`006`.

## References

- [CCAR-P Version 1.1 exam guide](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946331/Claude_Certified_Architect_-_Professional_Exam_Guide.pdf)
- [MCP security best practices](https://modelcontextprotocol.io/specification/2026-07-28/basic/security_best_practices)
- [Responsible AI, Safety & Risk for Architects public course description](https://anthropic-partners.skilljar.com/responsible-ai-safety-risk-for-architects) — discovery reference, not lesson evidence.
- [Production Engineering, Evals & Security public course description](https://anthropic-partners.skilljar.com/production-engineering-evals-security) — discovery reference, not lesson evidence.

## Evidence limits

This is original independent personal study, not Anthropic-authored or endorsed material. The current
official guide and targeted public documentation were reviewed; this checklist does not reproduce
official objective/task prose. No Architect Academy lesson content or completion evidence was
available; course-page links refer only to public descriptions. See the [CCAR-P source
register](../source-register/) for guide versions, retrieval dates, and limits.