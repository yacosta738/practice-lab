# CCAR-P Evaluation + Governance block — gap analysis (2026-12-30)

Source-driven check before adding the 2026-12-31 study block (Evaluation D4 + Governance D5)
to Practice Lab, per `.agents/AGENTS.md` Phase 0.

## Sources reviewed

- Maintainer study block `bloque-31dic-evaluation-governance.md` (trap tables for D4/D5),
  delivered 2026-12-30. Original synthesis, not official Anthropic material.
- Existing bank: 93 CCAR-P questions (58 Cert Pro Quest + 35 original diagnostic).
  D4/D5 items inventoried by ID and stem: diagnostic 003, 009, 013, 014, 017, 023, 033 (D4)
  and 004, 010, 018, 024, 029 (D5); CPQ 4.1–4.9 and 5.1–5.8.
- Existing study notes D4/D5 under `src/content/study/ccar-p/`, including their official
  references: Anthropic "Develop tests"
  (https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) and MCP security
  best practices
  (https://modelcontextprotocol.io/specification/2026-07-28/basic/security_best_practices).
  Retrieval: already recorded in the study notes/source register; not re-fetched in full here.

## Gap and duplication check

The block's traps are already covered once by the diagnostic set (groundedness vs accuracy,
small-n variance, judge bias, model migration, happy-path coverage, cost per outcome,
root-cause from traces; retrieved-content injection, HITL placement, third-party permissions,
tenant isolation, bias sources). Re-adding those stems would duplicate.

Uncovered angles worth adding as fresh scenarios:

- D4: segment regression hidden by a better aggregate; judge-model swap changing the scale;
  overfitting by tuning against the same eval cases.
- D5: approval fatigue measured in behaviour; third-party skill auto-update expanding
  permissions; semantic-cache leakage across tenants.

## Addition

- 6 original questions `CCAR-P-BLOCK-001`–`006` (3 D4, 3 D5) in
  `src/certifications/ccar-p/block-questions.ts`, each with explanation and an official
  study reference. Bank 93 → 99.
- Trap-pattern tables added to the existing D4/D5 study notes (enrich, not duplicate),
  cross-referencing the new question IDs.

## Limitations

- Original practice scenarios, not official Anthropic exam items; no leaked or live questions.
- Domain weights in the block (17%/16%) differ slightly from the repo config derived mix;
  config weights were not changed here.
- Official references were taken from the existing study notes. `check:study-links` verifies
  internal targets and external-link attributes only; it does not request external destinations,
  so source URLs must additionally be re-verified as reachable (remote-link check or manual
  verification) at publish time.
