---
title: "Exam Blueprint and Coverage"
type: moc
certification: CCDV-F
status: verified
source_kind: official-exam-guide
updated: '2026-12-10'
tags:
- certification/ccdv-f
- type/blueprint
- method/coverage
---

## Current official exam

The [December 7, 2026 exam guide](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf) describes **70 items in 120 minutes**
(60 scored and 10 unscored) and a passing scaled score of 720/1,000. The eight weights are now
D1 Agents and Workflows 17%, D2 Applications and Integration 20%, D3 Claude Code 8%, D4 Eval, Testing,
and Debugging 10%, D5 Model Selection and Optimization 12%, D6 Prompt and Context Engineering 15%,
D7 Security and Safety 8%, and D8 Tools and MCP 10%.

Evidence: format and blueprint tables in the public PDF (§4–5), reviewed December 7, 2026.
The current Practice Lab mock draws 70 questions in 120 minutes, using a rounded allocation
based on the December weights. It scores all 70 questions, not just 60.
The December guide lists 24 skill descriptions. The July baseline below remains useful for finding
notes by its 25 historical objectives; the two outlines are not interchangeable.

## Timed practice with scenarios

Try the 70-question mock in English first and review explanations afterward. To leave 10 minutes
for flagged items, aim to reach question 20 around minute 31 and question 40 around minute 63.
These are practice checkpoints, not exam rules. For each new scenario, identify what the system is
trying to achieve and which constraint rules out an otherwise reasonable answer. Read how many
choices are requested before choosing. Spend your untimed review on whether you missed a constraint,
misread the English, or misunderstood the underlying feature.

## July 2026 coverage baseline

**Historical source:** [Claude Certified Developer – Foundations Exam Guide, v1.0, July 2026](https://practice-lab.profiletailors.com/study/ccdv-f/ccdv-f-exam-guide.pdf).
**53 questions**, **120 minutes**, **scaled passing score 720/1,000**. Scaled passing score is
**not** equivalent to 72% raw accuracy. Practice test scores are diagnostic, not official pass
predictions.

## Blueprint coverage and primary MOCs

| Domain                                |    Weight | Knowledge MOC                                                                            | Focus                                                                                                                                                                                                 |
|---------------------------------------|----------:|------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| D1 — Agents and Workflows             | **14.7%** | [D1 - Agents and Workflows MOC](../d1-agents-and-workflows-moc/)                         | Agent Architecture (4.5%); Agent Construction with Claude (5.3%); Agent Patterns and Frameworks (4.9%)                                                                                                |
| D2 — Applications and Integration     | **33.1%** | [D2 - Applications and Integration MOC](../d2-applications-and-integration-moc/)         | Understanding Requirements (3.4%); Systems Life Cycle (2.8%); Claude API Mechanics (6.8%); Software Engineering Foundations (7.4%); Claude Application Design (8.6%); Configuration Management (4.1%) |
| D3 — Claude Code                      |  **3.1%** | [D3 - Claude Code MOC](../d3-claude-code-moc/)                                           | Claude Code Operation (3.1%)                                                                                                                                                                          |
| D4 — Eval, Testing, and Debugging     |  **2.6%** | [D4 - Eval, Testing, and Debugging MOC](../d4-eval-testing-and-debugging-moc/)           | Debugging and Error Handling (2.6%)                                                                                                                                                                   |
| D5 — Model Selection and Optimization | **16.8%** | [D5 - Model Selection and Optimization MOC](../d5-model-selection-and-optimization-moc/) | LLM Fundamentals (5.2%); Technical Fundamentals (6.1%); Model Selection and Tradeoffs (2.7%); Cost and Token Management (2.8%)                                                                        |
| D6 — Prompt and Context Engineering   | **11.0%** | [D6 - Prompt and Context Engineering MOC](../d6-prompt-and-context-engineering-moc/)     | Context Engineering (3.8%); Prompt Engineering (4.6%); Output Handling (2.6%)                                                                                                                         |
| D7 — Security and Safety              |  **8.1%** | [D7 - Security and Safety MOC](../d7-security-and-safety-moc/)                           | AI Application Security (3.2%); Guardrails and Safe Deployment (2.3%); Claude Hooks (1.0%); Identity, Secrets, and Key Management (1.6%)                                                              |
| D8 — Tools and MCPs                   | **10.6%** | [D8 - Tools and MCPs MOC](../d8-tools-and-mcps-moc/)                                     | Tool Implementation (4.4%); MCP Server Development (2.1%); Agentic Customization (4.1%)                                                                                                               |

## December practice coverage

This crosswalk was checked against §5 of the December guide and the current practice bank on
December 10, 2026. July IDs are navigation aids, not December item weights. Practice IDs are
examples of existing evidence, not an exhaustive count or proof of the whole skill. “Next” marks
a narrower practice gap, not missing domain coverage.

| December skill (summarized) | July objective IDs | Existing practice and next gap |
|---|---|---|
| D1 · Choose architecture and runtime | 1.1, 1.2 | D1-001, D1-014, D1-022; next: contrast operational ownership and audit constraints in the same case. |
| D1 · Build SDK agents and enforce hooks | 1.2, 7.3 | D1-023, D1-024, D7-004; no immediate addition. |
| D1 · Diagnose an agent pattern from behavior | 1.3 | D1-008–011, D1-013; next: distinguish a bad stopping rule from a context problem in one trace. |
| D2 · Use Messages mechanics | 2.3 | D2-001–015, D2-020–026; no basic mechanics duplicates needed. |
| D2 · Design the application and session boundary | 2.1, 2.5 | D2-027, D2-028, D2-033; next: retain privacy constraints when changing surfaces. |
| D2 · Configure the system across environments | 2.2, 2.4, 2.6 | D2-029, D2-030, D2-032, D3-005; next: diagnose version/config drift from deployment evidence. |
| D2 · Repair a degraded integration | 2.3, 2.4 | D2-011, D2-016–018, D2-026, D2-041; next: combine transport evidence and end-to-end release gates (workshop below). |
| D3 · Operate Claude Code | 3.1 | D3-001, D3-003–008; next: select a session mode under explicit constraints across surfaces. |
| D3 · Package workflow extensions | 3.1, 8.3 | D3-002, D8-010; next: compare distribution and maintenance, not just extension names. |
| D4 · Design reliable evaluations | 4.1 | D4-003, D4-005–009, D4-011; next: judge disagreement or slice failures change a release decision. |
| D4 · Localize and repair behavioral failures | 4.1, 2.4 | D4-002, D4-010, D2-041; next: compare observations at each boundary before deciding what to change. |
| D5 · Reason about generation settings | 5.1, 5.2 | D5-003–006, D5-017–019; no immediate addition. |
| D5 · Select tiers and plan model releases | 5.3 | D5-007–009, D5-020, D4-009; next: evaluate a model migration against binding quality and latency gates. |
| D5 · Diagnose and reduce costs | 5.4 | D5-010–015, D6-020; next: quantify savings using measured cache traffic. |
| D6 · Manage long-running context | 6.1 | D6-005–007, D6-017–019; next: choose what to carry into a fresh session after the task changes. |
| D6 · Revise prompts against regressions | 6.2 | D6-001–004, D6-011–015; next: use results from two conflicting regression slices. |
| D6 · Validate structure and fallbacks | 6.3 | D6-009, D6-010, D6-021, D6-022; no immediate addition. |
| D6 · Ground answers and citations | 6.1, 6.2 | D6-008 covers retrieval focus; next: evidence absence, source conflicts and citation integrity within one case. |
| D7 · Defend against untrusted instructions | 7.1 | D7-001, D7-011, D7-012; no immediate addition. |
| D7 · Enforce guardrails and scoped access | 7.2, 7.3 | D7-002–004, D7-007–009; no immediate addition. |
| D7 · Manage credentials and keys | 7.4 | D7-005 and the identity/secrets note; next: design a staged rotation with environment isolation. |
| D8 · Design useful tools and outputs | 8.1 | D8-001–003, D2-022, D2-023; no immediate addition. |
| D8 · Integrate an MCP server | 8.2, 7.4 | D8-004–008, D8-011, D8-014–016; no additional transport primer needed. |
| D8 · Pick a capability mechanism | 8.3 | D8-009, D8-010, D3-002; next: shared ownership and distribution case with D3. |

### How to use this crosswalk

- Start with D2, then D1 and D6. Reserve practice for D4 (now 10%) and D3 (now 8%) instead
  of following the old weighting table.
- Try the [Eval, Debugging, and Recovery Workshop](../eval-debugging-and-recovery-workshop/).
  The release drill uses one system with changing evidence and operations constraints.
- Topic labels in the bank do not systematically encode December skills, so 70 questions with the
  right domain counts do not guarantee that each of these skills appears in every mock.
- The [Source Register](../source-register/) documents what was reviewed. A linked note means a
  study synthesis exists, not that gated course lessons were obtained or official items reproduced.

## Apoyo visual asociado a objetivos

| Objetivo | Nota existente | Diagrama educativo |
|---|---|---|
| 1.2 — Agent Construction with Claude | [Agent SDK and Deployment Choices](../agent-sdk-and-deployment-choices/) | Comparación contextual de Messages API con bucle propio, Claude Agent SDK con runtime del equipo y Managed Agents. |
| 7.1/7.2 — Security and Safe Deployment | [Security and Safety Workshop](../security-and-safety-workshop/) | Límites de confianza y ciclo de acción; la denegación bloquea antes del servicio externo. |
| 8.2/7.4 — MCP Server Development and Identity | [MCP Transport and Authorization](../mcp-transport-and-authorization/) | stdio frente a Streamable HTTP; OAuth queda dentro del perfil opcional de autorización HTTP. |

Los estados `Covered`, `Partial`, `Refresh` y `Gap` siguen describiendo síntesis y evidencia documental,
no dominio del estudiante. Añadir un diagrama no eleva un estado ni demuestra aprendizaje.

## Links

- [00 - START HERE](../start-here/) · [Study Roadmap](../study-roadmap/) · [Learning Resources](../learning-resources/) · [Exam Decision Guide](../exam-decision-guide/) · [Knowledge Gap Backlog](../knowledge-gap-backlog/) · [Source Register](../source-register/)
- [Interactive practice quiz](https://drive.google.com/file/d/1ZEnvO9nZSFz61k3exGBMf1MMEISgzbHs/view) · [Study guide of 100 questions](https://drive.google.com/file/d/1jG9vCpCUpkmSTlY4_y-wzDfAUieYiGkr/view).

## Competency gap matrix (baseline 2026-11-24; archive cross-check 2026-12-01)

The 25 public AI Cert Guides lesson URLs were discovered from the public index and returned HTTP 200
on 2026-11-24. Targeted lesson excerpts were reviewed for D1, D2, D5, D6, and lessons 7.1–7.2; the
D3, D4, 7.3–7.4, and D8 lesson bodies were not reviewed, so those rows use only the public
category-index synopsis. No lesson dumps were retained. AI Cert Guides is an independent source, not
Anthropic authority. Official documentation was cross-checked selectively as noted below. A linked
note indicates an existing synthesis, not verified mastery or complete equivalence to the gated
course.

`Covered` means an adequate baseline synthesis exists and no new note is currently justified.
`Partial` means the concept exists but an applied decision, version detail, or exercise remains
weak. `Refresh` marks version-sensitive or stale material. `Gap` marks a missing comparison that
should be added by enriching the existing note.

| Official objective                                                                                                                                   | Existing Practice Lab material                                                                                                                                                                                     | Assessment and next action                                                                                                                                                                                                                                  | Evidence reviewed / limitation                                                                                                                                                                                                                                                                              |
|------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| [1.1 Agent Architecture (4.5%)](https://aicertguides.com/ccdv-f/learn/1-agents-workflows/1-1-agent-architecture)                                     | [Agent Architecture](../ccdv-f-arquitectura-de-agentes/); D1 MOC and workshop                                                                                                                                      | **Covered.** Workflow/agent boundary, bounded supervisor-worker delegation, and complexity tradeoffs are present. Reuse the workshop; no duplicate note.                                                                                                    | AICG excerpt; [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) reviewed.                                                                                                                                                                             |
| [1.2 Agent Construction with Claude (5.3%)](https://aicertguides.com/ccdv-f/learn/1-agents-workflows/1-2-agent-construction-claude)                  | [Agent Construction and Hosting](../ccdv-f-construccion-y-alojamiento-de-agentes/); D1 workshop                                                                                                                    | **Partial.** Harness and hosting tradeoffs are outlined, but SDK/managed-runtime choices need a current, applied comparison before extending the note.                                                                                                      | AICG excerpt; official SDK/runtime detail not cross-validated in this audit.                                                                                                                                                                                                                                |
| [1.3 Agent Patterns and Frameworks (4.9%)](https://aicertguides.com/ccdv-f/learn/1-agents-workflows/1-3-agent-patterns-frameworks)                   | [Agent Patterns, Memory, and Frameworks](../ccdv-f-patrones-de-agentes-memoria-y-frameworks/); D1 workshop                                                                                                         | **Partial.** Patterns and framework selection criteria exist; comparative failure behavior and operational tradeoffs are only summarized. Do not add a separate note without a distinct validated gap.                                                      | AICG excerpt; [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) reviewed.                                                                                                                                                                             |
| [2.1 Understanding Requirements (3.4%)](https://aicertguides.com/ccdv-f/learn/2-applications-integration/2-1-understanding-requirements)             | [Requirements and Acceptance Criteria](../ccdv-f-requisitos-y-criterios-de-aceptacion/); D2 workshop                                                                                                               | **Covered.** Functional and operational constraints, ambiguity, owners, and measurable acceptance criteria are represented.                                                                                                                                 | AICG excerpt; [Claude Platform eval guidance](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) reviewed.                                                                                                                                                                                |
| [2.2 Systems Life Cycle (2.8%)](https://aicertguides.com/ccdv-f/learn/2-applications-integration/2-2-systems-life-cycle)                             | [Systems Life Cycle and Deployment](../ccdv-f-ciclo-de-vida-y-despliegue-de-soluciones-claude/); D2 workshop                                                                                                       | **Covered.** Lifecycle, staged rollout, rollback, provider migration, and operational checks are present. Reuse the existing workshop.                                                                                                                      | AICG excerpt; Claude Platform eval and model documentation reviewed.                                                                                                                                                                                                                                        |
| [2.3 Claude API Mechanics (6.8%)](https://aicertguides.com/ccdv-f/learn/2-applications-integration/2-3-claude-api-mechanics)                         | [Messages API Mechanics](../ccdv-f-mecanica-de-messages-api/); API, streaming, batch, and tool-use notes                                                                                                           | **Partial.** Core request, streaming, and batch behavior is covered. Link the current stop-reason and incomplete-stream recovery guidance rather than duplicating it in this note.                                                                          | AICG excerpt; [Messages API](https://platform.claude.com/docs/en/api/messages), streaming, and stop-reason documentation reviewed.                                                                                                                                                                          |
| [2.4 Software Engineering Foundations (7.4%)](https://aicertguides.com/ccdv-f/learn/2-applications-integration/2-4-software-engineering-foundations) | [Software Engineering for Claude Integrations](../ccdv-f-ingenieria-de-software-para-integraciones-claude/); D2 workshop                                                                                           | **Covered.** Contracts, bounded concurrency, idempotency, testing, and staged refactoring are represented.                                                                                                                                                  | AICG excerpt; [Claude API errors](https://platform.claude.com/docs/en/api/errors) reviewed for retry and error distinctions.                                                                                                                                                                                |
| [2.5 Claude Application Design (8.6%)](https://aicertguides.com/ccdv-f/learn/2-applications-integration/2-5-claude-application-design)               | [Claude Application and Interface Design](../ccdv-f-diseno-de-aplicaciones-e-interfaces-claude/); D2 workshop                                                                                                      | **Covered.** Surface selection, per-user/tenant boundaries, state minimization, and structured consumer contracts are present. No new note justified.                                                                                                       | AICG excerpt; [Claude structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) reviewed.                                                                                                                                                                               |
| [2.6 Configuration Management (4.1%)](https://aicertguides.com/ccdv-f/learn/2-applications-integration/2-6-configuration-management)                 | [Configuration and Version Management](../ccdv-f-gestion-de-configuracion-y-versiones/); [Claude Code Settings and Memory Hierarchy](../claude-code-settings-and-memory-hierarchy/)                                | **Covered across D2 and D3 notes.** The D2 configuration note now links to the D3 settings note, which covers current settings scopes and key-specific precedence. Do not duplicate the D3 material.                                                         | AICG excerpt; current [Claude Code settings](https://code.claude.com/docs/en/settings) reviewed.                                                                                                                                                                                                            |
| [3.1 Claude Code Operation (3.1%)](https://aicertguides.com/ccdv-f/learn/3-claude-code/3-1-claude-code-operation)                                    | [Claude Code Operation](../ccdv-f-operacion-de-claude-code/), D3 MOC, settings, permissions, sessions, hooks, and [operations workshop](../claude-code-operations-workshop/)                                       | **Covered by original workshop.** Settings scopes and key-specific precedence, same-name skill resolution, and event-specific hook outcomes now have an applied exercise.                                                                                   | AICG category-index synopsis only; current [settings](https://code.claude.com/docs/en/settings), [hooks](https://code.claude.com/docs/en/hooks), and [skills](https://code.claude.com/docs/en/skills) docs reviewed.                                                                                        |
| [4.1 Debugging and Error Handling (2.6%)](https://aicertguides.com/ccdv-f/learn/4-eval-testing-debugging/4-1-debugging-error-handling)               | [Evals, Traces, and Failure Recovery](../ccdv-f-evals-trazas-y-recuperacion-de-fallos/); D4 notes and [recovery workshop](../eval-debugging-and-recovery-workshop/)                                                | **Covered by original workshop.** An ambiguous side-effect timeout now exercises trace isolation, safe recovery, evaluator choice, and a release gate.                                                                                                      | AICG category-index synopsis only; current [API errors](https://platform.claude.com/docs/en/api/errors), stop reasons, and [eval guidance](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) reviewed.                                                                                   |
| [5.1 LLM Fundamentals (5.2%)](https://aicertguides.com/ccdv-f/learn/5-model-selection-optimisation/5-1-llm-fundamentals)                             | [Tokens, Sampling, and Reasoning](../ccdv-f-tokens-muestreo-y-razonamiento/); [Tokens Context Window and Sampling](../tokens-context-window-and-sampling/)                                                      | **Covered; original framework synthesis added 2026-12-01.** The existing note now uses an attributed four-property lens to connect generated output, learned knowledge, bounded context, and instruction steering to verification decisions.                 | AICG excerpt; original paraphrase of AI Capabilities and Limitations lesson 1/14; separate Anthropic framework PDF (CC BY-NC-SA 4.0; direct asset URL and relation to lesson unverified); current model and context docs.                                                                                      |
| [5.2 Technical Fundamentals (6.1%)](https://aicertguides.com/ccdv-f/learn/5-model-selection-optimisation/5-2-technical-fundamentals)                 | [REST, SDK, SSE, and WebSockets](../ccdv-f-rest-sdk-sse-y-websockets/); D2 integration notes                                                                                                                       | **Covered.** REST/SDK, SSE, WebSocket, and application async are distinguished; no additional note is warranted.                                                                                                                                            | AICG excerpt; Messages API and streaming documentation reviewed.                                                                                                                                                                                                                                            |
| [5.3 Model Selection and Trade-offs (2.7%)](https://aicertguides.com/ccdv-f/learn/5-model-selection-optimisation/5-3-model-selection-trade-offs)     | [Model Selection and Migration](../ccdv-f-seleccion-y-migracion-de-modelos-claude/); D5 workshop                                                                                                                   | **Covered.** Selection by task quality, latency, cost, and held-out evaluation is present. Recheck model IDs and capabilities at use time.                                                                                                                  | AICG excerpt; current model overview and eval guidance reviewed.                                                                                                                                                                                                                                            |
| [5.4 Cost and Token Management (2.8%)](https://aicertguides.com/ccdv-f/learn/5-model-selection-optimisation/5-4-cost-token-management)               | [Token Budget and Prompt Caching](../ccdv-f-presupuesto-de-tokens-y-cache-de-prompts/); [Cost and Token Accounting](../cost-and-token-accounting/); D5 workshop                                                      | **Partial; broad costs enriched 2026-12-01.** The note now includes provider/platform fees, egress, integration effort, operations, retries, and review in cost-per-success comparisons. Exact cache eligibility, TTL, and pricing remain unverified.       | Original Module 5 paraphrase reviewed, recording 8/9 checkpoints and 92% progress; raw HTML was not opened and the module is incomplete. No prices or platform guarantees were added.                                                                                                                          |
| [6.1 Context Engineering (3.8%)](https://aicertguides.com/ccdv-f/learn/6-prompt-context-engineering/6-1-context-engineering)                         | [Context, Compaction, and Memory](../ccdv-f-contexto-compactacion-y-memoria/); [context strategy note](../context-compaction-and-tool-output-pruning/); [D6 workshop](../prompt-and-context-engineering-workshop/) | **Covered; identified gap closed.** The existing note now distinguishes context editing/compaction, tool search, programmatic tool calling, and prompt caching; the workshop applies them to measured context pressure.                                     | AICG lesson excerpt was partial; current [Claude context management](https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-tool-context) was cross-checked.                                                                                                                                  |
| [6.2 Prompt Engineering (4.6%)](https://aicertguides.com/ccdv-f/learn/6-prompt-context-engineering/6-2-prompt-engineering)                           | [Prompt Engineering and Examples](../ccdv-f-ingenieria-de-prompts-y-ejemplos/), XML/few-shot, trust, and prompt-version notes                                                                                      | **Covered.** Prompt structure, examples, trust boundaries, and iterative versioning already have separate notes. Build practice from them rather than duplicate the concepts.                                                                               | AICG excerpt; authoritative prompt-engineering page not cross-validated in this audit.                                                                                                                                                                                                                      |
| [6.3 Output Handling (2.6%)](https://aicertguides.com/ccdv-f/learn/6-prompt-context-engineering/6-3-output-handling)                                 | [Structured Output and Defensive Parsing](../structured-output-and-defensive-parsing/)                                                                                                                             | **Covered; matrix label corrected 2026-12-01.** The existing note already covers refusal, truncation, validation, and safe fallback behavior; no duplicate is needed.                                                                                       | AICG excerpt; [Claude structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) and stop-reason guidance reviewed.                                                                                                                                                       |
| [7.1 AI Application Security (3.2%)](https://aicertguides.com/ccdv-f/learn/7-security-safety/7-1-ai-application-security)                            | [Untrusted Inputs and Data Protection](../ccdv-f-entradas-no-confiables-y-proteccion-de-datos/); D7 notes and [security workshop](../security-and-safety-workshop/)                                                | **Partial; scenario added.** The workshop applies trust boundaries, least privilege, exact-action approval, and environment controls to indirect injection and exfiltration risk.                                                                           | AICG excerpt; selected [Anthropic Research](https://www.anthropic.com/research/how-we-contain-claude) and [Claude Platform security](https://platform.claude.com/docs/en/managed-agents/secure-deployment-risks) excerpts only; neither full page was reviewed. See [Source Register](../source-register/). |
| [7.2 Guardrails and Safe Deployment (2.3%)](https://aicertguides.com/ccdv-f/learn/7-security-safety/7-2-guardrails-safe-deployment)                  | [Guardrails and Safe Deployment](../ccdv-f-guardrails-y-despliegue-seguro/); approvals, defense-in-depth notes, and [security workshop](../security-and-safety-workshop/)                                          | **Partial; workshop added.** The exercise requires fail-safe behavior, scoped controls, approval binding, adversarial tests, monitoring, and staged rollout.                                                                                                | AICG 7.1–7.2 excerpts; selected Claude Platform security excerpts only. Review limits are documented in the [Source Register](../source-register/).                                                                                                                                                         |
| [7.3 Claude Hooks (1.0%)](https://aicertguides.com/ccdv-f/learn/7-security-safety/7-3-claude-hooks)                                                  | [Hooks as Deterministic Controls](../ccdv-f-hooks-como-controles-deterministas/); D3 hook note and [operations workshop](../claude-code-operations-workshop/)                                                      | **Refresh completed.** The note/workshop distinguish `PreToolUse`, post-action observation, exit 0, and event-specific exit 2 behavior; hook blocking is not generalized to every event.                                                                    | AICG category-index synopsis only; current [Claude Code hooks](https://code.claude.com/docs/en/hooks) reviewed.                                                                                                                                                                                             |
| [7.4 Identity, Secrets, and Key Management (1.6%)](https://aicertguides.com/ccdv-f/learn/7-security-safety/7-4-identity-secrets-key-management)      | [Identity, Secrets, and API Keys](../ccdv-f-identidad-secretos-y-claves-api/); current MCP authorization note and D8 workshop                                                                                      | **Refresh; access limitation retained.** References now point to MCP `2026-07-28`; the synthesis covers resource-bound tokens, audience validation, and no token pass-through, while the authorization page remains partially reviewed.                     | AICG category-index synopsis only; MCP authorization requirements were checked using public indexed excerpts after HTTP 429.                                                                                                                                                                                |
| [8.1 Tool Implementation (4.4%)](https://aicertguides.com/ccdv-f/learn/8-tools-mcps/8-1-tool-implementation)                                         | [Tool Implementation and Tool-use Loop](../ccdv-f-implementacion-de-herramientas-y-tool-use-loop/)                                                                                                                 | **Covered.** Schema, lifecycle, authorization, result correlation, and sequencing/parallelism are represented. Reuse for the D8 workshop.                                                                                                                   | AICG category-index synopsis only; current Platform tool-use page not independently rechecked in this audit.                                                                                                                                                                                                |
| [8.2 MCP Server Development (2.1%)](https://aicertguides.com/ccdv-f/learn/8-tools-mcps/8-2-mcp-server-development)                                   | [MCP Servers, Transports, and Authorization](../ccdv-f-servidores-transportes-y-autorizacion-mcp/); MCP design notes and [D8 workshop](../tools-and-mcp-integration-workshop/)                                     | **Refresh completed; authorization remains partial.** Active notes now cite `2026-07-28` and distinguish current transport requirements from legacy HTTP+SSE compatibility; the workshop tests capability, transport, origin, and authorization boundaries. | AICG category-index synopsis only; [transports](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports) and [tools](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) reviewed; authorization page excerpts only after HTTP 429.                                    |
| [8.3 Agentic Customization (4.1%)](https://aicertguides.com/ccdv-f/learn/8-tools-mcps/8-3-agentic-customisation)                                     | [Choosing Tools, Skills, Plugins, or MCP](../ccdv-f-elegir-herramientas-skills-plugins-o-mcp/); D3 settings note and [D3 workshop](../claude-code-operations-workshop/)                                            | **Partial; precedence enriched.** Selection criteria now link to current same-name skill precedence; skills remain procedures, not runtime permission controls.                                                                                             | AICG category-index synopsis only; current [Claude Code skills](https://code.claude.com/docs/en/skills) reviewed.                                                                                                                                                                                           |

### Matrix interpretation and limits

- The matrix is a source-based gap assessment of Practice Lab material, not proof of course
  completion or mastery. The five authenticated Skilljar modules remain gated as listed
  in [Course Access Coverage](../course-access-coverage/).
- AICG lesson excerpts are partial; only the domains and lessons identified above have reviewed body
  excerpts. An HTTP 200 response confirms availability only.
- The public YouTube transcript, gated course screens, and contents of the public Claude practice
  artifact were not reviewed as question/content sources. No third-party questions or lesson bodies
  were copied.
- Content priorities follow the agreed order D6, D8, D7, D3, D4. Maintenance findings for D2
  configuration and D5 dynamic pricing/caching are tracked separately in
  the [Knowledge Gap Backlog](../knowledge-gap-backlog/).

### Phase 0 disposition (2026-11-24)

The evidence-first gap-analysis gate is complete: all 25 official objectives have an assessment
against existing Practice Lab material, a source pointer, and an explicit evidence limitation where
review was partial. This is **not** an exhaustive review of the public third-party course, video, or
practice artifact, nor of the gated Anthropic course. No workshops or practice questions were
authored during this phase. Acquisition methods and per-source limits are recorded in
the [Source Register](../source-register/); the prioritized next actions are in
the [Knowledge Gap Backlog](../knowledge-gap-backlog/).

### Original practice enrichment (2026-11-25)

The local Claude Associate backup was used only as a high-level topic signal. No source questions,
answers, explanations, or cheat-sheet text were copied. After mapping the themes against the
25-objective matrix and existing bank, five original scenarios were added to the practice pool: two
for **1.2 Agent Construction with Claude** (SDK/runtime choices), one for **2.3 Claude API
Mechanics** (interrupted-stream recovery), and two for **6.3 Output Handling** (refusal and
truncation handling). These objectives were marked partial in the existing audit; the questions
supplement rather than replace the linked study notes. Source excerpts, retrieval method, and review
limits are recorded in the [Source Register](../source-register/). The official mock remains 53
questions and its blueprint is unchanged; added items are practice material, not official exam
questions or pass predictions.

### Cross-certification source review (2026-11-26)

The CCDV-P and CCAO-F source topics were compared with this 25-competency matrix and the existing
CCDV-F notes. Foundations-level coverage already exists for orchestration, context engineering,
tool execution, streaming/recovery, structured outputs, prompt caching, human approval, security,
MCP, evaluation, debugging, Claude Code, reliability, and observability. The reviewed sources did
not establish a new CCDV-F objective gap, so no CCDV-F questions or existing question IDs were
changed.

Query rewriting, reranking, knowledge-index versioning, and provider-specific embedding modes remain
in the Professional-level study library. They were not promoted to Foundations content because the
current 25-objective matrix does not identify them as missing Foundations requirements. The source
decisions and limitations for this review are recorded in `docs/certification-content-review.md`.
