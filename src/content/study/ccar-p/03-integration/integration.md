---
title: "Integration"
aliases: []
type: atomic-note
certification: CCAR-P
domain: D3
domain_name: Integration
status: study-synthesis
source_kind: exam-guide-and-public-documentation-synthesis
updated: '2026-12-01'
tags:
- certification/ccar-p
- domain/integration
- type/concept
---

> Treat every external service, tool, and data source as a boundary with its own identity, failure modes, and owner.

**Official blueprint area:** D3 — Integration (19% in the Version 1.1 guide effective November
2026, current through 2026-12-06). The [source register](../source-register/) keeps the separate
2026-12-07 revised guide and its weights distinct.

## Integration checklist

- Map the request path from user identity to model, tools, connected services, and returned data.
- Assign authorization to the component that controls the resource; scope permissions to the task.
- Define contracts for input, output, timeout, retry, and partial failure at each boundary.
- Validate external data before it influences a later model decision or action.
- Use idempotency or reconciliation when retries can repeat a side effect.
- Keep integration credentials, secrets, and sensitive payloads out of logs and model-visible text
  unless the design explicitly requires them.
- Include ownership, monitoring, support, and safe disablement in the deployment plan.

## Decision guidance

- Use an existing platform integration when its identity, data, and operational boundaries match the
  requirements.
- Add a separate service or MCP server only when its reuse or isolation benefit outweighs its
  authentication and maintenance costs.
- Do not forward a credential across trust boundaries without validating its audience and purpose.
- Stop or request review when a service cannot establish caller identity or the scope of an action.

## References

- [CCAR-P Version 1.1 exam guide](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946331/Claude_Certified_Architect_-_Professional_Exam_Guide.pdf)
- [Tool use overview](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
- [MCP security best practices](https://modelcontextprotocol.io/specification/2026-07-28/basic/security_best_practices)
- [Enterprise Integration & Production public course description](https://anthropic-partners.skilljar.com/enterprise-integration-production) — discovery reference, not lesson evidence.
- [Introduction to Model Context Protocol public course description](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol) — discovery reference, not lesson evidence.

## Evidence limits

This is original independent personal study, not Anthropic-authored or endorsed material. The current
official guide and targeted public documentation were reviewed; this checklist does not reproduce
official objective/task prose. No Architect Academy lesson content or completion evidence was
available; course-page links refer only to public descriptions. See the [CCAR-P source
register](../source-register/) for guide versions, retrieval dates, and limits.