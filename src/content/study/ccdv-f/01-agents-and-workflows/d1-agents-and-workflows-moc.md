---
title: "D1 - Agents and Workflows MOC"
type: moc
certification: CCDV-F
status: verified
source_kind: official-blueprint-and-documentation
updated: '2026-11-24'
tags:
- certification/ccdv-f
- domain/agents-workflows
- type/moc
domain: D1
---

> **Official exam domain weight:** **14.7%** from the CCDV-F Exam Guide v1.0 (July 2026). The
> weights are approximate scored-item proportions, not a guarantee of exact questions.

## Official sub-objectives

- Agent Architecture (4.5%)
- Agent Construction with Claude (5.3%)
- Agent Patterns and Frameworks (4.9%)

## Atomic concept notes

- [Workflows versus Agents](../workflows-versus-agents/)
- [Agent Loop and Termination](../agent-loop-and-termination/)
- [Orchestrator Worker and Parallelization](../orchestrator-worker-and-parallelization/)
- [Subagents and Context Isolation](../subagents-and-context-isolation/)
- [Memory Scopes and Persistence](../memory-scopes-and-persistence/)
- [Agent SDK and Deployment Choices](../agent-sdk-and-deployment-choices/)

## Applied workshop

- [Agent Architecture Design Workshop](../agent-architecture-design-workshop/) — design a bounded
  support agent while keeping authorization and irreversible actions in trusted application code.

## Study strategy

Use the concept notes, reproduce the failure examples, and complete
the [Agent Architecture Design Workshop](../agent-architecture-design-workshop/). Be ready to
justify when a deterministic workflow is sufficient, what the agent may do, and how the harness
detects completion or exhaustion.

## Cross-domain navigation

[D2 - Applications and Integration MOC](../d2-applications-and-integration-moc/) · [D3 - Claude Code MOC](../d3-claude-code-moc/) · [D4 - Eval, Testing, and Debugging MOC](../d4-eval-testing-and-debugging-moc/) · [D5 - Model Selection and Optimization MOC](../d5-model-selection-and-optimization-moc/) · [D6 - Prompt and Context Engineering MOC](../d6-prompt-and-context-engineering-moc/) · [D7 - Security and Safety MOC](../d7-security-and-safety-moc/) · [D8 - Tools and MCPs MOC](../d8-tools-and-mcps-moc/)

## Sources

- [Official exam guide](https://practice-lab.profiletailors.com/study/ccdv-f/ccdv-f-exam-guide.pdf) —
  objective labels and weights
- [Foundations prep course](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations) —
  public curriculum
- [Course Access Coverage](../course-access-coverage/) — exactly which authenticated lesson screens
  are in the existing notes
- [Source Register](../source-register/) — official documentation and provenance
