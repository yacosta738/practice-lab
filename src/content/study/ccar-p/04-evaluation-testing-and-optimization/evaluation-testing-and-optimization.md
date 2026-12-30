---
title: "Evaluation, Testing, and Optimization"
aliases: []
type: atomic-note
certification: CCAR-P
domain: D4
domain_name: Evaluation, Testing & Optimization
status: study-synthesis
source_kind: exam-guide-and-public-documentation-synthesis
updated: '2026-12-30'
tags:
- certification/ccar-p
- domain/evaluation-testing-optimization
- type/concept
---

> Define acceptable behavior before tuning a system, then test the decision that matters to its users.

**Official blueprint area:** D4 — Evaluation, Testing & Optimization (16% in the Version 1.1 guide
effective November 2026, current through 2026-12-06). The separate guide effective 2026-12-07 is
documented in the [source register](../source-register/).

## Evaluation checklist

- Translate user and business needs into observable success and failure criteria.
- Build a task-specific test set with representative cases, edge conditions, irrelevant input, and
  known failure patterns.
- Select a grading method that fits each criterion: deterministic checks for measurable invariants,
  human judgment for high-stakes nuance, and model-assisted grading only with a tested rubric.
- Review false positives, false negatives, and disagreement before using a score as a release gate.
- Compare changes on the same evaluation cases and record the prompt, model, tools, and configuration
  versions.
- Measure quality alongside latency, cost, and operational impact; do not optimize one metric in
  isolation.
- Recheck production behavior for drift and route material regressions to an owner.

## Decision guidance

- Use a release gate when an evaluation measures a material risk or user outcome and has a clear
  response when it fails.
- Keep a human review when the cost of a mistaken automated grade is high.
- Prefer an inexpensive deterministic grader when a stable rule captures the requirement.
- Tune the bottleneck shown by the evaluation data; avoid changing models or prompts without a
  comparison that can detect a regression.

## Trap patterns

| If an option says… | Problem | What usually wins |
| --- | --- | --- |
| "Overall accuracy is high, ship it" | Hides groundedness, invented citations, and segment regressions | Metrics per dimension and per segment; gate on the worst affected segment |
| "Up 2 points on 50 cases, one run" | Small n and a single run mean variance, not signal | Repeat runs, intervals, enough cases before concluding |
| "The LLM judge prefers the long answer" | Position and verbosity bias in the judge | Swap order, explicit rubric, calibration, pinned judge version |
| "New model, same prompts" | Behaviour changes without a new baseline | Pin versions, re-evaluate, re-tune, and re-baseline before migrating |
| "Only happy-path cases" | No real or adversarial coverage | Real plus adversarial cases, sliced by segment |
| "Cheapest cost per call" | Cheap per call can be expensive per task | Cost per successful outcome |
| "It failed, retry the prompt" | No root cause, so the failure returns | Isolate from traces and turn it into a permanent eval case |
| "We tune against the same 40 cases weekly" | Overfitting the eval set while production stays flat | Held-out set never tuned against; rotate in fresh production cases |

Rule of thumb: **measure per dimension and segment, with variance controlled, and turn every
production failure into an eval case.** Practice: `CCAR-P-BLOCK-001`–`003`.

## References

- [CCAR-P Version 1.1 exam guide](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946331/Claude_Certified_Architect_-_Professional_Exam_Guide.pdf)
- [Develop tests](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)
- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [Production Engineering, Evals & Security public course description](https://anthropic-partners.skilljar.com/production-engineering-evals-security) — discovery reference, not lesson evidence.

## Evidence limits

This is original independent personal study, not Anthropic-authored or endorsed material. The current
official guide and targeted public documentation were reviewed; this checklist does not reproduce
official objective/task prose. No Architect Academy lesson content or completion evidence was
available; course-page links refer only to public descriptions. See the [CCAR-P source
register](../source-register/) for guide versions, retrieval dates, and limits.