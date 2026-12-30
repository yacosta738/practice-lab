// CCAR-P question bank — 58 Cert Pro Quest + 35 diagnostic + 6 Evaluation/Governance block
// Source (CPQ additions): Cert Pro Quest — practice bank by Matthew Purcell (not official exam content)
// The diagnostic questions are original Practice Lab content, not official Anthropic exam items.

import type { Question } from "../../lib/quiz-types";
import { blockQuestions } from "./block-questions";
import { questions as cpqQuestions } from "./cpq/questions";
import { diagnosticQuestions } from "./diagnostic-questions";

/**
 * Combined CCAR-P question bank: 58 CPQ + 35 diagnostic + 6 block = 99 total.
 * Original IDs are prefixed ("CCAR-P-DIAG-", "CCAR-P-BLOCK-") to avoid collisions.
 */
export const questions: Question[] = [...cpqQuestions, ...diagnosticQuestions, ...blockQuestions];
