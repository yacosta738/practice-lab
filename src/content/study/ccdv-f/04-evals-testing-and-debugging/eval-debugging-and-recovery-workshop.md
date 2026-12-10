---
title: "Eval, Debugging, and Recovery Workshop"
type: study-guide
certification: CCDV-F
domain: D4
status: study-synthesis
source_kind: original-study-synthesis
updated: '2026-12-10'
tags:
- certification/ccdv-f
- domain/eval-testing-debugging
- type/workshop
---

This original workshop connects traces, error classification, evaluation, and release decisions.
Diagnose the first failing boundary before changing a prompt or model.

## Scenario

A canary release of a support agent produces duplicate case notices. A trace shows a valid model
response requesting one `create_notice` tool call. The service times out while waiting for the
downstream result; the downstream audit later shows the first notice was accepted. The retry sends a
new operation identifier and creates a second notice. The release also changed the prompt and tool
schema in the same deployment.

## Isolate the failure

Reconstruct one request using correlated request, model-call, tool-call, and downstream operation
IDs. Record the model and prompt versions, tool schema, stop reason, timestamps, retry attempt,
sanitized error class, and downstream outcome. Do not log credentials or unnecessary personal data.

The first failure is an ambiguous timeout at the side-effect boundary, not evidence that the model
should call the tool again. Changing the prompt, tool schema, and retry policy together prevents
attribution. Separate those changes and preserve a replayable fixture.

## Select a safe recovery and evaluator

| Question                                                | Decision                                                                                                                                              |
|---------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------|
| Did the downstream operation commit before the timeout? | Reconcile by a stable operation/idempotency key before retrying; if state is uncertain, stop and escalate rather than creating another notice         |
| Which failures are retryable?                           | Retry only eligible transient failures within a deadline; repair validation/schema failures and honor authorization denials instead of replaying them |
| Which outputs can be graded deterministically?          | Use code checks for required fields, valid identifiers, allowed recipients, and schema invariants                                                     |
| Which outputs need judgment?                            | Use a human or rubric-based model grader for evidence quality or clarity, calibrated against labeled examples and disagreement review                 |
| Is the release safe?                                    | Hold the canary until the duplicate-side-effect regression is fixed and critical slices pass; retain rollback and monitor post-release behavior       |

## Build the regression evidence

1. Create a deterministic fixture where the downstream write succeeds but the response is lost.
2. Assert that reconciliation returns the existing operation and that a replay cannot create a
   second notice.
3. Compare the old and new prompt/schema separately on a frozen set plus a holdout set; include
   timeouts, malformed output, authorization denial, ambiguous inputs, and high-impact slices.
4. Report per-slice quality, duplicate side effects, latency, cost, and recovery rate. A passing
   average does not override a critical safety failure.
5. Release only when the critical gate passes; use a staged rollout with an owner, alert, and
   rollback criterion.

## Review checklist

- Can you trace the first failure to the provider, parser, tool, or downstream boundary?
- Does the retry policy distinguish transient errors from uncertain side effects and terminal
  authorization failures?
- Is every grader matched to a measurable criterion and calibrated where judgment is involved?
- Can the release decision be reproduced from versioned prompts, schemas, traces, and test fixtures?

## Release drill: a depot handover assistant

This is an original English practice set, not official exam content. Make each decision using
the new evidence before reading the debrief.

A maintenance team is piloting a tool that summarizes overnight work for the morning shift.
Operators can see streamed drafts, but the integration may store only completed summaries.
A handover must preserve any flagged safety step; wording may vary.

#### D4.91 Find the first failing boundary

One user sees a complete-looking sentence, but the service never sends the expected closing
message event. The trace shows HTTP 200, text deltas, and then a stream error. The application
stores the draft as a final summary. What should the team change first?

- A. Increase the output limit; commit the visible text when the connection closes.
- B. Flag interrupted outputs in the evaluator but keep the persistence rule.
- C. Persist only a completed and validated final response, not an interrupted draft.
- D. Use the end of the last text block as proof that the full message finished.

#### D4.92 Decide whether to roll out

The stream fix ships to the canary. All transport tests pass. On a human-labeled holdout,
the automated judge agrees on 47 of 50 cases overall, but calls 3 of 5 summaries with missing
safety steps acceptable. The agreed release gate is zero missed safety steps on the critical
fixture set. What should the team do?

- A. Hold rollout, review critical disagreements, and recalibrate against human labels.
- B. Promote using 94% overall agreement and monitor flagged safety steps after release.
- C. Add routine handovers until aggregate agreement is stable before promoting the canary.
- D. Tune the judge on the holdout until it matches the labels, then promote without a new holdout.

#### D4.93 Adapt the checks to a new consumer

The same feature now feeds a shift-planning service. It requires the complete set of flagged step
IDs exactly once; their order is unimportant. Humans still care whether the prose explains why
each step matters. Which checks best support both consumers?

- A. Grade the entire response by exact match, including the order of IDs and the explanatory prose.
- B. Use a single rubric score that weighs both the selected IDs and the quality of the explanation.
- C. Validate that the JSON contains an array of IDs and non-empty prose, then pass both consumers.
- D. Check ID membership and uniqueness in code; grade the rationale against a calibrated rubric.

### Answer key and debrief

- **D4.91 — C.** HTTP 200 and a text boundary do not prove successful completion. Fix the persistence
   decision and add a replayable fixture that ends in a stream error. Model tuning and grading do
   not stop the parser from committing a partial response.
- **D4.92 — A.** Overall agreement masks false passes on the cases that matter. Use disagreements to
   improve the rubric on calibration examples and verify again on a separate holdout. Passing
   transport tests does not establish semantic quality.
- **D4.93 — D.** Code can check exact membership and multiplicity without rejecting a valid reordering.
   A separate rubric can assess whether the explanation is supported and useful. Report the two
   outcomes separately so prose quality cannot hide a missing ID.

## Sources and related material

- [Claude Messages streaming events](https://platform.claude.com/docs/en/build-with-claude/streaming) — block boundaries, final message events, and errors after streaming starts.
- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) —
  task-specific cases, grader selection, and evaluation design.
- [Claude API errors](https://platform.claude.com/docs/en/api/errors) — verify current provider
  error categories and recovery guidance.
- [Tracing and Failure Isolation](../tracing-and-failure-isolation/), [Error Taxonomy and Recovery Matrix](../error-taxonomy-and-recovery-matrix/), [Evaluation Criteria and Grader Design](../evaluation-criteria-and-grader-design/),
  and [Regression Testing and Release Gates](../regression-testing-and-release-gates/).
- [D4 - Eval, Testing, and Debugging MOC](../d4-eval-testing-and-debugging-moc/) · [Source Register](../source-register/).
