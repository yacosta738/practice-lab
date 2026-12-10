---
title: "Source Register"
type: moc
certification: CCDV-F
status: study-synthesis
source_kind: official-blueprint-and-documentation
updated: '2026-12-10'
tags:
- certification/ccdv-f
- type/source-register
- method/provenance
---

> **Source of truth:** The current certification blueprint is the December 7, 2026 guide (v1.1).
> The July 2026 guide is historical.
> API/Claude Code/MCP behavior should be validated against live documentation. The notes are
> original
> study synthesis.

## Evidence status convention

These labels describe the evidence collected for an individual resource; they do not imply that a
link will remain available or that every technical claim is correct. The resource index itself is a
study synthesis, not a global verification claim.

| Status               | Meaning                                                                                            |
|----------------------|----------------------------------------------------------------------------------------------------|
| `discovered`         | Resource identified and linked; its content was not retrieved.                                     |
| `accessible`         | Access was checked, but the content has not been reviewed.                                         |
| `partially-reviewed` | A limited part, metadata, or excerpts were reviewed; state the subset and what remains unreviewed. |
| `content-reviewed`   | The relevant resource content was inspected; this alone is not technical cross-validation.         |
| `cross-validated`    | Relevant claims were compared with an authoritative source.                                        |
| `access-restricted`  | Content requires an account, enrollment, or other access permission.                               |

## December 2026 coverage refresh

| Source | Method and date | Evidence and limits |
|---|---|---|
| [Developer Foundations exam guide, December 7](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf) | Public PDF text, December 10, 2026 | Content-reviewed §5 for the eight domains and 24 detailed skills. No confidential exam material used. |
| [Architect Professional exam guide, December 7](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946420/Claude_Certified_Architect_-_Professional_Exam_Guide_Updated_Dec_7.pdf) | Public PDF text, December 10, 2026 | Content-reviewed §§4–5 for format and domain allocation. No claim of an Architect skill-by-skill review. |
| [Claude Messages streaming](https://platform.claude.com/docs/en/build-with-claude/streaming) | Public docs, December 10, 2026 | Content-reviewed event flow and the error path. Used to check the release drill, not to infer the official item format. |
| [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) | Public docs, December 10, 2026 | Content-reviewed success criteria, grading methods, and held-out examples. Numerical examples in the drill are invented. |

The [December crosswalk](../exam-blueprint-and-coverage/) compares the prior 25-objective study index
and representative bank entries with the current 24 skill descriptions. Existing third-party
references, catalogues, and gated-course access statuses below were not re-reviewed for this change.
The workshop was written from public technical documentation, not third-party question banks.

## Certification and course sources

- **Historical CCDV-F Exam
  Guide (July 2026):** [PDF](https://practice-lab.profiletailors.com/study/ccdv-f/ccdv-f-exam-guide.pdf) —
  **Evidence: content-reviewed.** It specifies 53 items, 120 minutes, a 720 scaled cut score, eight
  domains, and detailed objectives. Also available as the existing PDF in the parent folder; do not
  duplicate its bytes.
- **Foundations prep
  route:** [Anthropic Partner Academy](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations) —
  **Evidence: access-restricted** for gated lesson bodies; five official modules are listed.
- **Claude Developer
  route:** [Developer catalogue](https://anthropic-partners.skilljar.com/path/claude-developer) —
  **Evidence: discovered**; distinct nine-course learning path.
- **Authenticated-screen summary:** [CCDV-F - Apuntes de Skilljar](../ccdv-f-apuntes-de-skilljar/)
  ([Drive](https://drive.google.com/file/d/1XgK6dAdt4YOsjzmoIRHEg4xPWt4G5v9f/view)) — **Evidence:
  content-reviewed** for the recorded screens only; limited coverage with exact checkpoint blockers,
  not complete course transcription.
- **Public course
  summaries:** [Claude-Developer-Verified-Course-Notes-2026-11-13](../claude-developer-verified-course-notes-2026-11-13/), [Claude-Developer-Learning-Path-Certification-Crosswalk](../claude-developer-learning-path-certification-crosswalk/), [Claude Certified Developer - Foundations Prep Course](../claude-certified-developer-foundations-prep-course/) —
  **Evidence: content-reviewed** as local study notes, not a complete course transcript.
- **Existing user
  notes:** [Claude Certified Developer](../claude-certified-developer/), [Asynchronous patterns for high-volume work](../asynchronous-patterns-for-high-volume-work/), [Synchronous, streaming, and real-time responses](../synchronous-streaming-and-real-time-responses/), [How a developer reaches Claude - SDK versus raw REST](../how-a-developer-reaches-claude-sdk-versus-raw-rest/), [Mode choice interacts with model choice](../mode-choice-interacts-with-model-choice/), [Message Batches API](../message-batches-api/), [AsyncAnthropic](../asyncanthropic/), [temperature](../temperature/), [Tokens](../tokens/), [Sampling](../sampling/), [Non-determinism](../non-determinism/), [context window](../context-window/) —
  **Evidence: content-reviewed** as original notes. Link these originals rather than cloning.
- **Unofficial practice
  bank:** [CCDV-F-Developer-Study-Guide-100-Questions](../ccdv-f-developer-study-guide-100-questions/)
  and its [Drive copy](https://drive.google.com/file/d/1jG9vCpCUpkmSTlY4_y-wzDfAUieYiGkr/view) —
  **Evidence: discovered** for the external copy; check its provenance and access before using it.
- **Expanded practice
  quiz:** [122-question quiz in Drive](https://drive.google.com/file/d/10u7R2kSfiA6F2tQx-fB68gUAGrU73KTU/view) —
  **Evidence: discovered**; content and access were not verified in this review.
- **Interactive quiz
  HTML:** [Open in Google Drive](https://drive.google.com/file/d/1ZEnvO9nZSFz61k3exGBMf1MMEISgzbHs/view) —
  **Evidence: discovered**; external HTML artifact, not a Markdown note, and content was not
  retrieved in this review.
- **External independent study and
  practice:** [AI Cert Guides — free lessons](https://aicertguides.com/ccdv-f/learn), [free diagnostic](https://aicertguides.com/ccdv-f/diagnostic), [terms](https://aicertguides.com/terms), [12-hour CCDV-F prep course on YouTube](https://www.youtube.com/watch?v=qaupWs_DcAI),
  and [CCDV All-in-One public practice artifact](https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8).
  **Evidence (2026-11-24):** AI Cert Guides index and all 25 lesson URLs were checked over public
  HTTP (HTTP 200); targeted body excerpts were reviewed for D1, D2, D5, D6, and lessons 7.1–7.2
  only. The other lesson bodies and diagnostic were not reviewed. The YouTube title, description,
  and visible chapters were reviewed; its transcript control was not accessible for review. The
  public artifact loaded, but its questions were not inspected. AI Cert Guides terms were reviewed
  separately; they permit reading/linking free lessons but restrict wholesale republication, and
  paid mocks are excluded. This does not claim complete extraction. These are independent resources,
  not official Anthropic material; retain only permitted provenance and original synthesis, never
  lesson dumps or third-party questions.
- **Study workflow:** [Learning Resources](../learning-resources/)
  and [Exam Decision Guide](../exam-decision-guide/) — **Evidence: content-reviewed**; original
  Practice Lab organization and reasoning guidance, not external course content.

## Phase 0 source acquisition record (2026-11-24)

This is a bounded public-source review, not a claim that every page, video, or artifact was
exhaustively extracted. URLs were checked separately from content review. No gated material was
accessed by bypassing controls, no full dumps were retained, and no third-party questions were
inspected or copied.

| Source family and URL                                                                                                                                                                                                                                                                                                                                                                                                                                              | Method, date, and access/review status                                                                                                                                                                 | Evidence examined and limitation                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| [AI Cert Guides lessons](https://aicertguides.com/ccdv-f/learn) and [Terms](https://aicertguides.com/terms)                                                                                                                                                                                                                                                                                                                                                        | 2026-11-24; public HTTPS requests to the index and 25 linked lesson URLs; all returned HTTP 200. **partially-reviewed**                                                                                | Index and targeted lesson excerpts for D1, D2, D5, D6, 7.1, and 7.2; terms page last updated 2026-10-28. The free lessons may be read, linked, and briefly quoted with attribution; wholesale republication is prohibited. Paid mock/drill questions may not be scraped, copied, or used to generate banks and were not accessed. Other lesson bodies and the diagnostic were not reviewed. Independent, non-Anthropic source.                                                   |
| [YouTube CCDV-F course](https://www.youtube.com/watch?v=qaupWs_DcAI)                                                                                                                                                                                                                                                                                                                                                                                               | 2026-11-24; public watch-page inspection. **partially-reviewed**                                                                                                                                       | Title, description, and visible chapters only. The transcript control was present but not accessible for review; no lesson video or transcript content is claimed as reviewed or retained.                                                                                                                                                                                                                                                                                       |
| [Claude public practice artifact](https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8)                                                                                                                                                                                                                                                                                                                                                         | 2026-11-24; public artifact load. **accessible**                                                                                                                                                       | Availability was confirmed, but the artifact's questions and explanations were not inspected. It is not evidence for the competency matrix and was not used to author questions.                                                                                                                                                                                                                                                                                                 |
| [Claude Platform documentation](https://platform.claude.com/docs/en/home)                                                                                                                                                                                                                                                                                                                                                                                          | 2026-11-24; selected public documentation pages and indexed excerpts. **partially-reviewed**                                                                                                           | Messages API, streaming/stop reasons, errors, batches, prompt caching, context management, structured outputs, thinking, tool use, evaluation guidance, and security/sandbox boundaries were reviewed selectively. The [prompt-caching page](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) currently describes 5-minute and 1-hour TTLs and model-dependent pricing; recheck dynamic values before publication. This was not a full documentation crawl. |
| [Claude Code `llms.txt`](https://code.claude.com/docs/llms.txt)                                                                                                                                                                                                                                                                                                                                                                                                    | 2026-11-24; direct public HTTPS retrieval (HTTP 200; 53,393 bytes), plus selected documentation pages. **content-reviewed** for the index and **partially-reviewed** for the docs                      | The index maps current settings, managed settings, hooks, skills, subagents, MCP, and other docs; settings, managed-settings, hooks, and skills pages were consulted selectively for the matrix and workshops. The index is a discovery map, not evidence that every linked page was reviewed.                                                                                                                                                                                   |
| [MCP Specification 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28)                                                                                                                                                                                                                                                                                                                                                                           | 2026-11-24; selected versioned specification pages and public search excerpts. **partially-reviewed**                                                                                                  | Transports and tools pages were reviewed; authorization and security requirements were checked using indexed excerpts. On 2026-11-24, a direct authorization-page request was rate-limited (HTTP 429). See the 2026-12-04 follow-up below for the partial direct retrieval. No rate limit or access control was bypassed.                                                                                                                                                                                     |
| [Anthropic Engineering](https://www.anthropic.com/engineering)                                                                                                                                                                                                                                                                                                                                                                                                     | 2026-11-24; public index and selected article review. **partially-reviewed**                                                                                                                           | The engineering index and [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) were used for architecture/pattern cross-checks. The full article corpus was not reviewed.                                                                                                                                                                                                                                                                |
| [Managed Agents overview](https://platform.claude.com/docs/en/managed-agents/overview), [SDKs, CLI, and libraries](https://platform.claude.com/docs/en/cli-sdks-libraries/overview), [streaming](https://platform.claude.com/docs/en/build-with-claude/streaming), [stop reasons](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons), and [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) | 2026-11-25; public web-search excerpts from official documentation. Direct page extraction was attempted but the extractor failed to parse response metadata (`favicon: null`). **partially-reviewed** | Excerpts covered the managed-agent versus Messages API distinction, Agent SDK runtime, streaming stop reasons and recovery, refusal behavior, and structured-output limitations. Full pages and model-specific recovery details were not reviewed. Public access was available; no authentication or access control was bypassed, and no question-bank content was copied.                                                                                                       |

### Supplementary security cross-check (2026-11-24)

[Anthropic Research — How we contain Claude](https://www.anthropic.com/research/how-we-contain-claude)
was **partially-reviewed** through public indexed excerpts describing tool-output risk and
environment-level egress/filesystem controls. A direct fetch could not be parsed by the available
extractor, so the article body is not claimed as reviewed. The excerpts support only high-level
defense-in-depth synthesis in the D7 workshop; no article text was retained. The
official [Claude Platform security risks and sandbox boundaries](https://platform.claude.com/docs/en/managed-agents/secure-deployment-risks)
page was also checked through public indexed excerpts for least-tool access, credential/network
boundaries, and layered controls; this was not a full-page review.

## Partner Academy archive supplement (2026-12-01)

The repository's source audit in `docs/certification-content-review.md` records the full archive
inventory and 25-objective CCDV-F cross-check. The sources below were
reviewed only to the stated extent; they do not establish complete course capture.

| Source | Archive evidence and review | Status and limitation |
|---|---|---|
| [AI Capabilities and Limitations, lesson 1](https://anthropic-partners.skilljar.com/path/claude-developer/ai-capabilities-and-limitations/456128) | `course-notes/AI Capabilities and Limitations/01-introduction.md`; original paraphrase captured and reviewed 2026-12-01. The note records lesson 1 of 14 (7%). | Partial. Video was not transcribed; lessons 2–14 and the quiz were not reviewed. Do not present the course as complete. |
| Anthropic, *AI Fluency Framework: Capabilities & Limitations* | Local archive file `AI_Capabilities_&_Limitations_Framework_Overview.pdf`; reviewed 2026-12-01 for title, license, and high-level framework scope. Finder metadata records 2026-12-01 08:55:53 UTC and `https://anthropic-partners.skilljar.com/` as origin. | The document states CC BY-NC-SA 4.0. Its direct asset URL and relationship to lesson 1 are unverified. The D5 5.1 note contains an original adaptation of the framework under the same license; no source prose is reproduced. |
| [Accelerators & IP Contribution](https://anthropic-partners.skilljar.com/accelerators-ip-contribution) | Original paraphrase file `partner-academy-accelerators-ip-contribution-notes.md`; reviewed 2026-12-01. It records 8/9 checkpoints and 92% progress. | Partial, not a complete course. Raw authenticated HTML was not opened. Only broad cost categories informed D5 5.4; no prices or platform guarantees were added. |
| Developer Module 1 and Developer Module 5 saved HTML | Archive README confirms the saved HTML files; raw HTML was not opened for this review. | Module 1 detailed notes remain pending. File presence and partial Module 5 progress do not establish lesson review or course completion. |

The certification terms and exam policy were reviewed as recorded in `docs/certification-content-review.md`.
No live exam questions, answers, or other confidential exam content were used or reproduced.

The associated [competency matrix](../exam-blueprint-and-coverage/) assesses all 25 blueprint
objectives. “Covered”, “Partial”, “Refresh”, and “Gap” describe Practice Lab material against the
evidence actually reviewed; they are not claims of mastery or of complete access to any third-party
course. See [Course Access Coverage](../course-access-coverage/) for the separately gated Anthropic
course.

## Verificación pública de fuentes (2026-12-04)

Seis páginas oficiales se consultaron mediante scrape público FireCrawl en Markdown. Cuatro resultados
informaron limitación de concurrencia; otro devolvió contenido duplicado. Se intentó además recuperar
el texto público de siete páginas: cinco respondieron `HTTP 200` y dos (`Managed Agents overview` y
`streaming`) devolvieron `HTTP 429`. Algunas respuestas exitosas quedaron truncadas en la salida.
`HTTP 200` confirma acceso, no revisión exhaustiva ni validación de todas las afirmaciones. Las filas
indican qué evidencia se examinó, por qué método y qué limitaciones se mantienen; no se eludieron
límites de acceso.

| Fuente y URL | Método, fecha y estado de revisión | Evidencia examinada y límites |
|---|---|---|
| <a href="https://platform.claude.com/docs/en/cli-sdks-libraries/overview" target="_blank" rel="noopener noreferrer">SDKs, CLI y libraries</a> | Scrape público FireCrawl en Markdown: `HTTP 200` con advertencia de concurrencia; recuperación pública adicional: `HTTP 200`; 2026-12-04; **partially-reviewed** | La página diferencia clientes generales de Messages API de herramientas de nivel agente: el Agent SDK corre en un proceso operado por el equipo y Managed Agents usa infraestructura administrada. No se revisaron los SDK individuales ni todas las diferencias de runtime. |
| <a href="https://platform.claude.com/docs/en/managed-agents/overview" target="_blank" rel="noopener noreferrer">Claude Managed Agents overview</a> | Scrape público FireCrawl en Markdown: `HTTP 200`, con salida duplicada; recuperación pública adicional: `HTTP 429`; 2026-12-04; **partially-reviewed** | El extracto revisado describe harness administrado, sesiones persistentes, ejecución de herramientas y streaming SSE; indica modalidad cloud o self-hosted, estado beta y requisitos de versión. También señala límites ZDR/HIPAA y una excepción ZDR documentada para self-hosted; revalidar antes de publicar afirmaciones de cumplimiento. No se revisó la página completa. |
| <a href="https://platform.claude.com/docs/en/managed-agents/secure-deployment-risks" target="_blank" rel="noopener noreferrer">Security risks and sandbox boundaries</a> | Scrape público FireCrawl en Markdown: `HTTP 200` con aviso de concurrencia; recuperación pública adicional: `HTTP 200`, salida truncada; 2026-12-04; **partially-reviewed** | La evidencia visible describe prompt injection, uso inesperado de herramientas/credenciales y exfiltración; recomienda limitar herramientas y red, proteger credenciales y exigir aprobación para acciones riesgosas. El bucle, historial, secretos y herramientas propias/MCP tienen límites distintos del sandbox; no se revisó todo el contenido ni se infiere garantía de aislamiento. |
| <a href="https://platform.claude.com/docs/en/build-with-claude/streaming" target="_blank" rel="noopener noreferrer">Streaming messages</a> | Scrape público FireCrawl en Markdown: `HTTP 200`, limitado por concurrencia y truncado; recuperación pública adicional: `HTTP 429`; 2026-12-04; **partially-reviewed** | El extracto cubrió el flujo de eventos SSE, consumo incremental, tolerancia a eventos desconocidos y errores de sobrecarga. No se revisó toda la guía ni el comportamiento de recuperación para cada generación de modelo. |
| <a href="https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons" target="_blank" rel="noopener noreferrer">Stop reasons and fallback</a> | Scrape público FireCrawl en Markdown: `HTTP 200`, salida truncada; recuperación pública adicional: `HTTP 200`, salida truncada; 2026-12-04; **partially-reviewed** | La evidencia visible enumera `end_turn`, `max_tokens`, `stop_sequence`, `tool_use`, `pause_turn`, `refusal` y `model_context_window_exceeded`, con acciones resumidas. Los detalles completos de fallback y manejo no se revisaron. |
| <a href="https://modelcontextprotocol.io/specification/2026-07-28/basic/transports" target="_blank" rel="noopener noreferrer">MCP Transports, specification 2026-07-28</a> | Recuperación pública del texto: `HTTP 200`; 2026-12-04; no fue parte de las seis capturas FireCrawl; **partially-reviewed** | La página define stdio como mensajes delimitados por nueva línea en los streams estándar de un subproceso iniciado por el cliente, y Streamable HTTP como POST con respuesta JSON o stream SSE asociado a la solicitud. No se revisaron las páginas detalladas de cada binding. |
| <a href="https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization" target="_blank" rel="noopener noreferrer">MCP Authorization, specification 2026-07-28</a> | Scrape público FireCrawl en Markdown: `HTTP 200`, limitado por concurrencia y truncado; recuperación pública adicional: `HTTP 200`, salida truncada; 2026-12-04; **partially-reviewed** | La evidencia describe autorización HTTP opcional con OAuth 2.1, validación de emisor/audience y recurso previsto, scopes y respuestas `401`/`403`. No se revisó la página íntegra. La autorización de cada operación se muestra como control de aplicación; no se atribuye como regla universal a MCP. |

Las consultas fallidas o limitadas siguen siendo parciales; no se eludió ningún control ni se retuvieron
copias íntegras. Los diagramas vinculados a estas fuentes son síntesis originales y no demuestran
dominio del estudiante.

## Official technical references (re-check before exam)

| Topic                  | Authoritative page                                                                                                                                     |
|------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------|
| api                    | [Documentation](https://platform.claude.com/docs/en/api/messages)                                                                                      |
| client-tools           | [Documentation](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)                                                                |
| streaming              | [Documentation](https://platform.claude.com/docs/en/build-with-claude/streaming)                                                                       |
| batches                | [Documentation](https://platform.claude.com/docs/en/build-with-claude/batch-processing)                                                                |
| caching                | [Documentation](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)                                                                  |
| context-tools          | [Documentation](https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-tool-context)                                                     |
| json                   | [Documentation](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)                                                              |
| evals                  | [Documentation](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)                                                                   |
| managed-agent-security | [Documentation](https://platform.claude.com/docs/en/managed-agents/secure-deployment-risks) — selected indexed excerpts; not a full-page review        |
| managed-agents         | [Documentation](https://platform.claude.com/docs/en/managed-agents/overview) — selected public search excerpts; not a full-page review                 |
| agent-sdk              | [Documentation](https://platform.claude.com/docs/en/cli-sdks-libraries/overview) — selected public search excerpts; not a full-page review             |
| thinking               | [Documentation](https://platform.claude.com/docs/en/build-with-claude/thinking)                                                                        |
| stop-reasons           | [Documentation](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons) — selected public search excerpts; not a full-page review |
| code-settings          | [Documentation](https://code.claude.com/docs/en/settings)                                                                                              |
| code-hooks             | [Documentation](https://code.claude.com/docs/en/hooks)                                                                                                 |
| code-agents            | [Documentation](https://code.claude.com/docs/en/sub-agents)                                                                                            |
| code-skills            | [Documentation](https://code.claude.com/docs/en/skills)                                                                                                |
| mcp-transport          | [Documentation](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports)                                                             |
| mcp-tools              | [Documentation](https://modelcontextprotocol.io/specification/2026-07-28/server/tools)                                                                 |
| mcp-authorization      | [Documentation](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization) — 2026-11-24: direct request rate-limited (HTTP 429); indexed excerpts only. 2026-12-04: direct retrieval returned HTTP 200 with truncated output; partially reviewed. |
| mcp-overview           | [Documentation](https://modelcontextprotocol.io/specification/2026-07-28)                                                                              |
| building-agents        | [Documentation](https://www.anthropic.com/engineering/building-effective-agents)                                                                       |

## Source confidence convention

- **Official blueprint:** domain objective / weight / exam format confirmed in Exam Guide v1.0.
- **Technical official docs:** behavior directly supported by vendor/specification documentation;
  check page version and model applicability.
- **Authenticated course note:** supported only by the specific screens recorded in the existing
  Skilljar notes. Do not infer unviewed lessons.
- **Study synthesis:** our derived architecture advice, exercises and memory aids, NOT verbatim
  course statements.
- **Pending:** course checkpoints, screens not reached, or any unverified dynamic API detail.
