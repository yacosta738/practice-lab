---
title: "Tool Design and MCP Integration"
aliases: []
type: atomic-note
certification: CCAR-F
domain: D2
domain_name: Tool Design & MCP Integration
status: study-synthesis
source_kind: exam-guide-and-public-documentation-synthesis
updated: '2026-12-01'
tags:
- certification/ccar-f
- domain/tool-design-mcp-integration
- type/concept
---

> A tool boundary is an API and a permission boundary at the same time.

**Official blueprint area:** D2 — Tool Design & MCP Integration (18%).

## Design a tool contract

Keep each tool focused on one operation. Make inputs explicit, validate them in application code,
and return a result that distinguishes success from a recoverable error or a denied action. The
model's request is a proposal to the application; it is not proof of permission or successful
execution.

## Integration checklist

- Decide whether a task needs a tool at all, then select the narrowest capability that can satisfy
  it.
- Document the input shape, expected output, side effects, time bounds, and error cases.
- Apply authorization and data filtering where the tool executes; do not rely on prompt instructions
  as access control.
- Treat arguments, tool results, and remote content as untrusted until validated for the next step.
- For multi-step operations, make retries safe or provide a way to detect and reconcile duplicates.
- For MCP, assess server identity, transport, permission scope, and the trust of each returned
  resource before connecting it to a workflow.
- Keep user consent and confirmation close to sensitive or externally visible actions.

## Decision guidance

- Prefer a small number of descriptive tools over broad tools with hidden modes or wide permissions.
- Use a built-in platform capability only when its behavior and data boundary fit the requirements.
- Add MCP when a separate server boundary or reusable integration is valuable; account for the
  additional identity, authorization, and operational responsibilities.
- Fail closed when identity, authorization, or input validation cannot be established.

## References

- [CCAR-F Version 1.1 exam guide](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946250/Claude_Certified_Architect_-_Foundations_Exam_Guide.pdf)
- [Tool use overview](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
- [MCP security best practices](https://modelcontextprotocol.io/specification/2026-07-28/basic/security_best_practices)
- [Introduction to Model Context Protocol public course description](https://anthropic-partners.skilljar.com/introduction-to-model-context-protocol) — discovery reference, not lesson evidence.
- [Claude Platform 101 public course description](https://anthropic-partners.skilljar.com/claude-platform-101) — discovery reference, not lesson evidence.

## Evidence limits

This is original independent personal study, not Anthropic-authored or endorsed material. The full
official guide and targeted public documentation were reviewed; this checklist does not reproduce
official objective/task prose. No Architect Academy lesson content or completion evidence was
available; course-page links refer only to public descriptions. See the [CCAR-F source
register](../source-register/) for source dates, extraction methods, and limits.